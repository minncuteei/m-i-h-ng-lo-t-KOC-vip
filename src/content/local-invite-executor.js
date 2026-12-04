/**
 * KOC VIP - Local Invite Execution Engine (ISOLATED world).
 * Điều phối luồng mời hàng loạt KOC trên tab TikTok Shop Affiliate.
 * Hoàn toàn cục bộ, kết nối với page-executor qua postMessage và lưu trữ vào IndexedDB qua background.
 */
(function () {
  if (window.top !== window) return;
  const CLIENT_VERSION = "1.0.0";
  const BRIDGE_PATCH = "kocvip";
  const BRIDGE_PROTOCOL = `${CLIENT_VERSION}-${BRIDGE_PATCH}`;
  if (window.__KOCVIP_LOCAL_INVITE_EXECUTOR_VERSION === BRIDGE_PROTOCOL) return;
  window.__KOCVIP_LOCAL_INVITE_EXECUTOR_VERSION = BRIDGE_PROTOCOL;
  window.__KOCVIP_LOCAL_INVITE_EXECUTOR__ = true;

  const REQUEST_SOURCE = `kocvip-job-runner-${CLIENT_VERSION}-${BRIDGE_PATCH}`;
  const RESULT_SOURCE = `kocvip-page-executor-${CLIENT_VERSION}-${BRIDGE_PATCH}`;
  const BRIDGE_NONCE = crypto.randomUUID();

  const TERMINAL_CHUNK_STATUSES = new Set(["sent", "skipped", "failed", "waiting_daily_reset", "cancelled", "settled"]);
  const activeRuns = new Map();
  const kickedRuns = new Set();

  function safeStorageGet(keys) {
    return new Promise((resolve) => {
      try {
        if (typeof chrome !== "undefined" && chrome?.storage?.local?.get) {
          chrome.storage.local.get(keys, (res) => {
            if (chrome.runtime?.lastError) {
              const out = {};
              (Array.isArray(keys) ? keys : [keys]).forEach(k => {
                try { out[k] = localStorage.getItem(k); } catch {}
              });
              resolve(out);
            } else {
              resolve(res || {});
            }
          });
        } else {
          const out = {};
          (Array.isArray(keys) ? keys : [keys]).forEach(k => {
            try { out[k] = localStorage.getItem(k); } catch {}
          });
          resolve(out);
        }
      } catch (_) {
        resolve({});
      }
    });
  }

  function safeStorageSet(data) {
    return new Promise((resolve) => {
      try {
        if (typeof chrome !== "undefined" && chrome?.storage?.local?.set) {
          chrome.storage.local.set(data, () => {
            try {
              if (data && typeof data === "object") {
                Object.keys(data).forEach(k => localStorage.setItem(k, String(data[k])));
              }
            } catch {}
            resolve(true);
          });
        } else {
          if (data && typeof data === "object") {
            Object.keys(data).forEach(k => localStorage.setItem(k, String(data[k])));
          }
          resolve(true);
        }
      } catch (_) {
        resolve(false);
      }
    });
  }

  function safeStorageRemove(keys) {
    return new Promise((resolve) => {
      try {
        if (typeof chrome !== "undefined" && chrome?.storage?.local?.remove) {
          chrome.storage.local.remove(keys, () => {
            try {
              (Array.isArray(keys) ? keys : [keys]).forEach(k => localStorage.removeItem(k));
            } catch {}
            resolve(true);
          });
        } else {
          (Array.isArray(keys) ? keys : [keys]).forEach(k => {
            try { localStorage.removeItem(k); } catch {}
          });
          resolve(true);
        }
      } catch (_) {
        resolve(false);
      }
    });
  }

  // =========================================================================
  // BACKEND SERVER HUB (nhatminh.ecom : http://localhost:8080)
  // Quản lý kiểm trùng đa shop 2 tầng & Đồng bộ hạn ngạch mời KOC
  // =========================================================================
  const BACKEND_SERVER_URL = "http://localhost:8080";

  async function callBackendServer(endpoint, body, timeoutMs = 8000) {
    // Ưu tiên 1: Gửi qua Background Service Worker để tránh hoàn toàn Mixed-Content (HTTPS->HTTP) & CORS
    if (typeof chrome !== "undefined" && chrome?.runtime?.sendMessage) {
      try {
        const proxyResp = await new Promise((resolve) => {
          let hasAnswered = false;
          const timer = setTimeout(() => {
            if (!hasAnswered) {
              hasAnswered = true;
              resolve(null);
            }
          }, timeoutMs);

          chrome.runtime.sendMessage({
            type: "KOCVIP_PROXY_BACKEND_SERVER",
            payload: { endpoint, body, timeoutMs },
          }, (res) => {
            if (hasAnswered) return;
            hasAnswered = true;
            clearTimeout(timer);
            if (chrome.runtime.lastError) {
              resolve(null);
            } else {
              resolve(res || null);
            }
          });
        });

        if (proxyResp && typeof proxyResp === "object" && proxyResp.ok) {
          return proxyResp;
        }
      } catch (errProxy) {
        // Fallback trực tiếp fetch bên dưới
      }
    }

    // Ưu tiên 2: Direct Fetch Fallback
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(`${BACKEND_SERVER_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (!res.ok) {
        return { ok: false, status: res.status, error: `HTTP ${res.status}` };
      }
      const data = await res.json();
      return { ok: true, data };
    } catch (err) {
      clearTimeout(timer);
      const isTimeout = err?.name === "AbortError";
      return {
        ok: false,
        error: isTimeout ? "Quá thời gian phản hồi từ Backend Server (Timeout)" : (err?.message || "Không thể kết nối đến Backend Server"),
        isServerDown: true,
      };
    }
  }

  // TẦNG 1: Kiểm trùng Offline tại Server Hub (< 15ms cho 5.000 KOC)
  async function checkServerOfflineConflict(shopId, creatorOecIds, productIds) {
    if (!shopId || !creatorOecIds || !creatorOecIds.length) {
      return { ok: false, clean_creators: creatorOecIds || [], conflicted_creators: [] };
    }
    const res = await callBackendServer("/api/v1/koc/check-offline-conflict", {
      shop_id: shopId,
      creator_oec_ids: creatorOecIds,
      product_ids: productIds,
    });
    if (res.ok && res.data?.success) {
      return {
        ok: true,
        clean_creators: res.data.clean_creators || [],
        conflicted_creators: res.data.conflicted_creators || [],
        execution_time_ms: res.data.execution_time_ms || 0,
      };
    }
    return {
      ok: false,
      error: res.error,
      clean_creators: creatorOecIds, // Fallback an toàn: toàn bộ được chuyển sang Tầng 2 TikTok
      conflicted_creators: [],
    };
  }

  // TỰ ĐỘNG ĐỒNG BỘ: Đẩy kết quả đợt mời (nhóm 50 KOC hoặc kết thúc) về Server
  async function syncInvitationRunToServer(shopId, items, runId, payloadExtra = {}) {
    if (!shopId || !items || !items.length) return;
    try {
      const res = await callBackendServer("/api/v1/invitations/sync-run", {
        shop_id: shopId,
        run_id: runId,
        items,
        shop_code: payloadExtra.shop_code || shopId,
        shop_name: payloadExtra.shop_name || "",
        campaign_title: payloadExtra.campaign_title,
        valid_until: payloadExtra.valid_until,
        commission: payloadExtra.commission,
        invitation_groups: payloadExtra.invitation_groups,
        tiktok_group_ids: payloadExtra.tiktok_group_ids,
        products: payloadExtra.products,
        valid_days: payloadExtra.valid_days,
        summary: payloadExtra.summary,
        sent_at: payloadExtra.sent_at,
        quota_koc_limit: payloadExtra.quota_koc_limit || 10000,
        quota_group_limit: payloadExtra.quota_group_limit || 200,
        groups_sent_today: payloadExtra.groups_sent_today,
        active_products: payloadExtra.active_products,
      }, 5000);
      if (res.ok && res.data?.success) {
        const sq = res.data.shop_quota || {};
        emitLog(`[KOCVIP SYNC SERVER] Đã đồng bộ thành công ${items.length} KOC về Server Hub (Hôm nay đã dùng: ${sq.sent_today || 0}/${sq.limit || 10000} lượt).`);
        try {
          const today = new Date().toISOString().split("T")[0];
          const freshQuota = {
            date: today,
            sentKocCount: Number(sq.sent_today || 0),
            sentGroupCount: Number(sq.groups_sent_today || 0),
            quotaLimit: Number(sq.limit || 10000),
            groupLimit: Number(sq.group_limit || 200),
          };
          chrome.storage.local.set({ kocvip_daily_quota: freshQuota });
          chrome.runtime.sendMessage({
            type: "KOCVIP_UPDATE_DAILY_QUOTA",
            payload: freshQuota,
          }).catch(() => {});
        } catch {}
      } else if (!res?.isServerDown) {
        console.debug("[KOCVIP SYNC SERVER] Không thể đồng bộ về server:", res?.error);
      }
    } catch (err) {
      // Bỏ qua lỗi ngầm khi server chưa bật
    }
  }

  function triggerChunkSyncToServer(manifest, recipients, shopId, options = {}) {
    try {
      const targetShopId = String(shopId || manifest?.shopId || getShopContext().shopId || "").trim();
      if (!targetShopId || !Array.isArray(recipients) || !recipients.length) return;
      
      const rawDraftProducts = manifest?.draft?.products || [];
      const productIds = rawDraftProducts.map(p => String(p.id || p.productId || p.product_id || "")).filter(Boolean);
      const formattedProducts = rawDraftProducts.map(p => ({
        productId: String(p.id || p.productId || p.product_id || ""),
        title: p.title || p.name || "",
        imageUrl: p.imageUrl || p.cover || p.image || "",
        price: p.price || 0,
        regularCommission: Number(p.commissionRate || p.regularCommission || manifest?.draft?.commission || 10),
        adsCommission: Number(p.adsCommission || manifest?.draft?.adsCommission || 0),
      })).filter(p => p.productId);

      const groupIds = Array.from(new Set(
        recipients.map(r => r.groupId).concat(options.groupId ? [options.groupId] : []).filter(Boolean)
      ));

      const validDays = Number(manifest?.draft?.validDays || 14);
      const validUntil = manifest?.draft?.validUntil || new Date(Date.now() + validDays * 24 * 60 * 60 * 1000).toISOString();
      const regularRate = Number(manifest?.draft?.commission || formattedProducts[0]?.regularCommission || 12);
      const adsRate = Number(manifest?.draft?.adsCommission || formattedProducts[0]?.adsCommission || 4);

      const syncItems = recipients
        .filter(r => r.status === "sent" || r.status === "skipped" || r.status === "failed")
        .map(r => {
          const cid = String(r.creatorOecId || r.creatorId || "").trim();
          let st = "failed";
          if (r.status === "sent") st = "sent_success";
          else if (r.status === "skipped") st = "conflict_skipped";

          const gIndex = r.groupId ? groupIds.indexOf(r.groupId) : -1;

          return {
            creator_oec_id: cid,
            handle: r.handle || "",
            name: r.name || r.nickname || "",
            product_ids: productIds,
            status: st,
            group_index: gIndex >= 0 ? gIndex + 1 : 1,
            expires_at: validUntil,
            conflict_detail: (r.oldGroupName || r.conflictDetail?.old_group_name || st === "conflict_skipped") ? {
              old_group_name: r.oldGroupName || r.conflictDetail?.old_group_name || "Nhóm cũ đang hiệu lực",
              expires_at: r.conflictDetail?.expires_at || undefined,
              reason: r.reason || r.error || "Đang có lời mời hiệu lực",
            } : undefined,
            chat_status: r.chat_status || (r.sentChat ? "sent" : (r.failedChat ? "failed" : undefined)),
            group_id: r.groupId || options.groupId || groupIds[0] || undefined,
          };
        })
        .filter(it => it.creator_oec_id);

      if (syncItems.length > 0) {
        const sentSuccessCount = syncItems.filter(it => it.status === "sent_success").length;
        const conflictCount = syncItems.filter(it => it.status === "conflict_skipped").length;
        const failedCount = syncItems.filter(it => it.status === "failed").length;

        let groupsSentToday = undefined;
        try {
          const stored = localStorage.getItem("kocvip_daily_quota");
          if (stored) {
            const parsed = JSON.parse(stored);
            if (parsed && typeof parsed.sentGroupCount === "number") {
              groupsSentToday = parsed.sentGroupCount;
            }
          }
        } catch {}

        const invitationGroups = groupIds.map((gid, idx) => ({
          group_index: idx + 1,
          group_name: `Nhóm ${idx + 1}`,
          tiktok_group_id: gid,
          koc_count: recipients.filter(r => (r.groupId === gid || (!r.groupId && idx === 0)) && r.status === "sent").length,
        }));

        syncInvitationRunToServer(targetShopId, syncItems, manifest?.serverRunId, {
          shop_name: extractShopNameFromDOM() || manifest?.shopName || "",
          campaign_title: manifest?.draft?.title || manifest?.groupName || "Lời mời KOC VIP",
          valid_until: validUntil,
          valid_days: validDays,
          commission: {
            regular_rate: regularRate,
            ads_rate: adsRate,
          },
          invitation_groups: invitationGroups,
          tiktok_group_ids: groupIds,
          products: formattedProducts,
          summary: {
            total: syncItems.length,
            clean: sentSuccessCount,
            conflicted_t1: conflictCount,
            sent_success: sentSuccessCount,
            failed: failedCount,
            chat_sent: syncItems.filter(it => it.chat_status === "sent").length,
          },
          sent_at: {
            started_at: new Date(manifest?.startedAt || Date.now()).toISOString(),
            finished_at: new Date().toISOString(),
          },
          quota_koc_limit: 10000,
          quota_group_limit: 200,
          groups_sent_today: groupsSentToday,
          active_products: formattedProducts,
        });
      }
    } catch (eSync) {
      console.warn("[KOCVIP SYNC TRIGGER]", eSync);
    }
  }

  function isExtensionValid() {
    try {
      return Boolean(window.chrome && chrome.runtime && chrome.runtime.id);
    } catch {
      return false;
    }
  }

  function safeGetURL(path) {
    try {
      if (!isExtensionValid()) return "";
      return chrome.runtime.getURL(path);
    } catch {
      return "";
    }
  }

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  function cancellableSleep(ms, serverRunId) {
    const start = Date.now();
    const safeMs = Math.max(0, Number(ms) || 0);
    return new Promise(resolve => {
      let resolved = false;
      const done = () => {
        if (resolved) return;
        resolved = true;
        clearInterval(timer);
        clearTimeout(fallbackTimeout);
        if (serverRunId) kickedRuns.delete(serverRunId);
        resolve();
      };
      const timer = setInterval(() => {
        const controller = serverRunId ? activeRuns.get(serverRunId) : null;
        if (!controller || controller.cancelled || kickedRuns.has(serverRunId) || Date.now() - start >= safeMs) {
          done();
        }
      }, 100);
      const fallbackTimeout = setTimeout(done, safeMs + 300);
    });
  }

  function setIntervalBenBi(callback, intervalMs) {
    let timer = null;
    let stopped = false;
    async function tick() {
      if (stopped) return;
      try { await callback(); } catch {}
      if (!stopped) timer = setTimeout(tick, intervalMs);
    }
    timer = setTimeout(tick, intervalMs);
    return () => { stopped = true; clearTimeout(timer); };
  }

  function extensionMessage(type, payload = {}, timeoutMs = 60000) {
    return new Promise((resolve, reject) => {
      let done = false;
      const timer = setTimeout(() => {
        if (!done) { done = true; reject(new Error(`Message timeout (${type})`)); }
      }, timeoutMs);

      try {
        chrome.runtime.sendMessage({ type, payload }, response => {
          if (done) return;
          done = true;
          clearTimeout(timer);
          if (chrome.runtime.lastError) {
            reject(new Error(chrome.runtime.lastError.message));
          } else {
            resolve(response?.data !== undefined ? response.data : response);
          }
        });
      } catch (err) {
        if (!done) { done = true; clearTimeout(timer); reject(err); }
      }
    });
  }

  const pendingLogQueue = [];
  let logFlushTimer = null;
  function flushPendingLogsToDb() {
    logFlushTimer = null;
    if (!pendingLogQueue.length) return;
    const items = pendingLogQueue.splice(0, pendingLogQueue.length);
    const runId = currentActiveRun?.serverRunId;
    if (!runId) return;
    for (const item of items) {
      localDb("appendRunLog", { serverRunId: runId, logEntry: item }).catch(() => {});
    }
  }

  let lastEmittedLogText = "";
  let lastEmittedLogTime = 0;
  function emitLog(text, isError = false) {
    if (!text) return;
    const now = Date.now();
    if (text === lastEmittedLogText && (now - lastEmittedLogTime < 2500)) {
      return; // Bỏ qua log trùng lặp liên tiếp
    }
    lastEmittedLogText = text;
    lastEmittedLogTime = now;

    const entry = { text, isError, ts: now };
    // Cache log vào bộ nhớ để phục hồi khi modal mở lại
    if (currentActiveRun) {
      if (!currentActiveRun.logs) currentActiveRun.logs = [];
      currentActiveRun.logs.push(entry);
      if (currentActiveRun.logs.length > 2000) currentActiveRun.logs.splice(0, currentActiveRun.logs.length - 1500);

      // Đưa vào hàng đợi lưu IndexedDB để không bao giờ bị mất khi F5 / out ra vào lại
      if (currentActiveRun.serverRunId) {
        pendingLogQueue.push(entry);
        if (!logFlushTimer) {
          logFlushTimer = setTimeout(flushPendingLogsToDb, 500);
        }
      }
    }
    try {
      if (overlayIframe?.contentWindow) {
        overlayIframe.contentWindow.postMessage({
          type: "KOCVIP_LOG_ENTRY",
          payload: { text, isError },
        }, "*");
      } else {
        chrome.runtime.sendMessage({
          type: "KOCVIP_LOG_ENTRY",
          payload: { text, isError },
        });
      }
    } catch {}
  }

  function emitProgress(payload = {}) {
    try {
      chrome.runtime.sendMessage({
        type: "KOCVIP_PROGRESS_UPDATE",
        payload,
      });
    } catch {}
    try {
      if (overlayIframe?.contentWindow) {
        overlayIframe.contentWindow.postMessage({
          type: "KOCVIP_PROGRESS_UPDATE",
          payload,
        }, "*");
      }
    } catch {}
  }

  // Cập nhật tiến độ Real-time ngay lập tức trên màn hình
  async function syncProgressNow(manifest) {
    if (!manifest?.serverRunId) return;
    try {
      const allChunks = await localDb("listChunks", { serverRunId: manifest.serverRunId });
      let sentCount = 0, skippedCount = 0, failedCount = 0, waitingCount = 0, totalCount = 0;
      for (const c of (allChunks || [])) {
        for (const r of (c.recipients || [])) {
          totalCount++;
          if (r.status === "sent" || r.status === "verified_clean") sentCount++;
          else if (r.status === "skipped") skippedCount++;
          else if (r.status === "failed") failedCount++;
          else if (r.status === "waiting_daily_reset") waitingCount++;
        }
      }

      const payload = {
        serverRunId: manifest.serverRunId,
        sent: sentCount,
        skipped: skippedCount,
        failed: failedCount,
        waiting: waitingCount,
        total: totalCount,
        processed: sentCount + skippedCount + failedCount,
        status: "running",
      };

      if (currentActiveRun) {
        currentActiveRun.sent = sentCount;
        currentActiveRun.skipped = skippedCount;
        currentActiveRun.failed = failedCount;
        currentActiveRun.waiting = waitingCount;
        currentActiveRun.totalRecipients = totalCount;
        currentActiveRun.processed = payload.processed;
      }
      emitProgress(payload);
      renderMiniBar();
    } catch {}
  }

  function localDb(op, payload = {}) {
    return extensionMessage("KOCVIP_LOCAL_DB", { op, ...payload });
  }

  function safeStorageSet(data) {
    try {
      if (typeof chrome !== "undefined" && chrome?.storage?.local?.set) {
        return chrome.storage.local.set(data);
      }
    } catch {}
    return Promise.resolve();
  }

  function safeStorageRemove(keys) {
    try {
      if (typeof chrome !== "undefined" && chrome?.storage?.local?.remove) {
        return chrome.storage.local.remove(keys);
      }
    } catch {}
    return Promise.resolve();
  }

  function getShopContext() {
    const params = new URLSearchParams(window.location.search);
    const matchShop = document.cookie.match(/(?:^|;\s*)(?:x-jupiter-shop-id|oec_seller_id)=([^;]*)/);
    const shopId = params.get("shop_id") || params.get("shopId") || params.get("oec_seller_id") || (matchShop ? decodeURIComponent(matchShop[1]) : "");
    const matchRegion = document.cookie.match(/(?:^|;\s*)shop_region=([^;]*)/);
    const region = params.get("shop_region") || params.get("region") || (matchRegion ? decodeURIComponent(matchRegion[1]) : "VN");
    return {
      shopId: String(shopId || "").trim(),
      region: String(region || "VN").trim().toUpperCase(),
    };
  }

  const KNOWN_SHOP_NAMES = {
    "7496005154096384668": "Hannah-Seyo HCM",
    "7495640849659693211": "Hannah-Seyo Việt Nam",
  };

  const FORBIDDEN_SHOP_NAMES = [
    "nhiệm vụ", "nhiệm vụ đang", "tiến hành", "nhiệm vụ đang tiến hành", "quản lý", "chiến dịch", "khuyến mại", "tiếp thị", "marketing", "công cụ", "bước", 
    "học viện", "học viện nhà sáng tạo", "hoc vien", "academy", "trung tâm", 
    "trung tâm nhà bán hàng", "seller center", "hỗ trợ", "quy tắc", 
    "la bàn", "la bàn dữ liệu", "la ban", "quảng cáo", "tiktok shop", 
    "người bán", "thông báo", "tin nhắn", "trợ lý", "cài đặt", 
    "xếp hạng", "nâng cao", "nhà sáng tạo", "nhà bán hàng", "bạn có",
    "99+", "99", "chat", "tin nhắn từ nhà sáng tạo", "trợ giúp", "yêu cầu hàng mẫu"
  ];

  function isForbiddenShopName(name) {
    if (!name) return true;
    const norm = name.toLowerCase().trim();
    if (norm.length < 2 || norm.length > 45) return true;
    if (norm === "99" || norm === "99+" || norm.startsWith("chat")) return true;
    return FORBIDDEN_SHOP_NAMES.some(f => norm === f || norm.includes(f));
  }

  function extractShopNameFromDOM() {
    try {
      const ctx = getShopContext();
      if (ctx?.shopId && KNOWN_SHOP_NAMES[ctx.shopId]) {
        return KNOWN_SHOP_NAMES[ctx.shopId];
      }

      // 0. Quét avatar user/shop ở góc trên bên phải header (như "Hannah-Seyo Việt Nam")
      const topAvatars = Array.from(document.querySelectorAll('header img, [class*="header"] img, [class*="Header"] img, div[class*="nav"] img, div[class*="Nav"] img')).filter(img => {
        const rect = img.getBoundingClientRect();
        return rect.top <= 80 && rect.right >= window.innerWidth * 0.65 && rect.width <= 55 && rect.height <= 55;
      });
      for (const av of topAvatars) {
        const container = av.closest('div[class*="account"], div[class*="user"], div[class*="profile"], div[class*="shop"], div[role="button"]') || av.parentElement;
        if (container) {
          for (const node of container.querySelectorAll('span, div, p, strong')) {
            if (node.children.length === 0) {
              const txt = node.textContent?.trim();
              if (txt && !isForbiddenShopName(txt) && txt.length >= 2 && txt.length <= 40) {
                return txt;
              }
            }
          }
          const containerText = container.textContent?.trim();
          if (containerText && !isForbiddenShopName(containerText) && containerText.length <= 40) {
            return containerText;
          }
        }
      }
      for (const el of document.querySelectorAll('header span, header div, [class*="header"] span, [class*="header"] div')) {
        if (el.children.length === 0 && /Hannah-Seyo/i.test(el.textContent || '')) {
          const t = el.textContent.trim();
          if (!isForbiddenShopName(t)) return t;
        }
      }


      // 1. Quét text nodes trong dropdown user profile (như ở Ảnh 1: "Vietnam (ChamVN)")
      const allTextElements = document.querySelectorAll('div, span, p, h1, h2, h3, h4, a');
      for (const el of allTextElements) {
        const t = el.textContent?.trim();
        if (t && /Vietnam\s*\(([^)]+)\)/i.test(t)) {
          const m = t.match(/Vietnam\s*\(([^)]+)\)/i);
          if (m && m[1] && !isForbiddenShopName(m[1].trim())) return m[1].trim();
        }
      }

      // 2. Kiểm tra các selector phổ biến trong header TikTok Shop Seller Center
      const selectors = [
        '[class*="ShopInfo"] [class*="name"]',
        '[class*="shop-name"]',
        '[class*="shopName"]',
        '[class*="seller-name"]',
        '[class*="sellerName"]',
        '[class*="account-name"]',
        '[class*="accountName"]',
        '[data-testid*="shop-name"]',
        '.header-shop-name'
      ];
      for (const sel of selectors) {
        const el = document.querySelector(sel);
        const text = el?.textContent?.trim();
        if (text && !isForbiddenShopName(text) && !text.toLowerCase().includes("chọn") && !text.toLowerCase().includes("quản lý") && !text.toLowerCase().includes("tài khoản")) {
          return text;
        }
      }

      // 3. Quét khu vực góc trên bên phải header TikTok Shop (như "Hannah-Seyo Việt Nam")
      // CHÚ Ý: CHỈ quét trong header account/user/shop, TUYỆT ĐỐI KHÔNG quét [class*="nav"] vì sẽ dính tab "Nhiệm vụ đang tiến hành"
      const topHeaderEls = document.querySelectorAll('header [class*="account"] *, header [class*="user"] *, header [class*="profile"] *, [class*="Header"] [class*="user"] *');
      for (const el of topHeaderEls) {
        if (el.children.length === 0) {
          const text = el.textContent?.trim();
          if (text && !isForbiddenShopName(text) && text.length >= 3 && text.length <= 35) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 80 && rect.right >= window.innerWidth * 0.65) {
              return text;
            }
          }
        }
      }
    } catch {}
    return "";
  }

  // Tự động gọi API TikTok lấy cả ID và Tên shop chuẩn 100%
  async function fetchShopInfoFromTikTokAPI() {
    try {
      const ctx = getShopContext();
      if (ctx?.shopId && KNOWN_SHOP_NAMES[ctx.shopId]) {
        const sName = KNOWN_SHOP_NAMES[ctx.shopId];
        await safeStorageSet({ kocvip_shop_name: sName, kocvip_last_shop_id: ctx.shopId });
        return { shopId: ctx.shopId, shopName: sName };
      }

      // 1. Thử gọi API info_v2 (chân lý cao nhất, trả về shop_id số và shop_name)
      try {
        const resInfo = await executeInPage({
          method: "GET",
          path: "/api/v1/affiliate/account/info_v2",
          noShopInject: true,
          noLog: true,
        });
        const d = resInfo?.body?.data || resInfo?.data || {};
        const sId = String(d.shop?.shop_id || d.shop?.shopId || d.global_seller?.global_seller_id || d.account?.account_id || "").trim();
        const sName = String(d.shop?.shop_name || d.shop?.shopName || d.global_seller?.global_seller_name || "").trim();
        if (sId && /^\d+$/.test(sId)) {
          if (sName && !isForbiddenShopName(sName)) {
            await safeStorageSet({ kocvip_shop_name: sName, kocvip_last_shop_id: sId });
          }
          return { shopId: sId, shopName: isForbiddenShopName(sName) ? "" : sName };
        }
      } catch {}

      // 2. Thử gọi all_sellers/get
      const res = await executeInPage({
        method: "GET",
        path: "/api/v1/affiliate/account/all_sellers/get",
        noShopInject: true,
        noLog: true,
      });
      const { shopId: currentShopId } = getShopContext();
      if (res?.body?.data?.sellers_data) {
        const sellers = res.body.data.sellers_data;
        // Ưu tiên tìm đúng seller / shop khớp với shopId trên URL hiện tại
        if (currentShopId && /^\d+$/.test(currentShopId)) {
          for (const [sId, sellerObj] of Object.entries(sellers)) {
            const matchedShop = (sellerObj?.shops || []).find(sh => String(sh?.shop_id || "") === String(currentShopId));
            if (matchedShop?.shop_name) {
              const sName = matchedShop.shop_name.trim();
              if (!isForbiddenShopName(sName)) {
                await safeStorageSet({ kocvip_shop_name: sName, kocvip_last_shop_id: currentShopId });
                return { shopId: currentShopId, shopName: sName };
              }
            }
          }
        }
        // Nếu không có shopId hoặc chưa khớp, lấy seller đầu tiên
        for (const [sId, sellerObj] of Object.entries(sellers)) {
          const shopObj = sellerObj?.shops?.[0];
          const matchedId = String(shopObj?.shop_id || sId || sellerObj?.seller_id || "").trim();
          const shopName = String(shopObj?.shop_name || sellerObj?.global_seller?.global_seller_name || "").trim();
          if (matchedId && /^\d+$/.test(matchedId) && !isForbiddenShopName(shopName)) {
            await safeStorageSet({ kocvip_shop_name: shopName, kocvip_last_shop_id: matchedId });
            return { shopId: matchedId, shopName };
          }
        }
      }
    } catch {}
    return { shopId: "", shopName: "" };
  }

  // Tự động nhận diện và đồng bộ shop chuẩn duy nhất (CHỈ dùng Shop ID số chuẩn, KHÔNG tạo shop rác)
  setTimeout(async () => {
    let sName = "";
    let sId = "";

    // 1. Thử lấy ID từ context URL/cookie
    const ctx = getShopContext();
    if (ctx.shopId && /^\d+$/.test(ctx.shopId)) {
      sId = ctx.shopId;
    }

    // 2. Thử gọi API chính thức TikTok để lấy ID & Tên chuẩn
    const apiInfo = await fetchShopInfoFromTikTokAPI();
    if (apiInfo.shopId && /^\d+$/.test(apiInfo.shopId)) {
      sId = apiInfo.shopId;
    }
    if (apiInfo.shopName && !isForbiddenShopName(apiInfo.shopName)) {
      sName = apiInfo.shopName;
    }

    // 3. Nếu chưa có tên, lấy từ DOM
    if (!sName) {
      const domName = extractShopNameFromDOM();
      if (domName && !isForbiddenShopName(domName)) {
        sName = domName;
      }
    }

    // 4. Nếu chưa có ID, lấy từ bộ nhớ an toàn (cache trước đó)
    if (!sId) {
      const stored = await safeStorageGet(["kocvip_last_shop_id"]);
      if (stored?.kocvip_last_shop_id && /^\d+$/.test(stored.kocvip_last_shop_id)) {
        sId = stored.kocvip_last_shop_id;
      }
    }

    // NGUYÊN TẮC: CHỈ đồng bộ khi có Shop ID số chuẩn (^\d+$) từ TikTok và tên hợp lệ!
    // TUYỆT ĐỐI KHÔNG tự tạo shop_id dạng slug từ tên shop để tránh bị nhân bản thành 3 shop trùng lặp.
    if (sId && /^\d+$/.test(sId) && !isForbiddenShopName(sName)) {
      if (sName) await safeStorageSet({ kocvip_shop_name: sName, kocvip_last_shop_id: sId });
      try {
        callBackendServer("/api/v1/invitations/sync-run", {
          shop_id: sId,
          shop_name: sName || undefined,
          items: [],
        });
      } catch {}
    }
  }, 1500);

  let lastShopApiFetchTime = 0;
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message?.type === "KOCVIP_GET_DOM_SHOP_NAME") {
      (async () => {
        let sName = extractShopNameFromDOM();
        if (!sName) {
          const stored = await safeStorageGet(["kocvip_shop_name"]);
          if (stored?.kocvip_shop_name && stored.kocvip_shop_name !== "Sốp") {
            sName = stored.kocvip_shop_name;
          }
        }
        if (!sName && (Date.now() - lastShopApiFetchTime > 300000)) {
          lastShopApiFetchTime = Date.now();
          sName = await fetchShopInfoFromTikTokAPI();
        }
        sendResponse({ success: true, shopName: sName });
      })();
      return true;
    }

    if (message?.type === "KOCVIP_SCAN_MAX_GROUP_SEQ") {
      (async () => {
        try {
          const { shopId, region } = getShopContext();
          const targetPrefix = String(message?.payload?.prefix || "").toLowerCase().trim();
          let globalMaxSeq = 0;
          let prefixMaxSeq = 0;

          function extractSeqNumberFromName(name) {
            if (!name) return 0;
            const clean = String(name).trim();
            const lower = clean.toLowerCase();

            // QUY TẮC: Lấy STT khi nhóm có chứa chữ ký nhận diện của tool hoặc tiền tố chiến dịch
            const hasSignature = lower.includes("x nhatminh") || 
                                 lower.includes("x nm") || 
                                 lower.includes("x nm_") || 
                                 lower.includes("x nm/") ||
                                 lower.includes("nhatminh") ||
                                 /\s+x\s+/.test(lower) ||
                                 (targetPrefix && lower.includes(targetPrefix));

            // 1. Khớp hậu tố số có gạch nối/gạch dưới/khoảng trắng: _007, -007, 007, _006_a1, _001a, ...
            const m1 = clean.match(/[-_ ](?:a|n)?(\d{1,4})(?:[-_a-z]\d*)?$/i);
            if (m1 && m1[1]) {
              const val = parseInt(m1[1], 10);
              if (val > 0 && val <= 5000) {
                if (hasSignature || clean.includes("_")) return val;
              }
            }
            
            // 2. Khớp cụm 2-4 chữ số ở cuối:
            const m2 = clean.match(/_(\d{2,4})(?:[-_a-z]\d*)?$/i);
            if (m2 && m2[1]) {
              const val = parseInt(m2[1], 10);
              if (val > 0 && val <= 5000) return val;
            }

            return 0;
          }

          // Quét toàn bộ các trạng thái hợp lệ của TikTok: 1 (Đang diễn ra), 2 (Sắp hết hạn), 3 (Sắp kết thúc), 4 (Đã hoàn tất)
          const statusesToScan = [1, 2, 3, 4];
          const scannedGroupIds = new Set();

          for (const status of statusesToScan) {
            for (let page = 1; page <= 3; page++) {
              try {
                const res = await executeInPage({
                  method: "POST",
                  path: "/api/v1/oec/affiliate/seller/invitation_group/search",
                  shopId,
                  shopRegion: region,
                  noLog: true,
                  body: {
                    cur_page: page,
                    page: page,
                    invitation_group_status: status,
                    page_size: 50,
                    search_params: { search_group_type: [4, 1, 5, 3, 2], filter_accept_status: 3, query_items: [] }
                  },
                });
                const data = res?.body?.data || {};
                const list = data.invitation_group_list || data.invitation_list || data.invitations || data.list || data.groups || [];
                if (!Array.isArray(list) || list.length === 0) break;

                for (const group of list) {
                  const gId = group.id || group.invitation_group_id || group.group_id;
                  if (gId && scannedGroupIds.has(gId)) continue;
                  if (gId) scannedGroupIds.add(gId);

                  const name = String(group.name || group.invitation_group?.name || "").trim();
                  const num = extractSeqNumberFromName(name);
                  if (num > 0) {
                    if (num > globalMaxSeq) globalMaxSeq = num;
                    if (targetPrefix && name.toLowerCase().includes(targetPrefix)) {
                      if (num > prefixMaxSeq) prefixMaxSeq = num;
                    }
                  }
                }
                if (data.has_more === false || list.length < 50) break;
              } catch (eScan) {
                break;
              }
            }
          }

          sendResponse({ success: true, maxSeq: globalMaxSeq, globalMaxSeq, prefixMaxSeq });
        } catch (err) {
          sendResponse({ success: false, maxSeq: 0, globalMaxSeq: 0, prefixMaxSeq: 0, error: String(err?.message || err) });
        }
      })();
      return true;
    }
  });

  function ensurePageExecutorInjected() {
    try {
      if (document.getElementById("kocvip-page-executor-script")) return;
      const script = document.createElement("script");
      script.id = "kocvip-page-executor-script";
      script.src = safeGetURL("koc-vip/src/content/page-executor.js");
      (document.head || document.documentElement).appendChild(script);
    } catch {}
  }

  async function executeInPage(request) {
    ensurePageExecutorInjected();
    const requestId = crypto.randomUUID();
    const context = getShopContext();
    return new Promise((resolve, reject) => {
      const timerWarning = setTimeout(() => {
        if (!request.noLog && currentActiveRun && !currentActiveRun.completed) {
          emitLog(`[KOCVIP API] Đang chờ máy chủ TikTok phản hồi (${request.path})...`);
        }
      }, 8000);

      const timeout = setTimeout(() => {
        clearTimeout(timerWarning);
        window.removeEventListener("message", onMessage);
        reject(new Error("TikTok API không phản hồi sau 60s (mạng chậm hoặc phiên TikTok đang bị tạm nghẽn)"));
      }, 60000);

      function onMessage(event) {
        if (event.source !== window || event.origin !== window.location.origin) return;
        const message = event.data;
        if (!message || message.source !== RESULT_SOURCE || message.requestId !== requestId || message.bridgeNonce !== BRIDGE_NONCE) return;
        clearTimeout(timeout);
        clearTimeout(timerWarning);
        window.removeEventListener("message", onMessage);

        if (message.body?.sessionExpired) {
          const sessionError = new Error(message.body.message || "Phiên TikTok Affiliate đã hết hạn");
          sessionError.code = "LOCAL_INVITE_SESSION_EXPIRED";
          reject(sessionError);
          return;
        }
        if (!message.ok && !message.body) reject(new Error(message.error || "TikTok request failed"));
        else resolve(message);
      }

      window.addEventListener("message", onMessage);
      window.postMessage({
        source: REQUEST_SOURCE,
        replySource: RESULT_SOURCE,
        type: "execute",
        requestId,
        bridgeNonce: BRIDGE_NONCE,
        request: {
          ...request,
          shopId: request.shopId || context.shopId,
          shopRegion: request.shopRegion || request.region || context.region,
        },
      }, window.location.origin);
    });
  }

  function endTimeMillis(expiresAt) {
    if (!expiresAt) {
      const d = new Date();
      d.setFullYear(d.getFullYear() + 1);
      d.setHours(23, 59, 59, 999);
      return String(d.getTime());
    }
    const raw = String(expiresAt).trim();
    const matchDmy = raw.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);
    if (matchDmy) {
      const d = String(matchDmy[1]).padStart(2, "0");
      const m = String(matchDmy[2]).padStart(2, "0");
      const y = matchDmy[3];
      const date = new Date(`${y}-${m}-${d}T23:59:59.000+07:00`);
      if (Number.isFinite(date.getTime())) return String(date.getTime());
    }
    const matchYmd = raw.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
    if (matchYmd) {
      const y = matchYmd[1];
      const m = String(matchYmd[2]).padStart(2, "0");
      const d = String(matchYmd[3]).padStart(2, "0");
      const date = new Date(`${y}-${m}-${d}T23:59:59.000+07:00`);
      if (Number.isFinite(date.getTime())) return String(date.getTime());
    }
    const parsed = Date.parse(raw);
    if (Number.isFinite(parsed) && parsed > 0) {
      const d = new Date(parsed);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      const date = new Date(`${y}-${m}-${day}T23:59:59.000+07:00`);
      if (Number.isFinite(date.getTime())) return String(date.getTime());
    }
    return String(Date.now() + 30 * 86400000);
  }

  // DÁN NGUYÊN VĂN recipientPayload()
  function recipientPayload(recipient) {
    const creatorOecId = String(recipient.creatorOecId || "").trim();
    return {
      base_info: {
        creator_id: "",
        nick_name: "",
        creator_oec_id: creatorOecId,
      },
    };
  }

  function formatFriendlyError(code, rawMsg) {
    const msg = String(rawMsg || "").toLowerCase();
    if (code === 16024016 || msg.includes("linked with a shop account")) {
      return "KOC liên kết Shop khác (Code 16024016)";
    }
    if (code === 16024034 || code === 16024035 || msg.includes("reach the upper limit") || msg.includes("quota")) {
      return "Chạm trần tạo nhóm ngày của TikTok";
    }
    if (code === 16024002 || msg.includes("duplicate") || msg.includes("already exist")) {
      return "Trùng tên nhóm lời mời (Code 16024002)";
    }
    if (code === 98001004 || msg.includes("invalid param") || msg.includes("verify your input")) {
      return "KOC chặn lời mời / giới hạn tiếp thị (Code 98001004)";
    }
    if (code === 50001702 || msg.includes("unavailable creator or product")) {
      return "KOC hoặc sản phẩm không khả dụng (Code 50001702)";
    }
    return rawMsg ? String(rawMsg).replace(/^HTTP\s+\d+,\s*Code\s+\d+:\s*/i, "") : `Lỗi TikTok (Code ${code})`;
  }

  // Tự động nhận diện danh sách ID KOC bị lỗi liên kết Shop (Mã 16024016) từ response của TikTok
  function extractBadCreatorsFromResponse(res) {
    const data = res?.body?.data || {};
    const msg = String(res?.body?.message || "");
    const badIds = new Set();
    if (data?.creator_id) badIds.add(String(data.creator_id).trim());
    if (data?.creator_oec_id) badIds.add(String(data.creator_oec_id).trim());
    const listFields = ["failed_creators", "failed_creator_list", "failed_creator_ids", "creator_id_list", "invalid_creators", "creators"];
    for (const f of listFields) {
      if (Array.isArray(data[f])) {
        for (const item of data[f]) {
          if (typeof item === "string" || typeof item === "number") badIds.add(String(item).trim());
          else if (item?.creator_oec_id) badIds.add(String(item.creator_oec_id).trim());
          else if (item?.creator_id) badIds.add(String(item.creator_id).trim());
          else if (item?.base_info?.creator_oec_id) badIds.add(String(item.base_info.creator_oec_id).trim());
        }
      }
    }
    const matches = msg.match(/\b\d{16,21}\b/g);
    if (matches) {
      matches.forEach(m => badIds.add(m));
    }
    return Array.from(badIds).filter(Boolean);
  }

  function extractBadCreatorFromResponse(res) {
    const list = extractBadCreatorsFromResponse(res);
    return list.length ? list[0] : null;
  }

  // Chuẩn hóa tên nhóm an toàn cho TikTok API (giữ dấu tiếng Việt, loại bỏ ký tự đặc biệt, giới hạn tối đa 30 ký tự)
  function sanitizeInvitationName(rawName) {
    let name = String(rawName || "").trim();
    // Thay thế các ký tự đặc biệt không an toàn gây lỗi
    name = name.replace(/[/\\:*?"<>|~`!@#$%^&=+{}\[\];]/g, "-");
    name = name.replace(/\s+/g, " ");
    name = name.replace(/[-_]{2,}/g, "_");
    name = name.trim();
    if (!name) {
      name = `KOC_${Date.now().toString(36)}`;
    }
    // TikTok giới hạn độ dài Tên lời mời tối đa chính xác 30 ký tự (0/30)
    if (name.length > 30) {
      name = name.slice(0, 30).trim();
    }
    return name;
  }

  // Tên nhóm chuẩn hóa: [Tên Shop / Tiêu đề]_[Số thứ tự] (VD: ChạmVN x nhatminh_001)
  function tenNhomTheoLan(groupName, soNhom) {
    let ten = String(groupName || "").trim();
    ten = ten.replace(/[/\\:*?"<>|~`!@#$%^&=+{}\[\];]/g, "-").replace(/\s+/g, " ").replace(/[-_]{2,}/g, "_");

    // Bảo vệ nguyên vẹn đuôi STT _001, _043 nếu tổng độ dài tên vượt quá 30 ký tự
    const khopDuoiStt = ten.match(/^(.*?)(_(\d{2}[-_]\d{2}_)?\d{2,4})$/);
    if (khopDuoiStt) {
      const suffix = khopDuoiStt[2];
      const maxHead = Math.max(3, 30 - suffix.length);
      const head = khopDuoiStt[1].slice(0, maxHead).trim();
      return sanitizeInvitationName(`${head}${suffix}`);
    }

    const lan = Math.max(1, Number(soNhom || 1));
    const padStr = String(lan).padStart(3, "0");
    const duoiThem = `_${padStr}`;
    const maxHead = Math.max(3, 30 - duoiThem.length);
    const head = ten.slice(0, maxHead).trim();
    return sanitizeInvitationName(`${head}${duoiThem}`);
  }

  // DỰNG BODY CREATE KHỚP 100% HAR ENTRY 137 (TUYỆT ĐỐI KHÔNG CÓ has_flash_sale)
  function buildCreateBody(draft, recipients, groupName) {
    const contacts = [];
    if (draft.zalo) {
      contacts.push({
        title: "",
        field: 42,
        value: String(draft.zalo).replace(/\D/g, "").replace(/^84/, "").replace(/^0/, ""),
        country_code: "VN#84",
      });
    }
    if (draft.facebook) contacts.push({ title: "Facebook", field: 41, value: draft.facebook, country_code: "" });

    // Chuẩn hóa placeholder thành {{user_name}} theo đúng HAR
    const rawMsg = draft.message || "";
    const message = rawMsg
      .replace(/\{\{\s*creators?_?username\s*\}\}/gi, "{{user_name}}")
      .replace(/\{\{\s*creators?\s+username\s*\}\}/gi, "{{user_name}}");

    const finalGroupName = sanitizeInvitationName(groupName || draft.title || "KOCVIP");

    return {
      invitation_group: {
        name: finalGroupName,
        message,
        contacts_info: contacts,
        group_type: 1,
        free_sample_rule: {
          has_free_sample: !!draft.sampleEnabled,
          is_free_sample_auto_review: !!draft.sampleEnabled && draft.sampleApprovalMode === "auto",
          sample_setting_type: draft.sampleEnabled ? (draft.sampleApprovalMode === "auto" ? 2 : 1) : 0,
        },
        end_time: endTimeMillis(draft.expiresAt),
        product_list: (draft.products || [])
          .filter(product => Boolean(product.productId || product.product_id))
          .slice(0, 100)
          .map(product => {
            let comm = Number(product.target_commission || product.commissionBps || 0);
            if (!comm && (product.commissionRate || draft.commission)) {
              comm = Math.round(Number(product.commissionRate || draft.commission) * 100);
            }
            if (!comm) comm = 800;

            let adsComm = Number(product.target_ads_commission || product.adsCommissionBps || 0);
            if (!adsComm && draft.adsCommission) {
              adsComm = Math.round(Number(draft.adsCommission) * 100);
            }
            if (!adsComm && adsComm !== 0) adsComm = 200;

            return {
              product_id: String(product.productId || product.product_id || "").trim(),
              target_commission: comm,
              target_ads_commission: adsComm,
            };
          }),
        creator_id_list: recipients
          .map(recipientPayload)
          .filter(item => Boolean(item?.base_info?.creator_oec_id || item?.base_info?.creator_id)),
        delivery_requirements: {
          content_option: draft.contentPreference === "live" ? 2 : draft.contentPreference === "video" ? 1 : (draft.contentOption ?? 1),
        },
      },
    };
  }

  function buildCreatorsAddBody(groupId, recipients) {
    return {
      group_id: String(groupId || ""),
      creator_ids: (recipients || [])
        .map(recipient => String(recipient.creatorOecId || recipient.creatorId || "").trim())
        .filter(id => /^\d{8,}$/.test(id)),
    };
  }

  // Tìm các nhóm lời mời cũ còn slot trống (< 50 KOC) và khớp sản phẩm
  async function timNhomCuKhopSanPham(manifest, shopId, region, callTikTok, controller) {
    const selectedProducts = manifest.draft?.products || [];
    if (!selectedProducts.length) return [];

    const targetProductIds = new Set(selectedProducts.map(p => String(p.productId || p.id || "").trim()).filter(Boolean));
    const capNhatHoaHong = Boolean(manifest.draft?.chienLuocCapNhatHoaHong);

    try {
      emitLog(`[KOCVIP TIẾT KIỆM TRẦN] Đang quét các nhóm lời mời cũ của Shop để tìm đợt còn chỗ trống (< 50 KOC)...`);
      const searchRes = await callTikTok({
        method: "POST",
        path: "/api/v1/oec/affiliate/seller/invitation_group/search",
        shopId,
        shopRegion: region,
        body: {
          cur_page: 1,
          page: 1,
          page_size: 50,
          search_params: { search_group_type: [4, 1, 5, 3, 2] },
          invitation_group_status: 1,
        },
      }, 2, true);

      const searchCode = Number(searchRes?.body?.code ?? (searchRes?.httpStatus === 200 ? 0 : searchRes?.httpStatus ?? -1));
      if (!searchRes?.ok || searchCode !== 0) {
        emitLog(`[KOCVIP TIẾT KIỆM TRẦN] Không đọc được danh sách nhóm cũ (Code ${searchCode}): ${searchRes?.body?.message || "Lỗi mạng"}`);
        return [];
      }

      const data = searchRes?.body?.data || {};
      const groups = data.invitation_group_list || data.invitation_list || data.invitations || data.list || data.groups || [];
      if (!Array.isArray(groups) || !groups.length) {
        emitLog(`[KOCVIP TIẾT KIỆM TRẦN] Không tìm thấy nhóm lời mời đang hoạt động nào.`);
        return [];
      }

      const nhomPhuHop = [];
      const now = Date.now();

      for (const g of groups) {
        const gid = String(g.id || g.invitation_group_id || g.invitation_id || "").trim();
        if (!gid) continue;

        // Bỏ qua nhóm đã hết hạn
        const endTime = Number(g.end_time || g.expire_time || 0) * 1000;
        if (endTime > 0 && endTime <= now) continue;

        // Số lượng creator hiện tại (tối đa 50)
        const count = Number(g.creator_count || g.creator_cnt || g.creator_num || (g.creator_id_list?.length) || 0);
        if (count >= 50) continue;
        const choTrong = 50 - count;

        // Kiểm tra khớp sản phẩm: nhóm cũ phải chứa đủ các sản phẩm của đợt này
        const groupProducts = g.product_list || g.products || [];
        const groupProductMap = new Map();
        for (const gp of groupProducts) {
          const pid = String(gp.product_id || gp.productId || gp.id || "").trim();
          if (pid) groupProductMap.set(pid, gp);
        }

        let khopSanPham = true;
        for (const pid of targetProductIds) {
          if (!groupProductMap.has(pid)) {
            khopSanPham = false;
            break;
          }
        }
        if (!khopSanPham) continue;

        // Nếu không cho phép cập nhật hoa hồng, tỷ lệ hoa hồng phải khớp
        if (!capNhatHoaHong) {
          let khopHoaHong = true;
          for (const sp of selectedProducts) {
            const pid = String(sp.productId || sp.id || "").trim();
            const gp = groupProductMap.get(pid);
            if (gp) {
              const targetComm = Number(sp.target_commission || 0);
              const groupComm = Number(gp.commission_rate || gp.commissionRate || gp.target_commission || 0);
              if (targetComm > 0 && groupComm > 0 && targetComm !== groupComm) {
                khopHoaHong = false;
                break;
              }
            }
          }
          if (!khopHoaHong) continue;
        }

        nhomPhuHop.push({
          id: gid,
          name: g.name || `Nhóm_${gid}`,
          creatorCount: count,
          choTrong,
          endTime,
        });
      }

      nhomPhuHop.sort((a, b) => b.choTrong - a.choTrong);
      emitLog(`[KOCVIP TIẾT KIỆM TRẦN] Tìm thấy ${nhomPhuHop.length} nhóm cũ khớp sản phẩm còn chỗ trống (Tổng ${nhomPhuHop.reduce((acc, x) => acc + x.choTrong, 0)} slots trống).`);
      return nhomPhuHop;
    } catch (err) {
      emitLog(`[KOCVIP TIẾT KIỆM TRẦN] Lỗi khi tìm nhóm cũ: ${err.message}`, true);
      return [];
    }
  }

  // Thêm KOC vào nhóm cũ còn chỗ bằng API creators_add
  async function nhetKocVaoNhomCu(nhom, kocs, manifest, shopId, region, callTikTok, controller) {
    if (!nhom?.id || !kocs?.length) return { success: false, addedCount: 0 };

    emitLog(`[KOCVIP TIẾT KIỆM TRẦN] Đang nhét ${kocs.length} KOC vào nhóm cũ "${nhom.name}" (ID: ${nhom.id}, còn ${nhom.choTrong} chỗ)...`);
    const addBody = buildCreatorsAddBody(nhom.id, kocs);

    const res = await callTikTok({
      method: "POST",
      path: "/api/v1/oec/affiliate/seller/invitation_group/creators_add",
      shopId,
      shopRegion: region,
      body: addBody,
    });

    const code = Number(res?.body?.code ?? (res?.httpStatus === 200 ? 0 : res?.httpStatus ?? -1));
    const status = res?.httpStatus || res?.status || (res?.ok ? 200 : 400);

    if (code === 0 || (res?.ok && code === 0)) {
      const data = res?.body?.data || {};
      const successCnt = Number(data.success_cnt ?? kocs.length);
      emitLog(`[KOCVIP TIẾT KIỆM TRẦN] ✅ Nhét thành công ${successCnt} KOC vào nhóm cũ "${nhom.name}" (KHÔNG tốn quota 200 nhóm/ngày)!`);
      nhom.choTrong = Math.max(0, nhom.choTrong - successCnt);
      return { success: true, addedCount: successCnt };
    }

    const errMsg = String(res?.body?.message || res?.error || "");
    if (code === 98001004 || errMsg.toLowerCase().includes("exceed max creator") || res?.body?.nhomDay) {
      emitLog(`[KOCVIP TIẾT KIỆM TRẦN] Nhóm "${nhom.name}" đã đầy trên TikTok. Đóng slot nhóm này.`);
      nhom.choTrong = 0;
      return { success: false, groupFull: true, addedCount: 0 };
    }

    emitLog(`[KOCVIP TIẾT KIỆM TRẦN] creators_add vào nhóm "${nhom.name}" thất bại (HTTP ${status}, Code ${code}): ${errMsg}`, true);
    return { success: false, addedCount: 0, error: errMsg };
  }

  // DỰNG BODY CONFLICT_CHECK KHỚP 100% HAR ENTRY 126 & 135
  function buildConflictCheckBody(draft, recipients) {
    return {
      invitation: {
        product_list: (draft.products || [])
          .filter(product => Boolean(product.productId || product.product_id))
          .slice(0, 100)
          .map(product => {
            let comm = Number(product.target_commission || product.commissionBps || 0);
            if (!comm && (product.commissionRate || draft.commission)) {
              comm = Math.round(Number(product.commissionRate || draft.commission) * 100);
            }
            if (!comm) comm = 800;

            let adsComm = Number(product.target_ads_commission || product.adsCommissionBps || 0);
            if (!adsComm && draft.adsCommission) {
              adsComm = Math.round(Number(draft.adsCommission) * 100);
            }
            if (!adsComm && adsComm !== 0) adsComm = 200;

            return {
              product_id: String(product.productId || product.product_id || "").trim(),
              target_commission: comm,
              target_ads_commission: adsComm,
            };
          }),
        creator_id_list: recipients
          .map(recipientPayload)
          .filter(item => Boolean(item?.base_info?.creator_oec_id || item?.base_info?.creator_id)),
        group_type: 1,
      },
    };
  }

  // DÁN NGUYÊN VĂN buildCreatorsAddBody()
  function buildCreatorsAddBody(groupId, recipients) {
    return {
      group_id: String(groupId || ""),
      creator_ids: recipients
        .map(recipient => String(recipient.creatorOecId || recipient.creatorId || "").trim())
        .filter(Boolean),
    };
  }

  // DÁN NGUYÊN VĂN invitationEligibilityFingerprint()
  function invitationEligibilityFingerprint(draft, shopId, region) {
    const normalized = {
      version: 1,
      shopId: String(shopId || ""),
      region: String(region || "VN").toUpperCase(),
      groupType: 1,
      hasFlashSale: false,
      freeSampleRule: {
        hasFreeSample: !!draft?.sampleEnabled,
        autoReview: !!draft?.sampleEnabled && draft?.sampleApprovalMode === "auto",
        settingType: draft?.sampleEnabled ? (draft?.sampleApprovalMode === "auto" ? 2 : 1) : 0,
      },
      contentOption: draft?.contentPreference === "live" ? 2 : draft?.contentPreference === "video" ? 1 : 0,
      expiresAt: String(draft?.expiresAt || ""),
      message: String(draft?.message || ""),
      products: (draft?.products || []).map(product => ({
        productId: String(product?.productId || ""),
        commissionBps: Number(product?.commissionBps ?? draft?.commissionBps ?? 0),
        adsCommissionBps: Number(product?.adsCommissionBps ?? draft?.adsCommissionBps ?? 0),
      })),
    };
    const input = JSON.stringify(normalized);
    let hash = 2166136261;
    for (let i = 0; i < input.length; i += 1) {
      hash ^= input.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return `eligibility-v1-${(hash >>> 0).toString(16).padStart(8, "0")}`;
  }

  function isTikTokSuccess(res) {
    const code = Number(res?.body?.code ?? -1);
    return res?.ok && (code === 0 || code === 200);
  }

  function recipientStatusPatch(item, status, reason = "") {
    return {
      ...item,
      status,
      reason: reason || item.reason || "",
      updatedAt: new Date().toISOString(),
    };
  }

  function isOecIdValid(id) {
    const s = String(id || "").trim();
    return /^\d{8,25}$/.test(s) && !s.endsWith("00000000");
  }

  function extractGroupId(res) {
    if (!res) return "";
    const d = res.body?.data;
    const b = res.body;
    if (typeof d === "string" || typeof d === "number") return String(d);
    if (d?.invitation?.id) return String(d.invitation.id);
    if (d?.invitation_group?.id) return String(d.invitation_group.id);
    if (d?.invitation_group?.group_id) return String(d.invitation_group.group_id);
    if (d?.invitation_group?.invitation_group_id) return String(d.invitation_group.invitation_group_id);
    if (d?.invitation_group_id) return String(d.invitation_group_id);
    if (d?.group_id) return String(d.group_id);
    if (d?.invitation_id) return String(d.invitation_id);
    if (d?.id) return String(d.id);
    if (d?.invitation_groups?.[0]?.id) return String(d.invitation_groups[0].id);
    if (d?.invitation_groups?.[0]?.invitation_group_id) return String(d.invitation_groups[0].invitation_group_id);
    if (d?.invitation_list?.[0]?.id) return String(d.invitation_list[0].id);
    if (d?.invitations?.[0]?.id) return String(d.invitations[0].id);
    if (d?.group?.id) return String(d.group.id);
    if (b?.invitation?.id) return String(b.invitation.id);
    if (b?.invitation_group_id) return String(b.invitation_group_id);
    if (b?.group_id) return String(b.group_id);
    if (b?.id) return String(b.id);
    if (typeof d === "object" && d !== null) {
      for (const [k, v] of Object.entries(d)) {
        if ((k.includes("id") || k.includes("group")) && (typeof v === "string" || typeof v === "number") && String(v).length >= 5) {
          return String(v);
        }
      }
    }
    return "";
  }

  // Khử trùng lặp và tạo group_pair chuẩn TikTok để gỡ KOC trùng
  function capGoTrung(body, batch) {
    const data = body?.data || {};
    const trongLo = new Set();
    for (const r of batch || []) {
      if (r.creatorOecId) trongLo.add(String(r.creatorOecId));
      if (r.creatorId) trongLo.add(String(r.creatorId));
    }
    const daCo = new Set();
    const cap = [];
    for (const nhom of (data.conflict_list || [])) {
      const groupId = String(nhom?.invitation_group_id || nhom?.id || nhom?.invitation_group?.id || "");
      if (!groupId) continue;
      for (const item of (nhom?.creator_id_list || [])) {
        const cid = String(item?.base_info?.creator_oec_id || item?.creator_oec_id || item?.creator_id || (typeof item === "string" ? item : ""));
        if (!cid || !trongLo.has(cid)) continue;
        const khoa = `${cid}|${groupId}`;
        if (daCo.has(khoa)) continue;
        daCo.add(khoa);
        cap.push({ creator_id: cid, invitation_group_id: groupId });
      }
    }
    return cap;
  }

  let isQuetTrungCancelled = false;

  // QUÉT TRÙNG ĐỘC LẬP SIÊU TỐC CHUẨN STONK (~350-400ms/lô 50 KOC)
  // Ưu tiên quét ngay các KOC đã có OEC ID -> 2 ô lớn [KOC SẠCH] & [BỊ TRÙNG] nhảy số từ giây thứ 1!
  // Đồng thời tự động tra cứu ID và gối đầu kiểm trùng cho các KOC còn lại
  async function quetTrungDocLap(payload, baoTienDo) {
    isQuetTrungCancelled = false;
    const shopId = String(payload.shopId || getShopContext().shopId || "");
    const region = String(payload.region || getShopContext().region || "VN").toUpperCase();
    const draft = payload.draft || {};
    const ds = Array.isArray(payload.creators) ? payload.creators : [];
    const coLo = Math.min(50, Math.max(1, Number(payload.batchSize || 50)));
    if (!shopId || !ds.length) return { tong: 0, trung: 0, sach: 0, chiTiet: [] };

    // 1. Phục hồi / tra cứu OEC ID từ IndexedDB
    const handleToOecCache = new Map();
    try {
      const cached = await localDb("getCachedKocs");
      if (Array.isArray(cached)) {
        for (const item of cached) {
          const h = String(item.handle || "").replace(/^@/, "").toLowerCase().trim();
          const oec = String(item.creatorOecId || item.oec_id || "").trim();
          if (h && isOecIdValid(oec)) handleToOecCache.set(h, oec);
        }
      }
    } catch (_) {}

    // Gán OEC ID cho KOC nào đã có trong cache
    for (const r of ds) {
      if (!isOecIdValid(r.creatorOecId)) {
        const h = String(r.handle || "").replace(/^@/, "").toLowerCase().trim();
        if (handleToOecCache.has(h)) r.creatorOecId = handleToOecCache.get(h);
      }
    }

    const chiTiet = [];
    const idTrung = new Set();
    const idDaCheckThanhCong = new Set();
    const idChuaXacDinh = new Set();
    let daQuet = 0;
    const tongSo = ds.length;
    const tongLo = Math.ceil(tongSo / coLo);

    // Phát tín hiệu khởi động ngay cho UI
    baoTienDo?.({
      daQuet: 0,
      tong: tongSo,
      trung: 0,
      sach: 0,
      chuaXacDinh: 0,
      trangThai: "dang-quet",
      loHienTai: 0,
      tongLo,
    });

    // Helper gọi conflict_check cho 1 lô (tối đa 50 KOC) và cập nhật số liệu ngay lập tức
    async function checkConflictBatch(loHopLe, loGoc) {
      if (isQuetTrungCancelled) return;
      if (!loHopLe.length) {
        daQuet += loGoc.length;
        for (const r of loGoc) {
          const id = String(r.creatorOecId || r.creatorId || r.handle || "").trim();
          if (id) idChuaXacDinh.add(id);
        }
        const sachHienTai = Math.max(0, idDaCheckThanhCong.size - idTrung.size);
        baoTienDo?.({
          daQuet,
          tong: tongSo,
          trung: idTrung.size,
          sach: sachHienTai,
          chuaXacDinh: idChuaXacDinh.size,
          trangThai: isQuetTrungCancelled ? "cancelled" : "dang-quet",
          loHienTai: Math.ceil(daQuet / coLo),
          tongLo,
        });
        return;
      }

      const checkBody = buildConflictCheckBody(draft, loHopLe);
      let res = null;
      for (let attempt = 0; attempt < 3; attempt++) {
        if (isQuetTrungCancelled) break;
        try {
          res = await executeInPage({
            method: "POST",
            path: "/api/v1/oec/affiliate/seller/invitation_group/conflict_check",
            body: checkBody,
            shopId,
            region,
            noLog: true,
          });
          if (res?.body?.captchaRequired) {
            baoTienDo?.({
              daQuet,
              tong: tongSo,
              trung: idTrung.size,
              sach: Math.max(0, idDaCheckThanhCong.size - idTrung.size),
              chuaXacDinh: idChuaXacDinh.size,
              trangThai: "captcha",
            });
            await sleep(3000);
            continue;
          }
          if (res?.ok || res?.body?.code === 0) break;
        } catch (eReq) {
          if (attempt < 2) await sleep(500 * (attempt + 1));
        }
      }

      const resBody = res?.body || {};
      const resCode = Number(resBody.code ?? (res?.ok ? 0 : -1));
      if (res?.ok || resCode === 0) {
        for (const r of loHopLe) {
          const cid = String(r.creatorOecId || r.creatorId || "").trim();
          if (cid) idDaCheckThanhCong.add(cid);
        }

        const data = resBody.data || {};
        for (const nhom of (data.conflict_list || [])) {
          const oldGroupId = String(nhom?.invitation_group_id || nhom?.id || "");
          const oldGroupName = String(nhom?.name || nhom?.group_name || "");
          for (const it of (nhom?.creator_id_list || [])) {
            const cid = String(it?.base_info?.creator_oec_id || it?.creator_oec_id || it?.creator_id || (typeof it === "string" ? it : ""));
            if (cid) {
              idTrung.add(cid);
              chiTiet.push({ creatorId: cid, oldGroupId, oldGroupName });
            }
          }
        }
        for (const item of (data.conflict_cids || [])) {
          if (Array.isArray(item?.cids)) {
            for (const c of item.cids) idTrung.add(String(c));
          }
        }
      } else {
        // Lỗi lô này -> đánh dấu chưa xác định
        for (const r of loGoc) {
          const cid = String(r.creatorOecId || r.creatorId || r.handle || "").trim();
          if (cid) idChuaXacDinh.add(cid);
        }
      }

      daQuet += loGoc.length;
      const sachHienTai = Math.max(0, idDaCheckThanhCong.size - idTrung.size);
      // Bắn tiến độ ngay để 2 ô lớn [KOC SẠCH] và [BỊ TRÙNG] nhảy số thời gian thực
      baoTienDo?.({
        daQuet,
        tong: tongSo,
        trung: idTrung.size,
        sach: sachHienTai,
        chuaXacDinh: idChuaXacDinh.size,
        trangThai: isQuetTrungCancelled ? "cancelled" : "dang-quet",
        loHienTai: Math.ceil(daQuet / coLo),
        tongLo,
      });

      if (!isQuetTrungCancelled) {
        await sleep(350 + Math.floor(Math.random() * 100));
      }
    }

    // =========================================================================
    // CƠ CHẾ KIỂM TRÙNG 2 TẦNG (2-TIER CONFLICT CHECK)
    // TẦNG 1: Quét Offline qua Server Backend Hub (< 15ms)
    // TẦNG 2: Chỉ gửi những KOC còn lại lên TikTok API để giảm 80-90% tải
    // =========================================================================

    // Tách 2 nhóm:
    // Nhóm 1: Đã có OEC ID hoặc Creator ID hợp lệ -> Sẵn sàng cho Kiểm trùng 2 tầng
    const nhomSanSang = ds.filter(r => isOecIdValid(r.creatorOecId) || /^\d{8,}$/.test(String(r.creatorId || "").trim()));
    // Nhóm 2: Chưa có OEC ID -> Cần tra cứu bằng import_check
    const nhomCanTraCuu = ds.filter(r => !isOecIdValid(r.creatorOecId) && !/^\d{8,}$/.test(String(r.creatorId || "").trim()));

    let nhomSanSangSauTang1 = nhomSanSang;

    // --- BƯỚC 1: KÍCH HOẠT TẦNG 1 (OFFLINE SERVER CHECK) ---
    if (nhomSanSang.length > 0 && !isQuetTrungCancelled) {
      const oecIdsCanCheck = nhomSanSang.map(r => String(r.creatorOecId || r.creatorId || "").trim()).filter(Boolean);
      const productIds = (draft.products || []).map(p => String(p.id || p.productId || p.product_id || "")).filter(Boolean);

      emitLog(`[KOCVIP 2-TIER] TẦNG 1: Đang đối soát Offline ${oecIdsCanCheck.length} KOC với Server Hub (http://localhost:8080)...`);
      const serverRes = await checkServerOfflineConflict(shopId, oecIdsCanCheck, productIds);

      if (serverRes.ok) {
        const conflictedList = serverRes.conflicted_creators || [];
        for (const item of conflictedList) {
          const cid = String(item.creator_oec_id).trim();
          idTrung.add(cid);
          idDaCheckThanhCong.add(cid);
          chiTiet.push({
            creatorId: cid,
            oldGroupId: "server_active_invitation",
            oldGroupName: `Lời mời đang hiệu lực (còn ${item.days_remaining} ngày)`,
          });
        }

        // Tăng bộ đếm daQuet cho số KOC trùng được phát hiện ngay tại Tầng 1
        daQuet += conflictedList.length;

        // Bắn tiến độ ngay lập tức để ô [BỊ TRÙNG] nhảy số trong vòng vài phần nghìn giây!
        const sachHienTai = Math.max(0, idDaCheckThanhCong.size - idTrung.size);
        baoTienDo?.({
          daQuet,
          tong: tongSo,
          trung: idTrung.size,
          sach: sachHienTai,
          chuaXacDinh: idChuaXacDinh.size,
          trangThai: isQuetTrungCancelled ? "cancelled" : "dang-quet",
          loHienTai: Math.ceil(daQuet / coLo),
          tongLo,
        });

        // Lọc sạch các KOC đã bị trùng tại Tầng 1 -> Chỉ gửi KOC sạch sang Tầng 2 TikTok
        nhomSanSangSauTang1 = nhomSanSang.filter(r => !idTrung.has(String(r.creatorOecId || r.creatorId || "").trim()));
        emitLog(`[KOCVIP 2-TIER] TẦNG 1 HOÀN TẤT (${serverRes.execution_time_ms}ms): Chặn trùng ${conflictedList.length} KOC. Chuyển ${nhomSanSangSauTang1.length} KOC sang Tầng 2 (TikTok API).`);
      } else {
        // Fallback an toàn: Server chưa bật hoặc không phản hồi -> Extension tiếp tục bình thường
        emitLog(`[KOCVIP 2-TIER FALLBACK] Không kết nối được Server Hub (${serverRes.error || "Offline"}). Tự động Fallback sang kiểm tra trực tiếp 100% qua TikTok API.`, false);
        nhomSanSangSauTang1 = nhomSanSang;
      }
    }

    // --- BƯỚC 2: KÍCH HOẠT TẦNG 2 (TIKTOK API CHECK) CHO PHẦN CÒN LẠI ---
    for (let i = 0; i < nhomSanSangSauTang1.length; i += coLo) {
      if (isQuetTrungCancelled) break;
      const lo = nhomSanSangSauTang1.slice(i, i + coLo);
      await checkConflictBatch(lo, lo);
    }

    // 2B. Với các KOC còn thiếu ID: Vừa tra cứu vừa quét trùng theo từng lô 50
    if (nhomCanTraCuu.length > 0 && !isQuetTrungCancelled) {
      const newlyResolved = [];
      const batchSize = 50;

      for (let i = 0; i < nhomCanTraCuu.length; i += batchSize) {
        if (isQuetTrungCancelled) break;
        const slice = nhomCanTraCuu.slice(i, i + batchSize);
        const handleNames = slice.map(r => String(r.handle || "").replace(/^@/, "").trim()).filter(Boolean);

        if (handleNames.length > 0) {
          try {
            const res = await executeInPage({
              method: "POST",
              path: "/api/v1/oec/affiliate/crm/creator/import_check",
              body: { handle_names: handleNames },
              shopId,
              region,
              noLog: true,
            });
            const foundList = res?.body?.data?.creators || res?.body?.creators || [];
            for (const item of foundList) {
              const base = item.base || item.creator_base || item || {};
              const h = String(base.handle_name || item.handle_name || "").replace(/^@/, "").toLowerCase().trim();
              const oec = String(base.oec_id || base.creator_oec_id || item.oec_id || item.creator_oec_id || "").trim();
              const nick = String(base.nickname || item.nickname || h).trim();
              if (h && isOecIdValid(oec)) {
                handleToOecCache.set(h, oec);
                newlyResolved.push({ handle: h, creatorOecId: oec, nickname: nick });
              }
            }
            for (const r of slice) {
              const h = String(r.handle || "").replace(/^@/, "").toLowerCase().trim();
              if (handleToOecCache.has(h)) r.creatorOecId = handleToOecCache.get(h);
            }
          } catch (eEnrich) {
            console.warn("[Quét trùng] import_check lỗi:", eEnrich);
          }
        }

        // Lọc các KOC vừa tìm được ID trong lô này để kiểm trùng ngay lập tức
        const loHopLe = slice.filter(r => isOecIdValid(r.creatorOecId) || /^\d{8,}$/.test(String(r.creatorId || "").trim()));
        await checkConflictBatch(loHopLe, slice);
      }

      if (newlyResolved.length > 0) {
        try { await localDb("saveCachedKocs", { creators: newlyResolved }); } catch (_) {}
      }
    }

    const idSach = [...idDaCheckThanhCong].filter(id => !idTrung.has(id));
    const fingerprint = invitationEligibilityFingerprint(draft, shopId, region);

    return {
      tong: ds.length,
      trung: idTrung.size,
      sach: idSach.length,
      chuaXacDinh: idChuaXacDinh.size,
      idTrung: [...idTrung],
      idSach,
      chiTiet,
      kiemSachFingerprint: fingerprint,
      creators: ds,
      cancelled: isQuetTrungCancelled,
    };
  }

  let lastCaptchaResolvedAt = 0;
  chrome.runtime.onMessage.addListener((message) => {
    if (message?.type === "KOCVIP_PROGRESS_UPDATE" && message?.payload?.status === "captcha_resolved") {
      lastCaptchaResolvedAt = Date.now();
    }
  });

  function isCaptchaPresentOnPage() {
    const selectors = [
      ".captcha-verify-container",
      "#captcha-verify-image",
      ".secsdk-captcha-drag-icon",
      "[data-testid='whirl-inner-img']",
      ".captcha_verify_container",
      ".secsdk_captcha_modal",
      ".captcha-disable-scroll",
      "[class*='captcha-verify']",
      "[id*='captcha-verify']",
      "iframe[src*='captcha']",
      "iframe[src*='verify']",
      "[data-testid*='captcha']",
      ".verify-bar-close",
    ];
    for (const sel of selectors) {
      try {
        const el = document.querySelector(sel);
        if (el && el.offsetParent !== null && (el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0)) {
          return true;
        }
      } catch {}
    }
    return false;
  }

  function playCaptchaAlertBeep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.35);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch {}
  }

  function playSoftGentleTapSound() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Âm thanh cảnh báo "Boop" chuẩn macOS: nốt trầm ấm tròn trịa (430Hz trượt nhẹ về 320Hz trong 0.085s)
      osc.type = "sine";
      osc.frequency.setValueAtTime(430, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.085);

      // Âm lượng êm ái, suy giảm nhanh không vang chói
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.095);
    } catch {}
  }

  async function waitForCaptchaResolution(controller, manifest) {
    if (controller?.cancelled) return { cancelled: true };
    emitLog("[KOC VIP] ⚠️ TikTok yêu cầu giải Captcha trên màn hình! Đang tạm dừng chờ bạn giải xong để tự động tiếp tục...", true);
    playCaptchaAlertBeep();

    const prevStatus = currentActiveRun?.status || "running";
    if (currentActiveRun) {
      currentActiveRun.status = "waiting_captcha";
      renderMiniBar();
    }

    // Tự động thu nhỏ bảng to để người dùng nhìn thấy ngay khung giải Captcha trên màn hình TikTok
    hideModal();

    try {
      chrome.runtime.sendMessage({
        type: "KOCVIP_NOTIFY_CAPTCHA",
        payload: {
          serverRunId: manifest?.serverRunId,
          message: "TikTok đang yêu cầu giải Captcha trên màn hình. Hãy bấm vào đây để mở tab TikTok và giải ngay!"
        }
      });
    } catch {}
    emitProgress({
      serverRunId: manifest?.serverRunId,
      status: "waiting_captcha",
      message: "⚠️ TikTok yêu cầu giải Captcha trên màn hình — Tiện ích đang chờ bạn giải xong để tự động tiếp tục..."
    });

    const maxWaitMs = 300000; // 5 phút
    const startTime = Date.now();
    let captchaWasSeen = isCaptchaPresentOnPage();

    while (Date.now() - startTime < maxWaitMs) {
      if (controller?.cancelled) break;
      if (controller) controller.lastActivityAt = Date.now();

      const currentlyPresent = isCaptchaPresentOnPage();
      if (currentlyPresent) {
        captchaWasSeen = true;
      }

      const recentlyResolved = Date.now() - lastCaptchaResolvedAt < 4000;
      if ((captchaWasSeen && !currentlyPresent) || recentlyResolved) {
        emitLog("[KOC VIP] ✅ Đã giải xong Captcha! Đang đợi 2 giây để TikTok cập nhật phiên...");
        await sleep(2000);
        showModal(manifest?.serverRunId);
        break;
      }

      await sleep(700);
    }

    if (controller?.cancelled) {
      if (currentActiveRun) {
        currentActiveRun.status = "cancelled";
        currentActiveRun.completed = true;
        renderMiniBar();
      }
      return { cancelled: true };
    }

    if (currentActiveRun && currentActiveRun.status === "waiting_captcha") {
      currentActiveRun.status = prevStatus === "waiting_captcha" ? "running" : prevStatus;
      renderMiniBar();
    }
    emitProgress({
      serverRunId: manifest?.serverRunId,
      status: "running",
      message: "Đã giải xong Captcha. Đang tiếp tục đợt mời..."
    });
    return { resolved: true };
  }

  const handleToOecCache = new Map();

  async function resolveMissingOecIds(recipients, shopId, region, controller, manifest) {
    if (!recipients || !recipients.length) return;

    // 1. Phục hồi nhanh từ bộ nhớ tạm in-memory
    for (const r of recipients) {
      if (!isOecIdValid(r.creatorOecId)) {
        const h = String(r.handle || "").replace(/^@/, "").toLowerCase().trim();
        if (h && handleToOecCache.has(h)) {
          r.creatorOecId = handleToOecCache.get(h);
        }
      }
    }

    let missing = recipients.filter(r => !isOecIdValid(r.creatorOecId));
    if (!missing.length) return;

    // 2. Tra cứu hàng loạt từ IndexedDB kocCache (Persistent Storage)
    try {
      const missingHandles = missing.map(r => String(r.handle || "").replace(/^@/, "").toLowerCase().trim()).filter(Boolean);
      if (missingHandles.length) {
        const cachedKocs = await localDb("getCachedKocs", { handles: missingHandles });
        if (Array.isArray(cachedKocs) && cachedKocs.length) {
          for (const item of cachedKocs) {
            const h = String(item.handle || "").replace(/^@/, "").toLowerCase().trim();
            const oec = String(item.creatorOecId || "").trim();
            if (h && isOecIdValid(oec)) {
              handleToOecCache.set(h, oec);
            }
          }
          for (const r of missing) {
            const h = String(r.handle || "").replace(/^@/, "").toLowerCase().trim();
            if (handleToOecCache.has(h)) {
              r.creatorOecId = handleToOecCache.get(h);
            }
          }
        }
      }
    } catch (e) {
      console.warn("[KOC VIP] Tra cứu IndexedDB kocCache:", e);
    }

    missing = recipients.filter(r => !isOecIdValid(r.creatorOecId));
    if (!missing.length) return;

    // 3. Batch 50 handles per request tới API TikTok Shop import_check (Chuẩn an toàn Bản 2)
    const batchSize = 50;
    const newlyResolvedForDb = [];

    for (let i = 0; i < missing.length; i += batchSize) {
      if (controller?.cancelled) break;
      if (isCaptchaPresentOnPage()) {
        await waitForCaptchaResolution(controller, manifest);
      }
      const slice = missing.slice(i, i + batchSize);
      const handleNames = slice.map(r => String(r.handle || "").replace(/^@/, "").trim()).filter(Boolean);
      if (!handleNames.length) continue;

      try {
        let res = await executeInPage({
          method: "POST",
          path: "/api/v1/oec/affiliate/crm/creator/import_check",
          body: { handle_names: handleNames },
          shopId,
          region,
        });

        if (res?.body?.captchaRequired || isCaptchaPresentOnPage()) {
          await waitForCaptchaResolution(controller, manifest);
          res = await executeInPage({
            method: "POST",
            path: "/api/v1/oec/affiliate/crm/creator/import_check",
            body: { handle_names: handleNames },
            shopId,
            region,
          });
        }

        const foundList = res?.body?.data?.creators || res?.body?.creators || [];
        for (const item of foundList) {
          const base = item.base || item.creator_base || item || {};
          const h = String(base.handle_name || item.handle_name || "").replace(/^@/, "").toLowerCase().trim();
          const oec = String(base.oec_id || base.creator_oec_id || item.oec_id || item.creator_oec_id || "").trim();
          const nick = String(base.nickname || item.nickname || h).trim();
          if (h && isOecIdValid(oec)) {
            handleToOecCache.set(h, oec);
            newlyResolvedForDb.push({ handle: h, creatorOecId: oec, nickname: nick });
          }
        }

        for (const r of slice) {
          const h = String(r.handle || "").replace(/^@/, "").toLowerCase().trim();
          if (handleToOecCache.has(h)) {
            r.creatorOecId = handleToOecCache.get(h);
          }
        }
      } catch (err) {
        console.warn("[KOC VIP] Tra cứu import_check KOC lỗi:", err);
      }

      await cancellableSleep(3500 + Math.floor(Math.random() * 1500), manifest.serverRunId);
    }

    // Lưu các kết quả tra cứu mới vào IndexedDB kocCache
    if (newlyResolvedForDb.length) {
      try {
        await localDb("saveCachedKocs", { creators: newlyResolvedForDb });
      } catch {}
    }
  }

  // Thực thi 1 Chunk KOC
  async function executeChunk(manifest, chunk, controller) {
    if (controller?.cancelled) return { state: "cancelled" };
    if (TERMINAL_CHUNK_STATUSES.has(chunk.status)) return { state: "settled" };
    const pageContext = getShopContext();
    const shopId = (!manifest.shopId || manifest.shopId === "default") ? pageContext.shopId : manifest.shopId;
    const region = manifest.region && manifest.region !== "VN" && manifest.region !== "DEFAULT" ? manifest.region : (pageContext.region || "VN");
    // Độ trễ an toàn lấy từ manifest (người dùng chọn), min 3000ms, mặc định 7500ms (chuẩn ~30s / camp)
    const NHIP_TOI_THIEU_MS = Math.max(3000, Number(manifest.safeDelayMs || 7500));
    const JITTER_MS = Math.round(NHIP_TOI_THIEU_MS * 0.3); // Biến động ngẫu nhiên ±30% để giả lập thao tác người dùng thật
    let nhipLenhCuoi = 0;

    const callTikTok = async (req, maxRetries = 3, isFastRetry = false) => {
      // Các API kiểm tra (conflict_check, import_check) nghỉ an toàn 1500ms, API tạo nhóm nghỉ theo safeDelayMs
      const isReadOnly = isFastRetry || req?.path?.includes("conflict_check") || req?.path?.includes("import_check") || req?.path?.includes("get_creator_info");
      const targetDelay = isReadOnly ? 1500 : NHIP_TOI_THIEU_MS;
      const targetJitter = isReadOnly ? 500 : JITTER_MS;

      for (let attempt = 0; attempt <= maxRetries; attempt++) {
        if (controller?.cancelled) {
          const cancelErr = new Error("Đợt mời đã bị người dùng hủy bỏ");
          cancelErr.cancelled = true;
          throw cancelErr;
        }
        if (controller) controller.lastActivityAt = Date.now();

        if (isCaptchaPresentOnPage()) {
          const capRes = await waitForCaptchaResolution(controller, manifest);
          if (controller?.cancelled || capRes?.cancelled) {
            const cancelErr = new Error("Đợt mời đã bị người dùng hủy bỏ");
            cancelErr.cancelled = true;
            throw cancelErr;
          }
        }

        if (nhipLenhCuoi > 0) {
          const cachLan = Date.now() - nhipLenhCuoi;
          if (cachLan < targetDelay) {
            const delay = targetDelay - cachLan + Math.floor(Math.random() * targetJitter);
            await cancellableSleep(delay, manifest.serverRunId);
          } else if (!isFastRetry) {
            await cancellableSleep(Math.floor(Math.random() * 800) + 700, manifest.serverRunId);
          } else {
            await cancellableSleep(300, manifest.serverRunId);
          }
        }
        nhipLenhCuoi = Date.now();

        let res;
        try {
          res = await executeInPage(req);
        } catch (err) {
          if (controller?.cancelled) throw err;
          if (attempt < maxRetries) {
            if (isCaptchaPresentOnPage() || err.message?.includes("Captcha")) {
              const capRes = await waitForCaptchaResolution(controller, manifest);
              if (controller?.cancelled || capRes?.cancelled) throw err;
              continue;
            }
            if (err.message?.includes("không phản hồi") || err.message?.includes("timed out") || err.message?.includes("Failed to fetch")) {
              emitLog(`[KOCVIP API] Mạng hoặc máy chủ TikTok phản hồi chậm (${err.message}), đang tự động thử lại lần ${attempt + 1}/${maxRetries}...`);
              await cancellableSleep(2000, manifest.serverRunId);
              continue;
            }
          }
          throw err;
        }

        if (controller?.cancelled) {
          const cancelErr = new Error("Đợt mời đã bị người dùng hủy bỏ");
          cancelErr.cancelled = true;
          throw cancelErr;
        }

        // ✅ CHỈ coi là Captcha khi page-executor báo captchaRequired THỰC SỰ (đã lọc sạch verify/verification thông thường)
        // TUYỆT ĐỐI không bắt chữ "verify" trong message vì sẽ nhầm với lỗi validate tham số
        const isCaptchaSignal = res?.body?.captchaRequired === true ||
          res?.body?.code === 30004009 ||
          isCaptchaPresentOnPage() ||
          (req.path.includes("/create") && Number(res?.body?.code ?? 0) === 0 && !res?.body?.data?.invitation?.id && isCaptchaPresentOnPage());

        if (isCaptchaSignal && attempt < maxRetries && !controller?.cancelled) {
          emitLog(`[KOCVIP] TikTok yêu cầu xác minh Captcha tại API ${req.path}. Đang tạm dừng chờ bạn giải Captcha...`, true);
          const capRes = await waitForCaptchaResolution(controller, manifest);
          if (controller?.cancelled || capRes?.cancelled) {
            const cancelErr = new Error("Đợt mời đã bị người dùng hủy bỏ");
            cancelErr.cancelled = true;
            throw cancelErr;
          }
          emitLog(`[KOCVIP] Đang gọi lại API ${req.path} sau khi giải Captcha thành công...`);
          await cancellableSleep(1500, manifest.serverRunId);
          continue;
        }

        return res;
      }
    };

    // 1. Đảm bảo KOC có creatorOecId
    const validBefore = (chunk.recipients || []).filter(r => isOecIdValid(r.creatorOecId)).length;
    emitLog(`[KOCVIP] Chunk ${chunk.chunkId}: Có ${validBefore}/${chunk.recipients?.length || 0} KOC có creatorOecId sẵn.`);

    if (validBefore < (chunk.recipients?.length || 0)) {
      const missingCount = (chunk.recipients?.length || 0) - validBefore;
      emitLog(`[KOCVIP] Chunk ${chunk.chunkId}: Có ${missingCount} KOC chưa có OEC ID -> Đang gọi TikTok import_check...`);
      await resolveMissingOecIds(chunk.recipients || [], shopId, region, controller, manifest);
      const validAfter = (chunk.recipients || []).filter(r => isOecIdValid(r.creatorOecId)).length;
      emitLog(`[KOCVIP] Chunk ${chunk.chunkId}: Sau import_check, có ${validAfter}/${chunk.recipients?.length || 0} KOC hợp lệ.`);
    }

    let recipients = (chunk.recipients || []).map(r => {
      if (!isOecIdValid(r.creatorOecId)) {
        return recipientStatusPatch(r, "failed", "Không tìm thấy OEC ID TikTok");
      }
      return r;
    });

    // 1b. Sàng lọc danh sách đen (Blacklist - các KOC liên kết Shop đã biết)
    try {
      const blRes = await localDb("getBlacklist", { shopId });
      const blList = Array.isArray(blRes?.list) ? blRes.list : (Array.isArray(blRes) ? blRes : []);
      if (blList.length > 0) {
        const blOecSet = new Set(blList.map(b => String(b.creatorOecId || "").trim()).filter(Boolean));
        const blHandleSet = new Set(blList.map(b => String(b.handle || "").replace(/^@/, "").toLowerCase().trim()).filter(Boolean));

        let blCount = 0;
        recipients = recipients.map(r => {
          const oec = String(r.creatorOecId || "").trim();
          const handle = String(r.handle || "").replace(/^@/, "").toLowerCase().trim();
          if ((oec && blOecSet.has(oec)) || (handle && blHandleSet.has(handle))) {
            blCount++;
            return recipientStatusPatch(r, "skipped", "Tài khoản liên kết Shop (Sổ đen tự động loại trừ)");
          }
          return r;
        });
        if (blCount > 0) {
          emitLog(`[KOCVIP SỔ ĐEN] Đã tự động loại trừ trước ${blCount} KOC liên kết Shop từ Sổ đen.`);
        }
      }
    } catch {}

    let pending = recipients.filter(r => !["sent", "failed", "skipped"].includes(r.status));
    if (!pending.length) {
      emitLog(`[KOCVIP] Chunk ${chunk.chunkId}: Toàn bộ KOC đã được xử lý hoặc không có KOC hợp lệ. Hoàn tất chunk.`, false);
      await localDb("saveChunk", { manifest, chunk, patch: { status: "settled", recipients } });
      return { state: "settled" };
    }

    // 1c. Kiểm tra sản phẩm bắt buộc
    const selectedProducts = manifest.draft?.products || [];
    if (!selectedProducts.length) {
      emitLog(`[KOCVIP] [LỖI ĐỎ] Chunk ${chunk.chunkId}: Không có sản phẩm nào được chọn! TikTok bắt buộc phải có ít nhất 1 sản phẩm để gắn lời mời.`, true);
      recipients = recipients.map(r => recipientStatusPatch(r, "failed", "Chưa chọn sản phẩm trong lời mời (bắt buộc)"));
      await localDb("saveChunk", { manifest, chunk, patch: { status: "failed", recipients } });
      return { state: "failed" };
    }

    // 2. Conflict Check (Kiểm trùng)
    const eligibilityKey = invitationEligibilityFingerprint(manifest.draft || {}, shopId, region);
    const isFingerprintMatch = String(manifest.draft?.kiemSachFingerprint || "") === String(eligibilityKey);
    const sachDaBiet = new Set((isFingerprintMatch ? (manifest.draft?.idSachDaBiet || []) : []).map(String));
    const allKnownClean = pending.length > 0 && pending.every(r => sachDaBiet.has(String(r.creatorOecId || "")) || sachDaBiet.has(String(r.creatorId || "")));
    const shouldSkipConflictCheck = Boolean(manifest.skipConflictCheck || manifest.draft?.skipConflictCheck || allKnownClean);

    const conflictIds = new Set();
    const conflictInfoMap = new Map(); // oecId -> { oldGroupId, oldGroupName, userName, nickName }
    const conflictCheckBody = buildConflictCheckBody(manifest.draft || {}, pending);

    if (shouldSkipConflictCheck) {
      emitLog(`[KOCVIP] Chunk ${chunk.chunkId}: Toàn bộ KOC đã được kiểm tra sạch trước đó (khớp cấu hình) -> Bỏ qua conflict_check, tiến thẳng vào tạo nhóm.`);
    } else {
      // TẦNG 1: Kiểm trùng siêu tốc với Server Hub (< 10ms)
      let pendingForTikTok = pending;
      try {
        const pendingOecIds = pending.map(r => String(r.creatorOecId || r.creatorId || "").trim()).filter(Boolean);
        const productIds = (manifest.draft?.products || []).map(p => String(p.id || p.productId || p.product_id || "")).filter(Boolean);
        if (pendingOecIds.length > 0) {
          const sRes = await checkServerOfflineConflict(shopId, pendingOecIds, productIds);
          if (sRes.ok && sRes.conflicted_creators?.length > 0) {
            emitLog(`[KOCVIP 2-TIER] TẦNG 1 Server Hub phát hiện ${sRes.conflicted_creators.length} KOC đang có lời mời hiệu lực (${sRes.execution_time_ms}ms). Chặn trước tại Server Hub.`);
            for (const item of sRes.conflicted_creators) {
              const cid = String(item.creator_oec_id).trim();
              conflictIds.add(cid);
              conflictInfoMap.set(cid, {
                oldGroupId: "server_active_invitation",
                oldGroupName: `Lời mời đang hiệu lực (còn ${item.days_remaining} ngày)`,
                reason: item.reason,
              });
            }
            // Chỉ gửi KOC sạch sang Tầng 2 TikTok
            pendingForTikTok = pending.filter(r => !conflictIds.has(String(r.creatorOecId || r.creatorId || "").trim()));
          }
        }
      } catch (eServer) {
        // Fallback: nếu server offline, tiếp tục gửi sang TikTok bình thường
      }

      if (pendingForTikTok.length === 0) {
        emitLog(`[KOCVIP 2-TIER] Toàn bộ KOC trong Chunk ${chunk.chunkId} đã bị chặn trùng tại Tầng 1 Server Hub -> Bỏ qua request TikTok API!`);
      } else {
        try {
          emitLog(`[KOCVIP API] TẦNG 2: Đang gọi conflict_check TikTok cho ${pendingForTikTok.length} KOC...`);
          const checkRes = await callTikTok({
            method: "POST",
            path: "/api/v1/oec/affiliate/seller/invitation_group/conflict_check",
            shopId,
            shopRegion: region,
            body: buildConflictCheckBody(manifest.draft || {}, pendingForTikTok),
          });
          const checkCode = Number(checkRes?.body?.code ?? (checkRes?.httpStatus === 200 ? 0 : checkRes?.httpStatus ?? -1));
          const checkStatus = checkRes?.httpStatus || checkRes?.status || (checkRes?.ok ? 200 : 400);

          if (!checkRes?.ok || checkCode !== 0) {
            const msg = checkRes?.body?.message || checkRes?.error || "Lỗi kiểm tra trùng lặp";
            emitLog(`[KOCVIP API LỖI] conflict_check thất bại: HTTP ${checkStatus}, Code ${checkCode}: ${msg}`, true);
          } else {
            const data = checkRes?.body?.data || {};

            // 1. Đọc từ conflict_cids: [{ conflict_type: 4, cids: ["7494019818635626133", ...] }]
            const rawConflictCids = data.conflict_cids || [];
            for (const item of rawConflictCids) {
              if (Array.isArray(item?.cids)) {
                for (const cid of item.cids) {
                  if (cid) conflictIds.add(String(cid).trim());
                }
              } else if (typeof item === "string" || typeof item === "number") {
                conflictIds.add(String(item).trim());
              }
            }

            // 2. Đọc từ conflict_list: [{ id, name, product_list, creator_id_list }]
            const rawConflictList = data.conflict_list || [];
            for (const group of rawConflictList) {
              const oldGroupId = group?.id || "";
              const oldGroupName = group?.name || "";
              for (const c of (group?.creator_id_list || [])) {
                const oec = String(c?.base_info?.creator_oec_id || "").trim();
                if (oec) {
                  conflictIds.add(oec);
                  conflictInfoMap.set(oec, {
                    oldGroupId,
                    oldGroupName,
                    userName: c?.base_info?.user_name || "",
                    nickName: c?.base_info?.nick_name || "",
                  });
                }
              }
            }

            if (conflictIds.size > 0) {
              emitLog(`[KOCVIP] Phát hiện tổng cộng ${conflictIds.size} KOC trùng lặp (Tầng 1 Server Hub + Tầng 2 TikTok).`);
            }
          }
        } catch (err) {
          emitLog(`[KOCVIP API LỖI] conflict_check ngoại lệ: ${err.message}`, true);
        }
      }
    }

    // 2b. Xử lý Chế độ Kiểm trùng nhanh (dryRunOnly)
    if (manifest.dryRunOnly) {
      recipients = recipients.map(r => {
        const oec = String(r.creatorOecId || "").trim();
        if (conflictIds.has(oec)) {
          const info = conflictInfoMap.get(oec);
          const desc = info?.oldGroupName ? `Trùng nhóm "${info.oldGroupName}"` : "Đang có lời mời hiệu lực";
          return recipientStatusPatch(r, "skipped", desc);
        }
        return recipientStatusPatch(r, "verified_clean", "KOC sạch (chưa vướng lời mời)");
      });
      const cleanInChunk = recipients.filter(r => r.status === "verified_clean").length;
      emitLog(`[KOCVIP] [KIỂM TRÙNG] Hoàn tất chunk ${chunk.chunkId}: ${cleanInChunk} KOC sạch, ${conflictIds.size} KOC trùng.`);
      await localDb("saveChunk", { manifest, chunk, patch: { status: "settled", recipients } });
      return { state: "settled" };
    }

    // 2c. Xử lý Trùng lặp cho đợt gửi thật
    const tuXuLyTrung = !!manifest.draft?.tuXuLyTrung;
    if (conflictIds.size > 0) {
      if (tuXuLyTrung) {
        // Tự động kéo KOC về lượt mời này (theo chuẩn HAR TikTok: group_pair & resolve_type: 1)
        try {
          const groupPair = [];
          for (const cid of conflictIds) {
            const info = conflictInfoMap.get(cid);
            if (info?.oldGroupId) {
              groupPair.push({
                invitation_group_id: String(info.oldGroupId),
                creator_id: String(cid),
              });
            }
          }

          if (groupPair.length > 0) {
            emitLog(`[KOCVIP API] Đang giải quyết trùng lặp (conflict_check/resolve) cho ${groupPair.length} KOC...`);
            const resolveRes = await callTikTok({
              method: "POST",
              path: "/api/v1/oec/affiliate/seller/invitation_group/conflict_check/resolve",
              shopId,
              shopRegion: region,
              body: {
                resolve_type: 1,
                group_pair: groupPair,
              },
            });
            const resolveCode = Number(resolveRes?.body?.code ?? (resolveRes?.httpStatus === 200 ? 0 : resolveRes?.httpStatus ?? -1));
            const resolveStatus = resolveRes?.httpStatus || resolveRes?.status || (resolveRes?.ok ? 200 : 400);

            if (!resolveRes?.ok || resolveCode !== 0) {
              const msg = resolveRes?.body?.message || resolveRes?.error || "TikTok không hỗ trợ gỡ trùng tự động";
              emitLog(`[KOCVIP API CẢNH BÁO] Không thể gỡ trùng (HTTP ${resolveStatus}, Code ${resolveCode}: ${msg}) -> Tự động LOẠI TRỪ ${conflictIds.size} KOC trùng để bảo vệ nhóm không bị lỗi 50001702.`, true);
              recipients = recipients.map(r => {
                const oec = String(r.creatorOecId || "").trim();
                if (conflictIds.has(oec)) {
                  const info = conflictInfoMap.get(oec);
                  const desc = info?.oldGroupName ? `Trùng nhóm "${info.oldGroupName}"` : "Đang có lời mời hiệu lực";
                  return recipientStatusPatch(r, "skipped", `${desc} (Tự động loại trừ do trùng)`);
                }
                return r;
              });
              pending = recipients.filter(r => !["sent", "failed", "skipped"].includes(r.status));
            } else {
              emitLog(`[KOCVIP API] Giải quyết trùng lặp thành công! Đã gỡ ${groupPair.length} KOC khỏi nhóm cũ để mời vào nhóm mới.`);
              // Kiểm tra lại lần nữa để loại trừ bất kỳ KOC nào còn sót lại nếu chưa hết trùng
              try {
                const recheck = await callTikTok({
                  method: "POST",
                  path: "/api/v1/oec/affiliate/seller/invitation_group/conflict_check",
                  shopId,
                  shopRegion: region,
                  body: conflictCheckBody,
                });
                const redata = recheck?.body?.data || {};
                const remainingConflicts = new Set();
                for (const item of (redata.conflict_cids || [])) {
                  if (Array.isArray(item?.cids)) item.cids.forEach(c => remainingConflicts.add(String(c)));
                }
                if (remainingConflicts.size > 0) {
                  emitLog(`[KOCVIP] Còn ${remainingConflicts.size} KOC chưa thể gỡ -> Tự động loại trừ.`);
                  recipients = recipients.map(r => {
                    const oec = String(r.creatorOecId || "").trim();
                    if (remainingConflicts.has(oec)) {
                      return recipientStatusPatch(r, "skipped", "Đang có lời mời hiệu lực (Tự động loại trừ do trùng)");
                    }
                    return r;
                  });
                  pending = recipients.filter(r => !["sent", "failed", "skipped"].includes(r.status));
                }
              } catch (_) {}
            }
          } else {
            // Không có oldGroupId trong conflict_list -> Fallback loại trừ
            emitLog(`[KOCVIP] Không xác định được nhóm cũ để gỡ -> Tự động LOẠI TRỪ ${conflictIds.size} KOC trùng.`);
            recipients = recipients.map(r => {
              const oec = String(r.creatorOecId || "").trim();
              if (conflictIds.has(oec)) {
                return recipientStatusPatch(r, "skipped", "Đang có lời mời hiệu lực (Tự động loại trừ do trùng)");
              }
              return r;
            });
            pending = recipients.filter(r => !["sent", "failed", "skipped"].includes(r.status));
          }
        } catch (err) {
          emitLog(`[KOCVIP API LỖI] Ngoại lệ gỡ trùng: ${err.message} -> Tự động loại trừ KOC trùng để bảo vệ nhóm.`, true);
          recipients = recipients.map(r => {
            const oec = String(r.creatorOecId || "").trim();
            if (conflictIds.has(oec)) {
              return recipientStatusPatch(r, "skipped", "Đang có lời mời hiệu lực (Tự động loại trừ do trùng)");
            }
            return r;
          });
          pending = recipients.filter(r => !["sent", "failed", "skipped"].includes(r.status));
        }
      } else {
        // KHÔNG TÍCH "KÉO VỀ": LOẠI BỎ HOÀN TOÀN KOC TRÙNG KHỎI CHUNK (KHÔNG ĐƯA VÀO CREATE)
        emitLog(`[KOCVIP] Tùy chọn 'Kéo KOC trùng' đang TẮT. Tự động LOẠI TRỪ ${conflictIds.size} KOC bị trùng ra khỏi nhóm để bảo vệ nhóm an toàn.`);
        recipients = recipients.map(r => {
          const oec = String(r.creatorOecId || "").trim();
          if (conflictIds.has(oec)) {
            const info = conflictInfoMap.get(oec);
            const desc = info?.oldGroupName ? `Trùng nhóm "${info.oldGroupName}"` : "Đang có lời mời hiệu lực";
            return recipientStatusPatch(r, "skipped", `${desc} (Tự động loại trừ do trùng)`);
          }
          return r;
        });
        pending = recipients.filter(r => !["sent", "failed", "skipped"].includes(r.status));
      }

      // Lưu DB và đồng bộ UI ngay lập tức
      await localDb("saveChunk", { manifest, chunk, patch: { recipients } });
      await syncProgressNow(manifest);
      emitLog(`[KOCVIP] Đã loại trừ xong ${conflictIds.size} KOC trùng. Còn lại ${pending.length} KOC sạch sẵn sàng.`);
      await cancellableSleep(1800 + Math.floor(Math.random() * 800), manifest.serverRunId);
    } else {
      emitLog(`[KOCVIP] [BƯỚC 2: KIỂM TRA SẠCH] Tuyệt vời! Toàn bộ ${pending.length} KOC đều sạch.`);
      await cancellableSleep(1200 + Math.floor(Math.random() * 600), manifest.serverRunId);
    }

    // [CÁCH 2 NÂNG CAO: TỰ ĐỘNG BÙ KOC TỪ CÁC NHÓM SAU ĐỂ ĐỦ 50 KOC SẠCH]
    const TARGET_CHUNK_CAPACITY = 50;
    let refillPasses = 0;
    const MAX_REFILL_PASSES = 4;

    while (pending.length < TARGET_CHUNK_CAPACITY && refillPasses < MAX_REFILL_PASSES && !controller?.cancelled) {
      refillPasses++;
      const needed = TARGET_CHUNK_CAPACITY - pending.length;

      // NGUYÊN TỬ: Di chuyển KOC từ chunk sau sang chunk hiện tại trong 1 transaction IndexedDB duy nhất (tránh mất KOC)
      const refillRes = await localDb("reallocateRefill", {
        serverRunId: manifest.serverRunId,
        receiverChunkId: chunk.chunkId,
        shortage: needed,
      });

      let refilledKocs = Array.isArray(refillRes?.moved) ? refillRes.moved : [];
      if (!refilledKocs.length) {
        break; // Không còn KOC nào khả dụng ở các nhóm sau để bù
      }

      emitLog(`[KOCVIP BÙ KOC TỰ ĐỘNG] Đã bốc thêm ${refilledKocs.length} KOC từ nhóm tiếp theo để bù vào nhóm "${chunk.groupName || chunk.chunkId}". Đang kiểm tra OEC ID và quét trùng cho KOC mới...`);

      // 1. Đảm bảo KOC mới bù vào có OEC ID hợp lệ
      const needOecResolve = refilledKocs.filter(r => !isOecIdValid(r.creatorOecId));
      if (needOecResolve.length > 0) {
        await resolveMissingOecIds(refilledKocs, shopId, region, controller, manifest);
      }
      refilledKocs = refilledKocs.map(r => {
        if (!isOecIdValid(r.creatorOecId)) {
          return recipientStatusPatch(r, "failed", "Không tìm thấy OEC ID TikTok");
        }
        return r;
      });

      // 2. Quét trùng cho các KOC mới bù vào
      const refilledValid = refilledKocs.filter(r => r.status !== "failed" && isOecIdValid(r.creatorOecId));
      if (refilledValid.length > 0) {
        const refillCheckBody = buildConflictCheckBody(manifest.draft || {}, refilledValid);
        try {
          const refillCheckRes = await callTikTok({
            method: "POST",
            path: "/api/v1/oec/affiliate/seller/invitation_group/conflict_check",
            shopId,
            shopRegion: region,
            body: refillCheckBody,
          });
          const refillCode = Number(refillCheckRes?.body?.code ?? (refillCheckRes?.httpStatus === 200 ? 0 : refillCheckRes?.httpStatus ?? -1));
          if (refillCheckRes?.ok && refillCode === 0) {
            const refillData = refillCheckRes?.body?.data || {};
            const refillConflictIds = new Set();
            for (const item of (refillData.conflict_cids || [])) {
              if (Array.isArray(item?.cids)) item.cids.forEach(c => refillConflictIds.add(String(c).trim()));
              else if (item) refillConflictIds.add(String(item).trim());
            }
            for (const group of (refillData.conflict_list || [])) {
              for (const c of (group?.creator_id_list || [])) {
                const oec = String(c?.base_info?.creator_oec_id || "").trim();
                if (oec) refillConflictIds.add(oec);
              }
            }

            if (refillConflictIds.size > 0) {
              emitLog(`[KOCVIP BÙ KOC] Phát hiện ${refillConflictIds.size} KOC mới bù bị trùng -> Tự động loại trừ.`);
              refilledKocs = refilledKocs.map(r => {
                const oec = String(r.creatorOecId || "").trim();
                if (refillConflictIds.has(oec)) {
                  return recipientStatusPatch(r, "skipped", "Đang có lời mời hiệu lực (Tự động loại trừ do trùng)");
                }
                return r;
              });
            } else {
              emitLog(`[KOCVIP BÙ KOC] Toàn bộ ${refilledValid.length} KOC mới bù đều sạch, không bị trùng!`);
            }
          }
        } catch (eRefill) {
          emitLog(`[KOCVIP BÙ KOC] Lỗi quét trùng KOC bù: ${eRefill.message}`, true);
        }
      }

      // Gộp refilledKocs vào recipients của chunk hiện tại
      recipients.push(...refilledKocs);
      chunk.recipients = recipients;
      pending = recipients.filter(r => !["sent", "failed", "skipped"].includes(r.status));

      // Lưu lại chunk hiện tại và cập nhật UI ngay lập tức
      await localDb("saveChunk", { manifest, chunk, patch: { recipients } });
      if (Array.isArray(manifest.chunks)) {
        const memChunk = manifest.chunks.find(c => c.chunkId === chunk.chunkId);
        if (memChunk) memChunk.recipients = recipients;
      }
      await syncProgressNow(manifest);
      emitLog(`[KOCVIP] Nhóm hiện tại sau khi bù có: ${pending.length} KOC sạch sẵn sàng tạo nhóm.`);

      await cancellableSleep(1500, manifest.serverRunId);
    }

    if (!pending.length) {
      emitLog(`[KOCVIP] Chunk ${chunk.chunkId}: Toàn bộ KOC đều bị trùng (đã loại trừ) hoặc không có KOC hợp lệ. Hoàn tất chunk an toàn.`);
      await localDb("saveChunk", { manifest, chunk, patch: { status: "settled", recipients } });
      await syncProgressNow(manifest);
      return { state: "settled" };
    }

    // 3. Kiểm tra từ nhạy cảm trong tin nhắn
    if (!controller.daKiemNoiDung && manifest.draft?.message) {
      controller.daKiemNoiDung = true;
      try {
        await callTikTok({
          method: "POST",
          path: "/api/v1/oec/affiliate/seller/invitation_group/sensitive_text_check",
          shopId,
          shopRegion: region,
          body: { text: String(manifest.draft.message) },
        });
      } catch {}
    }

    // 4. Tạo nhóm lời mời (Create Invitation Group - TUYỆT ĐỐI KHÔNG GỌI KHI KIỂM TRÙNG)
    if (manifest.dryRunOnly) {
      return { state: "settled" };
    }

    // 3b. [TIẾT KIỆM TRẦN 200 NHÓM/NGÀY] Tái sử dụng nhóm cũ khớp sản phẩm còn slot trống (< 50 KOC)
    const chienLuocNhetDotCu = Boolean(manifest.draft?.chienLuocNhetDotCu);
    if (chienLuocNhetDotCu && pending.length > 0) {
      try {
        const nhomCuConCho = await timNhomCuKhopSanPham(manifest, shopId, region, callTikTok, controller);
        if (nhomCuConCho.length > 0) {
          emitLog(`[KOCVIP TIẾT KIỆM TRẦN] Tìm thấy ${nhomCuConCho.length} nhóm cũ khớp sản phẩm còn chỗ. Bắt đầu nhét KOC...`);
          
          for (const nhom of nhomCuConCho) {
            if (!pending.length || controller?.cancelled) break;
            if (nhom.choTrong <= 0) continue;

            const soKocLay = Math.min(pending.length, nhom.choTrong);
            const kocsDeNhet = pending.slice(0, soKocLay);

            const nhetRes = await nhetKocVaoNhomCu(nhom, kocsDeNhet, manifest, shopId, region, callTikTok, controller);
            if (nhetRes.success && nhetRes.addedCount > 0) {
              const idsDaNhet = new Set(kocsDeNhet.slice(0, nhetRes.addedCount).map(k => String(k.creatorOecId || k.creatorId)));
              
              recipients = recipients.map(r => {
                const oid = String(r.creatorOecId || r.creatorId || "");
                if (idsDaNhet.has(oid)) {
                  return {
                    ...recipientStatusPatch(r, "sent", `Đã nhét vào nhóm cũ "${nhom.name}" (Tiết kiệm trần 200 nhóm/ngày)`),
                    groupId: nhom.id,
                  };
                }
                return r;
              });

              pending = recipients.filter(r => !["sent", "failed", "skipped"].includes(r.status));
              await localDb("saveChunk", { manifest, chunk, patch: { recipients } });
              await syncProgressNow(manifest);
              await cancellableSleep(1200, manifest.serverRunId);
            }
          }

          if (!pending.length) {
            emitLog(`[KOCVIP TIẾT KIỆM TRẦN] 🎉 Toàn bộ ${chunk.recipients?.length || 0} KOC trong chunk ${chunk.chunkId} đã được nhét vào nhóm cũ còn chỗ! KHÔNG tốn quota 200 nhóm/ngày.`);
            await localDb("saveChunk", { manifest, chunk, patch: { status: "sent", recipients } });
            await syncProgressNow(manifest);
            triggerChunkSyncToServer(manifest, recipients, shopId);
            return { state: "sent" };
          } else {
            emitLog(`[KOCVIP TIẾT KIỆM TRẦN] Đã nhét hết các slot nhóm cũ. Còn lại ${pending.length} KOC sạch sẽ được tạo nhóm mới.`);
          }
        }
      } catch (eNhet) {
        emitLog(`[KOCVIP TIẾT KIỆM TRẦN] Lỗi khi xử lý nhét đợt cũ: ${eNhet.message}`, true);
      }
    }

    const tenNhom = tenNhomTheoLan(chunk.groupName, chunk.soNhomDaMo || 1);
    const createBody = buildCreateBody(manifest.draft || {}, pending, tenNhom);
    emitLog(`[KOCVIP API] Đang gửi API tạo nhóm lời mời "${tenNhom}" cho ${pending.length} KOC...`);

    let createRes = await callTikTok({
      method: "POST",
      path: "/api/v1/oec/affiliate/seller/invitation_group/create",
      shopId,
      shopRegion: region,
      body: createBody,
    });

    let createCode = Number(createRes?.body?.code ?? (createRes?.httpStatus === 200 ? 0 : createRes?.httpStatus ?? -1));
    let createStatus = createRes?.httpStatus || createRes?.status || (createRes?.ok ? 200 : 400);

    // Xử lý khi TikTok báo lỗi tạo nhóm (Mã 16024034, 16024035)
    if (createCode === 16024034 || createCode === 16024035) {
      emitLog(`[KOCVIP HỖ TRỢ] TikTok phản hồi mã ${createCode} khi tạo nhóm. Đang tự động tìm các nhóm cũ còn slot trống (< 50 KOC) để nhét KOC vào...`, true);
      try {
        const nhomCuConCho = await timNhomCuKhopSanPham(manifest, shopId, region, callTikTok, controller);
        if (nhomCuConCho.length > 0) {
          emitLog(`[KOCVIP HỖ TRỢ] Tìm thấy ${nhomCuConCho.length} nhóm cũ còn slot trống. Tiến hành thêm KOC vào nhóm cũ...`);
          let pendingLocal = recipients.filter(r => r.status === "local_pending" || r.status === "pending");
          let addedTotal = 0;
          for (const nhom of nhomCuConCho) {
            if (!pendingLocal.length || controller?.cancelled) break;
            if (nhom.choTrong <= 0) continue;

            const soKocLay = Math.min(pendingLocal.length, nhom.choTrong);
            const kocsDeNhet = pendingLocal.slice(0, soKocLay);

            const nhetRes = await nhetKocVaoNhomCu(nhom, kocsDeNhet, manifest, shopId, region, callTikTok, controller);
            if (nhetRes.success && nhetRes.addedCount > 0) {
              const idsDaNhet = new Set(kocsDeNhet.slice(0, nhetRes.addedCount).map(k => String(k.creatorOecId || k.creatorId)));
              recipients = recipients.map(r => {
                const oid = String(r.creatorOecId || r.creatorId || "");
                if (idsDaNhet.has(oid)) {
                  addedTotal++;
                  return {
                    ...recipientStatusPatch(r, "sent", `Đã thêm vào nhóm cũ "${nhom.name}"`),
                    groupId: nhom.id,
                  };
                }
                return r;
              });
              pendingLocal = recipients.filter(r => r.status === "local_pending" || r.status === "pending");
              await localDb("saveChunk", { manifest, chunk, patch: { recipients } });
              await syncProgressNow(manifest);
              await cancellableSleep(1200, manifest.serverRunId);
            }
          }
          if (addedTotal > 0 && !pendingLocal.length) {
            emitLog(`[KOCVIP HỖ TRỢ] Đã thêm thành công ${addedTotal} KOC vào các nhóm cũ còn trống!`);
            return { state: "settled" };
          }
        }
      } catch (errFallback) {
        console.warn("[KOCVIP] Lỗi khi tự động nhét nhóm cũ fallback:", errFallback);
      }

      const limitMsg = (createCode === 16024035 ? "Shop đã chạm trần tạo nhóm 24h trên TikTok (~200 nhóm/ngày)" : (createRes?.body?.message || `Lỗi tạo nhóm (Mã ${createCode})`));
      emitLog(`[KOCVIP CẢNH BÁO] Nhóm "${tenNhom}" gặp lỗi từ TikTok (Code ${createCode}: ${limitMsg}). Đánh dấu lỗi cho lô này và tiếp tục xử lý các nhóm KOC tiếp theo...`, true);
      recipients = recipients.map(r => r.status === "local_pending" ? recipientStatusPatch(r, "failed", `Lỗi tạo nhóm (Code ${createCode}: ${limitMsg})`) : r);
      await localDb("saveChunk", { manifest, chunk, patch: { status: "failed", recipients } });
      return { state: "failed", error: limitMsg };
    }

    let groupId = extractGroupId(createRes);

    // Safety net: nếu groupId trống và phát hiện Captcha
    if (!groupId && (isCaptchaPresentOnPage() || createRes?.body?.captchaRequired || createCode === 30004009)) {
      emitLog(`[KOCVIP] TikTok kích hoạt Captcha khi tạo nhóm "${tenNhom}". Đang tạm dừng chờ bạn giải...`, true);
      await waitForCaptchaResolution(controller, manifest);
      emitLog(`[KOCVIP] Đang gọi lại API tạo nhóm "${tenNhom}" sau khi giải Captcha thành công...`);
      await cancellableSleep(1500, manifest.serverRunId);
      createRes = await callTikTok({
        method: "POST",
        path: "/api/v1/oec/affiliate/seller/invitation_group/create",
        shopId,
        shopRegion: region,
        body: createBody,
      });
      createCode = Number(createRes?.body?.code ?? (createRes?.httpStatus === 200 ? 0 : createRes?.httpStatus ?? -1));
      createStatus = createRes?.httpStatus || createRes?.status || (createRes?.ok ? 200 : 400);
      groupId = extractGroupId(createRes);
    }

    const isCreateSuccess = (createRes?.ok && createCode === 0) || createCode === 0;
    if (isCreateSuccess && !groupId) {
      groupId = `group_${Date.now()}`;
    }

    if (!isCreateSuccess) {
      let errMsg = createRes?.body?.message || createRes?.error || "Không tạo được nhóm lời mời trên TikTok";
      emitLog(`[KOCVIP API LỖI] create nhóm "${tenNhom}" THẤT BẠI: HTTP ${createStatus}, Code ${createCode}: ${errMsg}`, true);

      // XỬ LÝ ĐẶC BIỆT LỖI 98001004 / 16024002 (invitation name invalid):
      // Tự động thử lại ngay lập tức với tên an toàn ngẫu nhiên chuẩn ASCII để đợt mời tiếp tục chạy trơn tru
      if (createCode === 98001004 || createCode === 16024002 || errMsg.toLowerCase().includes("invitation name")) {
        const fallbackName = `KOC_${Date.now().toString(36)}_${Math.floor(Math.random() * 1000)}`;
        emitLog(`[KOCVIP TỰ ĐỘNG THỬ LẠI] Tên nhóm không hợp lệ (Mã ${createCode}) -> Đang thử lại với tên an toàn "${fallbackName}"...`);
        const fallbackBody = buildCreateBody(manifest.draft || {}, pending, fallbackName);
        createRes = await callTikTok({
          method: "POST",
          path: "/api/v1/oec/affiliate/seller/invitation_group/create",
          shopId,
          shopRegion: region,
          body: fallbackBody,
        });
        createCode = Number(createRes?.body?.code ?? (createRes?.httpStatus === 200 ? 0 : createRes?.httpStatus ?? -1));
        createStatus = createRes?.httpStatus || createRes?.status || (createRes?.ok ? 200 : 400);
        groupId = extractGroupId(createRes) || `group_${Date.now()}`;
        if ((createRes?.ok && createCode === 0) || createCode === 0) {
          emitLog(`[KOCVIP TẠO NHÓM THÀNH CÔNG] Đã tạo nhóm thành công với tên an toàn "${fallbackName}" (ID: ${groupId})!`);
          recipients = recipients.map(r => {
            if (pending.some(p => p.creatorOecId === r.creatorOecId)) {
              return { ...recipientStatusPatch(r, "sent", "Đã gửi lời mời thành công"), groupId };
            }
            return r;
          });
          await localDb("saveChunk", { manifest, chunk, patch: { status: "sent", groupId, recipients } });
          await syncProgressNow(manifest);
          return { state: "sent", groupId };
        } else {
          errMsg = createRes?.body?.message || createRes?.error || errMsg;
        }
      }

      // XỬ LÝ ĐẶC BIỆT LỖI 16024016 (The invitation failed because the creator is linked with a shop account):
      // Trong nhóm có KOC là tài khoản chính thức hoặc tiếp thị của một Shop TikTok (không được nhận lời mời Affiliate).
      // Thay vì làm hỏng cả nhóm và dừng đợt mời, tự động CÔ LẬP ĐUÔI và LOẠI BỎ KOC lỗi, gửi lời mời cho các KOC hợp lệ còn lại!
      if (createCode === 16024016 || errMsg.toLowerCase().includes("linked with a shop account")) {
        // 1. Nếu chỉ có 1 KOC trong lô gửi -> Đã tóm đúng 100% ID KOC vi phạm
        if (pending.length === 1) {
          const badKoc = pending[0];
          const kocName = badKoc.handle ? `@${badKoc.handle}` : badKoc.creatorOecId;
          emitLog(`[KOCVIP BỎ QUA] KOC ${kocName} là tài khoản liên kết Shop (Mã 16024016) -> Ghi Sổ đen vĩnh viễn & Tự động bỏ qua.`);
          try {
            await localDb("addToBlacklist", {
              creatorOecId: badKoc.creatorOecId,
              handle: badKoc.handle || "",
              reason: "Tài khoản liên kết Shop (Mã 16024016)",
              shopId,
              tiktokCode: 16024016,
            });
          } catch {}
          recipients = recipients.map(r => r.creatorOecId === badKoc.creatorOecId ? recipientStatusPatch(r, "skipped", "Tài khoản liên kết Shop (Không thể nhận lời mời Affiliate - Mã 16024016)") : r);
          await localDb("saveChunk", { manifest, chunk, patch: { status: "settled", recipients } });
          return { state: "settled" };
        }

        // 2. Nếu TikTok trả về cụ thể danh sách ID bị lỗi trong message/details
        const badCreatorIds = extractBadCreatorsFromResponse(createRes);
        if (badCreatorIds.length > 0) {
          const badSet = new Set(badCreatorIds);
          emitLog(`[KOCVIP LOẠI TRỪ] Đã xác định ${badCreatorIds.length} KOC liên kết Shop: ${badCreatorIds.join(", ")} -> Loại trừ ngay và ghi Sổ đen.`);
          for (const bId of badCreatorIds) {
            try {
              await localDb("addToBlacklist", {
                creatorOecId: bId,
                reason: "Tài khoản liên kết Shop (Mã 16024016)",
                shopId,
                tiktokCode: 16024016,
              });
            } catch {}
          }
          recipients = recipients.map(r => {
            const oec = String(r.creatorOecId || "").trim();
            if (badSet.has(oec) || badSet.has(String(r.handle || "").trim())) {
              return recipientStatusPatch(r, "skipped", "Tài khoản liên kết Shop (Không thể nhận lời mời Affiliate - Mã 16024016)");
            }
            return r;
          });
          pending = recipients.filter(r => !["sent", "failed", "skipped"].includes(r.status));

          if (pending.length > 0) {
            emitLog(`[KOCVIP GỬI LẠI GỘP] Đang gửi 1 LỆNH DUY NHẤT tạo nhóm "${tenNhom}" cho ${pending.length} KOC sạch còn lại...`);
            const retryBody = buildCreateBody(manifest.draft || {}, pending, tenNhom);
            const retryRes = await callTikTok({
              method: "POST",
              path: "/api/v1/oec/affiliate/seller/invitation_group/create",
              shopId,
              shopRegion: region,
              body: retryBody,
            }, 2, true);
            const rCode = Number(retryRes?.body?.code ?? (retryRes?.httpStatus === 200 ? 0 : retryRes?.httpStatus ?? -1));
            let rGroupId = extractGroupId(retryRes) || `group_${Date.now()}`;
            if ((retryRes?.ok && rCode === 0) || rCode === 0) {
              recipients = recipients.map(r => {
                if (pending.some(p => p.creatorOecId === r.creatorOecId)) {
                  return { ...recipientStatusPatch(r, "sent", "Đã gửi lời mời thành công"), groupId: rGroupId };
                }
                return r;
              });
              await localDb("saveChunk", { manifest, chunk, patch: { status: "sent", groupId: rGroupId, recipients } });
              await syncProgressNow(manifest);
              return { state: "sent", groupId: rGroupId };
            }
          }
        }

        // 3. AN TOÀN TUYỆT ĐỐI (TRÁNH TẠO NHÓM 1 KOC):
        // TikTok không chỉ rõ KOC lỗi -> Bóc tách thông minh bằng Binary/Anchor và creators_add:
        // ĐẢM BẢO CHỈ TẠO DUY NHẤT 1 NHÓM GỘP TRÊN TIKTOK! KHÔNG BAO GIỜ TẠO NHIỀU NHÓM 1 THÀNH VIÊN!
        emitLog(`[KOCVIP CÔ LẬP GỘP] Đang cô lập KOC liên kết Shop trong nhóm "${tenNhom}" và gộp toàn bộ KOC sạch vào 1 NHÓM DUY NHẤT...`);
        let anchorGroupId = null;
        let successfulKocIds = new Set();
        let skippedKocIds = new Set();

        // Thử theo nửa đầu danh sách (Binary Split) để giữ nhóm lớn nhất có thể
        const halfSize = Math.ceil(pending.length / 2);
        const halfA = pending.slice(0, halfSize);
        const halfB = pending.slice(halfSize);

        let tryResA = await callTikTok({
          method: "POST",
          path: "/api/v1/oec/affiliate/seller/invitation_group/create",
          shopId,
          shopRegion: region,
          body: buildCreateBody(manifest.draft || {}, halfA, tenNhom),
        }, 2, true);

        let codeA = Number(tryResA?.body?.code ?? (tryResA?.httpStatus === 200 ? 0 : tryResA?.httpStatus ?? -1));

        let remainingToAdd = [];
        if (codeA === 0 || (tryResA?.ok && codeA === 0)) {
          anchorGroupId = extractGroupId(tryResA) || `group_${Date.now()}`;
          halfA.forEach(k => successfulKocIds.add(String(k.creatorOecId || k.creatorId)));
          remainingToAdd = halfB;
          emitLog(`[KOCVIP CÔ LẬP] Tạo thành công nhóm gốc với ${halfA.length} KOC (ID: ${anchorGroupId}). Sẽ thêm phần còn lại vào nhóm này.`);
        } else {
          // Nếu halfA dính lỗi, thử tạo nhóm gốc với halfB
          let tryResB = await callTikTok({
            method: "POST",
            path: "/api/v1/oec/affiliate/seller/invitation_group/create",
            shopId,
            shopRegion: region,
            body: buildCreateBody(manifest.draft || {}, halfB, tenNhom),
          }, 2, true);

          let codeB = Number(tryResB?.body?.code ?? (tryResB?.httpStatus === 200 ? 0 : tryResB?.httpStatus ?? -1));
          if (codeB === 0 || (tryResB?.ok && codeB === 0)) {
            anchorGroupId = extractGroupId(tryResB) || `group_${Date.now()}`;
            halfB.forEach(k => successfulKocIds.add(String(k.creatorOecId || k.creatorId)));
            remainingToAdd = halfA;
            emitLog(`[KOCVIP CÔ LẬP] Tạo thành công nhóm gốc với ${halfB.length} KOC (ID: ${anchorGroupId}). Sẽ thêm phần còn lại vào nhóm này.`);
          } else {
            // Cả 2 nửa đều dính lỗi -> Thử từng KOC đơn lẻ CHỈ ĐẾN KHI TẠO ĐƯỢC 1 NHÓM GỐC DUY NHẤT
            emitLog(`[KOCVIP CÔ LẬP] Cả 2 nửa đều dính KOC liên kết Shop. Tìm KOC sạch đầu tiên để tạo 1 nhóm gốc...`);
            let anchorIndex = -1;
            for (let i = 0; i < pending.length; i++) {
              if (controller?.cancelled) break;
              const testKoc = pending[i];
              const singleRes = await callTikTok({
                method: "POST",
                path: "/api/v1/oec/affiliate/seller/invitation_group/create",
                shopId,
                shopRegion: region,
                body: buildCreateBody(manifest.draft || {}, [testKoc], tenNhom),
              }, 1, true);

              const sCode = Number(singleRes?.body?.code ?? (singleRes?.httpStatus === 200 ? 0 : singleRes?.httpStatus ?? -1));
              const sMsg = String(singleRes?.body?.message || singleRes?.error || "").toLowerCase();

              if (sCode === 16024016 || sMsg.includes("linked with a shop account")) {
                const kName = testKoc.handle ? `@${testKoc.handle}` : testKoc.creatorOecId;
                emitLog(`[KOCVIP SỔ ĐEN 16024016] KOC ${kName} là nick liên kết Shop -> Ghi Sổ đen & Bỏ qua.`);
                try {
                  await localDb("addToBlacklist", {
                    creatorOecId: testKoc.creatorOecId,
                    handle: testKoc.handle || "",
                    reason: "Tài khoản liên kết Shop (Mã 16024016)",
                    shopId,
                    tiktokCode: 16024016,
                  });
                } catch {}
                skippedKocIds.add(String(testKoc.creatorOecId || testKoc.creatorId));
              } else if (sCode === 0 || (singleRes?.ok && sCode === 0)) {
                anchorGroupId = extractGroupId(singleRes) || `group_${Date.now()}`;
                successfulKocIds.add(String(testKoc.creatorOecId || testKoc.creatorId));
                anchorIndex = i;
                emitLog(`[KOCVIP MỎ NEO] Đã tạo thành công nhóm duy nhất (ID: ${anchorGroupId}). DỪNG tạo nhóm mới, chuyển sang nhét các KOC còn lại vào nhóm này!`);
                break; // DỪNG NGAY LẬP TỨC - KHÔNG TẠO THÊM BẤT KỲ NHÓM MỚI NÀO!
              } else {
                skippedKocIds.add(String(testKoc.creatorOecId || testKoc.creatorId));
              }
            }

            if (anchorIndex >= 0) {
              remainingToAdd = pending.filter((_, idx) => idx !== anchorIndex && !skippedKocIds.has(String(_.creatorOecId || _.creatorId)));
            }
          }
        }

        // Nếu đã có anchorGroupId: Nhét TOÀN BỘ KOC còn lại vào anchorGroupId bằng creators_add (TUYỆT ĐỐI KHÔNG TẠO NHÓM MỚI)
        if (anchorGroupId && remainingToAdd.length > 0 && !controller?.cancelled) {
          emitLog(`[KOCVIP GỘP VÀO NHÓM] Đang nhét ${remainingToAdd.length} KOC còn lại vào DUY NHẤT nhóm ID ${anchorGroupId}...`);
          // Thử thêm gộp toàn bộ
          const addAllRes = await callTikTok({
            method: "POST",
            path: "/api/v1/oec/affiliate/seller/invitation_group/creators_add",
            shopId,
            shopRegion: region,
            body: buildCreatorsAddBody(anchorGroupId, remainingToAdd),
          }, 2, true);

          const addAllCode = Number(addAllRes?.body?.code ?? (addAllRes?.httpStatus === 200 ? 0 : addAllRes?.httpStatus ?? -1));

          if (addAllCode === 0 || (addAllRes?.ok && addAllCode === 0)) {
            remainingToAdd.forEach(k => successfulKocIds.add(String(k.creatorOecId || k.creatorId)));
            emitLog(`[KOCVIP GỘP VÀO NHÓM] ✅ Đã nhét toàn bộ ${remainingToAdd.length} KOC vào nhóm "${tenNhom}" thành công!`);
          } else {
            // Nếu thêm gộp thất bại, thêm từng KOC qua creators_add (creators_add KHÔNG TẠO NHÓM MỚI nên không bị sinh nhiều nhóm 1 người)
            for (const koc of remainingToAdd) {
              if (controller?.cancelled) break;
              const sAddRes = await callTikTok({
                method: "POST",
                path: "/api/v1/oec/affiliate/seller/invitation_group/creators_add",
                shopId,
                shopRegion: region,
                body: buildCreatorsAddBody(anchorGroupId, [koc]),
              }, 1, true);

              const sAddCode = Number(sAddRes?.body?.code ?? (sAddRes?.httpStatus === 200 ? 0 : sAddRes?.httpStatus ?? -1));
              const sAddMsg = String(sAddRes?.body?.message || sAddRes?.error || "").toLowerCase();

              if (sAddCode === 16024016 || sAddMsg.includes("linked with a shop account")) {
                const kName = koc.handle ? `@${koc.handle}` : koc.creatorOecId;
                emitLog(`[KOCVIP SỔ ĐEN 16024016] KOC ${kName} là nick liên kết Shop -> Ghi Sổ đen & Bỏ qua.`);
                try {
                  await localDb("addToBlacklist", {
                    creatorOecId: koc.creatorOecId,
                    handle: koc.handle || "",
                    reason: "Tài khoản liên kết Shop (Mã 16024016)",
                    shopId,
                    tiktokCode: 16024016,
                  });
                } catch {}
                skippedKocIds.add(String(koc.creatorOecId || koc.creatorId));
              } else if (sAddCode === 0 || (sAddRes?.ok && sAddCode === 0)) {
                successfulKocIds.add(String(koc.creatorOecId || koc.creatorId));
              } else {
                skippedKocIds.add(String(koc.creatorOecId || koc.creatorId));
              }
              await cancellableSleep(350, manifest.serverRunId);
            }
          }
        }

        // Cập nhật trạng thái recipients trong chunk
        recipients = recipients.map(r => {
          const oid = String(r.creatorOecId || r.creatorId || "");
          if (successfulKocIds.has(oid)) {
            return { ...recipientStatusPatch(r, "sent", "Đã gửi lời mời thành công (Gộp nhóm an toàn)"), groupId: anchorGroupId };
          }
          if (skippedKocIds.has(oid)) {
            return recipientStatusPatch(r, "skipped", "Tài khoản liên kết Shop (Không thể nhận lời mời Affiliate - Mã 16024016)");
          }
          return r;
        });

        const hasAnySuccess = successfulKocIds.size > 0;
        const finalChunkState = hasAnySuccess ? "sent" : "settled";
        await localDb("saveChunk", { manifest, chunk, patch: { status: finalChunkState, groupId: anchorGroupId, recipients } });
        await syncProgressNow(manifest);
        return { state: finalChunkState, groupId: anchorGroupId };
      }

      const friendlyReason = formatFriendlyError(createCode, errMsg);
      recipients = recipients.map(r => pending.some(p => p.creatorOecId === r.creatorOecId) ? recipientStatusPatch(r, "failed", friendlyReason) : r);
      await localDb("saveChunk", { manifest, chunk, patch: { status: "failed", recipients } });
      return { state: "failed", code: createCode, error: errMsg };
    }

    emitLog(`[KOCVIP API] create nhóm "${tenNhom}" THÀNH CÔNG (Group ID: ${groupId}) cho ${pending.length} KOC!`);

    // Nhóm đã tạo thành công
    recipients = recipients.map(r => {
      if (pending.some(p => p.creatorOecId === r.creatorOecId)) {
        return { ...recipientStatusPatch(r, "sent", "Đã gửi lời mời thành công"), groupId };
      }
      return r;
    });

    await localDb("saveChunk", { manifest, chunk, patch: { status: "sent", groupId, recipients } });
    await syncProgressNow(manifest);
    // Tự động đồng bộ đợt mời của nhóm này về Backend Server
    triggerChunkSyncToServer(manifest, recipients, shopId);
    return { state: "sent", groupId };
  }

  // Gửi tin nhắn Cooperation Chat sau khi mời (Chuẩn 2 tầng: Thẻ trước, Text sau; Bộ lọc KOC VIP)
  async function sendPostInviteChatMessages(manifest, chunks) {
    if (manifest.draft?.shareAfterInvite !== true) return;
    const sendCard = manifest.draft?.sendChatCard !== false;
    const sendText = manifest.draft?.sendChatText !== false;
    if (!sendCard && !sendText) return;

    const rawTemplateMessage = String(manifest.draft?.shareMessage || manifest.draft?.message || "").trim();
    
    // Bộ lọc KOC VIP: Nếu người dùng đã tick chọn KOC VIP, chỉ gửi cho các KOC trong danh sách này!
    const vipKocList = Array.isArray(manifest.draft?.vipChatKocIds) ? manifest.draft.vipChatKocIds : [];
    const vipKocSet = vipKocList.length > 0 
      ? new Set(vipKocList.map(x => String(x).toLowerCase().replace(/^@/, "").trim()))
      : null;

    if (vipKocSet && vipKocSet.size > 0) {
      emitLog(`[KOCVIP CHAT 🎯] Kích hoạt chế độ VIP: Chỉ gửi tin nhắn/thẻ cho ${vipKocSet.size} KOC VIP đã được tick chọn (Chống bị TikTok quét rate limit)...`);
    } else {
      emitLog(`[KOCVIP CHAT NATIVE] Bắt đầu tiến trình gửi tin nhắn Cooperation Chat cho các KOC đã mời thành công...`);
    }

    let totalSentChat = 0;
    let totalSkippedChat = 0;
    let totalFailedChat = 0;

    for (const chunk of chunks || []) {
      for (const r of chunk.recipients || []) {
        if (r.status !== "sent" || r.shareStatus === "sent") continue;
        const creatorId = String(r.creatorOecId || "").trim();
        const groupId = String(r.groupId || chunk.groupId || "").trim();
        const handle = r.handle ? `@${r.handle}` : (r.nickname || creatorId);
        const displayName = r.nickname || (r.handle ? `@${r.handle}` : "bạn");

        if (!/^\d{8,}$/.test(creatorId) || !groupId) continue;

        // Kiểm tra xem KOC có nằm trong tập VIP được chọn không
        if (vipKocSet && vipKocSet.size > 0) {
          const rawHandleClean = String(r.handle || "").toLowerCase().replace(/^@/, "").trim();
          const isVip = vipKocSet.has(creatorId.toLowerCase()) || (rawHandleClean && vipKocSet.has(rawHandleClean));
          if (!isVip) {
            r.shareStatus = "skipped_not_vip";
            totalSkippedChat++;
            continue;
          }
        }

        // Tự động thay thế biến tên {{creators username}} thành tên thật của KOC
        let personalMessage = rawTemplateMessage.replace(/\{\{\s*creators[_\s]+username\s*\}\}/gi, displayName);
        // Tự động đính kèm Zalo hỗ trợ nếu có
        if (manifest.draft?.zalo && !personalMessage.includes(manifest.draft.zalo)) {
          personalMessage += `\n💬 Zalo hỗ trợ nhận mẫu: ${manifest.draft.zalo}`;
        }

        try {
          const chatModes = [];
          if (sendCard) chatModes.push("Thẻ lời mời");
          if (sendText) chatModes.push("Tin nhắn text");
          emitLog(`[KOCVIP CHAT 🎯] Đang gửi Cooperation Chat (${chatModes.join(" + ")}) tới KOC VIP ${handle}...`);
          const clientMessageId = `kocvip_chat_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
          const res = await executeInPage({
            operation: "sendTikTokIm",
            creatorId,
            content: sendText ? personalMessage : "",
            sendCard,
            sendText,
            usePlatformTemplate: sendText,
            invitationGroupId: groupId,
            clientMessageId,
            shopId: manifest.shopId,
            shopRegion: manifest.region || "VN",
          });

          if (res?.body?.sent) {
            r.shareStatus = "sent";
            totalSentChat++;
            emitLog(`[KOCVIP CHAT] ✅ Đã gửi trọn vẹn tới ${handle}!`);
          } else {
            r.shareStatus = "failed";
            totalFailedChat++;
            const reason = res?.body?.message || (res?.body?.cardSent === false ? "Gửi thẻ thất bại" : "Lỗi gửi tin");
            emitLog(`[KOCVIP CHAT ⚠️] Gửi tin tới ${handle} không thành công: ${reason}`, true);
          }
        } catch (errChat) {
          r.shareStatus = "failed";
          totalFailedChat++;
          emitLog(`[KOCVIP CHAT ⚠️] Lỗi ngoại lệ khi gửi tin tới ${handle}: ${errChat.message}`, true);
        }
        await cancellableSleep(800 + Math.floor(Math.random() * 400), manifest.serverRunId);
      }
      await localDb("saveChunk", { manifest, chunk, patch: { recipients: chunk.recipients } });
    }

    emitLog(`[KOCVIP CHAT] Hoàn tất tiến trình: Thành công ${totalSentChat}, Bỏ qua không gửi ${totalSkippedChat} (chống spam), Lỗi ${totalFailedChat}.`);
  }

  // Luồng thực thi toàn bộ Đợt Mời (Run)
  async function executeRun(manifest) {
    if (!manifest?.serverRunId) {
      emitLog("[KOCVIP] [LỖI ĐỎ] Thiếu manifest hoặc serverRunId!", true);
      return;
    }
    if (activeRuns.has(manifest.serverRunId)) {
      emitLog(`[KOCVIP] Đợt mời ${manifest.serverRunId} đang chạy, bỏ qua yêu cầu khởi động trùng lặp.`);
      return;
    }

    const controller = { paused: false, cancelled: false, completed: false, lastActivityAt: Date.now() };
    activeRuns.set(manifest.serverRunId, controller);
    let watchdogTimer = null;

    const pageContext = getShopContext();
    if (!manifest.shopId || manifest.shopId === "default") {
      manifest.shopId = pageContext.shopId || "";
    }
    if (!manifest.region || manifest.region === "DEFAULT") {
      manifest.region = pageContext.region || "VN";
    }
    const shopId = manifest.shopId || pageContext.shopId || "";
    const region = manifest.region || pageContext.region || "VN";

    emitLog(`[KOCVIP] Bắt đầu executeRun: runId = ${manifest.serverRunId}, shopId = ${manifest.shopId || "default"}`);

    try {
      let chunks = await localDb("listChunks", { serverRunId: manifest.serverRunId });
      if (!Array.isArray(chunks) || !chunks.length) {
        await localDb("saveManifest", { manifest });
        await localDb("updateRun", { serverRunId: manifest.serverRunId, patch: { status: "running" } });
        chunks = await localDb("listChunks", { serverRunId: manifest.serverRunId });
        emitLog(`[KOCVIP] Đã lưu manifest mới vào IndexedDB. Đang đọc chunks...`);
      } else {
        await localDb("updateRun", { serverRunId: manifest.serverRunId, patch: { status: "running", paused: false } });
        emitLog(`[KOCVIP] Tiếp tục đợt mời ${manifest.serverRunId} từ IndexedDB với ${chunks.length} chunks hiện có.`);
      }

      // Fallback nếu chunks bị rỗng do bất kỳ lý do gì: tự động phân chia từ draft.recipients
      if (!Array.isArray(chunks) || !chunks.length) {
        const fallbackRecipients = manifest.draft?.recipients || manifest.recipients || [];
        if (fallbackRecipients.length > 0) {
          emitLog(`[KOCVIP] CẢNH BÁO: chunks trong DB rỗng nhưng tìm thấy ${fallbackRecipients.length} KOC trong draft. Đang tự động chia chunk...`);
          await localDb("saveManifest", { manifest });
          chunks = await localDb("listChunks", { serverRunId: manifest.serverRunId });
        }
      }

      emitLog(`[KOCVIP] Đọc IndexedDB: tìm thấy ${chunks?.length || 0} chunk(s) cho runId = ${manifest.serverRunId}`);

      if (!Array.isArray(chunks) || !chunks.length) {
        emitLog(`[KOCVIP] [LỖI ĐỎ] Không đọc được chunk từ IndexedDB hoặc đợt mời không có KOC nào! Hủy thực thi.`, true);
        await localDb("updateRun", { serverRunId: manifest.serverRunId, patch: { status: "failed", error: "Không đọc được chunk từ IndexedDB" } });
        chrome.runtime.sendMessage({
          type: "KOCVIP_PROGRESS_UPDATE",
          payload: { serverRunId: manifest.serverRunId, status: "failed", error: "Không đọc được chunk từ IndexedDB", completed: true },
        });
        return;
      }

      // SÀNG LỌC ĐẦU VÀO: Tự động loại trừ ngay các KOC đã nằm trong Sổ đen (Mã 16024016)
      try {
        const blacklist = await localDb("getBlacklist");
        if (Array.isArray(blacklist) && blacklist.length > 0) {
          const blackSet = new Set(blacklist.map(b => String(b.creatorOecId || "").trim()).filter(Boolean));
          let blackCount = 0;
          for (const c of chunks) {
            let changed = false;
            c.recipients = (c.recipients || []).map(r => {
              const oec = String(r.creatorOecId || "").trim();
              if (blackSet.has(oec) && r.status === "local_pending") {
                blackCount++;
                changed = true;
                return recipientStatusPatch(r, "skipped", "Tài khoản liên kết Shop (Sổ đen - Mã 16024016)");
              }
              return r;
            });
            if (changed) {
              await localDb("saveChunk", { manifest, chunk: c, patch: { recipients: c.recipients } });
            }
          }
          if (blackCount > 0) {
            emitLog(`[KOCVIP SỔ ĐEN] Đã tự động loại trừ ${blackCount} KOC liên kết Shop đã lưu trong Sổ đen trước khi bắt đầu!`);
          }
        }
      } catch {}

      const totalRecipients = chunks.reduce((acc, c) => acc + (c.recipients?.length || 0), 0);
      emitLog(`[KOCVIP] Tổng số recipient trên tất cả chunk: ${totalRecipients} KOC.`);
      if (totalRecipients === 0) {
        emitLog(`[KOCVIP] [LỖI ĐỎ] Tổng số KOC trong các chunk = 0! Dừng đợt mời.`, true);
        await localDb("updateRun", { serverRunId: manifest.serverRunId, patch: { status: "failed", error: "Tổng số KOC = 0" } });
        chrome.runtime.sendMessage({
          type: "KOCVIP_PROGRESS_UPDATE",
          payload: { serverRunId: manifest.serverRunId, status: "failed", error: "Tổng số KOC = 0", completed: true },
        });
        return;
      }

      let pending = chunks.filter(c => !TERMINAL_CHUNK_STATUSES.has(c.status));
      let exitReason = "Đã hoàn thành tất cả chunks";
      let lastChunkResult = null;

      let initSent = 0, initSkipped = 0, initFailed = 0, initWaiting = 0;
      for (const c of (chunks || [])) {
        for (const r of (c.recipients || [])) {
          if (r.status === "sent" || r.status === "verified_clean") initSent++;
          else if (r.status === "skipped") initSkipped++;
          else if (r.status === "failed") initFailed++;
          else if (r.status === "waiting_daily_reset") initWaiting++;
        }
      }

      // Nếu toàn bộ KOC đã được xử lý xong từ trước, thoát ngay lập tức, không chạy lại và không bắn thông báo lại
      if (totalRecipients > 0 && (initSent + initSkipped + initFailed + initWaiting) >= totalRecipients) {
        emitLog(`[KOCVIP] Đợt mời ${manifest.serverRunId} đã hoàn tất (${initSent + initSkipped + initFailed + initWaiting}/${totalRecipients} KOC).`);
        await localDb("updateRun", { serverRunId: manifest.serverRunId, patch: { status: "completed" } });
        safeStorageRemove(["kocvip_active_run_id", "kocvip_run_start_time"]);
        localStorage.removeItem("kocvip_active_run_id");
        return;
      }

      currentActiveRun = {
        serverRunId: manifest.serverRunId,
        startedAt: currentActiveRun?.startedAt || Date.now(),
        status: "running",
        totalRecipients: totalRecipients,
        processed: initSent + initSkipped + initFailed + initWaiting,
        sent: initSent,
        skipped: initSkipped,
        failed: initFailed,
        waiting: initWaiting,
        currentChunkIndex: Math.max(1, chunks.length - pending.length + 1),
        totalChunks: chunks.length,
        completed: false,
        logs: currentActiveRun?.logs || [], // Cache log để phục hồi khi modal mở lại
      };
      try {
        localStorage.setItem("kocvip_last_run_id", manifest.serverRunId);
        safeStorageSet({ kocvip_active_run_id: manifest.serverRunId, kocvip_last_run_id: manifest.serverRunId });
      } catch {}
      startMiniBarTimer();
      renderMiniBar();

      // Watchdog 90s canh kẹt tiến trình
      watchdogTimer = setIntervalBenBi(() => {
        if (controller.cancelled || controller.paused || controller.completed) return;
        if (Date.now() - controller.lastActivityAt > 90000) {
          emitLog("[KOCVIP Watchdog] Kẹt 90s không phản hồi -> Thử kích hoạt lại tiến trình", true);
          kickedRuns.add(manifest.serverRunId);
          controller.lastActivityAt = Date.now();
        }
      }, 15000);

      // Sắp xếp các chunk đang ở chế độ cô lập đuôi xuống cuối
      pending.sort((a, b) => {
        const aIsTail = Boolean(a.tailIsolationMode || a.phase === "waiting_creator_isolation_tail");
        const bIsTail = Boolean(b.tailIsolationMode || b.phase === "waiting_creator_isolation_tail");
        if (aIsTail === bIsTail) return 0;
        return aIsTail ? 1 : -1;
      });

      while (pending.length && !controller.cancelled) {
        if (controller.paused) {
          if (currentActiveRun && currentActiveRun.status !== "paused") {
            currentActiveRun.status = "paused";
            renderMiniBar();
          }
          await sleep(1000);
          continue;
        } else if (currentActiveRun && currentActiveRun.status === "paused") {
          currentActiveRun.status = "running";
          renderMiniBar();
        }

        const chunk = pending[0];
        emitLog(`[KOCVIP] Bắt đầu chunk ${chunk.chunkId} (${chunk.groupName || "Nhóm"}): Có ${chunk.recipients?.length || 0} KOC.`);
        let res;
        try {
          res = await executeChunk(manifest, chunk, controller);
        } catch (chunkErr) {
          const errMsg = chunkErr?.message || String(chunkErr);
          emitLog(`[KOCVIP CẢNH BÁO] Chunk ${chunk.chunkId} gặp sự cố: ${errMsg}. Đợt mời tạm dừng để bạn có thể bấm "Tiếp tục".`, true);
          controller.paused = true;
          await localDb("updateRun", { serverRunId: manifest.serverRunId, patch: { status: "paused", error: errMsg } });
          if (currentActiveRun) {
            currentActiveRun.status = "paused";
            renderMiniBar();
          }
          try {
            chrome.runtime.sendMessage({
              type: "KOCVIP_PROGRESS_UPDATE",
              payload: { serverRunId: manifest.serverRunId, chunkId: chunk.chunkId, status: "paused", error: errMsg },
            });
          } catch {}
          await sleep(2000);
          continue;
        }
        lastChunkResult = res;

        // Bắn tiến độ về Side Panel / UI
        try {
          chrome.runtime.sendMessage({
            type: "KOCVIP_PROGRESS_UPDATE",
            payload: { serverRunId: manifest.serverRunId, chunkId: chunk.chunkId, status: res.state },
          });
        } catch {}

        chunk.status = res.state || "sent";
        try {
          const fresh = await localDb("listChunks", { serverRunId: manifest.serverRunId });
          if (Array.isArray(fresh) && fresh.length) chunks = fresh;
        } catch (eDb) {
          console.warn("[KOCVIP DB listChunks]", eDb);
        }

        let sentCount = 0, skippedCount = 0, failedCount = 0, waitingCount = 0;
        for (const c of (chunks || [])) {
          for (const r of (c.recipients || [])) {
            if (r.status === "sent" || r.status === "verified_clean") sentCount++;
            else if (r.status === "skipped") skippedCount++;
            else if (r.status === "failed") failedCount++;
            else if (r.status === "waiting_daily_reset") waitingCount++;
          }
        }
        if (currentActiveRun) {
          currentActiveRun.sent = sentCount;
          currentActiveRun.skipped = skippedCount;
          currentActiveRun.failed = failedCount;
          currentActiveRun.waiting = waitingCount;
          currentActiveRun.processed = sentCount + skippedCount + failedCount + waitingCount;
          const finishedChunks = (chunks || []).filter(c => TERMINAL_CHUNK_STATUSES.has(c.status)).length;
          currentActiveRun.currentChunkIndex = Math.min((chunks || []).length || 1, finishedChunks + 1);
          renderMiniBar();
        }

        // Không dừng tiến trình - Tiếp tục xử lý các chunk KOC tiếp theo mà không bị ngắt quãng

        if (res.state === "failed") {
          emitLog(`[KOCVIP CẢNH BÁO] Chunk ${chunk.chunkId} thất bại (${res.error || "TikTok từ chối tạo nhóm"}). Tự động tiếp tục xử lý các nhóm KOC còn lại...`, true);
        }

        if (controller.cancelled) {
          exitReason = "Người dùng bấm HỦY đợt mời";
          emitLog(`[KOCVIP] Thoát vòng lặp executeRun: ${exitReason}`);
          break;
        }

        const dbPending = (chunks || []).filter(c => !TERMINAL_CHUNK_STATUSES.has(c.status));
        pending = dbPending.filter(c => c.chunkId !== chunk.chunkId || res.state === "creator_isolation_tail_deferred");
        // Sắp xếp các chunk đang ở chế độ cô lập đuôi (16024016) xuống cuối cùng để luồng chính chạy mượt mà
        pending.sort((a, b) => {
          const aIsTail = Boolean(a.tailIsolationMode || a.phase === "waiting_creator_isolation_tail");
          const bIsTail = Boolean(b.tailIsolationMode || b.phase === "waiting_creator_isolation_tail");
          if (aIsTail === bIsTail) return 0;
          return aIsTail ? 1 : -1;
        });

        // ✅ Nghỉ giữa hai nhóm: tôn trọng cấu hình "Cách xử lý lời mời" nếu người dùng đặt
        if (pending.length && !controller.cancelled && !manifest.dryRunOnly) {
          const userNghiGiay = Number(manifest.draft?.chienLuocNghiGiay ?? -1);
          let totalDelayMs = 0;
          if (userNghiGiay >= 0) {
            totalDelayMs = Math.max(500, userNghiGiay * 1000);
          } else {
            const safeDelay = Math.max(3000, Number(manifest.safeDelayMs || 7500));
            const jitter = Math.floor(Math.random() * (safeDelay * 0.4));
            totalDelayMs = safeDelay + jitter;
          }
          if (totalDelayMs > 0) {
            emitLog(`[KOCVIP] ⏳ Nghỉ ngơi ${(totalDelayMs / 1000).toFixed(1)}s trước khi tạo nhóm tiếp theo...`);
            await cancellableSleep(totalDelayMs, manifest.serverRunId);
          }
        }
      }

      controller.completed = true;
      if (typeof watchdogTimer === "function") {
        watchdogTimer();
        watchdogTimer = null;
      }

      if (!controller.cancelled && lastChunkResult?.state !== "waiting_daily_reset" && !pending.length) {
        emitLog(`[KOCVIP] Thoát vòng lặp executeRun: ${exitReason}`);
      }

      // Gửi Cooperation Chat nếu có cấu hình (bỏ qua khi chỉ kiểm trùng)
      if (!controller.cancelled && !manifest.dryRunOnly && manifest.draft?.shareAfterInvite) {
        emitLog("[KOCVIP] Bắt đầu gửi tin nhắn trao đổi (Cooperation Chat)...");
        await sendPostInviteChatMessages(manifest, chunks);
      }

      const finalStatus = controller.cancelled ? "cancelled" : (pending.length ? "paused" : "completed");
      const finishTimestamp = Date.now();
      const patchData = { status: finalStatus };
      if (finalStatus === "completed" || finalStatus === "cancelled") {
        patchData.finishedAt = finishTimestamp;
        patchData.completedAt = finishTimestamp;
      }
      await localDb("updateRun", { serverRunId: manifest.serverRunId, patch: patchData });

      if (currentActiveRun) {
        currentActiveRun.completed = true;
        currentActiveRun.finishedAt = finishTimestamp;
        currentActiveRun.completedAt = finishTimestamp;
        currentActiveRun.status = finalStatus;
        renderMiniBar();
        if (finalStatus === "completed") {
          playSoftGentleTapSound();
        }
        try {
          localStorage.setItem("kocvip_last_run_id", manifest.serverRunId);
          safeStorageSet({ kocvip_last_run_id: manifest.serverRunId });
          if (finalStatus === "completed" || finalStatus === "cancelled") {
            safeStorageRemove(["kocvip_active_run_id", "kocvip_run_start_time"]);
            localStorage.removeItem("kocvip_active_run_id");
          }
        } catch {}
      }

      // Tự động đồng bộ toàn diện kết quả đợt mời về Server Hub khi hoàn tất
      try {
        const allLatestChunks = await localDb("listChunks", { serverRunId: manifest.serverRunId });
        const allRecipients = (allLatestChunks || []).flatMap(c => c.recipients || []);
        triggerChunkSyncToServer(manifest, allRecipients, shopId);
      } catch (eFinalSync) {
        console.warn("[KOCVIP FINAL RUN SYNC]", eFinalSync);
      }

      try {
        const completionPayload = {
          serverRunId: manifest.serverRunId,
          status: finalStatus,
          completed: true,
          sent: currentActiveRun?.sent || 0,
          skipped: currentActiveRun?.skipped || 0,
          failed: currentActiveRun?.failed || 0,
          waiting: currentActiveRun?.waiting || 0,
          total: currentActiveRun?.totalRecipients || 0,
        };
        chrome.runtime.sendMessage({
          type: "KOCVIP_PROGRESS_UPDATE",
          payload: completionPayload,
        });
        chrome.runtime.sendMessage({
          type: "KOCVIP_NOTIFY_COMPLETED",
          payload: completionPayload,
        });
      } catch {}
    } catch (err) {
      let viErr = err?.message || String(err);
      if (viErr.includes("conflictCheckBody is not defined") || viErr.includes("conflictIds is not defined")) {
        viErr = "Lỗi khởi tạo dữ liệu kiểm trùng (Đã được khắc phục)";
      } else if (viErr.includes("Failed to fetch") || viErr.includes("NetworkError")) {
        viErr = "Mất kết nối mạng hoặc máy chủ TikTok phản hồi chậm";
      } else if (viErr.includes("timed out") || viErr.includes("không phản hồi")) {
        viErr = "Máy chủ TikTok phản hồi quá thời gian quy định (Timeout)";
      }
      emitLog(`[KOCVIP LỖI TIẾN TRÌNH] ${viErr}`, true);
      await localDb("updateRun", { serverRunId: manifest.serverRunId, patch: { status: "failed", error: viErr } });
      if (currentActiveRun) {
        currentActiveRun.completed = true;
        currentActiveRun.finishedAt = Date.now();
        currentActiveRun.status = "failed";
        renderMiniBar();
        try {
          localStorage.setItem("kocvip_last_run_id", manifest.serverRunId);
          safeStorageSet({ kocvip_last_run_id: manifest.serverRunId });
        } catch {}
      }
    } finally {
      controller.completed = true;
      if (typeof watchdogTimer === "function") {
        watchdogTimer();
        watchdogTimer = null;
      }
      activeRuns.delete(manifest.serverRunId);
    }
  }

  // Lắng nghe lệnh điều khiển từ background
  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    const { type, payload = {} } = message || {};

    if (type === "KOCVIP_LOCAL_INVITE_START") {
      const manifest = payload.manifest;
      if (!manifest?.serverRunId) {
        sendResponse({ success: false, error: "Thiếu manifest đợt mời" });
        return false;
      }
      executeRun(manifest);
      sendResponse({ success: true, data: { accepted: true, serverRunId: manifest.serverRunId } });
      return false;
    }

    if (type === "KOCVIP_LOCAL_INVITE_PAUSE") {
      const controller = activeRuns.get(payload.serverRunId);
      if (controller) controller.paused = true;
      localDb("updateRun", { serverRunId: payload.serverRunId, patch: { paused: true, status: "paused" } });
      sendResponse({ success: true });
      return false;
    }

    if (type === "KOCVIP_LOCAL_INVITE_RESUME") {
      const runId = payload.serverRunId || currentActiveRun?.serverRunId;
      const controller = runId ? activeRuns.get(runId) : null;
      if (controller) {
        controller.paused = false;
        if (runId) kickedRuns.add(runId);
      } else if (runId) {
        localDb("getManifest", { serverRunId: runId }).then(manifest => {
          if (manifest) executeRun(manifest);
          else {
            localDb("getRun", { serverRunId: runId }).then(run => {
              if (run) executeRun(run);
            });
          }
        });
      }
      if (runId) {
        localDb("updateRun", { serverRunId: runId, patch: { paused: false, status: "running" } });
      }
      sendResponse({ success: true });
      return false;
    }

    if (type === "KOCVIP_LOCAL_INVITE_STOP") {
      const runId = payload.serverRunId || currentActiveRun?.serverRunId;
      if (runId) {
        const controller = activeRuns.get(runId);
        if (controller) { controller.cancelled = true; controller.paused = false; }
        localDb("cancelRun", { serverRunId: runId });
      }
      activeRuns.forEach(c => { c.cancelled = true; c.paused = false; });
      if (currentActiveRun) {
        currentActiveRun.status = "cancelled";
        currentActiveRun.completed = true;
        currentActiveRun.finishedAt = Date.now();
        renderMiniBar();
      }
      emitProgress({
        serverRunId: runId,
        status: "cancelled",
        message: "Đã hủy bỏ đợt mời theo yêu cầu."
      });
      try {
        localStorage.removeItem("kocvip_last_run_id");
        safeStorageRemove(["kocvip_active_run_id", "kocvip_last_run_id", "kocvip_run_start_time"]);
      } catch {}
      sendResponse({ success: true, data: { stopped: true } });
      return false;
    }

    // Quét trùng độc lập siêu tốc (Fast-Sweep)
    if (type === "KOCVIP_QUET_TRUNG_DOC_LAP") {
      // Phản hồi ngay lập tức cho background và popup để triệt tiêu lỗi timeout 12s
      sendResponse({ success: true, data: { started: true } });

      const dryRunId = `check_${Date.now()}`;
      currentActiveRun = {
        serverRunId: dryRunId,
        status: "running",
        isDryRun: true,
        draft: payload.draft || { title: "Kiểm trùng KOC" },
        totalRecipients: (payload.creators || []).length,
        processed: 0,
        sent: 0,
        skipped: 0,
        failed: 0,
        startedAt: Date.now(),
        logs: [],
        dismissed: false,
      };
      renderMiniBar();

      (async () => {
        try {
          const kq = await quetTrungDocLap(payload, tienDo => {
            if (currentActiveRun) {
              currentActiveRun.processed = tienDo.daQuet || 0;
              currentActiveRun.sent = tienDo.sach || 0;
              currentActiveRun.skipped = tienDo.trung || 0;
              currentActiveRun.failed = tienDo.chuaXacDinh || 0;
              renderMiniBar();
            }
            try { chrome.runtime.sendMessage({ type: "KOCVIP_QUET_TRUNG_TIEN_DO", payload: { ...tienDo, dryRunId } }); } catch {}
          });
          if (currentActiveRun) {
            currentActiveRun.status = kq?.cancelled ? "cancelled" : "completed";
            currentActiveRun.completed = true;
            renderMiniBar();
          }
          try { chrome.runtime.sendMessage({ type: "KOCVIP_QUET_TRUNG_XONG", payload: { ...kq, dryRunId } }); } catch {}
        } catch (err) {
          if (currentActiveRun) {
            currentActiveRun.status = "failed";
            currentActiveRun.completed = true;
            renderMiniBar();
          }
          try { chrome.runtime.sendMessage({ type: "KOCVIP_QUET_TRUNG_XONG", payload: { loi: String(err?.message || err), dryRunId } }); } catch {}
        }
      })();
      return false;
    }

    if (type === "KOCVIP_QUET_TRUNG_CANCEL") {
      isQuetTrungCancelled = true;
      if (currentActiveRun && currentActiveRun.isDryRun) {
        currentActiveRun.status = "cancelled";
        currentActiveRun.completed = true;
        renderMiniBar();
      }
      sendResponse({ success: true });
      return false;
    }

    if (type === "KOCVIP_EXECUTE_PAGE") {
      (async () => {
        try {
          const res = await executeInPage(payload);
          sendResponse({ success: true, data: res?.body?.data || res?.body || res });
        } catch (e) {
          sendResponse({ success: false, error: e.message });
        }
      })();
      return true;
    }

    if (type === "KOCVIP_CALL_TIKTOK_API") {
      (async () => {
        try {
          const res = await executeInPage({
            method: payload?.method || "POST",
            path: payload?.endpoint,
            query: payload?.query || {},
            body: payload?.body || {},
          });
          const body = res?.body || res;
          sendResponse({ success: true, result: body, ok: res?.ok });
        } catch (err) {
          sendResponse({ success: false, error: err.message });
        }
      })();
      return true;
    }

    if (type === "KOCVIP_EXECUTE_TIKTOK_PRODUCT_LIST") {
      (async () => {
        if (typeof window !== "undefined" && window.location) {
          const path = String(window.location.pathname || "").toLowerCase();
          if (path.includes("/login") || path.includes("/passport")) {
            sendResponse({
              success: false,
              notLoggedIn: true,
              error: "Tài khoản TikTok chưa đăng nhập (đang ở trang đăng nhập). Vui lòng đăng nhập trên TikTok Shop.",
            });
            return;
          }
        }

        const page = Number(payload.page || payload.page_number || payload.cur_page || 1);
        const pageSize = Number(payload.pageSize || payload.page_size || 50);
        const keyword = String(payload.keyword || "").trim();
        const isAffiliate = typeof window !== "undefined" && (window.location.hostname.includes("affiliate.tiktok.com") || window.location.hostname.includes("affiliate"));
        const context = getShopContext();
        const shopIdParam = String(payload.shopId || context?.shopId || "").trim();

        // 1. Nếu đang ở trang Affiliate (affiliate.tiktok.com), ưu tiên gọi Open Collaboration API để lấy đúng % Hoa hồng tiêu chuẩn và Hoa hồng Ads
        if (isAffiliate) {
          try {
            const openCollabRes = await executeInPage({
              method: "POST",
              path: "/api/v1/affiliate/open_collaboration/promote_products/list",
              body: {
                shop_id: shopIdParam,
                cur_page: page,
                page_size: pageSize,
                search_params: keyword ? [{ search_key: 10, search_value: keyword, status: 1 }] : [],
              },
            });
            if (openCollabRes?.ok && Number(openCollabRes?.body?.code ?? -1) === 0 && (Array.isArray(openCollabRes?.body?.products) || openCollabRes?.body?.total_num !== undefined)) {
              console.log("[KOC VIP] Lấy sản phẩm thành công từ API Open Collaboration (chuẩn hoa hồng Thường & Ads):", openCollabRes.body);
              sendResponse({ success: true, result: openCollabRes?.body || openCollabRes });
              return;
            }
          } catch (eCollab) {
            console.warn("[KOC VIP] Gọi API Open Collaboration chưa được, thử các cổng tiếp theo:", eCollab);
          }
        }

        // 2. Thử gọi API chuẩn Quản lý sản phẩm Shop (Seller Center) để lấy đúng Tab "Trên kệ" (CHỈ GỌI KHI ĐANG Ở DOMAIN SELLER)
        const isSellerDomain = typeof window !== "undefined" && window.location.hostname.includes("seller");
        if (isSellerDomain) {
          try {
            const sellerRes = await executeInPage({
              method: "GET",
              path: "/api/v1/product/local/products/list",
              query: {
                profile: "1",
                tab_id: "2", // BẮT BUỘC: Tab "Trên kệ"
                page_number: String(page),
                page_size: String(pageSize),
                product_sort_fields: "3", // Chuẩn sắp xếp Seller Center
                product_sort_types: "0",   // Giảm dần
                sku_number: "100", // Quét toàn bộ danh sách SKU & phân loại biến thể
                is_need_target_stock: "true",
                same_product_page_size: "3",
                is_need_clearance_tag: "true",
                locale: "vi-VN",
                language: "vi-VN",
                ...(keyword ? { keyword, product_name: keyword } : {}),
              },
            });

            if (sellerRes?.ok && Number(sellerRes?.body?.code ?? -1) === 0 && (sellerRes?.body?.data?.products || sellerRes?.body?.data?.total_product_count !== undefined)) {
              console.log("[KOC VIP] Lấy sản phẩm thành công từ API Seller Shop (Trên kệ):", sellerRes.body.data);
              sendResponse({ success: true, result: sellerRes?.body || sellerRes });
              return;
            }
          } catch (eSeller) {
            console.log("[KOC VIP] Không tải được từ API Seller Shop, thử kiểm tra tab Affiliate:", eSeller?.message || eSeller);
          }
        }

        // 2. Fallback sang cổng Affiliate nếu đang ở domain Affiliate
        const isAffiliatePage = typeof window !== "undefined" && window.location.hostname.includes("affiliate");
        if (!isAffiliatePage) {
          sendResponse({
            success: false,
            error: "Tab hiện tại không hỗ trợ tải danh mục sản phẩm. Vui lòng mở trang Quản lý sản phẩm (seller-vn.tiktok.com) hoặc trang Tiếp thị liên kết (affiliate.tiktok.com).",
          });
          return;
        }

        const searchParams = keyword ? [{ key: 1, search_type: 1, value: keyword }] : [];
        const body = {
          cur_page: page,
          page_number: page,
          page_size: pageSize,
          search_params: searchParams,
          source: 2,
        };
        console.log("[KOC VIP] Quét sản phẩm trang:", page, "kích thước:", pageSize, body);
        const res = await executeInPage({
          method: "POST",
          path: "/api/v1/affiliate/product_selection/list",
          body,
        });
        console.log("[KOC VIP] Kết quả TikTok trả về cho sản phẩm:", res);
        if (!res?.ok || (res.body?.code !== undefined && Number(res.body.code) !== 0)) {
          const errMsg = res?.body?.message || res?.error || `HTTP ${res?.httpStatus || 400}`;
          const errCode = res?.body?.code ?? res?.httpStatus ?? -1;
          const isAuthError = Number(errCode) === 98001002 || Number(errCode) === 98001003 || /log in|login|đăng nhập/i.test(errMsg);
          if (isAuthError) {
            console.log("[KOC VIP] Phiên đăng nhập TikTok đã hết hạn hoặc chưa đăng nhập:", errMsg);
            sendResponse({
              success: false,
              notLoggedIn: true,
              error: "Phiên đăng nhập TikTok đã hết hạn hoặc chưa đăng nhập. Vui lòng đăng nhập lại TikTok.",
            });
            return;
          }
          throw new Error(`TikTok lỗi (Code ${errCode}): ${errMsg}`);
        }
        sendResponse({ success: true, result: res?.body || res });
      })().catch(err => {
        const errMsg = String(err?.message || err);
        console.log("[KOC VIP] Kết quả nạp sản phẩm:", errMsg);
        sendResponse({ success: false, error: errMsg });
      });
      return true;
    }

    if (type === "KOCVIP_IMPORT_CHECK_HANDLES") {
      (async () => {
        const handleNames = Array.isArray(payload.handleNames) ? payload.handleNames : [];
        const res = await executeInPage({
          method: "POST",
          path: "/api/v1/oec/affiliate/crm/creator/import_check",
          body: { handle_names: handleNames },
        });
        if (!res?.ok || (res.body?.code !== undefined && Number(res.body.code) !== 0)) {
          const errMsg = res?.body?.message || res?.error || `HTTP ${res?.httpStatus || 400}`;
          const errCode = res?.body?.code ?? res?.httpStatus ?? -1;
          throw new Error(`TikTok lỗi tra cứu ID (Code ${errCode}): ${errMsg}`);
        }
        sendResponse({ success: true, result: res?.body || res });
      })().catch(err => sendResponse({ success: false, error: String(err?.message || err) }));
      return true;
    }

    if (type === "KOCVIP_PING") {
      sendResponse({ pong: true, version: CLIENT_VERSION });
      return false;
    }

    if (type === "KOCVIP_TOGGLE_MODAL") {
      toggleModal();
      sendResponse({ success: true, opened: overlayHost?.style.display === "flex" });
      return true;
    }

    if (type === "KOCVIP_FOCUS_CAPTCHA") {
      hideModal();
      sendResponse({ success: true });
      return true;
    }
  });

  // =========================================================================
  // GIAO DIỆN MODAL RỘNG TRỰC TIẾP TRÊN TRANG TIKTOK (THAY THẾ SIDE PANEL HẸP)
  // =========================================================================
  let overlayHost = null;
  let overlayIframe = null;

  function initInPageOverlay() {
    if (!isExtensionValid()) return;

    // 1. Tạo Overlay Host & Iframe modal (nếu chưa có)
    if (!overlayHost || !document.getElementById("kocvip-inpage-overlay-host")) {
      const existingHost = document.getElementById("kocvip-inpage-overlay-host");
      if (existingHost) existingHost.remove();

      overlayHost = document.createElement("div");
      overlayHost.id = "kocvip-inpage-overlay-host";
      overlayHost.style.cssText = `
        position: fixed;
        inset: 0;
        z-index: 2147483647;
        background: rgba(15, 23, 42, 0.72);
        display: none;
        align-items: center;
        justify-content: center;
      `;

      overlayIframe = document.createElement("iframe");
      overlayIframe.src = safeGetURL("koc-vip/ui/index.html");
      overlayIframe.allow = "clipboard-read; clipboard-write";
      const isSavedMax = localStorage.getItem("kocvip_is_maximized") === "true";
      if (isSavedMax) {
        overlayIframe.dataset.maximized = "true";
        overlayIframe.style.cssText = `
          width: 100vw;
          height: 100vh;
          max-width: 100vw;
          max-height: 100vh;
          border: 0;
          border-radius: 0;
          box-shadow: none;
          background: #F8F7FC;
          overflow: hidden;
        `;
      } else {
        overlayIframe.style.cssText = `
          width: min(1560px, 98vw);
          height: min(96vh, 950px);
          border: 0;
          border-radius: 14px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.45);
          background: #F8F7FC;
          overflow: hidden;
        `;
      }

      overlayHost.appendChild(overlayIframe);
      (document.body || document.documentElement).appendChild(overlayHost);

      // Bấm ra vùng backdrop xám thì đóng
      overlayHost.addEventListener("click", (e) => {
        if (e.target === overlayHost) {
          hideModal();
        }
      });
    }

    // Dọn dẹp DOM & LocalStorage cũ nếu còn sót lại từ bản trước
    const oldStonkFab = document.getElementById("kocvip-inpage-fab-stonk");
    if (oldStonkFab) oldStonkFab.remove();
    try {
      localStorage.removeItem("kocvip_last_view_type");
      localStorage.removeItem("kocvip_pending_bridge_kocs");
    } catch {}

    // Nút tròn nổi Mascot Chú Gà (Mời KOC VIP) trên trang TikTok Shop
    let fab = document.getElementById("kocvip-inpage-fab");

    const savedTop = localStorage.getItem("kocvip_fab_top") || "40%";
    const baseTopPx = savedTop.endsWith("%") ? Math.round((window.innerHeight * parseFloat(savedTop)) / 100) : (parseInt(savedTop, 10) || 240);

    // ── NÚT TRÒN: CHÚ GÀ MASCOT (MỜI KOC VIP) ──
    if (!fab) {
      fab = document.createElement("div");
      fab.id = "kocvip-inpage-fab";
      fab.title = "Mời hàng loạt KOC VIP";

      const chickenImgUrl = safeGetURL("koc-vip/icons/icon128.png");
      fab.innerHTML = `
        <div class="kocvip-fab-inner" style="width:48px;height:48px;border-radius:50%;overflow:hidden;background:#fff;display:flex;align-items:center;justify-content:center;border:2px solid #fff;box-shadow:inset 0 0 4px rgba(0,0,0,0.15);pointer-events:none;">
          <img src="${chickenImgUrl}" alt="KOC VIP" draggable="false" style="width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;" />
        </div>
      `;

      fab.style.cssText = `
        position: fixed !important;
        right: 6px !important;
        top: ${baseTopPx}px !important;
        width: 58px !important;
        height: 58px !important;
        border-radius: 50% !important;
        padding: 0 !important;
        margin: 0 !important;
        background: radial-gradient(circle, #ff69b4 0%, #f43f5e 60%, #e11d48 100%) !important;
        box-shadow: 0 0 18px 5px rgba(244, 63, 94, 0.55), 0 0 32px 10px rgba(236, 72, 153, 0.35), 0 4px 14px rgba(0, 0, 0, 0.25) !important;
        cursor: pointer !important;
        z-index: 2147483646 !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        user-select: none !important;
        transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease !important;
        box-sizing: border-box !important;
      `;

      fab.onmouseenter = () => {
        fab.style.transform = "scale(1.12) translateX(-2px)";
        fab.style.boxShadow = "0 0 24px 8px rgba(244, 63, 94, 0.75), 0 0 40px 14px rgba(236, 72, 153, 0.5), 0 6px 18px rgba(0, 0, 0, 0.3)";
      };
      fab.onmouseleave = () => {
        fab.style.transform = "scale(1) translateX(0)";
        fab.style.boxShadow = "0 0 18px 5px rgba(244, 63, 94, 0.55), 0 0 32px 10px rgba(236, 72, 153, 0.35), 0 4px 14px rgba(0, 0, 0, 0.25)";
      };

      (document.body || document.documentElement).appendChild(fab);
    }

    // ── KÉO THẢ VÀ CLICK NÚT TRÒN ──
    let isMouseDown = false;
    let startY = 0;
    let initialTop = 0;
    let hasDragged = false;
    let dragStartTime = 0;
    let totalDragDist = 0;

    function handleDragStart(e) {
      if (e.button !== 0) return;
      isMouseDown = true;
      hasDragged = false;
      totalDragDist = 0;
      dragStartTime = Date.now();
      startY = e.clientY;
      initialTop = parseInt(fab.style.top, 10) || baseTopPx;
      fab.style.transition = "none";
    }

    fab.addEventListener("mousedown", handleDragStart);

    window.addEventListener("mousemove", (e) => {
      if (!isMouseDown) return;
      const deltaY = e.clientY - startY;
      totalDragDist = Math.abs(deltaY);
      // Nâng ngưỡng kéo di chuyển lên 20px và giữ chuột trên 160ms để không nhận nhầm cú click chuột
      if (totalDragDist > 20 && (Date.now() - dragStartTime > 160)) {
        hasDragged = true;
        fab.style.cursor = "grabbing";
        const newTop = Math.max(10, Math.min(window.innerHeight - 140, initialTop + deltaY));
        fab.style.top = `${newTop}px`;
      }
    });

    window.addEventListener("mouseup", () => {
      if (!isMouseDown) return;
      isMouseDown = false;
      fab.style.cursor = "pointer";
      fab.style.transition = "transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease";
      if (hasDragged) {
        try {
          localStorage.setItem("kocvip_fab_top", `${parseInt(fab.style.top, 10)}px`);
        } catch {}
        setTimeout(() => { hasDragged = false; }, 120);
      }
    });

    // Bấm Nút ➔ Mở Form Mời KOC VIP tức thì 100%
    fab.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (hasDragged || totalDragDist > 16) {
        hasDragged = false;
        totalDragDist = 0;
        return;
      }
      toggleModal();
    });
  }

  // Phóng to toàn màn hình TikTok hoặc thu nhỏ về kích thước chuẩn
  function toggleMaximize(forceState) {
    if (!overlayIframe || !overlayHost) return;
    const shouldMax = forceState !== undefined ? !!forceState : !overlayIframe.dataset.maximized;
    if (shouldMax) {
      overlayIframe.dataset.maximized = "true";
      overlayIframe.style.width = "100vw";
      overlayIframe.style.height = "100vh";
      overlayIframe.style.maxWidth = "100vw";
      overlayIframe.style.maxHeight = "100vh";
      overlayIframe.style.borderRadius = "0";
      overlayHost.style.padding = "0";
      try { localStorage.setItem("kocvip_is_maximized", "true"); } catch {}
    } else {
      delete overlayIframe.dataset.maximized;
      overlayIframe.style.width = "min(1560px, 98vw)";
      overlayIframe.style.height = "min(96vh, 950px)";
      overlayIframe.style.maxWidth = "";
      overlayIframe.style.maxHeight = "";
      overlayIframe.style.borderRadius = "14px";
      overlayHost.style.padding = "";
      try { localStorage.setItem("kocvip_is_maximized", "false"); } catch {}
    }
  }

  let lastPendingKocsToImport = null;

  function dispatchPendingKocsToIframe() {
    if (!lastPendingKocsToImport || !Array.isArray(lastPendingKocsToImport) || !lastPendingKocsToImport.length) return;
    if (overlayIframe?.contentWindow) {
      try {
        overlayIframe.contentWindow.postMessage({
          type: "KOCVIP_LOAD_EXTERNAL_KOCS",
          kocs: lastPendingKocsToImport
        }, "*");
      } catch {}
    }
  }

  function handleImportKocsRequest(kocs) {
    if (!Array.isArray(kocs) || !kocs.length) return;
    lastPendingKocsToImport = kocs;
    try {
      safeStorageSet({ kocvip_pending_import_kocs: kocs });
    } catch {}
    try {
      localStorage.setItem("kocvip_pending_import_kocs", JSON.stringify(kocs));
    } catch {}

    showModal();

    dispatchPendingKocsToIframe();
    [100, 300, 600, 1000, 1800, 3000].forEach(delay => {
      setTimeout(dispatchPendingKocsToIframe, delay);
    });
  }

  // Lắng nghe đóng / thu nhỏ / phóng to / hủy / chuyển đổi từ bên trong iframe & nhận KOC từ bên ngoài
  window.addEventListener("message", (e) => {
    if (e.data?.type === "KOCVIP_OPEN_WITH_KOCS" && Array.isArray(e.data.kocs)) {
      handleImportKocsRequest(e.data.kocs);
      return;
    }
    if (e.data?.type === "KOCVIP_UI_READY") {
      dispatchPendingKocsToIframe();
      return;
    }
    if (e.data?.type === "KOCVIP_LOAD_EXTERNAL_KOCS_ACK") {
      lastPendingKocsToImport = null;
      return;
    }
    if (e.data?.type === "KOCVIP_DIRECT_API_REQUEST" && e.data.requestId && e.data.payload) {
      const { requestId, payload } = e.data;
      const iframeWin = overlayIframe?.contentWindow;
      executeInPage(payload)
        .then(res => {
          const data = res?.body?.data || res?.body || res;
          iframeWin?.postMessage({ type: "KOCVIP_DIRECT_API_RESPONSE", requestId, data }, "*");
        })
        .catch(err => {
          iframeWin?.postMessage({ type: "KOCVIP_DIRECT_API_RESPONSE", requestId, error: String(err?.message || err) }, "*");
        });
    } else if (e.data?.type === "KOCVIP_CLOSE_OVERLAY" || e.data?.type === "KOCVIP_MINIMIZE_OVERLAY") {
      hideModal();
    } else if (e.data?.type === "KOCVIP_TOGGLE_MAXIMIZE") {
      toggleMaximize(e.data.isMaximized);
    } else if (e.data?.type === "KOCVIP_INVITE_CONTROL" && e.data.payload?.action === "stop") {
      const runId = e.data.payload.serverRunId || currentActiveRun?.serverRunId;
      if (runId) {
        const controller = activeRuns.get(runId);
        if (controller) { controller.cancelled = true; controller.paused = false; }
        localDb("cancelRun", { serverRunId: runId });
      }
      activeRuns.forEach(c => { c.cancelled = true; c.paused = false; });
      if (currentActiveRun) {
        currentActiveRun.status = "cancelled";
        currentActiveRun.completed = true;
        currentActiveRun.finishedAt = Date.now();
        renderMiniBar();
      }
      emitProgress({
        serverRunId: runId,
        status: "cancelled",
        message: "Đã hủy bỏ đợt mời theo yêu cầu."
      });
      try {
        localStorage.removeItem("kocvip_last_run_id");
        safeStorageRemove(["kocvip_active_run_id", "kocvip_last_run_id", "kocvip_run_start_time"]);
      } catch {}
    }
  });

  // Lắng nghe CustomEvent trực tiếp trên trang nếu gửi qua CustomEvent
  window.addEventListener("KOCVIP_OPEN_WITH_KOCS_EVENT", (e) => {
    const kocs = e.detail?.kocs;
    if (Array.isArray(kocs) && kocs.length) {
      handleImportKocsRequest(kocs);
    }
  });

  // Phím tắt Esc trên trang để thu nhỏ modal
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlayHost && overlayHost.style.display === "flex") {
      hideModal();
    }
  });

  // =========================================================================
  // MINI BAR QUẢN LÝ TIẾN TRÌNH CHẠY NGẦM (100% LOCAL TRÊN TIKTOK)
  // =========================================================================
  let currentActiveRun = null;
  let miniBarEl = null;
  let miniBarTimer = null;

  function formatNumberVN(num) {
    return Number(num || 0).toLocaleString("vi-VN");
  }

  function formatStopwatch(ms) {
    const totalSec = Math.floor(Math.max(0, ms) / 1000);
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const p = n => String(n).padStart(2, "0");
    if (hrs > 0) return `${p(hrs)}:${p(mins)}:${p(secs)}`;
    return `${p(mins)}:${p(secs)}`;
  }

  function ensureMiniBar() {
    if (!isExtensionValid()) return null;
    let mb = document.getElementById("kocvip-inpage-minibar");
    if (mb) return mb;

    let savedRight = "24px";
    let savedBottom = "24px";
    try {
      const sr = localStorage.getItem("kocvip_minibar_right");
      const sb = localStorage.getItem("kocvip_minibar_bottom");
      if (sr) savedRight = sr;
      if (sb) savedBottom = sb;
    } catch {}

    mb = document.createElement("div");
    mb.id = "kocvip-inpage-minibar";
    mb.className = "nhatminh-minibar";
    mb.title = "Bấm để mở rộng cửa sổ đầy đủ";
    mb.style.cssText = `
      position: fixed !important;
      right: ${savedRight} !important;
      bottom: ${savedBottom} !important;
      top: auto !important;
      left: auto !important;
      z-index: 2147483647 !important;
      width: 380px !important;
      background: #ffffff !important;
      border: 1px solid #ddd6fe !important;
      border-radius: 16px !important;
      box-shadow: 0 16px 40px rgba(46, 16, 101, 0.28), 0 0 0 1px rgba(124, 58, 237, 0.1) !important;
      overflow: hidden !important;
      cursor: pointer !important;
      transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.22s ease !important;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
      box-sizing: border-box !important;
      display: none;
      flex-direction: column !important;
      user-select: none !important;
    `;

    mb.innerHTML = `
      <style>
        #kocvip-inpage-minibar:hover {
          transform: translateY(-3px) !important;
          box-shadow: 0 20px 48px rgba(46, 16, 101, 0.35) !important;
          border-color: #c4b5fd !important;
        }
        .minibar-header {
          padding: 9px 14px !important;
          background: linear-gradient(135deg, #2e1065, #6d28d9 60%, #db2777) !important;
          color: #ffffff !important;
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
        }
        .minibar-title-group {
          display: flex !important;
          align-items: center !important;
          gap: 8px !important;
          min-width: 0 !important;
        }
        .live-dot {
          width: 8px !important;
          height: 8px !important;
          background-color: #4ade80 !important;
          border-radius: 50% !important;
          box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.8) !important;
          animation: livePulse 1.5s infinite !important;
          flex-shrink: 0 !important;
        }
        @keyframes livePulse {
          0% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.8); }
          70% { box-shadow: 0 0 0 7px rgba(74, 222, 128, 0); }
          100% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0); }
        }
        .minibar-title {
          font-size: 12px !important;
          font-weight: 700 !important;
          max-width: 220px !important;
          white-space: nowrap !important;
          overflow: hidden !important;
          text-overflow: ellipsis !important;
          letter-spacing: 0.3px !important;
        }
        .minibar-actions-head {
          display: flex !important;
          align-items: center !important;
          gap: 6px !important;
        }
        .btn-icon-head {
          background: rgba(255, 255, 255, 0.15) !important;
          border: 1px solid rgba(255, 255, 255, 0.3) !important;
          color: #fff !important;
          border-radius: 6px !important;
          width: 24px !important;
          height: 24px !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          font-size: 13px !important;
          cursor: pointer !important;
          padding: 0 !important;
          transition: background 0.15s !important;
        }
        .btn-icon-head:hover {
          background: rgba(255, 255, 255, 0.3) !important;
        }
        .minibar-body {
          padding: 10px 14px !important;
          display: flex !important;
          flex-direction: column !important;
          gap: 8px !important;
          background: #ffffff !important;
        }
        .mini-progress {
          height: 6px !important;
          background: #eee7fb !important;
          border-radius: 999px !important;
          overflow: hidden !important;
          position: relative !important;
        }
        .mini-progress-bar {
          height: 100% !important;
          width: 0% !important;
          background: linear-gradient(90deg, #7c3aed, #ec4899) !important;
          border-radius: 999px !important;
          position: relative !important;
          transition: width 0.3s ease !important;
        }
        .mini-progress-bar::after {
          content: "" !important;
          position: absolute !important;
          top: 0 !important;
          left: 0 !important;
          bottom: 0 !important;
          right: 0 !important;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.7), transparent) !important;
          animation: shimmer 1.5s infinite !important;
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        .mini-stats-grid {
          display: grid !important;
          grid-template-columns: repeat(4, 1fr) !important;
          gap: 6px !important;
        }
        .mini-stat-card {
          background: #faf5ff !important;
          border: 1px solid #f3e8ff !important;
          border-radius: 8px !important;
          padding: 5px 4px !important;
          text-align: center !important;
        }
        .mini-stat-val {
          font-size: 14px !important;
          font-weight: 800 !important;
          line-height: 1.2 !important;
        }
        .mini-stat-label {
          font-size: 9.5px !important;
          color: #64748b !important;
          font-weight: 500 !important;
          margin-top: 1px !important;
        }
        .mini-footer-actions {
          display: flex !important;
          gap: 6px !important;
          margin-top: 2px !important;
        }
        .mini-btn {
          flex: 1 !important;
          padding: 6px 0 !important;
          border-radius: 7px !important;
          font-size: 11px !important;
          font-weight: 700 !important;
          cursor: pointer !important;
          border: none !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 4px !important;
          transition: all 0.15s ease !important;
        }
        .btn-pause {
          background: #fef3c7 !important;
          color: #b45309 !important;
          border: 1px solid #fde68a !important;
        }
        .btn-pause:hover {
          background: #fde68a !important;
        }
        .btn-expand {
          background: #f3e8ff !important;
          color: #7c3aed !important;
          border: 1px solid #e9d5ff !important;
        }
        .btn-expand:hover {
          background: #e9d5ff !important;
        }
      </style>

      <div class="minibar-header">
        <div class="minibar-title-group">
          <div class="live-dot" id="miniLiveDot" title="Đang chạy ngầm"></div>
          <span class="minibar-title" id="miniCampaignTitle">Chiến dịch KOC VIP</span>
        </div>
        <div class="minibar-actions-head">
          <button class="btn-icon-head" id="btnMiniExpandHead" title="Phóng to">⤢</button>
          <button class="btn-icon-head" id="btnMiniCloseHead" title="Đóng">✕</button>
        </div>
      </div>

      <div class="minibar-body">
        <div class="mini-progress">
          <div class="mini-progress-bar" id="miniProgressBar"></div>
        </div>

        <div class="mini-stats-grid">
          <div class="mini-stat-card">
            <div class="mini-stat-val" id="miniStatSent" style="color: #16a34a;">0</div>
            <div class="mini-stat-label">Đã gửi</div>
          </div>
          <div class="mini-stat-card">
            <div class="mini-stat-val" id="miniStatSkipped" style="color: #ea580c;">0</div>
            <div class="mini-stat-label">Bị trùng</div>
          </div>
          <div class="mini-stat-card">
            <div class="mini-stat-val" id="miniStatFailed" style="color: #dc2626;">0</div>
            <div class="mini-stat-label">Lỗi</div>
          </div>
          <div class="mini-stat-card">
            <div class="mini-stat-val" id="miniStatTotal" style="color: #6d28d9;">0</div>
            <div class="mini-stat-label">Tổng KOC</div>
          </div>
        </div>

        <div class="mini-footer-actions">
          <button class="mini-btn btn-pause" id="btnMiniTogglePause">⏸ Tạm dừng</button>
          <button class="mini-btn btn-expand" id="btnMiniExpandBottom">⤢ Phóng to</button>
        </div>
      </div>
    `;

    // Hỗ trợ kéo thả (drag & drop) thanh mini bar và lưu vị trí
    let isDragging = false;
    let startX = 0, startY = 0;
    let initialBottom = 24, initialRight = 24;
    let hasMoved = false;

    mb.addEventListener("mousedown", (e) => {
      if (e.target.closest("button") || e.target.closest(".mini-btn") || e.target.closest(".btn-icon-head")) return;
      isDragging = true;
      hasMoved = false;
      startX = e.clientX;
      startY = e.clientY;
      const rect = mb.getBoundingClientRect();
      initialBottom = window.innerHeight - rect.bottom;
      initialRight = window.innerWidth - rect.right;
      mb.style.cursor = "grabbing";

      const onMouseMove = (ev) => {
        if (!isDragging) return;
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
          hasMoved = true;
        }
        let newBottom = initialBottom - dy;
        let newRight = initialRight - dx;

        newBottom = Math.max(10, Math.min(window.innerHeight - 140, newBottom));
        newRight = Math.max(10, Math.min(window.innerWidth - 400, newRight));

        mb.style.bottom = `${newBottom}px`;
        mb.style.right = `${newRight}px`;
        mb.style.top = "auto";
        mb.style.left = "auto";
      };

      const onMouseUp = () => {
        if (!isDragging) return;
        isDragging = false;
        mb.style.cursor = "pointer";
        document.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseup", onMouseUp);
        if (hasMoved) {
          try {
            localStorage.setItem("kocvip_minibar_bottom", mb.style.bottom);
            localStorage.setItem("kocvip_minibar_right", mb.style.right);
          } catch {}
        }
      };

      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("mouseup", onMouseUp);
    });

    mb.addEventListener("click", (e) => {
      if (hasMoved) {
        hasMoved = false;
        return;
      }
      if (e.target.closest("button") || e.target.closest(".mini-btn") || e.target.closest(".btn-icon-head")) return;
      showModal(currentActiveRun?.serverRunId);
    });

    mb.querySelector("#btnMiniExpandHead")?.addEventListener("click", (e) => {
      e.stopPropagation();
      showModal(currentActiveRun?.serverRunId);
    });

    mb.querySelector("#btnMiniExpandBottom")?.addEventListener("click", (e) => {
      e.stopPropagation();
      showModal(currentActiveRun?.serverRunId);
    });

    mb.querySelector("#btnMiniCloseHead")?.addEventListener("click", (e) => {
      e.stopPropagation();
      hideMiniBar(true);
    });

    mb.querySelector("#btnMiniTogglePause")?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!currentActiveRun) return;
      const controller = activeRuns.get(currentActiveRun.serverRunId);
      const isPaused = controller?.paused || currentActiveRun.status === "paused";
      if (isPaused) {
        if (controller) {
          controller.paused = false;
          kickedRuns.add(currentActiveRun.serverRunId);
        }
        currentActiveRun.status = "running";
        localDb("updateRun", { serverRunId: currentActiveRun.serverRunId, patch: { paused: false, status: "running" } });
        try {
          chrome.runtime.sendMessage({
            type: "KOCVIP_INVITE_CONTROL",
            payload: { action: "resume", serverRunId: currentActiveRun.serverRunId }
          });
        } catch {}
      } else {
        if (controller) controller.paused = true;
        currentActiveRun.status = "paused";
        localDb("updateRun", { serverRunId: currentActiveRun.serverRunId, patch: { paused: true, status: "paused" } });
        try {
          chrome.runtime.sendMessage({
            type: "KOCVIP_INVITE_CONTROL",
            payload: { action: "pause", serverRunId: currentActiveRun.serverRunId }
          });
        } catch {}
      }
      renderMiniBar();
    });

    (document.body || document.documentElement).appendChild(mb);
    miniBarEl = mb;
    return mb;
  }

  function renderMiniBar() {
    if (!currentActiveRun) {
      if (miniBarEl) miniBarEl.style.display = "none";
      return;
    }

    const mb = ensureMiniBar();
    if (!mb) return;

    const isModalOpen = overlayHost && overlayHost.style.display === "flex";
    if (isModalOpen) {
      mb.style.display = "none";
      return;
    }
    mb.style.display = "flex";

    const elTitle = mb.querySelector("#miniCampaignTitle");
    const elLiveDot = mb.querySelector("#miniLiveDot");
    const elProgress = mb.querySelector("#miniProgressBar");
    const elSent = mb.querySelector("#miniStatSent");
    const elSkipped = mb.querySelector("#miniStatSkipped");
    const elFailed = mb.querySelector("#miniStatFailed");
    const elTotal = mb.querySelector("#miniStatTotal");
    const btnPause = mb.querySelector("#btnMiniTogglePause");

    const total = currentActiveRun.totalRecipients || 0;
    const sent = currentActiveRun.sent || 0;
    const skipped = (currentActiveRun.skipped || 0) + (currentActiveRun.waiting || 0);
    const failed = currentActiveRun.failed || 0;
    const processed = sent + skipped + failed;
    const pct = total > 0 ? Math.min(100, Math.round((processed / total) * 100)) : 0;
    const isCompleted = currentActiveRun.completed || currentActiveRun.status === "completed" || currentActiveRun.status === "cancelled";
    const isPaused = currentActiveRun.status === "paused";

    if (elTitle) {
      let campName = currentActiveRun.isDryRun
        ? "⚡ Kiểm trùng KOC"
        : (currentActiveRun.draft?.title || currentActiveRun.serverRunId || "Chiến dịch mời KOC");
      if (isCompleted) {
        campName = currentActiveRun.isDryRun ? "✅ Đã kiểm trùng xong" : "✅ Hoàn tất mời KOC";
      }
      elTitle.textContent = campName;
      elTitle.title = campName;
    }

    if (elProgress) {
      elProgress.style.width = `${pct}%`;
    }

    if (elSent) elSent.textContent = formatNumberVN(sent);
    if (elSkipped) elSkipped.textContent = formatNumberVN(skipped);
    if (elFailed) elFailed.textContent = formatNumberVN(failed);
    if (elTotal) elTotal.textContent = formatNumberVN(total);

    if (btnPause) {
      if (isCompleted) {
        btnPause.textContent = currentActiveRun.status === "cancelled" ? "⏹ Đã hủy" : "✅ Hoàn tất";
        btnPause.style.background = "#dcfce7";
        btnPause.style.color = "#15803d";
        btnPause.style.borderColor = "#bbf7d0";
      } else if (isPaused) {
        btnPause.textContent = "▶ Tiếp tục";
        btnPause.style.background = "#eff6ff";
        btnPause.style.color = "#1d4ed8";
        btnPause.style.borderColor = "#bfdbfe";
      } else {
        btnPause.textContent = "⏸ Tạm dừng";
        btnPause.style.background = "#fef3c7";
        btnPause.style.color = "#b45309";
        btnPause.style.borderColor = "#fde68a";
      }
    }

    if (elLiveDot) {
      if (isCompleted) {
        elLiveDot.style.animation = "none";
        elLiveDot.style.background = currentActiveRun.status === "cancelled" ? "#ef4444" : "#22c55e";
      } else if (isPaused) {
        elLiveDot.style.animation = "none";
        elLiveDot.style.background = "#f59e0b";
      } else {
        elLiveDot.style.animation = "livePulse 1.5s infinite";
        elLiveDot.style.background = "#4ade80";
      }
    }
  }

  function startMiniBarTimer() {
    if (miniBarTimer) clearInterval(miniBarTimer);
    miniBarTimer = setInterval(() => {
      if (!currentActiveRun) {
        clearInterval(miniBarTimer);
        return;
      }
      renderMiniBar();
    }, 1000);
  }

  function showMiniBar() {
    if (currentActiveRun) {
      renderMiniBar();
      startMiniBarTimer();
    }
  }

  function hideMiniBar(dismiss = false) {
    if (dismiss && currentActiveRun) {
      currentActiveRun.dismissed = true;
    }
    if (miniBarEl) miniBarEl.style.display = "none";
    if (miniBarTimer && dismiss) {
      clearInterval(miniBarTimer);
      miniBarTimer = null;
    }
  }

  // =========================================================================
  // CƠ CHẾ AUTO-RESUME: TỰ ĐỘNG KHÔI PHỤC KHI F5 / RELOAD TAB HOẶC RỚT MẠNG
  // =========================================================================
  async function autoResumeSweep() {
    try {
      if (!isExtensionValid()) return;
      // Nếu đợt mời đang chạy thực tế, tuyệt đối không chạy đè
      if (currentActiveRun && (currentActiveRun.status === "running" || activeRuns.has(currentActiveRun.serverRunId))) {
        return;
      }

      const activeRunId = (await safeStorageGet(["kocvip_active_run_id"]))?.kocvip_active_run_id;

      if (!activeRunId || activeRuns.has(activeRunId)) return;

      const runRecord = await localDb("getRun", { serverRunId: activeRunId });
      if (!runRecord) {
        safeStorageRemove(["kocvip_active_run_id"]);
        return;
      }
      if (runRecord.status === "completed" || runRecord.status === "cancelled") {
        safeStorageRemove(["kocvip_active_run_id"]);
        return; // Đợt mời đã hoàn tất hoặc đã hủy -> Dọn dẹp và thoát!
      }

      let manifest = await localDb("getManifest", { serverRunId: activeRunId });
      if (!manifest || !manifest.serverRunId) {
        manifest = runRecord;
      }

      const chunks = await localDb("listChunks", { serverRunId: activeRunId });
      if (!Array.isArray(chunks) || chunks.length === 0) {
        safeStorageRemove(["kocvip_active_run_id"]);
        return;
      }

      // Chỉ lọc các chunk THỰC SỰ chưa hoàn tất theo TERMINAL_CHUNK_STATUSES
      const pendingChunks = chunks.filter(c => !TERMINAL_CHUNK_STATUSES.has(c.status));

      let sentCount = 0, skippedCount = 0, failedCount = 0, totalRecipientsCount = 0;
      chunks.forEach(c => {
        (c.recipients || []).forEach(r => {
          totalRecipientsCount++;
          if (r.status === "sent" || r.status === "verified_clean") sentCount++;
          else if (r.status === "skipped") skippedCount++;
          else if (r.status === "failed") failedCount++;
        });
      });

      const allDone = totalRecipientsCount > 0 && (sentCount + skippedCount + failedCount) >= totalRecipientsCount;
      if (allDone || pendingChunks.length === 0) {
        await localDb("updateRun", { serverRunId: activeRunId, patch: { status: "completed" } });
        safeStorageRemove(["kocvip_active_run_id", "kocvip_run_start_time"]);
        localStorage.removeItem("kocvip_active_run_id");
        return;
      }

      if (pendingChunks.length > 0) {
        emitLog(`[KOCVIP AUTO-RESUME 🚀] Phát hiện đợt mời dở dang (${activeRunId}): Đã gửi ${sentCount} KOC. Tự động tiếp tục từ KOC thứ #${sentCount + 1}...`);
        
        currentActiveRun = {
          serverRunId: activeRunId,
          status: "running",
          draft: manifest.draft || {},
          totalRecipients: manifest.totalKocs || (chunks.length * 50),
          startedAt: runRecord.startedAt || Date.now(),
          sent: sentCount,
          skipped: skippedCount,
          failed: failedCount,
          currentChunkIndex: chunks.length - pendingChunks.length + 1,
          totalChunks: chunks.length,
          completed: false,
        };

        showMiniBar();
        // Tiếp tục chạy ngầm
        executeRun(manifest);
      } else {
        await localDb("updateRun", { serverRunId: activeRunId, patch: { status: "completed" } });
        safeStorageRemove(["kocvip_active_run_id", "kocvip_run_start_time"]);
        localStorage.removeItem("kocvip_active_run_id");
      }
    } catch (err) {
      console.warn("[KOCVIP] Lỗi autoResumeSweep:", err);
    }
  }

  // Lắng nghe sự kiện Online / Offline
  window.addEventListener("online", () => {
    if (currentActiveRun && !currentActiveRun.completed && currentActiveRun.status === "paused") {
      emitLog("[KOCVIP 🌐] Đã có mạng Internet trở lại! Đang tiếp tục đợt mời...");
      const controller = activeRuns.get(currentActiveRun.serverRunId);
      if (controller) {
        controller.paused = false;
        kickedRuns.add(currentActiveRun.serverRunId);
      }
      currentActiveRun.status = "running";
      renderMiniBar();
    }
  });

  window.addEventListener("offline", () => {
    if (currentActiveRun && !currentActiveRun.completed && currentActiveRun.status === "running") {
      emitLog("[KOCVIP ⚠️] Mất kết nối Internet! Tự động tạm dừng đợt mời để bảo toàn dữ liệu...", true);
      const controller = activeRuns.get(currentActiveRun.serverRunId);
      if (controller) controller.paused = true;
      currentActiveRun.status = "paused";
      renderMiniBar();
    }
  });

  function showModal(targetRunId) {
    if (!isExtensionValid()) {
      alert("Tiện ích Mời KOC VIP vừa được cập nhật.\n\nVui lòng tải lại trang TikTok (ấn F5 hoặc Cmd+R) để mở bảng điều khiển!");
      location.reload();
      return;
    }
    initInPageOverlay();
    if (overlayHost) {
      // Chỉ mở tiến trình nếu đợt mời ĐANG CHẠY THỰC SỰ (chưa hoàn tất, chưa hủy, chưa thất bại)
      const isCurrentlyRunning = currentActiveRun && !currentActiveRun.completed &&
        currentActiveRun.status !== "completed" && currentActiveRun.status !== "cancelled" && currentActiveRun.status !== "failed";
      const runId = targetRunId || (isCurrentlyRunning ? currentActiveRun.serverRunId : null);

      const targetUrl = safeGetURL(runId ? `koc-vip/ui/index.html?runId=${encodeURIComponent(runId)}` : "koc-vip/ui/index.html");

      const sendOpenRunMsg = () => {
        if (!runId || !overlayIframe?.contentWindow) return;
        try {
          const snap = currentActiveRun ? { ...currentActiveRun } : null;
          overlayIframe.contentWindow.postMessage({
            type: "KOCVIP_OPEN_RUN",
            serverRunId: runId,
            snapshot: snap,
            // Gửi kèm log đã cache để UI replay lại sau khi mở to (tránh mất log)
            cachedLogs: (snap?.logs || []).slice(-1000),
          }, "*");
        } catch {}
      };

      if (overlayIframe) {
        const needsReload = !overlayIframe.src ||
          overlayIframe.src === "about:blank" ||
          (runId && !overlayIframe.src.includes(runId)) ||
          (!runId && !overlayIframe.src.includes("koc-vip/ui/index.html"));

        if (needsReload) {
          overlayIframe.onload = () => {
            dispatchPendingKocsToIframe();
            if (runId) {
              sendOpenRunMsg();
              setTimeout(sendOpenRunMsg, 100);
              setTimeout(sendOpenRunMsg, 300);
            }
          };
          overlayIframe.src = targetUrl;
        } else if (runId) {
          sendOpenRunMsg();
          setTimeout(sendOpenRunMsg, 100);
          setTimeout(sendOpenRunMsg, 300);
        } else {
          try {
            const { shopId: cShopId } = getShopContext();
            overlayIframe.contentWindow.postMessage({
              type: "KOCVIP_TAB_FOCUSED_OR_SHOWN",
              shopId: cShopId,
            }, "*");
          } catch {}
          dispatchPendingKocsToIframe();
        }
      }
      if (runId) {
        try {
          safeStorageSet({ kocvip_active_run_id: runId });
        } catch {}
      } else {
        // Không xóa kocvip_active_run_id khi chưa có currentActiveRun trong RAM (ví dụ vừa reload trang để giải captcha trước khi autoResumeSweep chạy)
        try {
          safeStorageGet(["kocvip_active_run_id"]).then(async (st) => {
            const pendingId = st?.kocvip_active_run_id;
            if (!pendingId) return;
            const runRec = await localDb("getRun", { serverRunId: pendingId }).catch(() => null);
            if (!runRec || runRec.status === "completed" || runRec.status === "cancelled") {
              safeStorageRemove(["kocvip_active_run_id", "kocvip_last_run_id"]);
              localStorage.removeItem("kocvip_last_run_id");
              return;
            }
            if (overlayIframe?.contentWindow) {
              overlayIframe.contentWindow.postMessage({
                type: "KOCVIP_OPEN_RUN",
                serverRunId: pendingId,
                snapshot: runRec,
              }, "*");
            }
          }).catch(() => {});
        } catch {}
      }
      const isSavedMax = localStorage.getItem("kocvip_is_maximized") === "true";
      toggleMaximize(isSavedMax);
      (document.body || document.documentElement).appendChild(overlayHost);
      overlayHost.style.zIndex = "2147483647";
      overlayHost.style.display = "flex";
      document.body.style.overflow = "hidden";
      hideMiniBar(false);
    }
  }

  function hideModal() {
    if (overlayHost) {
      overlayHost.style.display = "none";
      document.body.style.removeProperty("overflow");
    }
    if (currentActiveRun) {
      currentActiveRun.dismissed = false;
      showMiniBar();
    }
  }

  function toggleModal(targetRunId) {
    initInPageOverlay();
    if (overlayHost && overlayHost.style.display === "flex") {
      hideModal();
    } else {
      showModal(targetRunId);
    }
  }

  // Khởi tạo FAB khi trang tải xong và kiểm tra định kỳ để không bị mất khi chuyển route SPA
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      initInPageOverlay();
      setTimeout(autoResumeSweep, 2500);
    });
  } else {
    setTimeout(initInPageOverlay, 500);
    setTimeout(autoResumeSweep, 2500);
  }

  const fabPeriodicTimer = setInterval(() => {
    if (!isExtensionValid()) {
      clearInterval(fabPeriodicTimer);
      return;
    }
    if (!document.getElementById("kocvip-inpage-fab")) {
      initInPageOverlay();
    }
  }, 1500);
})();
