/**
 * KOC VIP - Background Service Worker.
 * Quản lý điều phối giao tiếp giữa Side Panel, Content Scripts và IndexedDB Cục bộ.
 * Không gọi bất kỳ máy chủ bên thứ ba nào.
 */
import { handleLocalInviteDbOperation, saveCatalogProducts, getCatalogProducts } from './local-invite-db.js';
import { DEFAULT_SHOP_PRODUCTS } from './default-products.js';

// Bộ nhớ đệm danh mục sản phẩm theo shopId
const catalogProductsCache = new Map();

async function ensureScriptsInTab(tabId) {
  if (!tabId) return false;

  // Luôn đảm bảo page-executor.js chạy trong MAIN world ở frame 0
  try {
    await chrome.scripting.executeScript({
      target: { tabId, frameIds: [0] },
      files: ["src/content/page-executor.js"],
      world: "MAIN",
    }).catch(async () => {
      await chrome.scripting.executeScript({
        target: { tabId, frameIds: [0] },
        files: ["koc-vip/src/content/page-executor.js"],
        world: "MAIN",
      });
    });
  } catch (e) {
    if (!/context invalidated|tab was closed|No frame with id/i.test(String(e?.message || e))) {
      console.warn("[KOC VIP] executeScript page-executor error:", e);
    }
  }

  // Luôn đảm bảo content scripts chạy trong ISOLATED world ở frame 0
  try {
    await chrome.scripting.executeScript({
      target: { tabId, frameIds: [0] },
      files: ["koc-vip/src/content/captcha-detector.js", "src/content/local-invite-executor.js"],
    }).catch(async () => {
      await chrome.scripting.executeScript({
        target: { tabId, frameIds: [0] },
        files: ["koc-vip/src/content/captcha-detector.js", "koc-vip/src/content/local-invite-executor.js"],
      });
    });
  } catch (e) {
    if (!/context invalidated|tab was closed|No frame with id/i.test(String(e?.message || e))) {
      console.warn("[KOC VIP] executeScript content scripts error:", e);
    }
  }

  await new Promise(r => setTimeout(r, 100));
  return true;
}

async function resolveTikTokTabId(sender) {
  if (sender?.tab?.id) {
    try {
      const tab = await chrome.tabs.get(sender.tab.id);
      if (tab?.url && /tiktok\.com|tiktokglobalshop\.com/i.test(tab.url) && !/login|passport/i.test(tab.url)) {
        return tab.id;
      }
    } catch {}
  }
  const tab = await findTikTokTab();
  return tab?.id || null;
}

async function sendToMainFrame(tabId, message, timeoutMs = 12000) {
  await ensureScriptsInTab(tabId);
  return new Promise((resolve, reject) => {
    let done = false;
    const timer = setTimeout(() => {
      if (!done) {
        done = true;
        reject(new Error(`Hết thời gian chờ phản hồi từ tab TikTok (${message.type || 'message'}) sau ${Math.round(timeoutMs / 1000)}s`));
      }
    }, timeoutMs);

    chrome.tabs.sendMessage(tabId, message, { frameId: 0 }, (response) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      if (chrome.runtime.lastError) {
        reject(new Error(chrome.runtime.lastError.message));
      } else {
        resolve(response);
      }
    });
  });
}

async function injectAllOpenTikTokTabs() {
  try {
    const tabs = await chrome.tabs.query({
      url: [
        "https://affiliate.tiktok.com/*",
        "https://affiliate-us.tiktok.com/*",
        "https://affiliate.tiktokglobalshop.com/*",
        "https://affiliate.tiktokshopglobalselling.com/*",
        "https://seller-vn.tiktok.com/*",
        "https://seller.tiktok.com/*",
        "https://seller-us.tiktok.com/*",
      ]
    });
    for (const tab of tabs) {
      if (tab.id && !tab.discarded) {
        await ensureScriptsInTab(tab.id).catch(() => {});
      }
    }
  } catch {}
}

// Tự động tiêm script vào mọi tab TikTok đang mở khi service worker khởi động
injectAllOpenTikTokTabs();
if (chrome.runtime.onInstalled) {
  chrome.runtime.onInstalled.addListener(() => {
    injectAllOpenTikTokTabs();
  });
}

// Mở UI rộng kiểu Modal in-page hoặc Tab mới (thay thế Side Panel hẹp)
chrome.action.onClicked.addListener(async (tab) => {
  try {
    if (tab?.id && tab.url && (tab.url.includes("affiliate.tiktok.com") || tab.url.includes("seller-vn.tiktok.com"))) {
      await ensureScriptsInTab(tab.id);
      const resp = await chrome.tabs.sendMessage(tab.id, { type: "KOCVIP_TOGGLE_MODAL" }, { frameId: 0 }).catch(() => null);
      if (resp?.success) return;
    }
  } catch {}
  chrome.tabs.create({ url: chrome.runtime.getURL("koc-vip/ui/index.html") });
});

async function findTikTokTab() {
  const tabs = await chrome.tabs.query({
    url: [
      "https://affiliate.tiktok.com/*",
      "https://affiliate-us.tiktok.com/*",
      "https://affiliate.tiktokglobalshop.com/*",
      "https://affiliate.tiktokshopglobalselling.com/*",
      "https://seller-vn.tiktok.com/*",
      "https://seller.tiktok.com/*",
      "https://seller-us.tiktok.com/*",
    ]
  });
  const validTabs = tabs.filter(t => !t.discarded && t.url && !/login|passport/i.test(t.url));
  const pool = validTabs.length > 0 ? validTabs : tabs.filter(t => !t.discarded);
  const sorted = pool.sort((a, b) => (Number(!!b.active) - Number(!!a.active)));
  return sorted[0] || null;
}

async function findAffiliateTab() {
  const tabs = await chrome.tabs.query({
    url: [
      "https://affiliate.tiktok.com/*",
      "https://affiliate-us.tiktok.com/*",
      "https://affiliate.tiktokglobalshop.com/*",
      "https://affiliate.tiktokshopglobalselling.com/*",
    ]
  });
  const validTabs = tabs.filter(t => !t.discarded && t.url && !/login|passport/i.test(t.url));
  const pool = validTabs.length > 0 ? validTabs : tabs.filter(t => !t.discarded);
  const sorted = pool.sort((a, b) => (Number(!!b.active) - Number(!!a.active)));
  return sorted[0] || null;
}

async function resolveAffiliateTabId(sender, shopId = "", region = "VN") {
  if (sender?.tab?.id) {
    try {
      const tab = await chrome.tabs.get(sender.tab.id);
      if (tab?.url && /affiliate(-us)?\.tiktok/i.test(tab.url)) {
        return tab.id;
      }
    } catch {}
  }

  const existing = await findAffiliateTab();
  if (existing?.id) return existing.id;

  // Nếu người dùng đang mở tab Seller Center (seller-vn.tiktok.com):
  // Tự động mở tab Affiliate tương ứng với Shop trong chế độ nền để gửi lời mời
  const targetRegion = region || "VN";
  const targetShopId = String(shopId || "").trim();
  const affUrl = (targetShopId && targetShopId !== "default")
    ? `https://affiliate.tiktok.com/affiliate/collaboration/target-invitation?shop_region=${targetRegion}&shop_id=${targetShopId}`
    : `https://affiliate.tiktok.com/affiliate/collaboration/open-collaboration?shop_region=${targetRegion}`;

  console.log("[KOC VIP] Tự động mở tab TikTok Affiliate để gửi lời mời:", affUrl);
  const newTab = await chrome.tabs.create({ url: affUrl, active: false });

  await new Promise(resolve => {
    let resolved = false;
    const timer = setTimeout(() => {
      if (!resolved) { resolved = true; chrome.tabs.onUpdated.removeListener(listener); resolve(); }
    }, 15000);

    function listener(tabId, info) {
      if (tabId === newTab.id && info.status === "complete") {
        if (!resolved) {
          resolved = true;
          clearTimeout(timer);
          chrome.tabs.onUpdated.removeListener(listener);
          resolve();
        }
      }
    }
    chrome.tabs.onUpdated.addListener(listener);
  });

  await ensureScriptsInTab(newTab.id);
  await new Promise(r => setTimeout(r, 1200));
  return newTab.id;
}

// Quản lý thông báo Desktop hệ thống khi TikTok yêu cầu giải Captcha
let activeCaptchaNotificationId = null;
let lastCaptchaNotificationTime = 0;

function showCaptchaDesktopNotification(msg) {
  const now = Date.now();
  // Chống spam: Tối đa 1 thông báo Captcha trong vòng 15 giây
  if (now - lastCaptchaNotificationTime < 15000 && activeCaptchaNotificationId) {
    return;
  }
  lastCaptchaNotificationTime = now;

  clearCaptchaDesktopNotification(); // Xóa thông báo cũ ngay để không bị xếp chồng nhiều dòng trên Mac

  const notifId = "kocvip_captcha_" + Date.now();
  activeCaptchaNotificationId = notifId;
  const messageText = msg || "TikTok đang yêu cầu giải Captcha trên màn hình. Bấm vào đây để nhảy ngay tới chỗ Captcha và giải!";

  try {
    chrome.notifications.create(notifId, {
      type: "basic",
      iconUrl: chrome.runtime.getURL("koc-vip/icons/icon128.png"),
      title: "⚠️ TikTok Yêu Cầu Giải Captcha!",
      message: messageText,
      priority: 2,
      requireInteraction: true // Giữ thông báo trên màn hình macOS / Windows cho đến khi bấm
    });
  } catch (err) {
    console.warn("[KOC VIP] Lỗi gửi thông báo Desktop:", err);
  }
}

function clearCaptchaDesktopNotification() {
  if (activeCaptchaNotificationId) {
    try {
      chrome.notifications.clear(activeCaptchaNotificationId);
    } catch {}
    activeCaptchaNotificationId = null;
  }
}

async function showCompletionDesktopNotification(payload = {}) {
  const sent = Number(payload.sent || 0);
  const skipped = Number(payload.skipped || 0);
  const failed = Number(payload.failed || 0);
  const processed = sent + skipped + failed;
  const total = Number(payload.total || (sent + skipped + failed));
  const isCancelled = payload.status === "cancelled";

  // Tuyệt đối chỉ gửi khi đã hoàn thành hoặc người dùng hủy
  if (!isCancelled && (total <= 0 || processed < total)) {
    return;
  }

  const runId = String(payload.serverRunId || "completed");

  // Kiểm tra bộ nhớ lưu trữ bền vững (storage): nếu run này đã thông báo rồi thì không bao giờ gửi lại!
  try {
    const stored = await chrome.storage.local.get(["kocvip_notified_runs"]);
    const notifiedMap = stored?.kocvip_notified_runs || {};
    if (notifiedMap[runId]) {
      return; // Đã thông báo rồi, bỏ qua vĩnh viễn (chống lặp khi mở tab mới hoặc reload)
    }
    notifiedMap[runId] = Date.now();
    // Dọn bớt các runId cũ hơn 7 ngày
    const now = Date.now();
    for (const k of Object.keys(notifiedMap)) {
      if (now - notifiedMap[k] > 7 * 86400000) delete notifiedMap[k];
    }
    await chrome.storage.local.set({ kocvip_notified_runs: notifiedMap });
  } catch {}

  // Dọn dẹp active_run_id khỏi storage để không bị auto-resume hoặc reload kích hoạt lại
  try {
    await chrome.storage.local.remove(["kocvip_active_run_id", "kocvip_run_start_time"]);
  } catch {}

  const notifId = "kocvip_complete_" + runId;
  // Thông báo tinh gọn, sang trọng chuẩn 1 dòng như ảnh 3:
  const title = isCancelled ? "Đợt mời đã dừng" : "Hoàn tất mời KOC";
  let messageText = "";
  if (isCancelled) {
    messageText = `Đã mời: ${sent} KOC • Dừng đợt mời`;
  } else if (skipped === 0 && failed === 0) {
    messageText = `Đã mời thành công ${sent} KOC`;
  } else {
    messageText = `Mời thành công ${sent} KOC • Trùng/bỏ qua: ${skipped + failed}`;
  }

  try {
    const iconPath = chrome.runtime.getManifest()?.icons?.["128"] || "koc-vip/icons/icon128.png";
    chrome.notifications.create(notifId, {
      type: "basic",
      iconUrl: chrome.runtime.getURL(iconPath),
      title,
      message: messageText,
      priority: 1,
      silent: true // Tắt chuông mặc định to chát của Chrome/macOS
    });
  } catch (err) {
    console.warn("[KOC VIP] Lỗi gửi thông báo hoàn thành:", err);
  }
}

// Bấm vào thông báo Desktop thì tự động focus tab và nhảy thẳng tới vị trí Captcha
chrome.notifications.onClicked.addListener(async (notifId) => {
  if (notifId && notifId.startsWith("kocvip_captcha_")) {
    try {
      clearCaptchaDesktopNotification();
      const tab = await findTikTokTab();
      if (tab?.id) {
        await chrome.tabs.update(tab.id, { active: true });
        if (tab.windowId) {
          await chrome.windows.update(tab.windowId, { focused: true, drawAttention: true });
        }
        // Gửi lệnh cho Content Script cuộn màn hình và làm nổi bật khung Captcha
        chrome.tabs.sendMessage(tab.id, { type: "KOCVIP_FOCUS_CAPTCHA" }).catch(() => {});
      }
    } catch {}
  } else if (notifId && notifId.startsWith("kocvip_complete_")) {
    try {
      const tab = await findTikTokTab();
      if (tab?.id) {
        await chrome.tabs.update(tab.id, { active: true });
        if (tab.windowId) {
          await chrome.windows.update(tab.windowId, { focused: true });
        }
      }
    } catch {}
  }
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  const { type, payload = {} } = message || {};

  // 0. Proxy request về Backend Server Hub (localhost:8080)
  // Bỏ qua hoàn toàn Mixed-Content và CORS của Chrome đối với content scripts trên TikTok
  if (type === "KOCVIP_PROXY_BACKEND_SERVER") {
    const { endpoint, body, timeoutMs = 8000 } = payload;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const serverUrl = "http://localhost:8080";
    fetch(`${serverUrl}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body || {}),
      signal: controller.signal,
    })
      .then(async (res) => {
        clearTimeout(timer);
        if (!res.ok) {
          sendResponse({ ok: false, status: res.status, error: `HTTP ${res.status}` });
          return;
        }
        const data = await res.json();
        sendResponse({ ok: true, data });
      })
      .catch((err) => {
        clearTimeout(timer);
        sendResponse({
          ok: false,
          error: err?.name === "AbortError" ? "Backend Server Timeout" : (err?.message || "Lỗi kết nối Backend Server"),
          isServerDown: true,
        });
      });
    return true; // Cho phép async sendResponse
  }

  // Gửi thông báo Desktop khi phát hiện Captcha
  if (type === "KOCVIP_NOTIFY_CAPTCHA") {
    showCaptchaDesktopNotification(payload?.message);
    sendResponse({ success: true });
    return true;
  }

  // Gửi thông báo Desktop khi hoàn thành đợt mời (Toàn bộ RUN)
  if (type === "KOCVIP_NOTIFY_COMPLETED") {
    clearCaptchaDesktopNotification();
    showCompletionDesktopNotification(payload);
    try {
      chrome.storage.local.remove(["kocvip_active_run_id"]);
    } catch {}
    sendResponse({ success: true });
    return true;
  }

  // Tự động quản lý thông báo Desktop qua tiến trình
  if (type === "KOCVIP_PROGRESS_UPDATE") {
    if (payload?.status === "waiting_captcha") {
      showCaptchaDesktopNotification(payload?.message);
    } else if (payload?.status === "captcha_resolved" || payload?.status === "running") {
      clearCaptchaDesktopNotification();
    } else if (payload?.completed === true || payload?.status === "completed" || payload?.status === "cancelled") {
      // TUYỆT ĐỐI CHỈ BẮN KHI TOÀN BỘ ĐỢT MỜI ĐÃ XONG (completed / cancelled), KHÔNG BẮN CHO TỪNG CHUNK CON
      clearCaptchaDesktopNotification();
      showCompletionDesktopNotification(payload);
      try {
        chrome.storage.local.remove(["kocvip_active_run_id"]);
      } catch {}
    }
  }

  // Mở tab UI toàn màn hình khi cần
  if (type === "KOCVIP_OPEN_FULL_UI") {
    chrome.tabs.create({ url: chrome.runtime.getURL("koc-vip/ui/index.html") });
    sendResponse({ success: true });
    return true;
  }

  // 1. Thao tác Cơ sở dữ liệu IndexedDB Cục bộ
  if (type === "KOCVIP_LOCAL_DB") {
    handleLocalInviteDbOperation(payload)
      .then(data => sendResponse({ success: true, data }))
      .catch(err => sendResponse({ success: false, error: String(err?.message || err) }));
    return true;
  }

  const KNOWN_SHOP_NAMES = {
    "7496005154096384668": "Hannah-Seyo HCM",
    "7495640849659693211": "Hannah-Seyo Việt Nam",
  };

  const FORBIDDEN_SHOP_NAMES = [
    "99+", "99", "chat", "tin nhắn", "trợ giúp", "yêu cầu hàng mẫu", "hỗ trợ",
    "seller center", "học viện", "tiktok shop", "người bán", "cài đặt", "la bàn",
    "quảng cáo", "thông báo", "trợ lý", "sốp", "chạm", "chạm chính",
    "nhiệm vụ", "tiến hành", "đang tiến hành", "nhiệm vụ đang tiến hành",
    "quản lý", "chiến dịch", "khuyến mại", "khuyến mãi", "tiếp thị", "sản phẩm",
    "đơn hàng", "tài chính", "dịch vụ", "công cụ", "bước", "marketing", "affiliate"
  ];

  function sanitizeShopName(raw, shopId) {
    const sId = String(shopId || "").trim();
    if (sId && KNOWN_SHOP_NAMES[sId]) return KNOWN_SHOP_NAMES[sId];

    let name = String(raw || "").trim();
    name = name.replace(/Chính\s*thức/gi, "")
               .replace(/CHÍNHChính/gi, "")
               .replace(/Chính/gi, "")
               .replace(/Official/gi, "")
               .replace(/Mall/gi, "")
               .replace(/Vietnam\s*\(([^)]+)\)/i, "$1")
               .replace(/VN\s*\(([^)]+)\)/i, "$1")
               .replace(/\s+/g, " ")
               .trim();

    const lower = name.toLowerCase();
    const isBad = !name || name.length < 2 || FORBIDDEN_SHOP_NAMES.some(f => lower === f || lower.startsWith(f) || lower.includes(f));
    if (isBad) {
      if (sId && KNOWN_SHOP_NAMES[sId]) return KNOWN_SHOP_NAMES[sId];
      return "Hannah VN";
    }
    return name;
  }

  // 2. Tìm kiếm tab TikTok đang mở
  if (type === "KOCVIP_GET_TIKTOK_TAB") {
    findTikTokTab()
      .then(async tab => {
        if (!tab) return sendResponse({ success: true, data: null });
        let shopId = "";
        let shopRegion = "VN";
        try {
          const u = new URL(tab.url);
          shopId = u.searchParams.get("shop_id") || u.searchParams.get("shopId") || u.searchParams.get("oec_seller_id") || "";
          shopRegion = u.searchParams.get("shop_region") || u.searchParams.get("region") || "VN";
        } catch {}

        let shopName = "";
        // 1. Ưu tiên cao nhất: Bảng Shop ID chuẩn đã biết
        if (shopId && KNOWN_SHOP_NAMES[shopId]) {
          shopName = KNOWN_SHOP_NAMES[shopId];
          await chrome.storage.local.set({
            kocvip_shop_name: shopName,
            [`kocvip_shop_name_${shopId}`]: shopName,
          });
        }

        // 2. Kiểm tra bộ nhớ cache (nếu không phải shop đã biết)
        if (!shopName && shopId) {
          const saved = await chrome.storage.local.get([`kocvip_shop_name_${shopId}`, "kocvip_shop_name"]);
          const cand = saved?.[`kocvip_shop_name_${shopId}`] || saved?.kocvip_shop_name;
          if (cand && !FORBIDDEN_SHOP_NAMES.some(f => cand.toLowerCase().includes(f))) {
            shopName = sanitizeShopName(cand, shopId);
          }
        }

        // 3. Chỉ hỏi DOM khi chưa có tên chuẩn
        if (!shopName) {
          try {
            const domRes = await chrome.tabs.sendMessage(tab.id, { type: "KOCVIP_GET_DOM_SHOP_NAME" }).catch(() => null);
            if (domRes?.shopName) {
              const cleaned = sanitizeShopName(domRes.shopName, shopId);
              if (cleaned && cleaned !== "Sốp") {
                shopName = cleaned;
                const toSave = { kocvip_shop_name: shopName };
                if (shopId) toSave[`kocvip_shop_name_${shopId}`] = shopName;
                await chrome.storage.local.set(toSave);
              }
            }
          } catch {}
        }
        if (!shopName) {
          shopName = shopId ? (KNOWN_SHOP_NAMES[shopId] || `Shop ${shopId.slice(-4)}`) : "Sốp";
        }

        sendResponse({ success: true, data: { id: tab.id, url: tab.url, title: tab.title, shopId, shopRegion, shopName } });
      })
      .catch(err => sendResponse({ success: false, error: String(err?.message || err) }));
    return true;
  }

  // 2.1. Lấy Tab ID hiện tại của người gọi
  if (type === "KOCVIP_GET_CURRENT_TAB_ID") {
    sendResponse({ success: true, tabId: _sender?.tab?.id || null });
    return true;
  }

  // 2.2. Focus/Kích hoạt Tab đang chạy
  if (type === "KOCVIP_FOCUS_TAB") {
    const targetId = Number(payload?.tabId);
    if (targetId) {
      chrome.tabs.get(targetId, (tab) => {
        if (tab) {
          chrome.tabs.update(targetId, { active: true });
          if (tab.windowId) {
            chrome.windows.update(tab.windowId, { focused: true });
          }
        }
      });
    }
    sendResponse({ success: true });
    return true;
  }

  // 2.5. Quét số thứ tự (STT) lớn nhất của các nhóm lời mời hiện có trên TikTok Shop
  if (type === "KOCVIP_SCAN_MAX_GROUP_SEQ") {
    (async () => {
      try {
        const targetTabId = await resolveTikTokTabId(_sender);
        if (!targetTabId) {
          sendResponse({ success: false, maxSeq: 0, error: "Chưa mở tab TikTok Affiliate" });
          return;
        }
        const resp = await chrome.tabs.sendMessage(targetTabId, {
          type: "KOCVIP_SCAN_MAX_GROUP_SEQ",
          payload: message.payload,
        }).catch(() => null);
        sendResponse(resp || { success: false, maxSeq: 0 });
      } catch (err) {
        sendResponse({ success: false, maxSeq: 0, error: String(err?.message || err) });
      }
    })();
    return true;
  }

  // 2.9 Gọi TikTok Affiliate API trực tiếp qua MainFrame TikTok (Dùng cho TAP/TSP, v.v.)
  if (type === "KOCVIP_CALL_TIKTOK_API") {
    (async () => {
      const targetTabId = await resolveTikTokTabId(_sender);
      if (!targetTabId) {
        throw new Error("Chưa mở tab TikTok Shop Affiliate (affiliate.tiktok.com). Hãy mở tab TikTok và đăng nhập.");
      }
      const res = await sendToMainFrame(targetTabId, {
        type: "KOCVIP_CALL_TIKTOK_API",
        payload
      });
      return res?.result || res;
    })().then(sendResponse).catch(err => sendResponse({ success: false, error: err.message }));
    return true;
  }

  // 3. Quét danh mục sản phẩm từ tab TikTok Shop (LUÔN PHÂN LOẠI THEO LƯỢT BÁN TỪ CAO XUỐNG THẤP)
  if (type === "KOCVIP_REFRESH_PRODUCTS") {
    (async () => {
      const targetTabId = await resolveTikTokTabId(_sender);
      if (!targetTabId) {
        throw new Error("Chưa mở tab TikTok Shop Affiliate (affiliate.tiktok.com). Hãy mở tab TikTok và đăng nhập.");
      }

      let tabShopId = "";
      try {
        const tab = await chrome.tabs.get(targetTabId);
        if (tab?.url) {
          const u = new URL(tab.url);
          tabShopId = u.searchParams.get("shop_id") || u.searchParams.get("shopId") || u.searchParams.get("oec_seller_id") || "";
        }
      } catch {}

      const requestedPage = Number(payload.page || 1);
      const pageSize = Number(payload.pageSize || 50);
      const keyword = String(payload.keyword || "").trim();
      const forceRefresh = Boolean(payload.force);
      const shopId = String(payload.shopId || tabShopId || "default").trim();

      // NẾU KHÔNG YÊU CẦU QUÉT LẠI (force !== true) VÀ ĐÃ CÓ BỘ NHỚ ĐỆM CỦA SHOP NÀY:
      if (!forceRefresh && !keyword) {
        // 1. Kiểm tra memory cache
        if (catalogProductsCache.has(shopId)) {
          const cachedEntry = catalogProductsCache.get(shopId);
          if (cachedEntry && Array.isArray(cachedEntry.products) && cachedEntry.products.length > 0) {
            console.log(`[KOC VIP] Trả về ${cachedEntry.products.length} sản phẩm từ Memory Cache cho shop: ${shopId}`);
            return {
              products: cachedEntry.products,
              total: cachedEntry.total || cachedEntry.products.length,
              page: 1,
              pageSize,
              shopName: cachedEntry.shopName || "",
              fromCache: true,
              shopId,
            };
          }
        }

        // 2. Kiểm tra IndexedDB Cache
        const dbProducts = await getCatalogProducts(shopId).catch(() => []);
        if (Array.isArray(dbProducts) && dbProducts.length > 0) {
          console.log(`[KOC VIP] Trả về ${dbProducts.length} sản phẩm từ IndexedDB Cache cho shop: ${shopId}`);
          const saved = await chrome.storage.local.get(["kocvip_shop_name"]);
          const shopName = saved?.kocvip_shop_name || "";
          catalogProductsCache.set(shopId, {
            products: dbProducts,
            total: dbProducts.length,
            shopName,
            cachedAt: Date.now(),
          });
          return {
            products: dbProducts,
            total: dbProducts.length,
            page: 1,
            pageSize,
            shopName,
            fromCache: true,
            shopId,
          };
        }
      }

      // 1. Kiểm tra ưu tiên xem có tab Seller Center (seller-vn.tiktok.com) hoặc tab Affiliate (affiliate.tiktok.com) đang mở không
      let queryTabId = targetTabId;
      let affiliateTabId = null;
      try {
        const affTabs = await chrome.tabs.query({
          url: [
            "https://affiliate.tiktok.com/*",
            "https://affiliate-us.tiktok.com/*",
            "https://affiliate.tiktokglobalshop.com/*",
          ]
        });
        const activeAff = affTabs.find(t => !t.discarded && t.url && !/login|passport/i.test(t.url));
        if (activeAff?.id) affiliateTabId = activeAff.id;

        const sellerTabs = await chrome.tabs.query({
          url: [
            "https://seller-vn.tiktok.com/*",
            "https://seller.tiktok.com/*",
            "https://seller-us.tiktok.com/*",
          ]
        });
        const activeSeller = sellerTabs.find(t => !t.discarded && t.url && !/login|passport|ads-creation/i.test(t.url));
        if (activeSeller?.id) {
          queryTabId = activeSeller.id;
          console.log(`[KOC VIP] Tìm thấy tab TikTok Seller Shop (${queryTabId}), ưu tiên quét trực tiếp.`);
        } else if (affiliateTabId) {
          queryTabId = affiliateTabId;
          console.log(`[KOC VIP] Tìm thấy tab TikTok Affiliate (${queryTabId}), ưu tiên quét trực tiếp.`);
        }
      } catch {}

      // Quét các trang sản phẩm (tự động gom nhiều trang để lấy trọn vẹn danh mục)
      let allRawProducts = [];
      let currentPage = requestedPage;
      let totalExpected = 0;
      let hasMore = true;
      let detectedShopName = "";
      const maxPages = keyword ? 3 : 5; // Tối ưu quét nhanh 5 trang đầu (250 sản phẩm) để nạp tức thì trong 2-3s

      while (hasMore && currentPage <= maxPages) {
        let res = null;
        try {
          res = await sendToMainFrame(queryTabId, {
            type: "KOCVIP_EXECUTE_TIKTOK_PRODUCT_LIST",
            payload: { page: currentPage, page_number: currentPage, cur_page: currentPage, pageSize, keyword },
          });
        } catch (eSend) {
          console.warn(`[KOC VIP] Lỗi gửi lệnh tới tab ${queryTabId} trang ${currentPage}:`, eSend);
          if (queryTabId !== targetTabId && targetTabId) {
            try {
              res = await sendToMainFrame(targetTabId, {
                type: "KOCVIP_EXECUTE_TIKTOK_PRODUCT_LIST",
                payload: { page: currentPage, page_number: currentPage, cur_page: currentPage, pageSize, keyword },
              });
            } catch {}
          }
        }

        const rawResult = res?.result || {};
        const rawBody = rawResult.body || rawResult;
        const data = (rawBody.data && typeof rawBody.data === "object") ? rawBody.data : rawBody;
        const list = data.products || data.product_list || data.records || data.list || [];
        
        // Nhận diện tổng sản phẩm từ TikTok Seller API (TikTok trả về total_product_count)
        const detectedTotal = Number(
          data.total_product_count ??
          data.total ??
          data.total_count ??
          data.total_cnt ??
          0
        );
        if (detectedTotal > 0) {
          totalExpected = Math.max(totalExpected, detectedTotal);
        }

        // Tự động nhận diện tên thương hiệu/shop từ thông tin sản phẩm
        if (!detectedShopName && Array.isArray(list) && list.length > 0) {
          for (const item of list) {
            if (item.brand?.name) {
              detectedShopName = String(item.brand.name).replace(/-/g, " ").trim();
              break;
            }
          }
        }

        if (Array.isArray(list) && list.length > 0) {
          allRawProducts.push(...list);
        }

        // Điều kiện dừng: không có list, list rỗng, trang trả về ít hơn pageSize, hoặc đã lấy đủ totalExpected (>0)
        if (!Array.isArray(list) || list.length === 0 || list.length < pageSize || (totalExpected > 0 && allRawProducts.length >= totalExpected)) {
          hasMore = false;
        } else {
          currentPage += 1;
        }
      }

      // Nếu không lấy được sản phẩm qua tab, sử dụng danh sách sản phẩm chuẩn từ dữ liệu Seller Center
      if (!allRawProducts.length && Array.isArray(DEFAULT_SHOP_PRODUCTS) && DEFAULT_SHOP_PRODUCTS.length > 0) {
        console.log(`[KOC VIP] Dùng danh mục mặc định ${DEFAULT_SHOP_PRODUCTS.length} SP từ dữ liệu Seller Center`);
        allRawProducts = [...DEFAULT_SHOP_PRODUCTS];
      }

      // Khử trùng theo product_id
      const seenIds = new Set();
      const uniqueRaw = [];
      for (const p of allRawProducts) {
        const id = String(p.id || p.product_id || p.productId || p.item_id || p.affiliate_product?.base_product?.product_id || "").trim();
        if (id && !seenIds.has(id)) {
          seenIds.add(id);
          uniqueRaw.push(p);
        }
      }

      // Đồng bộ tỷ lệ hoa hồng Open Collaboration trực tiếp từ tab Affiliate nếu có
      const openCollabMap = new Map();
      if (affiliateTabId) {
        try {
          const collabRes = await sendToMainFrame(affiliateTabId, {
            type: "KOCVIP_CALL_TIKTOK_API",
            payload: {
              endpoint: "/api/v1/affiliate/open_collaboration/promote_products/list",
              method: "POST",
              body: {
                shop_id: tabShopId || shopId || "",
                cur_page: 1,
                page_size: 100,
                search_params: []
              }
            }
          });
          const prods = collabRes?.result?.products || collabRes?.result?.body?.products || [];
          if (Array.isArray(prods) && prods.length > 0) {
            for (const item of prods) {
              const ap = item.affiliate_product;
              const pid = String(ap?.base_product?.product_id || "");
              if (pid) {
                const std = ap?.standard_commission?.fixed_commission_rate_info?.commission_rate;
                const ads = ap?.ad_commission_info?.commission_rate;
                openCollabMap.set(pid, {
                  commissionRate: std ? std / 100 : 8,
                  adsCommissionRate: ads ? ads / 100 : 3
                });
              }
            }
            console.log(`[KOC VIP] Đã đồng bộ hoa hồng Open Collaboration trực tiếp cho ${openCollabMap.size} sản phẩm.`);
          }
        } catch (eCollab) {
          console.warn("[KOC VIP] Không thể gọi API Open Collaboration trực tiếp từ tab:", eCollab);
        }
      }

      // Bổ sung dữ liệu hiệu suất (28 ngày), khoảng giá và hoa hồng từ seed nếu API thiếu
      const seedMap = new Map((DEFAULT_SHOP_PRODUCTS || []).map(x => [String(x.productId || x.id), x]));

      const products = uniqueRaw.map(p => {
        const pId = String(p.id || p.product_id || p.productId || p.item_id || p.affiliate_product?.base_product?.product_id || "").trim();
        const seedItem = seedMap.get(pId) || {};
        const liveCollab = openCollabMap.get(pId);

        const perf = p.product_performance || seedItem.product_performance || {};
        const salesInfo = p.product_sales || seedItem.product_sales || {};

        // Đơn hàng 28 ngày qua (Hiệu suất bán)
        const orders28d = Number(perf.last_28days_order ?? seedItem.orders28d ?? 0);

        // Doanh thu GMV 28 ngày qua (chuỗi '26.966.063₫' -> 26966063)
        const gmvRaw = perf.last_28days_gmv || seedItem.gmv28dFormatted || p.revenue || p.gmv || p.product_gmv || "";
        const gmv28d = typeof gmvRaw === "string" ? Number(gmvRaw.replace(/[^\d]/g, "") || 0) : Number(gmvRaw || seedItem.gmv28d || 0);

        // Tổng lượt bán tích lũy toàn thời gian
        const allTimeSales = Number(
          salesInfo.sales ??
          salesInfo.total_sales ??
          p.sold_count ??
          p.sales ??
          p.sale_count ??
          seedItem.allTimeSales ??
          seedItem.sales ??
          0
        );

        // Lượt bán hiển thị: ưu tiên 28 ngày, nếu không có thì lấy tổng bán
        const sales = orders28d > 0 ? orders28d : allTimeSales;
        // Doanh số thực tế 28 ngày từ TikTok (KHÔNG nhân 50.000đ giả định)
        const revenue = gmv28d > 0 ? gmv28d : 0;

        // Giá bán (xử lý cả dạng chuỗi hoặc dạng số)
        const rawPrice = (
          p.price_range?.min_sale_price ??
          p.price_range?.min_promotion_price ??
          p.skus?.[0]?.base_price?.sale_price ??
          p.sale_price?.min_price ??
          p.price ??
          seedItem.price ??
          0
        );
        const price = typeof rawPrice === "string" ? Number(rawPrice.replace(/[^\d]/g, "") || 0) : Number(rawPrice || 0);

        // Khoảng giá bán lẻ & Giá khuyến mãi (chuẩn TikTok Shop Seller Center)
        let priceRange = "";
        if (p.priceRange) {
          priceRange = p.priceRange;
        } else if (p.sale_price_ranges?.[0]?.price_range) {
          priceRange = String(p.sale_price_ranges[0].price_range).trim();
        } else if (p.price_range?.min_sale_price_display && p.price_range?.max_sale_price_display) {
          priceRange = p.price_range.min_sale_price_display === p.price_range.max_sale_price_display
            ? p.price_range.min_sale_price_display
            : `${p.price_range.min_sale_price_display} - ${p.price_range.max_sale_price_display}`;
        } else if (p.price_range?.min_sale_price && p.price_range?.max_sale_price) {
          const minP = Number(p.price_range.min_sale_price).toLocaleString("vi-VN") + "₫";
          const maxP = Number(p.price_range.max_sale_price).toLocaleString("vi-VN") + "₫";
          priceRange = minP === maxP ? minP : `${minP} - ${maxP}`;
        } else if (seedItem.priceRange) {
          priceRange = seedItem.priceRange;
        } else if (price > 0) {
          priceRange = `${price.toLocaleString("vi-VN")}₫`;
        }

        let promoRange = "";
        if (p.promoRange) {
          promoRange = p.promoRange;
        } else if (p.price_range?.min_promotion_price_display && p.price_range?.max_promotion_price_display) {
          promoRange = p.price_range.min_promotion_price_display === p.price_range.max_promotion_price_display
            ? p.price_range.min_promotion_price_display
            : `${p.price_range.min_promotion_price_display} - ${p.price_range.max_promotion_price_display}`;
        } else if (p.price_range?.min_promotion_price && p.price_range?.max_promotion_price) {
          const minPromo = Number(p.price_range.min_promotion_price).toLocaleString("vi-VN") + "₫";
          const maxPromo = Number(p.price_range.max_promotion_price).toLocaleString("vi-VN") + "₫";
          promoRange = minPromo === maxPromo ? minPromo : `${minPromo} - ${maxPromo}`;
        } else if (seedItem.promoRange) {
          promoRange = seedItem.promoRange;
        }

        const views28d = Number(perf.last_28days_pv ?? seedItem.views28d ?? 0);
        const gmv28dFormatted = (typeof gmvRaw === "string" && gmvRaw.includes("₫")) ? gmvRaw : (gmv28d > 0 ? `${gmv28d.toLocaleString("vi-VN")}₫` : (seedItem.gmv28dFormatted || ""));
        const skuCount = Number(p.total_sku_count ?? seedItem.skuCount ?? (Array.isArray(p.skus) ? p.skus.length : 0));

        // Tồn kho khả dụng thực tế
        const stock = Number(
          p.total_available_stock ??
          p.total_available_spot_stock ??
          p.quantity?.total_available_stock ??
          p.quantity?.seller_quantity?.total_quantity ??
          p.stock_infos?.[0]?.available_stock ??
          p.stock ??
          seedItem.stock ??
          0
        );

        // Trạng thái đang mở bán (Active / Online)
        const isOnline = Boolean(
          p.is_online_version === true ||
          p.product_status === 4 ||
          p.product_status_view?.product_main_status === 1 ||
          p.sale_platform_products?.[0]?.product_status === 4 ||
          (p.product_status === undefined && stock > 0)
        );

        // Hoa hồng thực tế từ Open Collaboration / Kế hoạch mở / Seller Center (800 = 8%)
        let rawComm = (
          liveCollab?.commissionRate ??
          p.affiliate_product?.standard_commission?.fixed_commission_rate_info?.commission_rate ??
          p.standard_commission?.fixed_commission_rate_info?.commission_rate ??
          p.commission_plan_info?.commission_rate ??
          p.open_plan_commission_rate ??
          p.commission_rate ??
          p.target_commission ??
          seedItem.commissionRate ??
          8
        );
        if (rawComm != null && rawComm > 100) rawComm = rawComm / 100;
        const commissionRate = rawComm != null ? Number(rawComm) : 8;

        // Hoa hồng Quảng cáo của hàng (Open Collaboration Ads Commission, chuẩn là 3% như Ảnh 2)
        let rawAdsComm = (
          liveCollab?.adsCommissionRate ??
          p.affiliate_product?.ad_commission_info?.commission_rate ??
          p.ad_commission_info?.commission_rate ??
          p.open_plan_ads_commission_rate ??
          p.target_ads_commission ??
          p.ads_commission ??
          seedItem.adsCommissionRate ??
          3
        );
        if (rawAdsComm != null && rawAdsComm > 100) rawAdsComm = rawAdsComm / 100;
        const adsCommissionRate = rawAdsComm != null ? Number(rawAdsComm) : 3;

        const skuList = Array.isArray(p.skus) ? p.skus : Array.isArray(p.skuList) ? p.skuList : Array.isArray(p.sku_list) ? p.sku_list : Array.isArray(p.product_sku_list) ? p.product_sku_list : (seedItem.skus || []);
        const skus = skuList.map(s => typeof s === "string" ? s : (s.sellerSku || s.seller_sku || s.skuId || s.sku_id || s.outer_sku_id || s.sku_code || s.ext_sku_id || "")).filter(Boolean);
        if (!skus.length && (p.seller_sku || p.outer_product_id || p.external_product_id)) {
          skus.push(String(p.seller_sku || p.outer_product_id || p.external_product_id).trim());
        }

        // Xây dựng bản đồ thuộc tính biến thể cấp sản phẩm
        const attrValueMap = new Map();
        const rawAttrs = p.sales_attributes || p.sales_properties || p.attributes || p.product_attributes || [];
        if (Array.isArray(rawAttrs)) {
          for (const attr of rawAttrs) {
            const vals = attr.attribute_values || attr.values || attr.prop_values || attr.property_values || [];
            if (Array.isArray(vals)) {
              for (const val of vals) {
                const vid = String(val.id || val.value_id || val.vid || "");
                const vname = String(val.name || val.value_name || val.prop_value || "").trim();
                if (vid && vname) attrValueMap.set(vid, vname);
              }
            }
          }
        }

        const skuDetails = skuList.map((s, sIdx) => {
          if (typeof s === "string") {
            return { skuId: s, sellerSku: s, specName: s };
          }
          const skuId = String(s.skuId || s.sku_id || s.id || "").trim();
          const sellerSku = String(s.sellerSku || s.seller_sku || s.outer_sku_id || s.sku_code || s.ext_sku_id || skuId || `SKU ${sIdx + 1}`).trim();
          let specName = "";

          const propArrays = [
            s.sales_properties,
            s.sku_sale_props,
            s.sale_props,
            s.sales_attributes,
            s.sale_attributes,
            s.properties,
            s.sku_properties,
            s.sales_property_list,
            s.spec_values,
            s.spec_value_list,
            s.prop_values
          ];
          for (const arr of propArrays) {
            if (Array.isArray(arr) && arr.length > 0) {
              const joined = arr.map(sp => typeof sp === "string" ? sp : (sp.value_name || sp.prop_value || sp.value || sp.name || sp.attribute_value || "")).filter(Boolean).join(" - ");
              if (joined) {
                specName = joined;
                break;
              }
            }
          }

          if (!specName && attrValueMap.size > 0) {
            const valIds = [
              ...(Array.isArray(s.sales_attribute_value_ids) ? s.sales_attribute_value_ids : []),
              ...(Array.isArray(s.attribute_value_ids) ? s.attribute_value_ids : []),
              ...(Array.isArray(s.value_ids) ? s.value_ids : []),
            ];
            const mappedNames = valIds.map(vid => attrValueMap.get(String(vid))).filter(Boolean);
            if (mappedNames.length > 0) {
              specName = mappedNames.join(" - ");
            }
          }

          if (!specName) {
            specName = String(s.variation_name || s.variation || s.sku_name || s.spec_name || s.specification || s.name || s.title || "").trim();
          }

          if (/^biến\s*thể/i.test(specName) || /^phân\s*loại\s*\d+$/i.test(specName) || /default|mặc\s*định/i.test(specName)) {
            specName = "";
          }

          return {
            skuId: skuId || sellerSku,
            sellerSku: sellerSku || skuId,
            specName: (specName && specName !== sellerSku) ? specName : (s.sku_name || s.variation_name || "")
          };
        }).filter(Boolean);

        const imageUrl = (
          p.image?.url_list?.[0] ||
          p.image?.thumb_url_list?.[0] ||
          p.cover?.url_list?.[0] ||
          p.image_url ||
          p.imageUrl ||
          p.image ||
          seedItem.imageUrl ||
          ""
        );

        return {
          productId: pId,
          title: p.title || p.product_name || p.name || seedItem.title || "Sản phẩm",
          imageUrl,
          price,
          priceRange,
          promoRange,
          skuCount,
          stock,
          sales,
          orders28d,
          allTimeSales,
          views28d,
          revenue,
          gmv28d,
          gmv28dFormatted,
          isOnline,
          commissionRate,
          adsCommissionRate,
          skus,
          skuDetails: skuDetails.length ? skuDetails : (seedItem.skuDetails || []),
        };
      }).filter(p => {
        if (!p.productId) return false;
        if (!p.productId) return false;
        // YÊU CẦU: CHỈ NHẬN CÁC SẢN PHẨM ĐANG HOẠT ĐỘNG TRÊN KỆ, LOẠI BỎ HẲN CÁC SẢN PHẨM KHÔNG HOẠT ĐỘNG HOẶC HẾT HÀNG KHO = 0
        if (p.isOnline === false) return false;
        if (p.stock <= 0) return false;
        return true;
      });

      // YÊU CẦU CỐT LÕI: LUÔN LUÔN PHÂN LOẠI THEO LƯỢT BÁN TỪ CAO XUỐNG THẤP
      products.sort((a, b) => {
        const salesDiff = (b.sales || 0) - (a.sales || 0);
        if (salesDiff !== 0) return salesDiff;
        const revDiff = (b.revenue || 0) - (a.revenue || 0);
        if (revDiff !== 0) return revDiff;
        return (b.stock || 0) - (a.stock || 0);
      });

      await saveCatalogProducts(shopId, products);
      catalogProductsCache.set(shopId, {
        products,
        total: products.length,
        shopName: detectedShopName,
        cachedAt: Date.now(),
      });
      if (detectedShopName) {
        await chrome.storage.local.set({ kocvip_shop_name: detectedShopName, kocvip_last_shop_id: shopId });
      }
      return { products, total: products.length, page: 1, pageSize, shopName: detectedShopName, fromCache: false, shopId };
    })()
      .then(data => sendResponse({ success: true, data }))
      .catch(err => sendResponse({ success: false, error: String(err?.message || err) }));
    return true;
  }

  // 3b. Tra cứu Username sang creator_oec_id qua import_check
  if (type === "KOCVIP_LOOKUP_HANDLES") {
    (async () => {
      const targetTabId = await resolveAffiliateTabId(_sender);
      if (!targetTabId) throw new Error("Chưa mở tab TikTok Shop Affiliate (affiliate.tiktok.com)");

      const rawHandles = Array.isArray(payload.handles) ? payload.handles : [];
      const handles = rawHandles.map(h => String(h || "").replace(/^@/, "").trim()).filter(Boolean);
      if (!handles.length) return { verified: [], notFound: [], total: 0 };

      const verified = [];
      const notFound = [];
      const batchSize = 50;

      for (let i = 0; i < handles.length; i += batchSize) {
        const chunk = handles.slice(i, i + batchSize);
        const res = await sendToMainFrame(targetTabId, {
          type: "KOCVIP_IMPORT_CHECK_HANDLES",
          payload: { handleNames: chunk },
        });

        if (!res?.success) throw new Error(res?.error || `Lỗi tra cứu lô KOC ${i + 1} - ${i + chunk.length}`);
        const rawResult = res.result || {};
        const rawBody = rawResult.body || rawResult;
        const root = rawBody?.data || rawBody;
        const creators = root.creators || [];
        const foundMap = new Map();

        for (const item of creators) {
          const base = item.base || item.creator_base || item || {};
          const h = String(base.handle_name || item.handle_name || "").toLowerCase().trim();
          const oec = String(base.oec_id || base.creator_oec_id || item.oec_id || item.creator_oec_id || "").trim();
          if (h && /^\d{8,}$/.test(oec)) {
            foundMap.set(h, {
              handle: h,
              creatorOecId: oec,
              nickName: base.nick_name || item.nick_name || h,
              avatar: base.avatar?.thumb_url_list?.[0] || "",
            });
          }
        }

        for (const h of chunk) {
          const lower = h.toLowerCase();
          if (foundMap.has(lower)) {
            verified.push(foundMap.get(lower));
          } else {
            notFound.push(h);
          }
        }

        if (i + batchSize < handles.length) {
          await new Promise(r => setTimeout(r, 800 + Math.floor(Math.random() * 700)));
        }
      }

      return { verified, notFound, total: handles.length };
    })()
      .then(data => sendResponse({ success: true, data }))
      .catch(err => sendResponse({ success: false, error: String(err?.message || err) }));
    return true;
  }

  // 4. Bắt đầu đợt mời KOC (Dispatch sang Content Script trên tab TikTok Affiliate)
  if (type === "KOCVIP_START_INVITE") {
    (async () => {
      const shopId = payload.manifest?.shopId || "";
      const region = payload.manifest?.region || "VN";
      const targetTabId = await resolveAffiliateTabId(_sender, shopId, region);
      if (!targetTabId) throw new Error("Không thể kết nối tab TikTok Affiliate. Hãy mở tab https://affiliate.tiktok.com và đăng nhập shop.");

      const shouldOpenChat = Boolean(
        payload.manifest?.draft?.shareAfterInvite &&
        (payload.manifest?.draft?.sendChatCard || payload.manifest?.draft?.sendChatText)
      );
      if (shouldOpenChat) {
        chrome.tabs.create({
          url: `https://affiliate.tiktok.com/connection/im?shop_region=${region}&shop_id=${shopId}`,
          active: false,
        }).catch(() => {});
      }

      const runId = payload.manifest?.serverRunId;
      const title = payload.manifest?.draft?.title || "KOC VIP";
      const total = payload.manifest?.totalKocs || 0;
      try {
        await chrome.storage.local.set({
          kocvip_active_run_id: runId,
          kocvip_active_tab_id: targetTabId,
          kocvip_active_tab_title: title,
          kocvip_active_total: total,
          kocvip_run_start_time: Date.now(),
        });
      } catch {}

      const res = await sendToMainFrame(targetTabId, {
        type: "KOCVIP_LOCAL_INVITE_START",
        payload: { manifest: payload.manifest },
      });
      return res;
    })()
      .then(data => sendResponse({ success: true, data }))
      .catch(err => sendResponse({ success: false, error: String(err?.message || err) }));
    return true;
  }

  // 4b. Quét trùng độc lập siêu tốc
  if (type === "KOCVIP_QUET_TRUNG_DOC_LAP") {
    (async () => {
      const shopId = payload.shopId || "";
      const region = payload.region || "VN";
      const targetTabId = await resolveAffiliateTabId(_sender, shopId, region);
      if (!targetTabId) throw new Error("Không thể kết nối tab TikTok Affiliate. Hãy mở tab https://affiliate.tiktok.com và đăng nhập shop.");
      return sendToMainFrame(targetTabId, {
        type: "KOCVIP_QUET_TRUNG_DOC_LAP",
        payload,
      });
    })()
      .then(data => sendResponse({ success: true, data }))
      .catch(err => sendResponse({ success: false, error: String(err?.message || err) }));
    return true;
  }

  if (type === "KOCVIP_QUET_TRUNG_CANCEL") {
    (async () => {
      const targetTabId = await resolveAffiliateTabId(_sender, "", "VN");
      if (targetTabId) {
        return sendToMainFrame(targetTabId, { type: "KOCVIP_QUET_TRUNG_CANCEL" });
      }
    })()
      .then(() => sendResponse({ success: true }))
      .catch(() => sendResponse({ success: true }));
    return true;
  }

  // 5. Điều khiển tạm dừng / tiếp tục / hủy đợt mời
  if (type === "KOCVIP_INVITE_CONTROL") {
    if (payload?.action === "stop") {
      try {
        chrome.storage.local.remove([
          "kocvip_active_run_id",
          "kocvip_last_run_id",
          "kocvip_run_start_time",
          "kocvip_active_tab_id",
          "kocvip_active_tab_title",
          "kocvip_active_total"
        ]);
      } catch {}
    }
    (async () => {
      const actionType = payload.action === "pause"
        ? "KOCVIP_LOCAL_INVITE_PAUSE"
        : payload.action === "resume"
          ? "KOCVIP_LOCAL_INVITE_RESUME"
          : "KOCVIP_LOCAL_INVITE_STOP";

      // Gửi lệnh điều khiển tới TẤT CẢ các tab TikTok đang mở để dừng tức thì mọi tiến trình chạy ngầm
      const tabs = await chrome.tabs.query({
        url: [
          "https://affiliate.tiktok.com/*",
          "https://affiliate-us.tiktok.com/*",
          "https://affiliate.tiktokglobalshop.com/*",
          "https://affiliate.tiktokshopglobalselling.com/*",
          "https://seller-vn.tiktok.com/*",
          "https://seller.tiktok.com/*",
          "https://seller-us.tiktok.com/*",
        ]
      });
      for (const t of tabs) {
        if (t.id && !t.discarded) {
          chrome.tabs.sendMessage(t.id, {
            type: actionType,
            payload: { serverRunId: payload.serverRunId },
          }, { frameId: 0 }).catch(() => {});
        }
      }
      return { success: true, data: { stopped: true } };
    })()
      .then(data => sendResponse({ success: true, data }))
      .catch(() => sendResponse({ success: true, data: { stopped: true } }));
    return true;
  }

  // 10. Chuyển tiếp gọi API TikTok trực tiếp cho các Module Dashboard (Client-side)
  if (type === "KOCVIP_PROXY_TIKTOK_API") {
    (async () => {
      const targetTabId = await resolveTikTokTabId(_sender);
      if (!targetTabId) throw new Error("Chưa mở tab TikTok Shop Affiliate.");
      const res = await sendToMainFrame(targetTabId, {
        type: "KOCVIP_EXECUTE_PAGE",
        payload: payload,
      });
      return res?.data || res;
    })()
      .then(data => sendResponse({ success: true, data }))
      .catch(err => sendResponse({ success: false, error: err.message }));
    return true;
  }
});
