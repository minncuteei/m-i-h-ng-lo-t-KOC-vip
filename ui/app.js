/**
 * KOC VIP - Giao diện Tạo lời mời KOC (Bản UI Rộng Chuẩn STONK / Ảnh 2).
 * Chạy hoàn toàn cục bộ, bảo mật, không telemetry, không gọi server ngoài TikTok.
 */

document.addEventListener("DOMContentLoaded", async () => {
  // Elements
  const tabStatusBadge = document.getElementById("tabStatusBadge");
  const dailyCountBadge = document.getElementById("dailyCountBadge");
  const dailyLimitBadge = dailyCountBadge; // Tương thích ngược
  const btnClose = document.getElementById("btnClose");
  const btnMinimize = document.getElementById("btnMinimize");
  const btnMaximize = document.getElementById("btnMaximize");
  const btnOpenNewTab = document.getElementById("btnOpenNewTab");
  const btnCancel = document.getElementById("btnCancel");

  // Campaign Form
  const inputTitle = document.getElementById("inputTitle");
  const titleCharCount = document.getElementById("titleCharCount");
  const chkGlobalSeq = document.getElementById("chkGlobalSeq");
  const inputExpiresAt = document.getElementById("inputExpiresAt");
  const selectContentType = document.getElementById("selectContentType");
  const inputCommission = document.getElementById("inputCommission");
  const chkShareAfter = document.getElementById("chkShareAfter");
  const chkShareCard = document.getElementById("chkShareCard");
  const chkShareText = document.getElementById("chkShareText");
  const btnOpenKocChatTable = document.getElementById("btnOpenKocChatTable");
  const badgeVipChatCount = document.getElementById("badgeVipChatCount");

  // KOC Table Modal & VIP Chat Filter Elements
  const kocTableModalOverlay = document.getElementById("kocTableModalOverlay");
  const kocTableModalBackdrop = document.getElementById("kocTableModalBackdrop");
  const btnCloseKocTableModal = document.getElementById("btnCloseKocTableModal");
  const btnCancelKocTableModal = document.getElementById("btnCancelKocTableModal");
  const btnConfirmVipChatList = document.getElementById("btnConfirmVipChatList");
  const btnConfirmVipChatBadge = document.getElementById("btnConfirmVipChatBadge");
  const kocTableTotalBadge = document.getElementById("kocTableTotalBadge");
  const inputSearchKocTable = document.getElementById("inputSearchKocTable");
  const selectSortKocTable = document.getElementById("selectSortKocTable");
  const btnSyncKocServerData = document.getElementById("btnSyncKocServerData");
  const btnSelectTop30Gmv = document.getElementById("btnSelectTop30Gmv");
  const btnSelectTop50Gmv = document.getElementById("btnSelectTop50Gmv");
  const btnSelectTop50Follow = document.getElementById("btnSelectTop50Follow");
  const btnSelectAllKocTable = document.getElementById("btnSelectAllKocTable");
  const btnUnselectAllKocTable = document.getElementById("btnUnselectAllKocTable");
  const kocTableVipCountBadge = document.getElementById("kocTableVipCountBadge");
  const kocTableVipPercentBadge = document.getElementById("kocTableVipPercentBadge");
  const chkKocTableSelectAllMaster = document.getElementById("chkKocTableSelectAllMaster");
  const kocTableScrollArea = document.getElementById("kocTableScrollArea");
  const kocTableTbody = document.getElementById("kocTableTbody");
  const thSortFollowers = document.getElementById("thSortFollowers");
  const thSortGmv = document.getElementById("thSortGmv");

  const inputZalo = document.getElementById("inputZalo");
  const inputFacebook = document.getElementById("inputFacebook");
  const inputMessage = document.getElementById("inputMessage");
  const messageCharCount = document.getElementById("messageCharCount");
  const btnCycleMessageTemplate = document.getElementById("btnCycleMessageTemplate");
  const selectConflictResolve = document.getElementById("selectConflictResolve");
  const selectSafeDelay = document.getElementById("selectSafeDelay");
  const chkSampleEnabled = document.getElementById("chkSampleEnabled");
  const sampleModeBox = document.getElementById("sampleModeBox");

  // Products
  const btnScanProducts = document.getElementById("btnScanProducts");
  const inputProductSearch = document.getElementById("inputProductSearch");
  const chkSelectAllProducts = document.getElementById("chkSelectAllProducts");
  const lblSelectAllText = document.getElementById("lblSelectAllText");
  const selectProductSort = document.getElementById("selectProductSort");
  const inputManualPid = document.getElementById("inputManualPid");
  const btnAddManualPid = document.getElementById("btnAddManualPid");
  const productSummaryBar = document.getElementById("productSummaryBar");
  const productListContainer = document.getElementById("productListContainer");

  // Preview
  const previewTitle = document.getElementById("previewTitle");
  const previewMessage = document.getElementById("previewMessage");
  const previewProductsCount = document.getElementById("previewProductsCount");
  const previewProductList = document.getElementById("previewProductList");

  // KOC Drawer
  const btnOpenKocDrawer = document.getElementById("btnOpenKocDrawer");
  const btnOpenKocPool = document.getElementById("btnOpenKocPool");
  const btnOpenServerHubModal = document.getElementById("btnOpenServerHubModal");
  const btnOpenKocPoolFooter = document.getElementById("btnOpenKocPoolFooter");
  const kocDrawerOverlay = document.getElementById("kocDrawerOverlay");
  const btnCloseKocDrawer = document.getElementById("btnCloseKocDrawer");
  const kocDrawerText = document.getElementById("kocDrawerText");
  const kocDrawerFileInput = document.getElementById("kocDrawerFileInput");
  const btnDrawerSave = document.getElementById("btnDrawerSave");
  const btnDrawerClear = document.getElementById("btnDrawerClear");
  const kocDrawerStats = document.getElementById("kocDrawerStats");
  const chipKocCount = document.getElementById("chipKocCount");

  // Server Hub Modal Elements
  const serverHubModal = document.getElementById("serverHubModal");
  const serverHubBackdrop = document.getElementById("serverHubBackdrop");
  const btnCloseServerHubModal = document.getElementById("btnCloseServerHubModal");
  const btnCancelServerHubModal = document.getElementById("btnCancelServerHubModal");
  const btnConfirmLoadFromServerHub = document.getElementById("btnConfirmLoadFromServerHub");
  const hubCurrentShopText = document.getElementById("hubCurrentShopText");
  const hubCategorySelect = document.getElementById("hubCategorySelect");
  const hubQuantityInput = document.getElementById("hubQuantityInput");
  const hubQuantitySelect = document.getElementById("hubQuantitySelect");
  const chkHubCleanOnly = document.getElementById("chkHubCleanOnly");
  const hubPreviewStatusText = document.getElementById("hubPreviewStatusText");

  // Actions
  const statusQuickText = document.getElementById("statusQuickText");
  const btnDryRunFast = document.getElementById("btnDryRunFast");
  const btnConflictCheck = document.getElementById("btnConflictCheck");
  const conflictResultBadge = document.getElementById("conflictResultBadge");
  const btnSendReal = document.getElementById("btnSendReal");

  // Advanced Settings Modal (Cài đặt khác chuẩn STONK)
  const btnOpenAdvancedSettings = document.getElementById("btnOpenAdvancedSettings");
  const advancedSettingsModal = document.getElementById("advancedSettingsModal");
  const advancedSettingsBackdrop = document.getElementById("advancedSettingsBackdrop");
  const btnCloseAdvancedSettings = document.getElementById("btnCloseAdvancedSettings");
  const btnSaveAdvancedSettings = document.getElementById("btnSaveAdvancedSettings");

  const chkSkipSampleRejected = document.getElementById("chkSkipSampleRejected");
  const chkSkipSampleCancelled = document.getElementById("chkSkipSampleCancelled");
  const chkSkipSampleExpired = document.getElementById("chkSkipSampleExpired");
  const chkSkipHighRefund = document.getElementById("chkSkipHighRefund");
  const inputRefundThreshold = document.getElementById("inputRefundThreshold");
  const advSummarySample = document.getElementById("advSummarySample");

  const chkStrategyTaoMoi = document.getElementById("chkStrategyTaoMoi");
  const chkStrategyNhetDotCu = document.getElementById("chkStrategyNhetDotCu");
  const chkStrategyDonDotCu = document.getElementById("chkStrategyDonDotCu");
  const inputStrategyDonNgay = document.getElementById("inputStrategyDonNgay");
  const inputStrategyNghiGiay = document.getElementById("inputStrategyNghiGiay");
  const chkStrategyGoTrung = document.getElementById("chkStrategyGoTrung");
  const chkStrategyCapNhatHoaHong = document.getElementById("chkStrategyCapNhatHoaHong");
  const advSummaryInviteStrategy = document.getElementById("advSummaryInviteStrategy");

  let lastConflictCheckResult = null;

  // Bộ nhớ đệm kết quả kiểm trùng KOC sạch (Cache Dry-run)
  let lastCleanCheckCache = null;

  function invalidateConflictCheckCache() {
    lastCleanCheckCache = null;
    lastConflictCheckResult = null;
    try {
      chrome.storage.local.remove(["kocvip_last_clean_cache", "kocvip_last_conflict_result", "kocvip_last_conflict_sync"]);
      localStorage.removeItem("kocvip_last_conflict_sync");
    } catch {}

    if (conflictResultBadge) {
      conflictResultBadge.style.display = "none";
      conflictResultBadge.innerHTML = "";
    }
    if (btnConflictCheck) {
      btnConflictCheck.classList.remove("checked-highlight");
    }
    if (btnSendReal) {
      const total = kocList?.length || 0;
      btnSendReal.textContent = total > 0 ? `🚀 Gửi thật (${formatNumberVN(total)} KOC)` : "🚀 Gửi thật";
      btnSendReal.classList.remove("btn-send-real-ready");
      btnSendReal.title = "Gửi lời mời trực tiếp đến TikTok";
    }
  }

  function restoreCleanCheckStateFromCache(cache) {
    if (!cache || !Array.isArray(cache.cleanRecipients)) return;
    if (Date.now() - (cache.timestamp || 0) >= 45 * 60 * 1000) {
      invalidateConflictCheckCache();
      return;
    }

    // BẢO VỆ CHẮC CHẮN (Tránh lỗi số 2: danh sách KOC chưa lọc mà đã hiện thông tin cũ):
    // Chỉ phục hồi kết quả nếu danh sách KOC hiện tại khớp hoàn toàn với số lượng đã kiểm tra
    if (kocList && kocList.length > 0) {
      const sach = cache.cleanRecipients.length;
      const tong = cache.totalChecked || (sach + (cache.skippedCount || 0));
      if (kocList.length !== sach && kocList.length !== tong) {
        invalidateConflictCheckCache();
        return;
      }
    }

    lastCleanCheckCache = cache;
    const sach = cache.cleanRecipients.length;
    const trung = cache.skippedCount || 0;
    const tong = cache.totalChecked || (sach + trung);

    if (sach > 0) {
      if (conflictResultBadge) {
        conflictResultBadge.style.display = "inline-flex";
        conflictResultBadge.innerHTML = `<span class="koc-clean-num">${formatNumberVN(sach)}</span> sạch · <span class="koc-conflict-num">${formatNumberVN(trung)}</span> trùng / <span class="koc-total-num">${formatNumberVN(tong)}</span>`;
      }
      if (btnSendReal) {
        btnSendReal.textContent = `🚀 Gửi thật (${formatNumberVN(sach)} KOC sạch)`;
        btnSendReal.classList.add("btn-send-real-ready");
        btnSendReal.title = `Bấm để gửi lời mời ngay cho ${formatNumberVN(sach)} KOC sạch vừa lọc`;
      }
      if (btnConflictCheck) {
        btnConflictCheck.classList.add("checked-highlight");
      }
      if (chipKocCount) {
        chipKocCount.textContent = `${formatNumberVN(sach)} KOC sạch ▾`;
      }
    }
  }

  if (chrome?.storage?.local) {
    chrome.storage.local.get(["kocvip_last_clean_cache", "kocvip_last_conflict_result"]).then(st => {
      if (st?.kocvip_last_conflict_result) {
        lastConflictCheckResult = st.kocvip_last_conflict_result;
      }
      if (st?.kocvip_last_clean_cache) {
        restoreCleanCheckStateFromCache(st.kocvip_last_clean_cache);
      }
    }).catch(() => {});
  }

  // Execution Panel
  const executionPanel = document.getElementById("executionPanel");
  const mSent = document.getElementById("mSent");
  const mSentLabel = document.getElementById("mSentLabel");
  const mSkipped = document.getElementById("mSkipped");
  const mFailed = document.getElementById("mFailed");
  const mReset = document.getElementById("mReset");
  const execProgressBar = document.getElementById("execProgressBar");
  const execProgressStatus = document.getElementById("execProgressStatus");
  const execProgressPercent = document.getElementById("execProgressPercent");
  const execLogContent = document.getElementById("execLogContent");
  const execLogSuccessCol = document.getElementById("execLogSuccessCol");
  const execLogFailCol = document.getElementById("execLogFailCol");
  const execFailEmptyMsg = document.getElementById("execFailEmptyMsg");
  const execSuccessCountBadge = document.getElementById("execSuccessCountBadge");
  const execFailCountBadge = document.getElementById("execFailCountBadge");
  const btnExecPause = document.getElementById("btnExecPause");
  const btnExecResume = document.getElementById("btnExecResume");
  const btnExecMinimize = document.getElementById("btnExecMinimize");
  const btnExecStop = document.getElementById("btnExecStop");
  const btnExecClose = document.getElementById("btnExecClose");
  const btnExecBack = document.getElementById("btnExecBack");
  const btnExportDebug = document.getElementById("btnExportDebug");
  const btnExportKocExcel = document.getElementById("btnExportKocExcel");
  const btnExportLogFile = document.getElementById("btnExportLogFile");
  const btnCopyKocText = document.getElementById("btnCopyKocText");
  const btnExportPastKocs = document.getElementById("btnExportPastKocs");
  const execStopwatchBadge = document.getElementById("execStopwatchBadge");
  const execCountdownBadge = document.getElementById("execCountdownBadge");
  const execProgressEta = document.getElementById("execProgressEta");
  const execTopReasonsBox = document.getElementById("execTopReasonsBox");
  const execTopReasonsList = document.getElementById("execTopReasonsList");
  const btnExecSendCleanReal = document.getElementById("btnExecSendCleanReal");

  // Multi-Tab Smart Banner Elements
  const otherTabRunningBanner = document.getElementById("otherTabRunningBanner");
  const otherTabRunningDetail = document.getElementById("otherTabRunningDetail");
  const btnFocusRunningTab = document.getElementById("btnFocusRunningTab");
  const btnViewRunningProgress = document.getElementById("btnViewRunningProgress");

  // History Drawer Elements
  const btnOpenHistory = document.getElementById("btnOpenHistory");
  const btnOpenHistoryFooter = document.getElementById("btnOpenHistoryFooter");
  const historyOverlay = document.getElementById("historyOverlay");
  const btnCloseHistory = document.getElementById("btnCloseHistory");
  const historyCountBadge = document.getElementById("historyCountBadge");
  const historyTotalBadge = document.getElementById("historyTotalBadge");
  const inputHistorySearch = document.getElementById("inputHistorySearch");
  const btnHistoryRefresh = document.getElementById("btnHistoryRefresh");
  const btnHistorySyncServer = document.getElementById("btnHistorySyncServer");
  const btnExportAllHistoryExcel = document.getElementById("btnExportAllHistoryExcel");
  const historyListContainer = document.getElementById("historyListContainer");

  // State
  let rawProducts = [];
  let selectedProductIds = new Set();
  let productCommissionMap = new Map(); // pid -> { commission: number, adsCommission: number, adsEnabled: boolean }
  let kocList = []; // Array of { handle, creatorOecId }
  let isCustomTitleEdited = false;
  let activeTikTokTab = null;
  let currentRunId = null;
  let runStartedAt = null;
  let runStopwatchTimer = null;
  let currentRunState = { total: 0, processed: 0, chunks: [], isDone: false };
  let etaCountdownSeconds = 0;
  let etaMovingAverageRateMs = 0; // ms trên mỗi KOC
  let lastEtaUpdateTs = Date.now();

  function formatStopwatch(ms) {
    const totalSec = Math.floor(Math.max(0, ms) / 1000);
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const p = n => String(n).padStart(2, "0");
    if (hrs > 0) return `${p(hrs)}:${p(mins)}:${p(secs)}`;
    return `${p(mins)}:${p(secs)}`;
  }

  function formatEta(seconds) {
    if (seconds <= 0) return "00:00";
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    const p = n => String(n).padStart(2, "0");
    if (mins > 0) {
      return `~${p(mins)}:${p(secs)}`;
    }
    return `~00:${p(secs)}`;
  }

  function renderEtaText(seconds) {
    const etaFormatted = formatEta(seconds);
    if (execCountdownBadge) {
      execCountdownBadge.hidden = false;
      execCountdownBadge.textContent = `⏳ Còn lại: ${etaFormatted}`;
      if (seconds <= 60 && seconds > 0) {
        execCountdownBadge.classList.add("warning");
      } else {
        execCountdownBadge.classList.remove("warning");
      }
    }
    if (execProgressEta) {
      execProgressEta.textContent = `⏳ Dự kiến xong: ${etaFormatted}`;
      execProgressEta.style.color = (seconds <= 60 && seconds > 0) ? "#D97706" : "#6366F1";
    }
  }

  function updateEtaDisplay(total, processed, chunks = [], isDone = false) {
    currentRunState = { total, processed, chunks, isDone };
    if (isDone || (total > 0 && processed >= total)) {
      etaCountdownSeconds = 0;
      if (execCountdownBadge) {
        execCountdownBadge.hidden = false;
        execCountdownBadge.textContent = "⏳ Còn lại: ~00:00";
        execCountdownBadge.classList.remove("warning");
      }
      if (execProgressEta) {
        execProgressEta.textContent = "✅ Hoàn tất";
        execProgressEta.style.color = "#10B981";
      }
      return;
    }

    const isDryRun = Boolean(currentRunId && (currentRunId.startsWith("check_") || currentRunId.startsWith("dry_run_")));

    if (processed === 0 || !runStartedAt) {
      // Ước tính ban đầu
      if (isDryRun) {
        etaCountdownSeconds = Math.max(1, Math.ceil((total / 50) * 0.45));
      } else {
        const safeDelayMs = Math.max(3000, Number(selectSafeDelay?.value || 7500));
        const totalChunks = Math.ceil(total / 50);
        etaCountdownSeconds = Math.max(1, Math.round(totalChunks * (safeDelayMs + 1000) / 1000));
      }
    } else {
      // Ước tính dựa trên tốc độ thực tế đo được qua từng nhóm KOC
      const elapsedMs = Math.max(500, Date.now() - runStartedAt);
      const measuredRateMs = elapsedMs / processed;
      etaMovingAverageRateMs = etaMovingAverageRateMs > 0
        ? (etaMovingAverageRateMs * 0.65 + measuredRateMs * 0.35)
        : measuredRateMs;

      const remainingKocs = Math.max(0, total - processed);
      const targetSec = Math.max(1, Math.round((remainingKocs * etaMovingAverageRateMs) / 1000));

      // LƯỢN MƯỢT (Smooth blending): Tuyệt đối không giật nảy số hoặc reset lại thời gian sau mỗi 50 KOC
      if (etaCountdownSeconds <= 0) {
        etaCountdownSeconds = targetSec;
      } else {
        const delta = targetSec - etaCountdownSeconds;
        etaCountdownSeconds = Math.max(1, Math.round(etaCountdownSeconds + delta * 0.3));
      }
    }

    lastEtaUpdateTs = Date.now();
    renderEtaText(etaCountdownSeconds);
  }

  function startStopwatch(startTimeMs) {
    if (currentRunState.isDone) return; // Tuyệt đối không bật lại đồng hồ nếu đợt mời đã hoàn tất!
    runStartedAt = startTimeMs || Date.now();
    lastEtaUpdateTs = Date.now();
    if (runStopwatchTimer) clearInterval(runStopwatchTimer);

    runStopwatchTimer = setInterval(() => {
      if (currentRunState.isDone) {
        if (runStopwatchTimer) {
          clearInterval(runStopwatchTimer);
          runStopwatchTimer = null;
        }
        return;
      }
      // 1. TĂNG thời gian đã chạy liên tục mỗi giây
      if (execStopwatchBadge && runStartedAt) {
        const elapsed = Math.max(0, Date.now() - runStartedAt);
        execStopwatchBadge.textContent = `⏱️ ${formatStopwatch(elapsed)}`;
      }
      // 2. GIẢM thời gian dự kiến còn lại liên tục mỗi giây ĐỀU ĐẶN
      if (currentRunState.total > 0 && !currentRunState.isDone) {
        if (etaCountdownSeconds > 0) {
          etaCountdownSeconds = Math.max(0, etaCountdownSeconds - 1);
          renderEtaText(etaCountdownSeconds);
        } else if (currentRunState.processed < currentRunState.total) {
          renderEtaText(1);
        }
      }
    }, 1000);

    if (execStopwatchBadge) {
      execStopwatchBadge.textContent = `⏱️ ${formatStopwatch(Date.now() - runStartedAt)}`;
    }
    if (execCountdownBadge) {
      execCountdownBadge.hidden = false;
    }
  }

  function stopStopwatch(finalElapsedMs) {
    if (runStopwatchTimer) {
      clearInterval(runStopwatchTimer);
      runStopwatchTimer = null;
    }
    currentRunState.isDone = true;
    if (execStopwatchBadge) {
      const finalTime = (finalElapsedMs != null && finalElapsedMs > 0) ? finalElapsedMs : (runStartedAt ? Math.max(0, Date.now() - runStartedAt) : 0);
      if (finalTime > 0) {
        execStopwatchBadge.textContent = `⏱️ ${formatStopwatch(finalTime)}`;
      }
    }
    if (execCountdownBadge) {
      execCountdownBadge.hidden = false;
      execCountdownBadge.textContent = "⏳ Còn lại: ~00:00";
      execCountdownBadge.classList.remove("warning");
    }
    if (execProgressEta) {
      execProgressEta.textContent = "✅ Hoàn tất";
      execProgressEta.style.color = "#10B981";
    }
  }

  function translateTikTokReason(raw) {
    if (!raw) return "Lỗi không xác định từ TikTok";
    const s = String(raw).trim();
    if (s.includes("50001702") || s.includes("unavailable creator or product") || s.includes("không khả dụng")) {
      return "KOC hoặc sản phẩm không khả dụng";
    }
    if (s.includes("16024016") || s.includes("linked with a shop account") || s.includes("liên kết Shop")) {
      return "Tài khoản liên kết Shop (không gửi qua Affiliate)";
    }
    if (s.includes("lời mời hiệu lực") || s.includes("Trùng nhóm") || s.includes("conflict") || s.includes("trùng")) {
      return "Đang có lời mời hiệu lực tại nhóm khác";
    }
    if (s.includes("98001004") || s.includes("Trùng tên nhóm") || s.includes("duplicate name")) {
      return "Trùng tên nhóm lời mời (hệ thống tự đổi tên)";
    }
    if (s.includes("16024034") || s.includes("16024035") || s.includes("upper limit") || s.includes("quota") || s.includes("Hết hạn mức ngày")) {
      return "Shop chạm trần tạo nhóm 24h của TikTok (~200 nhóm/ngày)";
    }
    if (s.includes("Không tìm thấy") || s.includes("not found") || s.includes("user not exist")) {
      return "Không tìm thấy KOC hoặc tài khoản bị khóa";
    }
    if (s.includes("nhạy cảm") || s.includes("sensitive")) {
      return "Tin nhắn chứa từ khóa nhạy cảm";
    }
    return s;
  }

  // 1. Dò tìm tab TikTok Affiliate & Tự động đồng bộ Shop
  let currentLoadedShopId = null;
  let isScanningProducts = false;
  let isSyncingShop = false;

  function renderShopBadge(shopName, shopId, isSyncing = false) {
    if (!tabStatusBadge) return;

    if (isSyncing) {
      tabStatusBadge.className = "status-badge checking is-syncing";
      tabStatusBadge.title = "Đang đồng bộ dữ liệu với TikTok Shop...";
      tabStatusBadge.innerHTML = `<span class="dot"></span><span class="text">⏳ Đang quét lại Shop, STT & Sản phẩm...</span><span class="spin-icon" style="margin-left: 6px; font-size: 13px;">🔄</span>`;
      return;
    }

    tabStatusBadge.className = "status-badge connected";
    tabStatusBadge.title = `Shop ID: ${shopId || "Đang nhận diện"} · Bấm để đồng bộ lại Tên Shop, STT & Sản phẩm`;
    tabStatusBadge.style.cursor = "pointer";
    tabStatusBadge.innerHTML = `<span class="dot"></span><span class="text">TikTok Shop: <b class="shop-name-highlight" style="color: #1D4ED8; font-weight: 700;">${escapeHtml(shopName)}</b></span><button type="button" id="btnSyncShopManual" title="Bấm để đồng bộ lại theo Shop hiện tại" style="background:none;border:none;cursor:pointer;padding:0 2px;margin-left:5px;font-size:13px;display:inline-flex;align-items:center;line-height:1;opacity:0.85;">🔄</button>`;

    const btnSync = document.getElementById("btnSyncShopManual");
    if (btnSync) {
      btnSync.onclick = async (e) => {
        e.stopPropagation();
        triggerManualShopSync();
      };
    }
  }

  async function triggerManualShopSync() {
    if (isSyncingShop) return;
    isSyncingShop = true;
    renderShopBadge(currentShopName || "Sốp", activeTikTokTab?.shopId || "", true);
    if (statusQuickText) statusQuickText.textContent = "⏳ Đang quét lại thông tin Shop, STT và sản phẩm...";

    try {
      await checkTikTokTab(true);
    } finally {
      isSyncingShop = false;
      renderShopBadge(currentShopName || "Sốp", activeTikTokTab?.shopId || "", false);
      if (tabStatusBadge) {
        tabStatusBadge.classList.add("sync-success");
        setTimeout(() => {
          if (tabStatusBadge) tabStatusBadge.classList.remove("sync-success");
        }, 1200);
      }
      if (statusQuickText) {
        statusQuickText.textContent = "✅ Đã đồng bộ thông tin Shop & STT thành công!";
        setTimeout(() => { if (statusQuickText) statusQuickText.textContent = ""; }, 3000);
      }
    }
  }

  // Xử lý đổi Shop tự động & Làm mới toàn diện: Tên lời mời, STT, Sản phẩm, Xem trước
  async function handleShopSwitch(newShopId, rawShopName, forceRefresh = false) {
    const sId = String(newShopId || "").trim();
    let shopName = sanitizeShopName(rawShopName, sId);
    if (sId && KNOWN_SHOP_NAMES[sId]) {
      shopName = KNOWN_SHOP_NAMES[sId];
    }
    const isDifferentShop = Boolean(currentLoadedShopId && sId && currentLoadedShopId !== sId);
    console.log(`[KOC VIP] handleShopSwitch: ${currentLoadedShopId} -> ${sId} (force: ${forceRefresh})`);

    currentShopName = shopName;
    currentLoadedShopId = sId;

    // 1. Lưu lại shopId hiện tại vào storage (ghi đè triệt để rác 99+)
    await chrome.storage.local.set({
      kocvip_last_shop_id: sId,
      kocvip_shop_name: shopName,
      [`kocvip_shop_name_${sId}`]: shopName,
    });

    // 2. Cập nhật Badge trên Header
    renderShopBadge(shopName, sId);

    // 2.1 Tự động PING đăng ký Shop lên Server Hub (localhost:8080)
    if (sId && shopName && shopName !== "Sốp") {
      try {
        fetch("http://localhost:8080/api/v1/invitations/sync-run", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            shop_id: String(sId).trim(),
            shop_name: shopName,
            items: [],
          }),
        }).catch(() => {});
      } catch {}
    }

    // 3. Khôi phục Cấu hình riêng của Shop này (Tên lời mời, Sản phẩm đã tick, Hoa hồng...)
    const newDefaultTitle = generateDefaultTitle(shopName, sId);
    let storedShopConfig = null;
    try {
      const shopConfigKey = `kocvip_shop_config_${sId}`;
      const resStored = await chrome.storage.local.get(shopConfigKey);
      storedShopConfig = resStored?.[shopConfigKey] || null;
    } catch {}

    if (inputTitle) {
      if (storedShopConfig && storedShopConfig.title && storedShopConfig.title.trim()) {
        // Khôi phục chính xác tên mà người dùng đã sửa/lưu cho Shop này
        inputTitle.value = storedShopConfig.title.trim();
        isCustomTitleEdited = Boolean(storedShopConfig.isCustomTitleEdited);
        updateTitleCharCounter();
      } else {
        // Chưa có cấu hình trước đó -> Mới đặt tên chuẩn mặc định
        inputTitle.value = newDefaultTitle;
        isCustomTitleEdited = false;
        updateTitleCharCounter();
      }
    }

    // Khôi phục các tùy chọn khác theo từng Shop nếu có
    if (storedShopConfig) {
      if (Array.isArray(storedShopConfig.selectedProductIds) && storedShopConfig.selectedProductIds.length > 0) {
        selectedProductIds.clear();
        storedShopConfig.selectedProductIds.forEach(id => selectedProductIds.add(String(id)));
        if (storedShopConfig.productCommissions) {
          productCommissionMap.clear();
          Object.entries(storedShopConfig.productCommissions).forEach(([k, v]) => productCommissionMap.set(String(k), v));
        }
      }
      if (storedShopConfig.commission && inputCommission) inputCommission.value = storedShopConfig.commission;
      if (storedShopConfig.adsCommission && inputAdsCommission) inputAdsCommission.value = storedShopConfig.adsCommission;
      if (chkShareCard) chkShareCard.checked = Boolean(storedShopConfig?.shareCard);
      if (chkShareText) chkShareText.checked = Boolean(storedShopConfig?.shareText);
      if (chkShareAfter) chkShareAfter.checked = Boolean(chkShareCard?.checked || chkShareText?.checked);
      if (Array.isArray(storedShopConfig.vipChatKocIds)) {
        selectedVipChatKocIds = new Set(storedShopConfig.vipChatKocIds);
        updateVipChatBadges();
      }
      if (storedShopConfig.zalo && inputZalo) inputZalo.value = storedShopConfig.zalo;
    }

    // 4. Quét STT lớn nhất của Shop mới trực tiếp từ TikTok Shop
    const shopSeqKey = newShopId ? `kocvip_shop_seq_${newShopId}` : "kocvip_global_group_seq";
    const storedSeqObj = await chrome.storage.local.get([shopSeqKey, "kocvip_global_group_seq"]);
    let currentStoredSeq = Math.max(Number(storedSeqObj?.[shopSeqKey] || 0), Number(storedSeqObj?.kocvip_global_group_seq || 0));
    let shopMaxSeq = currentStoredSeq;
    try {
      const cleanPrefix = (inputTitle?.value?.trim() || newDefaultTitle).replace(/_N\d+$/i, "").trim().toLowerCase();
      const tiktokSeqInfo = await scanMaxGroupSequenceFromTikTok(cleanPrefix, true);
      const scannedMax = Number(tiktokSeqInfo?.globalMaxSeq || tiktokSeqInfo?.prefixMaxSeq || 0);
      if (scannedMax > currentStoredSeq) {
        shopMaxSeq = scannedMax;
        const toSave = { kocvip_global_group_seq: shopMaxSeq };
        if (shopSeqKey) toSave[shopSeqKey] = shopMaxSeq;
        await chrome.storage.local.set(toSave);
      }
    } catch {}

    // 5. Cập nhật Khung Xem Trước Lời Mời
    await updateGroupNamePreview();

    // 6. Xử lý sản phẩm: Tải sản phẩm của Shop mới
    if (isDifferentShop) {
      if (!storedShopConfig || !storedShopConfig.selectedProductIds?.length) {
        selectedProductIds.clear();
      }
      await fetchProducts(true);
    } else if (rawProducts.length === 0 || forceRefresh) {
      await fetchProducts(Boolean(forceRefresh));
    }

    // 7. Thông báo trạng thái rõ ràng cho người dùng
    if (statusQuickText) {
      statusQuickText.textContent = `✅ Đã đồng bộ sang Shop: ${shopName} (Bắt đầu từ STT _${String(shopMaxSeq + 1).padStart(3, "0")})`;
    }
  }

  async function checkTikTokTab(forceSwitch = false) {
    if (isSyncingShop && !forceSwitch) return;
    try {
      const res = await chrome.runtime.sendMessage({ type: "KOCVIP_GET_TIKTOK_TAB" });
      if (res?.success && res.data) {
        activeTikTokTab = res.data;
        const newShopId = String(res.data.shopId || "").trim();
        const rawName = res.data.shopName || currentShopName || "Sốp";
        let shopName = sanitizeShopName(rawName, newShopId);
        if (newShopId && KNOWN_SHOP_NAMES[newShopId]) {
          shopName = KNOWN_SHOP_NAMES[newShopId];
        }

        // Đọc last_shop_id đã lưu trong storage nếu currentLoadedShopId chưa khởi tạo
        if (!currentLoadedShopId) {
          const stored = await chrome.storage.local.get(["kocvip_last_shop_id", "kocvip_shop_name"]);
          currentLoadedShopId = stored?.kocvip_last_shop_id || null;
        }

        // Nếu phát hiện cache cũ đang lưu 99+ hoặc giá trị cấm (nhiệm vụ, tiến hành), xóa và cập nhật ngay
        const isBadOldName = (n) => !n || n === "99+" || FORBIDDEN_SHOP_NAMES.some(f => n.toLowerCase().includes(f));
        if (isBadOldName(currentShopName) || isBadOldName(rawName) || isBadOldName(shopName)) {
          shopName = (newShopId && KNOWN_SHOP_NAMES[newShopId]) || "Hannah VN";
          await chrome.storage.local.set({
            kocvip_shop_name: shopName,
            [`kocvip_shop_name_${newShopId}`]: shopName,
          });
        }

        const isShopChanged = Boolean((newShopId && currentLoadedShopId && newShopId !== currentLoadedShopId) || forceSwitch);

        if (isShopChanged || !currentLoadedShopId || forceSwitch || isBadOldName(currentShopName)) {
          await handleShopSwitch(newShopId, shopName, forceSwitch);
        } else {
          currentShopName = shopName;
          renderShopBadge(shopName, newShopId);

          if (inputTitle) {
            const curVal = inputTitle.value.trim();
            if (!curVal || curVal.toLowerCase().includes("sốp x nhatminh") || curVal.toLowerCase() === "sốp" || curVal.includes("99+") || /nhiệm\s*vụ|tiến\s*hành/i.test(curVal)) {
              inputTitle.value = generateDefaultTitle(shopName, newShopId);
              updateTitleCharCounter();
              updateGroupNamePreview();
            }
          }
        }
      } else {
        activeTikTokTab = null;
        tabStatusBadge.className = "status-badge disconnected";
        tabStatusBadge.innerHTML = `<span class="dot"></span><span class="text">Chưa mở tab TikTok Affiliate</span>`;
      }
    } catch {
      activeTikTokTab = null;
      tabStatusBadge.className = "status-badge disconnected";
      tabStatusBadge.innerHTML = `<span class="dot"></span><span class="text">Mất kết nối nền</span>`;
    }
  }

  // Click vào badge tabStatusBadge cũng kích hoạt làm mới
  if (tabStatusBadge) {
    tabStatusBadge.addEventListener("click", () => {
      triggerManualShopSync();
    });
  }

  setInterval(checkTikTokTab, 3500);
  checkTikTokTab();

  // Lắng nghe sự kiện tab được focus lại hoặc mở lại popup từ content script
  window.addEventListener("focus", () => checkTikTokTab(false));
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) checkTikTokTab(false);
  });
  window.addEventListener("message", async (e) => {
    if (e.data?.type === "KOCVIP_TAB_FOCUSED_OR_SHOWN") {
      await checkTikTokTab(false);
      checkOtherTabRunning();
      if (!currentRunId || executionPanel?.hidden) {
        try {
          const st = await chrome.storage.local.get(["kocvip_active_run_id"]);
          if (st?.kocvip_active_run_id) {
            loadAndShowRun(st.kocvip_active_run_id);
          }
        } catch {}
      }
    }
  });

  // Multi-Tab Smart Lock & Banner (Phương án 2)
  let currentOwnTabId = null;
  chrome.runtime.sendMessage({ type: "KOCVIP_GET_CURRENT_TAB_ID" }).then(res => {
    if (res?.tabId) {
      currentOwnTabId = res.tabId;
      checkOtherTabRunning();
    }
  }).catch(() => {});

  async function checkOtherTabRunning() {
    if (!otherTabRunningBanner) return;
    if (!chrome?.runtime?.id || !chrome?.storage?.local) return;
    try {
      const stored = await chrome.storage.local.get([
        "kocvip_active_run_id",
        "kocvip_active_tab_id",
        "kocvip_active_tab_title",
        "kocvip_active_total"
      ]);
      const activeRunId = stored.kocvip_active_run_id;
      const activeTabId = stored.kocvip_active_tab_id;
      const activeTitle = stored.kocvip_active_tab_title || "KOC VIP";
      const activeTotal = stored.kocvip_active_total || 0;

      const isRunningInOtherTab = Boolean(
        activeRunId &&
        activeTabId &&
        currentOwnTabId &&
        String(activeTabId) !== String(currentOwnTabId)
      );

      if (isRunningInOtherTab) {
        otherTabRunningBanner.hidden = false;
        otherTabRunningBanner.removeAttribute("hidden");
        otherTabRunningBanner.style.display = "flex";
        if (otherTabRunningDetail) {
          otherTabRunningDetail.textContent = `Đợt mời: "${activeTitle}" • Tổng: ${formatNumberVN(activeTotal)} KOC`;
        }
        if (btnSendReal) {
          btnSendReal.disabled = true;
          btnSendReal.title = "Đang có đợt mời KOC chạy ở Tab khác";
        }
        if (btnConflictCheck) {
          btnConflictCheck.disabled = true;
          btnConflictCheck.title = "Đang có đợt mời KOC chạy ở Tab khác";
        }
        if (btnDryRunFast) {
          btnDryRunFast.disabled = true;
          btnDryRunFast.title = "Đang có đợt mời KOC chạy ở Tab khác";
        }
        if (btnFocusRunningTab) {
          btnFocusRunningTab.onclick = () => {
            chrome.runtime.sendMessage({
              type: "KOCVIP_FOCUS_TAB",
              payload: { tabId: activeTabId }
            });
          };
        }
        if (btnViewRunningProgress) {
          btnViewRunningProgress.onclick = () => {
            currentRunId = activeRunId;
            executionPanel.removeAttribute("hidden");
            executionPanel.style.display = "flex";
            loadAndShowRun(activeRunId);
          };
        }
      } else {
        otherTabRunningBanner.hidden = true;
        otherTabRunningBanner.setAttribute("hidden", "");
        otherTabRunningBanner.style.display = "none";
        if (!currentRunId || executionPanel.hidden) {
          if (btnSendReal) {
            btnSendReal.disabled = false;
            btnSendReal.title = "";
          }
          if (btnConflictCheck) {
            btnConflictCheck.disabled = false;
            btnConflictCheck.title = "";
          }
          if (btnDryRunFast) {
            btnDryRunFast.disabled = false;
            btnDryRunFast.title = "";
          }
        }
      }
    } catch (_ignored) {
      // Bỏ qua lỗi polling ngầm khi tab reload/context chuyển tiếp để tránh nháy console
    }
  }

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && (changes.kocvip_active_run_id || changes.kocvip_active_tab_id)) {
      checkOtherTabRunning();
    }
  });

  setInterval(checkOtherTabRunning, 15000);
  checkOtherTabRunning();

  // Modal Xác Nhận Cao Cấp (Custom Modern Confirm Modal)
  function showCustomConfirmDialog({
    title = "XÁC NHẬN HÀNH ĐỘNG",
    subtitle = "Vui lòng kiểm tra kỹ thông tin trước khi thực hiện",
    icon = "🚀",
    isDanger = false,
    items = [],
    notice = "",
    confirmText = "Đồng ý",
    cancelText = "Quay lại"
  } = {}) {
    return new Promise((resolve) => {
      const modal = document.getElementById("customConfirmModal");
      const titleEl = document.getElementById("customConfirmTitle");
      const subEl = document.getElementById("customConfirmSubtitle");
      const iconEl = document.getElementById("customConfirmIconBadge");
      const bodyEl = document.getElementById("customConfirmBody");
      const btnCancel = document.getElementById("customConfirmBtnCancel");
      const btnOk = document.getElementById("customConfirmBtnOk");
      const btnClose = document.getElementById("customConfirmCloseBtn");
      const backdrop = document.getElementById("customConfirmBackdrop");

      if (!modal) {
        resolve(window.confirm(`${title}\n\n${subtitle}`));
        return;
      }

      titleEl.textContent = title;
      subEl.textContent = subtitle;
      iconEl.textContent = icon;
      if (isDanger) {
        iconEl.classList.remove("info");
        btnOk.classList.remove("brand");
      } else {
        iconEl.classList.add("info");
        btnOk.classList.add("brand");
      }

      btnOk.innerHTML = `${icon} ${confirmText}`;
      btnCancel.textContent = cancelText;

      let bodyHtml = "";
      if (Array.isArray(items) && items.length > 0) {
        bodyHtml += '<div class="confirm-summary-grid">';
        for (const it of items) {
          const isFull = it.fullWidth ? ' full-width' : '';
          bodyHtml += `
            <div class="confirm-summary-item${isFull}">
              <div class="confirm-summary-label">${it.icon || '📌'} ${escapeHtml(it.label)}</div>
              <div class="confirm-summary-value">${it.valueHtml || escapeHtml(it.value || '')}</div>
            </div>
          `;
        }
        bodyHtml += '</div>';
      }

      if (notice) {
        bodyHtml += `
          <div class="confirm-banner-notice ${isDanger ? '' : 'info'}">
            <span>ℹ️</span>
            <div>${escapeHtml(notice)}</div>
          </div>
        `;
      }

      bodyEl.innerHTML = bodyHtml;
      modal.hidden = false;
      modal.removeAttribute("hidden");
      modal.style.display = "flex";

      function cleanup(result) {
        modal.hidden = true;
        modal.setAttribute("hidden", "");
        modal.style.display = "none";
        btnOk.removeEventListener("click", onOk);
        btnCancel.removeEventListener("click", onCancel);
        btnClose.removeEventListener("click", onCancel);
        backdrop.removeEventListener("click", onCancel);
        document.removeEventListener("keydown", onKey);
        resolve(result);
      }

      function onOk() { cleanup(true); }
      function onCancel() { cleanup(false); }
      function onKey(e) {
        if (e.key === "Escape") onCancel();
        else if (e.key === "Enter") onOk();
      }

      btnOk.addEventListener("click", onOk);
      btnCancel.addEventListener("click", onCancel);
      btnClose.addEventListener("click", onCancel);
      backdrop.addEventListener("click", onCancel);
      document.addEventListener("keydown", onKey);
    });
  }

  let currentShopName = "";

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
    const sId = String(shopId || activeTikTokTab?.shopId || currentLoadedShopId || "").trim();
    if (sId && KNOWN_SHOP_NAMES[sId]) {
      return KNOWN_SHOP_NAMES[sId];
    }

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

  function updateTitleCharCounter() {
    if (!titleCharCount || !inputTitle) return;
    const isGlobal = chkGlobalSeq ? chkGlobalSeq.checked : true;
    const maxAllowed = isGlobal ? 26 : 30;
    inputTitle.maxLength = maxAllowed;

    const len = (inputTitle.value || "").length;
    titleCharCount.textContent = `${len}/${maxAllowed}`;
    if (len > maxAllowed) {
      titleCharCount.style.color = "#ffffff";
      titleCharCount.style.background = "#ef4444";
      titleCharCount.style.borderColor = "#dc2626";
      inputTitle.style.borderColor = "#ef4444";
    } else if (len === maxAllowed) {
      titleCharCount.style.color = "#ef4444";
      titleCharCount.style.background = "rgba(239, 68, 68, 0.1)";
      titleCharCount.style.borderColor = "rgba(239, 68, 68, 0.3)";
      inputTitle.style.borderColor = "var(--line, #e2e8f0)";
    } else {
      titleCharCount.style.color = "var(--text-muted, #94a3b8)";
      titleCharCount.style.background = "var(--surface-2, #f8fafc)";
      titleCharCount.style.borderColor = "var(--line, #e2e8f0)";
      inputTitle.style.borderColor = "var(--line, #e2e8f0)";
    }
  }

  function validateTitleLength() {
    const raw = (inputTitle?.value || "").trim();
    const isGlobal = chkGlobalSeq ? chkGlobalSeq.checked : true;
    const maxAllowed = isGlobal ? 26 : 30;
    if (raw.length > maxAllowed) {
      if (inputTitle) {
        inputTitle.style.borderColor = "#ef4444";
        inputTitle.focus();
      }
      alert(`⚠️ Tên lời mời vượt quá ${maxAllowed} ký tự (hiện tại ${raw.length}/${maxAllowed}).\n\n${isGlobal ? 'Do có đếm STT chuỗi (_001) chiếm 4 ký tự, phần tên chỉ được đặt tối đa 26 ký tự.' : 'Đã giới hạn tối đa 30 ký tự.'}\nVui lòng rút ngắn tên lại để gửi thành công!`);
      return false;
    }
    return true;
  }

  function generateDefaultTitle(customShop, customShopId) {
    const sId = String(customShopId || activeTikTokTab?.shopId || currentLoadedShopId || "").trim();
    let rawShop = customShop || currentShopName || (sId && KNOWN_SHOP_NAMES[sId]) || "";
    if (!rawShop || /nhiệm\s*vụ|tiến\s*hành|bài\s*đăng|chiến\s*dịch/i.test(rawShop)) {
      rawShop = (sId && KNOWN_SHOP_NAMES[sId]) || "Hannah VN";
    }
    let shop = sanitizeShopName(rawShop, sId);

    // Rút gọn thông minh tên shop để tên lời mời không vượt quá 26 ký tự
    shop = shop.replace(/Hannah-Seyo\s*HCM/gi, "Hannah HCM")
               .replace(/Hannah-Seyo\s*Việt\s*Nam/gi, "Hannah VN")
               .replace(/Hannah-Seyo/gi, "Hannah")
               .replace(/Việt\s*Nam/gi, "VN")
               .replace(/Vietnam/gi, "VN")
               .replace(/\s+/g, " ")
               .trim();

    if (!shop || /nhiệm\s*vụ|tiến\s*hành/i.test(shop)) {
      shop = "Hannah VN";
    }

    // Loại bỏ tên bị lặp nối bởi dấu gạch ngang (VD: "Hannah Seyo - Hannah VN" -> "Hannah Seyo")
    if (shop.includes(" - ")) {
      const parts = shop.split(/\s*-\s*/).filter(Boolean);
      if (parts.length >= 2) {
        const p0 = parts[0].toLowerCase();
        const p1 = parts[1].toLowerCase();
        if (p0.includes(p1) || p1.includes(p0) || (p0.includes("hannah") && p1.includes("hannah"))) {
          shop = parts[0].trim();
        } else {
          shop = parts[0].trim();
        }
      }
    }

    const suffix = " x nhatminh";
    const maxShopLen = Math.max(4, 26 - suffix.length);
    if (shop.length > maxShopLen) {
      shop = shop.slice(0, maxShopLen).replace(/[-_–—\s]+$/, "").trim();
    }
    return `${shop}${suffix}`;
  }

  // ==========================================================================
  // BỘ MẪU LỜI MỜI THỰC CHIẾN & RÚT GỌN TÊN SẢN PHẨM THÔNG MINH (PHẦN 1)
  // ==========================================================================

  function cleanProductName(rawTitle) {
    let title = String(rawTitle || "").trim();
    if (!title) return "sản phẩm";

    // 1. Cắt bỏ thẻ ngoặc vuông và ngoặc đơn: [COMBO GIÁ HỜI], [FLASH SALE], (100 chiếc), v.v.
    title = title.replace(/\[.*?\]/g, " ")
                 .replace(/\(.*?\)/g, " ")
                 .replace(/Thùng\s*\d+[a-zA-Z0-9/]*\s*chiếc/gi, " ")
                 .replace(/Combo\s*\d+\s*(Hộp|Gói|Bịch|Chiếc)?/gi, " ")
                 .replace(/Flash\s*Sale.*?:?/gi, " ")
                 .replace(/Siêu\s*Sale.*?:?/gi, " ")
                 .replace(/Deal\s*(Giá\s*)?Hời.*?:?/gi, " ")
                 .replace(/\s+/g, " ")
                 .trim();

    const lower = title.toLowerCase();

    // 2. Nhận diện theo từ khóa ngành hàng thông minh
    if (lower.includes("khẩu trang")) {
      if (lower.includes("5d")) return "Khẩu trang 5D";
      if (lower.includes("9a")) return "Khẩu trang 9A";
      if (lower.includes("3d")) return "Khẩu trang 3D";
      return "Khẩu trang kháng khuẩn";
    }
    if (lower.includes("màng bọc")) {
      return "Màng bọc thực phẩm";
    }
    if (lower.includes("khăn ướt")) {
      return "Khăn ướt";
    }
    if (lower.includes("khăn giấy")) {
      return "Khăn giấy rút";
    }
    if (lower.includes("túi rác")) {
      return "Túi rác tự hủy";
    }

    // 3. Nếu là sản phẩm khác: lấy tối đa 4 từ đầu tiên (dưới 30 ký tự)
    const words = title.split(/\s+/).filter(Boolean);
    if (words.length > 4) {
      return words.slice(0, 4).join(" ");
    }
    return title.slice(0, 30).trim() || "sản phẩm";
  }

  function formatProductsForMessage() {
    const selectedList = rawProducts.filter(p => {
      const pStr = String(p.productId || p.id || "");
      return selectedProductIds.has(pStr) || selectedProductIds.has(p.productId) || (p.id && selectedProductIds.has(String(p.id)));
    });

    const count = selectedList.length;
    if (count === 0) {
      return "(CÁC SẢN PHẨM HOT CỦA SHOP)";
    }
    if (count === 1) {
      return `(${cleanProductName(selectedList[0].title).toUpperCase()})`;
    }
    if (count === 2) {
      return `(${cleanProductName(selectedList[0].title).toUpperCase()} và ${cleanProductName(selectedList[1].title).toUpperCase()})`;
    }
    if (count === 3) {
      return `(${cleanProductName(selectedList[0].title).toUpperCase()}, ${cleanProductName(selectedList[1].title).toUpperCase()} và ${cleanProductName(selectedList[2].title).toUpperCase()})`;
    }
    // Từ 4 sản phẩm trở lên (hoặc full 100 SP)
    const p1 = cleanProductName(selectedList[0].title).toUpperCase();
    const p2 = cleanProductName(selectedList[1].title).toUpperCase();
    return `(${p1}, ${p2} cùng các sản phẩm bán chạy của shop)`;
  }

  // Hàm tính toán cụm từ hoa hồng thông minh dựa trên sản phẩm được chọn
  function calculateMessageCommissionText() {
    const selectedList = rawProducts.filter(p => {
      const pStr = String(p.productId || p.id || "");
      return selectedProductIds.has(pStr) || selectedProductIds.has(p.productId) || (p.id && selectedProductIds.has(String(p.id)));
    });

    if (selectedList.length === 0) {
      const defReg = Number(inputCommission?.value || 10);
      const defAds = Number(inputAdsCommission?.value || 5);
      return defAds > 0 ? `Hoa hồng Affiliate ${defReg}% + Ads ${defAds}%` : `Hoa hồng Affiliate ${defReg}%`;
    }

    const regRates = new Set();
    const adsRates = new Set();

    for (const p of selectedList) {
      const pStr = String(p.productId || p.id || "");
      let reg = 10;
      let ads = 0;
      if (productCommissionMap.has(pStr)) {
        const cfg = productCommissionMap.get(pStr);
        reg = Number(cfg.commission ?? (inputCommission?.value || 10));
        ads = cfg.adsEnabled ? Number(cfg.adsCommission ?? (inputAdsCommission?.value || 0)) : 0;
      } else {
        reg = Number(inputCommission?.value || p.commissionRate || 10);
        ads = Number(inputAdsCommission?.value ?? (p.adsCommissionRate || 0));
      }
      regRates.add(reg);
      adsRates.add(ads);
    }

    if (regRates.size === 1) {
      const regVal = Array.from(regRates)[0];
      if (adsRates.size === 1) {
        const adsVal = Array.from(adsRates)[0];
        return adsVal > 0 ? `Hoa hồng Affiliate ${regVal}% + Ads ${adsVal}%` : `Hoa hồng Affiliate ${regVal}%`;
      }
      return `Hoa hồng Affiliate ${regVal}% + Ads hấp dẫn`;
    }

    const maxAds = Math.max(...Array.from(adsRates));
    if (adsRates.size === 1 && maxAds > 0) {
      return `Hoa hồng Affiliate cao + Ads ${maxAds}%`;
    }
    return maxAds > 0 ? `Hoa hồng Affiliate cao + Ads hấp dẫn` : `Hoa hồng Affiliate cao`;
  }

  const INVITE_MESSAGE_TEMPLATES = [
    // Mẫu 1 (Mặc định chuẩn): Đề xuất quyền lợi các dòng sản phẩm best seller của shop
    (ctx) => `Dạ em chào {{creators username}}, Hiện bên em đang triển khai chiến dịch quảng bá các dòng sản phẩm best seller của shop. Bên em xin đề xuất quyền lợi hợp tác như sau: - Gửi hàng mẫu miễn phí. - ${ctx.commText}. - Kịch bản sáng tạo linh hoạt theo phong cách của kênh. Nếu chị thấy mức hợp tác phù hợp, rất mong nhận phản hồi. Brand rất hân hạnh khi có cơ hội liên hệ với chị và mong muốn được đồng hành cùng chị trong chiến dịch sắp tới.`,

    // Mẫu 2: Đánh vào sản phẩm hot + Tặng mẫu
    (ctx) => `Chào {{creators username}}, shop có dòng ${ctx.products} đang là best seller bán rất chạy trên TikTok. Shop muốn gửi tặng bạn mẫu trải nghiệm miễn phí để gắn giỏ với ${ctx.commText} nhé! Bạn duyệt mẫu sớm để shop kịp gửi hàng đi ngay nha.`,

    // Mẫu 3: Hỗ trợ đẩy Traffic & Thưởng Ads
    (ctx) => `Chào {{creators username}}, bên mình đang đẩy mạnh chiến dịch cho ${ctx.products} với ${ctx.commText}. Mời bạn nhận mẫu, shop sẽ hỗ trợ boost traffic cho video của bạn để cùng bùng nổ doanh số nhé!`,

    // Mẫu 4: Ngắn gọn, giục duyệt nhận hàng ngay
    (ctx) => `Chào {{creators username}}, shop muốn gửi tặng bạn mẫu ${ctx.products} trải nghiệm miễn phí và gắn link với ${ctx.commText}. Bạn duyệt mẫu sớm trong mục Yêu cầu mẫu để shop kịp đóng gói gửi đi ngay nha!`,

    // Mẫu 5: Khen kênh, trẻ trung
    (ctx) => `Hi {{creators username}}, thấy kênh bạn làm nội dung rất đỉnh! Dòng ${ctx.products} bên mình cực kỳ hợp tệp view của bạn với ${ctx.commText}. Mời bạn nhận mẫu cùng shop bùng nổ doanh số nhé!`
  ];

  let currentMessageTemplateIndex = 0;
  let isMessageCustomEdited = false;

  function updateMessageCharCounter() {
    if (!messageCharCount || !inputMessage) return;
    const len = (inputMessage.value || "").length;
    messageCharCount.textContent = `${len}/500`;
    if (len > 500) {
      messageCharCount.style.color = "#ef4444";
      messageCharCount.style.fontWeight = "700";
    } else if (len >= 470) {
      messageCharCount.style.color = "#f59e0b";
      messageCharCount.style.fontWeight = "600";
    } else {
      messageCharCount.style.color = "#94a3b8";
      messageCharCount.style.fontWeight = "normal";
    }
  }

  function applyMessageTemplate(index = currentMessageTemplateIndex, onlyIfTemplate = false) {
    if (onlyIfTemplate && isMessageCustomEdited) return;
    currentMessageTemplateIndex = (index + INVITE_MESSAGE_TEMPLATES.length) % INVITE_MESSAGE_TEMPLATES.length;
    const tplFn = INVITE_MESSAGE_TEMPLATES[currentMessageTemplateIndex];
    const products = formatProductsForMessage();
    const commText = calculateMessageCommissionText();
    const commission = Number(inputCommission?.value || 10);
    const adsCommission = Number(inputAdsCommission?.value || 5);

    const msg = tplFn({ products, commText, commission, adsCommission });
    if (inputMessage) {
      inputMessage.value = msg;
    }
    if (previewMessage) {
      previewMessage.textContent = msg;
    }
    isMessageCustomEdited = false;
    updateMessageCharCounter();
  }

  // Cấu trúc đặt tên chuẩn: [Tên Shop / Tiêu đề]_[Số thứ tự] (VD: Sốp x nhatminh_001)
  // TikTok giới hạn độ dài Tên lời mời tối đa chính xác 30 ký tự (0/30)
  function formatInvitationGroupName(basePrefix, seqNum) {
    const idxStr = String(seqNum).padStart(3, "0");
    const suffix = `_${idxStr}`; // Dài 4 ký tự: _001, _023, _105...
    let clean = String(basePrefix || generateDefaultTitle()).trim();
    clean = clean.replace(/[/\\:*?"<>|~`!@#$%^&=+{}\[\];]/g, "-").replace(/\s+/g, " ").replace(/[-_]{2,}/g, "_");
    clean = clean.replace(/_\d{2}[/-]\d{2}_\d+$/i, "").replace(/_\d+$/i, "").replace(/_N\d+$/i, "").replace(/_TEST$/i, "").trim();
    // Giới hạn phần prefix tối đa 30 - 4 = 26 ký tự để đảm bảo tổng độ dài luôn <= 30 ký tự
    const maxPrefixLen = Math.max(5, 30 - suffix.length);
    const prefix = clean.slice(0, maxPrefixLen).trim();
    let name = `${prefix}${suffix}`;
    if (name.length > 30) name = name.slice(0, 30).trim();
    return name;
  }

  // Quét trực tiếp danh sách nhóm lời mời trên TikTok Shop để lấy số thứ tự lớn nhất đang có
  let cachedSeqInfo = null;
  let lastSeqScanTime = 0;

  // Quét trực tiếp danh sách nhóm lời mời trên TikTok Shop để lấy số thứ tự lớn nhất đang có (Có cache 5 phút tránh spam API)
  async function scanMaxGroupSequenceFromTikTok(prefix, force = false) {
    const now = Date.now();
    if (!force && cachedSeqInfo && cachedSeqInfo.globalMaxSeq > 0 && (now - lastSeqScanTime < 300000)) {
      return cachedSeqInfo;
    }
    try {
      const resp = await chrome.runtime.sendMessage({
        type: "KOCVIP_SCAN_MAX_GROUP_SEQ",
        payload: { prefix: String(prefix || "").toLowerCase() },
      });
      if (resp?.success) {
        const foundGlobal = Number(resp.globalMaxSeq || resp.maxSeq || 0);
        const foundPrefix = Number(resp.prefixMaxSeq || 0);
        if (foundGlobal > 0 || foundPrefix > 0) {
          cachedSeqInfo = {
            globalMaxSeq: Math.max(foundGlobal, cachedSeqInfo?.globalMaxSeq || 0),
            prefixMaxSeq: Math.max(foundPrefix, cachedSeqInfo?.prefixMaxSeq || 0),
          };
          lastSeqScanTime = now;
          return cachedSeqInfo;
        }
      }
    } catch {}
    return cachedSeqInfo || { globalMaxSeq: 0, prefixMaxSeq: 0 };
  }

  // Đọc & Tính toán số thứ tự tiếp theo (Ưu tiên đọc nhanh từ Storage, chỉ quét TikTok khi cần)
  async function getNextGroupSequence(baseTitle, isGlobal, shouldScanFromTikTok = false) {
    const clean = String(baseTitle || generateDefaultTitle()).trim();
    // Kiểm tra xem người dùng có gõ chủ động số ở đuôi không (ví dụ: Váy Xinh_030, _30, hoặc _124)
    const manualMatch = clean.match(/_(\d+)$/);
    if (manualMatch) {
      return {
        prefix: clean.replace(/_\d+$/, "").trim(),
        startSeq: parseInt(manualMatch[1], 10),
        isManual: true,
      };
    }

    const realShopId = String(activeTikTokTab?.shopId || currentLoadedShopId || "").trim();
    const shopSeqKey = realShopId ? `kocvip_shop_seq_${realShopId}` : "kocvip_global_group_seq";

    const stored = await chrome.storage.local.get([shopSeqKey, "kocvip_global_group_seq", "kocvip_name_seq_map"]);
    let globalSeq = Math.max(Number(stored?.[shopSeqKey] || 0), Number(stored?.kocvip_global_group_seq || 0));
    const nameMap = stored?.kocvip_name_seq_map || {};

    const cleanBase = clean.replace(/_\d{2}[/-]\d{2}_\d+$/i, "").replace(/_N\d+$/i, "").replace(/_TEST$/i, "").trim();
    const prefixKey = cleanBase.toLowerCase();
    let prefixSeq = Number(nameMap[prefixKey] || 0);

    // Chỉ quét API TikTok khi được yêu cầu rõ ràng (khi khởi động hoặc bấm Gửi), tuyệt đối không quét trong gõ phím / interval
    if (shouldScanFromTikTok) {
      try {
        const tiktokSeqInfo = await scanMaxGroupSequenceFromTikTok(prefixKey, true);
        if (tiktokSeqInfo?.globalMaxSeq > 0) {
          globalSeq = Math.max(globalSeq, tiktokSeqInfo.globalMaxSeq);
          const toSave = { kocvip_global_group_seq: globalSeq };
          if (shopSeqKey) toSave[shopSeqKey] = globalSeq;
          await chrome.storage.local.set(toSave);
        }
        if (tiktokSeqInfo?.prefixMaxSeq > 0) {
          prefixSeq = Math.max(prefixSeq, tiktokSeqInfo.prefixMaxSeq);
        }
      } catch {}
    }

    const startSeq = isGlobal ? (globalSeq + 1) : (prefixSeq > 0 ? (prefixSeq + 1) : (globalSeq + 1));
    return {
      prefix: cleanBase,
      startSeq: Math.max(1, startSeq),
      isManual: false,
    };
  }

  // Lưu số thứ tự lớn nhất đã sử dụng
  async function saveGroupSequence(basePrefix, maxSeqUsed, isGlobal) {
    const realShopId = String(activeTikTokTab?.shopId || currentLoadedShopId || "").trim();
    const shopSeqKey = realShopId ? `kocvip_shop_seq_${realShopId}` : "kocvip_global_group_seq";
    const stored = await chrome.storage.local.get([shopSeqKey, "kocvip_global_group_seq", "kocvip_name_seq_map"]);
    let globalSeq = Number(stored?.[shopSeqKey] ?? stored?.kocvip_global_group_seq ?? 0);
    let nameMap = stored?.kocvip_name_seq_map || {};

    if (maxSeqUsed > globalSeq) {
      globalSeq = maxSeqUsed;
    }
    const cleanBase = String(basePrefix || "").replace(/_\d{2}[/-]\d{2}_\d+$/i, "").replace(/_\d+$/i, "").replace(/_N\d+$/i, "").trim();
    const prefixKey = cleanBase.toLowerCase();
    if (prefixKey) {
      nameMap[prefixKey] = Math.max(Number(nameMap[prefixKey] || 0), maxSeqUsed);
    }
    const toSave = {
      kocvip_name_seq_map: nameMap,
      kocvip_global_group_seq: globalSeq,
    };
    if (shopSeqKey) toSave[shopSeqKey] = globalSeq;
    await chrome.storage.local.set(toSave);
  }

  async function updateGroupNamePreview(forceScan = false) {
    updateTitleCharCounter();
    if (!previewTitle) return;
    try {
      const isGlobal = chkGlobalSeq ? chkGlobalSeq.checked : true;
      const titleVal = (inputTitle ? inputTitle.value.trim() : "") || generateDefaultTitle();
      const seqInfo = await getNextGroupSequence(titleVal, isGlobal, forceScan);
      const previewName = formatInvitationGroupName(seqInfo.prefix, seqInfo.startSeq);
      previewTitle.textContent = previewName;
    } catch {}
  }

  // Quản lý Hạn mức 24h Thông minh (Reset lúc 00:00 mỗi ngày)
  async function getDailyQuota() {
    const today = new Date().toISOString().split("T")[0];
    const stored = await chrome.storage.local.get(["kocvip_daily_quota"]);
    const quota = stored?.kocvip_daily_quota;
    if (!quota || quota.date !== today) {
      const fresh = { date: today, sentKocCount: 0, sentGroupCount: 0, recordedRuns: [] };
      await chrome.storage.local.set({ kocvip_daily_quota: fresh });
      return fresh;
    }
    return quota;
  }

  function formatNumberVN(num) {
    return Number(num || 0).toLocaleString("vi-VN");
  }

  function updateDailyCountBadge(quota) {
    if (!dailyCountBadge) return;
    const kocCount = Number(quota?.sentKocCount || 0);
    const groupCount = Number(quota?.sentGroupCount || 0);
    dailyCountBadge.innerHTML = `📊 Hôm nay: <b>${formatNumberVN(kocCount)} KOC</b> (${formatNumberVN(groupCount)} nhóm)`;
  }
  const updateDailyLimitBadge = updateDailyCountBadge;

  // Tự động lắng nghe thay đổi storage để cập nhật Bộ đếm hôm nay ngay lập tức theo thời gian thực
  try {
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area === "local" && changes?.kocvip_daily_quota?.newValue) {
        updateDailyCountBadge(changes.kocvip_daily_quota.newValue);
      }
    });
  } catch {}

  function setActiveQuickDateButton(activeBtn) {
    document.querySelectorAll(".quick-date-row button").forEach(b => b.classList.remove("active"));
    if (activeBtn) activeBtn.classList.add("active");
  }

  function formatDisplayDate(dateObj) {
    const d = String(dateObj.getDate()).padStart(2, "0");
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const y = dateObj.getFullYear();
    return `${d}/${m}/${y}`;
  }

  function formatIsoDate(dateObj) {
    const d = String(dateObj.getDate()).padStart(2, "0");
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const y = dateObj.getFullYear();
    return `${y}-${m}-${d}`;
  }

  function parseAnyDate(val) {
    if (!val) return new Date();
    if (val instanceof Date) return val;
    const str = String(val).trim();
    const dmy = str.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})/);
    if (dmy) {
      return new Date(Number(dmy[3]), Number(dmy[2]) - 1, Number(dmy[1]));
    }
    const ymd = str.match(/^(\d{4})[/-](\d{1,2})[/-](\d{1,2})/);
    if (ymd) {
      return new Date(Number(ymd[1]), Number(ymd[2]) - 1, Number(ymd[3]));
    }
    const d = new Date(str);
    return isNaN(d.getTime()) ? new Date() : d;
  }

  function setQuickExpiryDays(days, btn) {
    const target = new Date(Date.now() + Number(days) * 86400000);
    if (inputExpiresAt) {
      inputExpiresAt.value = formatDisplayDate(target);
      inputExpiresAt.dataset.iso = formatIsoDate(target);
    }
    const targetBtn = btn || document.querySelector(`.quick-date-row button[data-days="${days}"]`);
    setActiveQuickDateButton(targetBtn);
  }

  function setQuickExpiryMonths(months, btn) {
    const target = new Date();
    target.setMonth(target.getMonth() + Number(months));
    if (inputExpiresAt) {
      inputExpiresAt.value = formatDisplayDate(target);
      inputExpiresAt.dataset.iso = formatIsoDate(target);
    }
    const targetBtn = btn || document.querySelector(`.quick-date-row button[data-months="${months}"]`);
    setActiveQuickDateButton(targetBtn);
  }

  // Bấm nút chọn nhanh thời hạn (1 tuần, 1 tháng, 3 tháng, 6 tháng, 1 năm)
  document.querySelectorAll(".quick-date-row button").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.dataset.days) setQuickExpiryDays(btn.dataset.days, btn);
      else if (btn.dataset.months) setQuickExpiryMonths(btn.dataset.months, btn);
      saveSettings();
    });
  });

  // ==========================================================================
  // ARCO DESIGN CUSTOM DATE PICKER (TIKTOK SELLER STYLE)
  // ==========================================================================
  const arcoDatePickerPopover = document.getElementById("arcoDatePickerPopover");
  const datePickerTriggerWrap = document.getElementById("datePickerTriggerWrap");
  let pickerCurrentYear = new Date().getFullYear();
  let pickerCurrentMonth = new Date().getMonth(); // 0-11

  function renderArcoDatePicker() {
    if (!arcoDatePickerPopover) return;
    const selectedDate = parseAnyDate(inputExpiresAt?.value);
    const today = new Date();

    const monthStr = String(pickerCurrentMonth + 1).padStart(2, "0");
    const yearStr = String(pickerCurrentYear);

    // Tính toán ngày đầu tiên của tháng và số ngày
    const firstDayOfMonth = new Date(pickerCurrentYear, pickerCurrentMonth, 1);
    const lastDayOfMonth = new Date(pickerCurrentYear, pickerCurrentMonth + 1, 0);
    const daysInCurrentMonth = lastDayOfMonth.getDate();

    // Thứ của ngày 1 (0: CN, 1: T2, ... 6: T7) -> chuẩn T2=0, CN=6
    let startDayOfWeek = (firstDayOfMonth.getDay() + 6) % 7;

    // Số ngày của tháng trước
    const prevMonthLastDay = new Date(pickerCurrentYear, pickerCurrentMonth, 0).getDate();

    let cellsHtml = "";
    // 1. Ngày của tháng trước
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      const dNum = prevMonthLastDay - i;
      const prevDate = new Date(pickerCurrentYear, pickerCurrentMonth - 1, dNum);
      const isSel = selectedDate && selectedDate.getFullYear() === prevDate.getFullYear() && selectedDate.getMonth() === prevDate.getMonth() && selectedDate.getDate() === dNum;
      cellsHtml += `<div class="core-picker-cell ${isSel ? 'core-picker-cell-selected' : ''}" data-year="${prevDate.getFullYear()}" data-month="${prevDate.getMonth()}" data-day="${dNum}"><div class="core-picker-date"><div class="core-picker-date-value">${String(dNum).padStart(2, "0")}</div></div></div>`;
    }

    // 2. Ngày của tháng hiện tại
    for (let dNum = 1; dNum <= daysInCurrentMonth; dNum++) {
      const isSel = selectedDate && selectedDate.getFullYear() === pickerCurrentYear && selectedDate.getMonth() === pickerCurrentMonth && selectedDate.getDate() === dNum;
      const isToday = today.getFullYear() === pickerCurrentYear && today.getMonth() === pickerCurrentMonth && today.getDate() === dNum;
      cellsHtml += `<div class="core-picker-cell core-picker-cell-in-view ${isSel ? 'core-picker-cell-selected' : ''} ${isToday ? 'today-cell' : ''}" data-year="${pickerCurrentYear}" data-month="${pickerCurrentMonth}" data-day="${dNum}"><div class="core-picker-date"><div class="core-picker-date-value">${String(dNum).padStart(2, "0")}</div></div></div>`;
    }

    // 3. Ngày của tháng sau để đủ 42 ô (6 hàng x 7)
    const filledCells = startDayOfWeek + daysInCurrentMonth;
    const remainingCells = 42 - filledCells;
    for (let dNum = 1; dNum <= remainingCells; dNum++) {
      const nextDate = new Date(pickerCurrentYear, pickerCurrentMonth + 1, dNum);
      const isSel = selectedDate && selectedDate.getFullYear() === nextDate.getFullYear() && selectedDate.getMonth() === nextDate.getMonth() && selectedDate.getDate() === dNum;
      cellsHtml += `<div class="core-picker-cell ${isSel ? 'core-picker-cell-selected' : ''}" data-year="${nextDate.getFullYear()}" data-month="${nextDate.getMonth()}" data-day="${dNum}"><div class="core-picker-date"><div class="core-picker-date-value">${String(dNum).padStart(2, "0")}</div></div></div>`;
    }

    arcoDatePickerPopover.innerHTML = `
      <div class="core-picker-header">
        <div class="core-picker-header-icon" id="arcoPrevYear" title="Năm trước">
          <svg width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" d="M12.54 3.78a.33.33 0 0 1 0 .47L8.79 8l3.75 3.75a.33.33 0 0 1 0 .47l-.47.47a.33.33 0 0 1-.47 0L7.38 8.47a.67.67 0 0 1 0-.94l4.22-4.22a.33.33 0 0 1 .47 0l.47.47zm-3.96 0a.33.33 0 0 1 0 .47L4.83 8l3.75 3.75a.33.33 0 0 1 0 .47l-.47.47a.33.33 0 0 1-.47 0L3.42 8.47a.67.67 0 0 1 0-.94l4.22-4.22a.33.33 0 0 1 .47 0l.47.47z"/></svg>
        </div>
        <div class="core-picker-header-icon" id="arcoPrevMonth" title="Tháng trước">
          <svg width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" d="M10.56 3.78a.33.33 0 0 1 0 .47L6.81 8l3.75 3.75a.33.33 0 0 1 0 .47l-.47.47a.33.33 0 0 1-.47 0L5.4 8.47a.67.67 0 0 1 0-.94l4.22-4.22a.33.33 0 0 1 .47 0l.47.47z"/></svg>
        </div>
        <div class="core-picker-header-value">
          <span>${monthStr}</span><span>/</span><span>${yearStr}</span>
        </div>
        <div class="core-picker-header-icon" id="arcoNextMonth" title="Tháng sau">
          <svg width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" d="M5.44 3.78a.33.33 0 0 0 0 .47L9.19 8 5.44 11.75a.33.33 0 0 0 0 .47l.47.47a.33.33 0 0 0 .47 0l4.22-4.22a.67.67 0 0 0 0-.94L6.38 3.31a.33.33 0 0 0-.47 0l-.47.47z"/></svg>
        </div>
        <div class="core-picker-header-icon" id="arcoNextYear" title="Năm sau">
          <svg width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" d="M3.46 3.78a.33.33 0 0 0 0 .47L7.21 8 3.46 11.75a.33.33 0 0 0 0 .47l.47.47a.33.33 0 0 0 .47 0l4.22-4.22a.67.67 0 0 0 0-.94L4.4 3.31a.33.33 0 0 0-.47 0l-.47.47zm3.96 0a.33.33 0 0 0 0 .47L11.17 8 7.42 11.75a.33.33 0 0 0 0 .47l.47.47a.33.33 0 0 0 .47 0l4.22-4.22a.67.67 0 0 0 0-.94L8.36 3.31a.33.33 0 0 0-.47 0l-.47.47z"/></svg>
        </div>
      </div>
      <div class="core-picker-week-list">
        <div class="core-picker-week-list-item">T2</div>
        <div class="core-picker-week-list-item">T3</div>
        <div class="core-picker-week-list-item">T4</div>
        <div class="core-picker-week-list-item">T5</div>
        <div class="core-picker-week-list-item">T6</div>
        <div class="core-picker-week-list-item">T7</div>
        <div class="core-picker-week-list-item">CN</div>
      </div>
      <div class="core-picker-body">
        ${cellsHtml}
      </div>
    `;

    // Gắn sự kiện điều hướng
    arcoDatePickerPopover.querySelector("#arcoPrevYear").onclick = (e) => {
      e.stopPropagation();
      pickerCurrentYear -= 1;
      renderArcoDatePicker();
    };
    arcoDatePickerPopover.querySelector("#arcoNextYear").onclick = (e) => {
      e.stopPropagation();
      pickerCurrentYear += 1;
      renderArcoDatePicker();
    };
    arcoDatePickerPopover.querySelector("#arcoPrevMonth").onclick = (e) => {
      e.stopPropagation();
      pickerCurrentMonth -= 1;
      if (pickerCurrentMonth < 0) {
        pickerCurrentMonth = 11;
        pickerCurrentYear -= 1;
      }
      renderArcoDatePicker();
    };
    arcoDatePickerPopover.querySelector("#arcoNextMonth").onclick = (e) => {
      e.stopPropagation();
      pickerCurrentMonth += 1;
      if (pickerCurrentMonth > 11) {
        pickerCurrentMonth = 0;
        pickerCurrentYear += 1;
      }
      renderArcoDatePicker();
    };

    // Chọn ngày
    arcoDatePickerPopover.querySelectorAll(".core-picker-cell").forEach(cell => {
      cell.onclick = (e) => {
        e.stopPropagation();
        const y = Number(cell.dataset.year);
        const m = Number(cell.dataset.month);
        const d = Number(cell.dataset.day);
        const chosen = new Date(y, m, d);
        if (inputExpiresAt) {
          inputExpiresAt.value = formatDisplayDate(chosen);
          inputExpiresAt.dataset.iso = formatIsoDate(chosen);
          inputExpiresAt.dispatchEvent(new Event("change"));
        }
        arcoDatePickerPopover.style.display = "none";
        saveSettings();
      };
    });
  }

  if (datePickerTriggerWrap && arcoDatePickerPopover) {
    // Đưa popover ra body để không bị cắt khung bởi overflow của card
    if (arcoDatePickerPopover.parentElement !== document.body) {
      document.body.appendChild(arcoDatePickerPopover);
    }

    datePickerTriggerWrap.addEventListener("click", (e) => {
      e.stopPropagation();
      const isVisible = arcoDatePickerPopover.style.display !== "none";
      if (isVisible) {
        arcoDatePickerPopover.style.display = "none";
      } else {
        const curDate = parseAnyDate(inputExpiresAt?.value);
        pickerCurrentYear = curDate.getFullYear();
        pickerCurrentMonth = curDate.getMonth();
        renderArcoDatePicker();

        const rect = datePickerTriggerWrap.getBoundingClientRect();
        const top = Math.min(window.innerHeight - 340, rect.bottom + 4);
        const left = Math.min(window.innerWidth - 300, Math.max(10, rect.left));
        arcoDatePickerPopover.style.top = `${top}px`;
        arcoDatePickerPopover.style.left = `${left}px`;
        arcoDatePickerPopover.style.display = "block";
      }
    });

    document.addEventListener("click", (e) => {
      if (!arcoDatePickerPopover.contains(e.target) && !datePickerTriggerWrap.contains(e.target)) {
        arcoDatePickerPopover.style.display = "none";
      }
    });
  }

  if (inputExpiresAt) {
    inputExpiresAt.addEventListener("change", () => {
      const curDate = parseAnyDate(inputExpiresAt.value);
      const isoStr = formatIsoDate(curDate);
      inputExpiresAt.dataset.iso = isoStr;

      let matched = false;
      document.querySelectorAll(".quick-date-row button").forEach(btn => {
        if (btn.dataset.days) {
          const d = formatIsoDate(new Date(Date.now() + Number(btn.dataset.days) * 86400000));
          if (d === isoStr) {
            setActiveQuickDateButton(btn);
            matched = true;
          }
        } else if (btn.dataset.months) {
          const target = new Date();
          target.setMonth(target.getMonth() + Number(btn.dataset.months));
          if (formatIsoDate(target) === isoStr) {
            setActiveQuickDateButton(btn);
            matched = true;
          }
        }
      });
      if (!matched) {
        document.querySelectorAll(".quick-date-row button").forEach(b => b.classList.remove("active"));
      }
      saveSettings();
    });
  }

  let isSettingsLoaded = false;

  // Lưu toàn bộ cài đặt form vào chrome.storage.local
  function saveSettings() {
    if (!isSettingsLoaded) return;
    const activeBtn = document.querySelector(".quick-date-row button.active");
    const activeQuickKey = activeBtn ? (activeBtn.dataset.days ? `d_${activeBtn.dataset.days}` : `m_${activeBtn.dataset.months}`) : "d_7";

    const settings = {
      shopId: currentLoadedShopId || activeTikTokTab?.shopId || "",
      title: inputTitle.value,
      globalSeq: chkGlobalSeq ? chkGlobalSeq.checked : true,
      activeQuickKey,
      expiresAt: inputExpiresAt.value,
      contentType: selectContentType.value,
      commission: inputCommission.value,
      adsCommission: inputAdsCommission.value,
      shareAfter: Boolean((chkShareCard && chkShareCard.checked) || (chkShareText && chkShareText.checked)),
      shareCard: Boolean(chkShareCard && chkShareCard.checked),
      shareText: Boolean(chkShareText && chkShareText.checked),
      vipChatKocIds: Array.from(selectedVipChatKocIds),
      zalo: inputZalo.value || "0943102588",
      facebook: inputFacebook.value,
      message: inputMessage.value,
      messageTemplateIndex: currentMessageTemplateIndex,
      isMessageCustomEdited,
      conflictResolve: selectConflictResolve ? selectConflictResolve.value : "skip",
      safeDelay: selectSafeDelay ? selectSafeDelay.value : "7500",
      sampleEnabled: chkSampleEnabled ? chkSampleEnabled.checked : true,
      sampleApprovalMode: document.querySelector('input[name="sampleApprovalMode"]:checked')?.value || "manual",
      kocText: kocDrawerText.value,
      selectedProductIds: Array.from(selectedProductIds).map(String),
      productCommissions: Object.fromEntries(productCommissionMap.entries()),
    };

    const realShopId = String(activeTikTokTab?.shopId || currentShopId || "").trim();
    if (realShopId) {
      settings.shopId = realShopId;
      const shopConfigKey = `kocvip_shop_config_${realShopId}`;
      const shopConfig = {
        title: inputTitle.value.trim(),
        isCustomTitleEdited: Boolean(isCustomTitleEdited),
        selectedProductIds: Array.from(selectedProductIds).map(String),
        productCommissions: Object.fromEntries(productCommissionMap.entries()),
        commission: inputCommission.value,
        adsCommission: inputAdsCommission.value,
        expiresAt: inputExpiresAt.value,
        activeQuickKey,
        contentType: selectContentType.value,
        shareAfter: Boolean((chkShareCard && chkShareCard.checked) || (chkShareText && chkShareText.checked)),
        shareCard: Boolean(chkShareCard && chkShareCard.checked),
        shareText: Boolean(chkShareText && chkShareText.checked),
        vipChatKocIds: Array.from(selectedVipChatKocIds),
        zalo: inputZalo.value || "0943102588",
        facebook: inputFacebook.value,
        message: inputMessage.value,
        messageTemplateIndex: currentMessageTemplateIndex,
        isMessageCustomEdited,
        sampleEnabled: chkSampleEnabled ? chkSampleEnabled.checked : true,
        sampleApprovalMode: document.querySelector('input[name="sampleApprovalMode"]:checked')?.value || "manual",
      };
      chrome.storage.local.set({ [shopConfigKey]: shopConfig });
    }

    chrome.storage.local.set({ kocvip_saved_settings: settings });
    updatePreview();
    updateGroupNamePreview();
  }

  // Tải lại các giá trị đã lưu trước đó
  chrome.storage.local.get(["kocvip_saved_settings", "kocvip_last_shop_id"], async (data) => {
    const s = data.kocvip_saved_settings;
    const lastSavedShopId = data.kocvip_last_shop_id;
    if (s) {
      const isSameShop = !s.shopId || !lastSavedShopId || String(s.shopId) === String(lastSavedShopId);
      if (isSameShop && s.title && s.title.trim()) {
        inputTitle.value = s.title.trim();
      } else {
        inputTitle.value = generateDefaultTitle();
      }

      if (chkGlobalSeq && s.globalSeq !== undefined) {
        chkGlobalSeq.checked = !!s.globalSeq;
      }

      if (s.expiresAt) {
        const dObj = parseAnyDate(s.expiresAt);
        inputExpiresAt.value = formatDisplayDate(dObj);
        inputExpiresAt.dataset.iso = formatIsoDate(dObj);
      } else {
        setQuickExpiryDays(7); // Mặc định 1 tuần nếu chưa chọn
      }

      if (s.activeQuickKey) {
        if (s.activeQuickKey.startsWith("d_")) {
          const days = s.activeQuickKey.replace("d_", "");
          const btn = document.querySelector(`.quick-date-row button[data-days="${days}"]`);
          setActiveQuickDateButton(btn);
        } else if (s.activeQuickKey.startsWith("m_")) {
          const months = s.activeQuickKey.replace("m_", "");
          const btn = document.querySelector(`.quick-date-row button[data-months="${months}"]`);
          setActiveQuickDateButton(btn);
        }
      } else {
        const btn1w = document.querySelector(`.quick-date-row button[data-days="7"]`);
        setActiveQuickDateButton(btn1w);
      }

      if (s.contentType) selectContentType.value = s.contentType;
      if (s.commission !== undefined && s.commission !== "") {
        inputCommission.value = s.commission;
      } else {
        inputCommission.value = "8";
      }
      if (s.adsCommission !== undefined && s.adsCommission !== "") {
        inputAdsCommission.value = s.adsCommission;
      } else {
        inputAdsCommission.value = "3";
      }
      if (chkShareCard) chkShareCard.checked = Boolean(s.shareCard);
      if (chkShareText) chkShareText.checked = Boolean(s.shareText);
      if (chkShareAfter) chkShareAfter.checked = Boolean(chkShareCard?.checked || chkShareText?.checked);
      if (Array.isArray(s.vipChatKocIds)) {
        selectedVipChatKocIds = new Set(s.vipChatKocIds);
      }
      updateVipChatBadges();

      // Mặc định Zalo: 0943102588
      inputZalo.value = s.zalo || "0943102588";

      if (s.facebook) inputFacebook.value = s.facebook;

      if (s.messageTemplateIndex !== undefined) {
        currentMessageTemplateIndex = Number(s.messageTemplateIndex) || 0;
      }
      if (s.isMessageCustomEdited !== undefined) {
        isMessageCustomEdited = Boolean(s.isMessageCustomEdited);
      }

      const isLegacyTemplate = s.message && (
        s.message.includes("phụ trách chiến dịch cho các sản phẩm") ||
        s.message.includes("shop muốn gửi tặng bạn mẫu (MÀNG BỌC THỰC PHẨM)") ||
        s.message.includes("bên Shop phụ trách chiến dịch cho (")
      );
      if (s.message && s.message.trim() && isMessageCustomEdited && !isLegacyTemplate) {
        inputMessage.value = s.message;
      } else {
        applyMessageTemplate(currentMessageTemplateIndex);
      }

      if (selectConflictResolve) {
        selectConflictResolve.value = s.conflictResolve || "skip";
      }
      if (s.safeDelay && selectSafeDelay) selectSafeDelay.value = s.safeDelay;

      if (chkSampleEnabled && s.sampleEnabled !== undefined) {
        chkSampleEnabled.checked = !!s.sampleEnabled;
        if (sampleModeBox) sampleModeBox.style.display = s.sampleEnabled ? "flex" : "none";
      }

      if (s.sampleApprovalMode) {
        const rad = document.querySelector(`input[name="sampleApprovalMode"][value="${s.sampleApprovalMode}"]`);
        if (rad) rad.checked = true;
      }

      selectedProductIds.clear();
      if (Array.isArray(s.selectedProductIds)) {
        s.selectedProductIds.slice(0, 100).forEach(id => selectedProductIds.add(String(id)));
      }

      if (s.productCommissions && typeof s.productCommissions === "object") {
        productCommissionMap.clear();
        Object.entries(s.productCommissions).forEach(([k, v]) => {
          if (v && typeof v === "object") productCommissionMap.set(String(k), v);
        });
      }

      // Chỉ nạp kocText từ cache cũ nếu hiện tại chưa có KOC nào được nạp từ ngoài vào
      if (s.kocText && (!kocList || kocList.length === 0) && (!kocDrawerText || !kocDrawerText.value.trim())) {
        kocDrawerText.value = s.kocText;
        updateKocListFromText();
      }
    } else {
      const DEFAULT_INVITE_MESSAGE = "Dạ em chào {{creators username}}, Hiện bên em đang triển khai chiến dịch quảng bá các dòng sản phẩm best seller của shop. Bên em xin đề xuất quyền lợi hợp tác như sau: - Gửi hàng mẫu miễn phí. - Hoa hồng Affiliate 10% + Ads 5%. - Kịch bản sáng tạo linh hoạt theo phong cách của kênh. Nếu chị thấy mức hợp tác phù hợp, rất mong nhận phản hồi. Brand rất hân hạnh khi có cơ hội liên hệ với chị và mong muốn được đồng hành cùng chị trong chiến dịch sắp tới.";
      inputTitle.value = generateDefaultTitle();
      inputZalo.value = "0943102588";
      inputMessage.value = DEFAULT_INVITE_MESSAGE;
      setQuickExpiryDays(7); // Mặc định 1 tuần theo yêu cầu
      if (selectConflictResolve) selectConflictResolve.value = "skip";
    }
    isSettingsLoaded = true;
    renderProducts();
    getDailyQuota().then(updateDailyLimitBadge);
    updateTitleCharCounter();
    updateMessageCharCounter();
    await checkTikTokTab(true);
    updatePreview();
    updateGroupNamePreview();
    if (lastCleanCheckCache) restoreCleanCheckStateFromCache(lastCleanCheckCache);
  });

  // Bắt sự kiện thay đổi trên toàn bộ các input / select / checkbox để tự động lưu
  [inputTitle, inputExpiresAt, selectContentType, inputCommission, inputAdsCommission, inputZalo, inputFacebook, inputMessage].forEach(el => {
    if (el) {
      el.addEventListener("input", saveSettings);
      el.addEventListener("change", saveSettings);
    }
  });

  // Sự kiện nút Đổi mẫu lời mời
  if (btnCycleMessageTemplate) {
    btnCycleMessageTemplate.addEventListener("click", () => {
      applyMessageTemplate(currentMessageTemplateIndex + 1);
      saveSettings();
    });
  }

  if (inputMessage) {
    inputMessage.addEventListener("input", () => {
      isMessageCustomEdited = true;
      updateMessageCharCounter();
      if (previewMessage) {
        previewMessage.textContent = inputMessage.value.trim() || "Nội dung lời mời sẽ hiển thị tại đây...";
      }
    });
  }

  function updateMessageCommissionFromInputs() {
    if (!inputMessage) return;
    const commText = calculateMessageCommissionText();
    const oldVal = inputMessage.value;
    const regexPattern = /Hoa hồng Affiliate\s+\d+%\s*(\+\s*Ads\s*\d+%)?|Hoa hồng\s+\d+%\s*(\+\s*Ads\s*\d+%)?/gi;
    if (regexPattern.test(oldVal)) {
      inputMessage.value = oldVal.replace(regexPattern, commText);
    } else if (!isMessageCustomEdited) {
      applyMessageTemplate(currentMessageTemplateIndex, false);
    }
    if (previewMessage) {
      previewMessage.textContent = inputMessage.value.trim() || "Nội dung lời mời sẽ hiển thị tại đây...";
    }
    updateMessageCharCounter();
  }

  [inputCommission, inputAdsCommission].forEach(el => {
    if (el) {
      el.addEventListener("input", () => {
        updateMessageCommissionFromInputs();
        updatePreview();
        saveSettings();
      });
      el.addEventListener("change", () => {
        updateMessageCommissionFromInputs();
        updatePreview();
        saveSettings();
      });
    }
  });

  if (inputTitle) {
    inputTitle.addEventListener("input", () => {
      isCustomTitleEdited = true;
      updateTitleCharCounter();
      updateGroupNamePreview();
      saveSettings();
    });
    inputTitle.addEventListener("change", () => {
      isCustomTitleEdited = true;
      saveSettings();
    });
  }

  if (chkGlobalSeq) {
    chkGlobalSeq.addEventListener("change", () => {
      saveSettings();
      updateTitleCharCounter();
      updateGroupNamePreview();
    });
  }

  if (selectConflictResolve) selectConflictResolve.addEventListener("change", saveSettings);
  if (selectSafeDelay) selectSafeDelay.addEventListener("change", saveSettings);

  [chkShareAfter, chkShareCard, chkShareText].forEach(el => {
    if (el) el.addEventListener("change", saveSettings);
  });

  if (chkSampleEnabled) {
    chkSampleEnabled.addEventListener("change", () => {
      if (sampleModeBox) sampleModeBox.style.display = chkSampleEnabled.checked ? "flex" : "none";
      saveSettings();
    });
  }

  document.querySelectorAll('input[name="sampleApprovalMode"]').forEach(rad => {
    rad.addEventListener("change", saveSettings);
  });

  // 3. Quét & Sắp xếp Sản phẩm (Cơ chế Nhận diện Shop & Cache thông minh)
  async function fetchProducts(force = false) {
    if (isScanningProducts) return;

    if (!activeTikTokTab) {
      await checkTikTokTab();
    }
    const realShopId = String(activeTikTokTab?.shopId || (activeTikTokTab?.url ? new URL(activeTikTokTab.url).searchParams.get("shop_id") || new URL(activeTikTokTab.url).searchParams.get("oec_seller_id") : "") || currentShopName || "default").trim();

    // 1. Tối ưu: Đọc ngay từ localStorage để hiển thị tức thì trong 0 giây (không cần chờ API)
    if (!force && rawProducts.length === 0) {
      try {
        const storedStr = localStorage.getItem(`kocvip_products_cache_${realShopId}`) || localStorage.getItem("kocvip_last_saved_products");
        if (storedStr) {
          const cachedList = JSON.parse(storedStr);
          if (Array.isArray(cachedList) && cachedList.length > 0) {
            rawProducts = cachedList;
            currentLoadedShopId = realShopId;
            renderProducts();
            statusQuickText.textContent = `✓ Đã nạp nhanh ${rawProducts.length} sản phẩm từ bộ nhớ tạm. Bấm "Quét từ Shop" nếu muốn cập nhật mới.`;
            return;
          }
        }
      } catch {}
    }

    // Nếu không force và đã nạp đúng sản phẩm của shop hiện tại -> không quét lại
    if (!force && currentLoadedShopId === realShopId && rawProducts.length > 0) {
      statusQuickText.textContent = `✓ Đã có sẵn ${rawProducts.length} sản phẩm của shop. Bấm "Quét từ Shop" nếu muốn cập nhật mới.`;
      return;
    }

    isScanningProducts = true;
    btnScanProducts.disabled = true;
    btnScanProducts.textContent = "⏳ Đang nạp...";
    statusQuickText.textContent = force ? "Đang quét danh mục sản phẩm mới từ TikTok Shop..." : "Đang kiểm tra danh mục sản phẩm của shop...";

    try {
      const res = await Promise.race([
        chrome.runtime.sendMessage({
          type: "KOCVIP_REFRESH_PRODUCTS",
          payload: { page: 1, pageSize: 100, shopId: realShopId, force: Boolean(force) },
        }),
        new Promise((_, reject) => setTimeout(() => reject(new Error("Quá thời gian nạp sản phẩm (tab đang bận hoặc chờ Captcha). Bấm 'Quét từ Shop' để thử lại.")), 25000)),
      ]);

      if (!res?.success) throw new Error(res?.error || "Không thể nạp sản phẩm");
      const list = res.data?.products || [];
      const fromCache = Boolean(res.data?.fromCache);

      currentLoadedShopId = realShopId;

      // Nhận diện và cập nhật tên shop
      if (res.data?.shopName) {
        currentShopName = sanitizeShopName(res.data.shopName);
        // Cập nhật lại preview xem trước tên nhóm
        updateGroupNamePreview();
      }

      if (!list.length && rawProducts.length === 0) {
        productListContainer.innerHTML = `<div style="padding: 24px; text-align: center; color: var(--warning);">Shop chưa có sản phẩm nào trong danh mục. Bấm "Quét từ Shop" để thử lại.</div>`;
        productSummaryBar.innerHTML = `<span>0 sản phẩm</span>`;
        statusQuickText.textContent = "Shop chưa có sản phẩm. Bấm 'Quét từ Shop' để tải.";
        return;
      }

      // Cơ chế Hợp nhất (Upsert/Merge data mới đè lên data cũ)
      if (list.length > 0) {
        if (rawProducts.length > 0) {
          const prodMap = new Map(rawProducts.map(p => [String(p.productId || p.id), p]));
          for (const item of list) {
            const pid = String(item.productId || item.id);
            if (pid) {
              const existing = prodMap.get(pid);
              prodMap.set(pid, existing ? { ...existing, ...item } : item);
            }
          }
          rawProducts = Array.from(prodMap.values());
        } else {
          rawProducts = list;
        }

        // Lưu vĩnh viễn vào localStorage
        try {
          localStorage.setItem(`kocvip_products_cache_${realShopId}`, JSON.stringify(rawProducts));
          localStorage.setItem("kocvip_last_saved_products", JSON.stringify(rawProducts));
        } catch {}
      }

      // Loại bỏ sạch sẽ các ID cũ không còn nằm trong danh sách đang bán (loại bỏ sản phẩm rác/ẩn/hết hàng)
      if (rawProducts.length > 0) {
        const validPids = new Set(rawProducts.map(p => String(p.productId)));
        for (const id of Array.from(selectedProductIds)) {
          if (!validPids.has(String(id))) {
            selectedProductIds.delete(id);
          }
        }
      }

      renderProducts();

      // TỰ ĐỘNG ĐỒNG BỘ DANH MỤC SẢN PHẨM THỰC TẾ CỦA SHOP VỀ SERVER HUB
      if (rawProducts.length > 0 && realShopId && realShopId !== "default") {
        try {
          const syncProductsPayload = {
            shop_id: realShopId,
            shop_name: currentShopName || `Shop ${realShopId}`,
            products: rawProducts
              .filter(p => p.isOnline !== false && p.status !== "deleted" && p.status !== "inactive" && p.status !== "draft")
              .map(p => ({
                productId: String(p.productId || ""),
                title: p.title || "",
                imageUrl: p.imageUrl || "",
                price: p.price || 0,
                regularCommission: Number(p.commissionRate || p.regularCommission || 10),
                adsCommission: Number(p.adsCommissionRate || p.adsCommission || 0),
                isOnline: true,
                status: "active",
              })).filter(p => p.productId),
          };

          fetch("http://localhost:8080/api/v1/shops/sync-products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(syncProductsPayload),
          }).catch(() => {});

          if (typeof chrome !== "undefined" && chrome?.runtime?.sendMessage) {
            chrome.runtime.sendMessage({
              type: "KOCVIP_PROXY_BACKEND_SERVER",
              payload: {
                endpoint: "/api/v1/shops/sync-products",
                body: syncProductsPayload,
              },
            }).catch(() => {});
          }
        } catch {}
      }

      statusQuickText.textContent = fromCache
        ? `⚡ Đã nạp nhanh ${rawProducts.length} sản phẩm từ bộ nhớ tạm (Shop: ${currentShopName || realShopId}). Bấm 'Quét từ Shop' nếu muốn cập nhật mới.`
        : `✅ Đã quét thành công ${rawProducts.length} sản phẩm mới từ TikTok Shop.`;
    } catch (err) {
      statusQuickText.textContent = `Lỗi quét sản phẩm: ${err.message}`;
      productListContainer.innerHTML = `<div style="padding: 24px; text-align: center; color: var(--danger);">Lỗi tải sản phẩm: ${err.message}</div>`;
    } finally {
      isScanningProducts = false;
      btnScanProducts.disabled = false;
      btnScanProducts.textContent = "🔄 Quét từ Shop";
    }
  }

  btnScanProducts.addEventListener("click", () => fetchProducts(true));

  function removeVietnameseTones(str) {
    if (!str) return "";
    return String(str)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase()
      .trim();
  }

  let currentProductSortCol = "perf"; // "title" | "perf" | "price" | "stock" | "comm"
  let currentProductSortDir = "desc"; // "desc" | "asc"

  // Sắp xếp linh hoạt theo các tiêu chí thực tế từ TikTok (hỗ trợ mũi tên lên/xuống tương tác)
  function sortProductItems(items) {
    items.sort((a, b) => {
      const dirMult = currentProductSortDir === "asc" ? 1 : -1;

      if (currentProductSortCol === "perf") {
        const diffOrders = (a.orders28d || 0) - (b.orders28d || 0);
        if (diffOrders !== 0) return diffOrders * dirMult;
        const diffGmv = (a.revenue || a.gmv28d || 0) - (b.revenue || b.gmv28d || 0);
        if (diffGmv !== 0) return diffGmv * dirMult;
        const diffSales = (a.allTimeSales || a.sales || 0) - (b.allTimeSales || b.sales || 0);
        if (diffSales !== 0) return diffSales * dirMult;
        return ((a.stock || 0) - (b.stock || 0)) * dirMult;
      }

      if (currentProductSortCol === "title") {
        return String(a.title || "").localeCompare(String(b.title || ""), "vi") * dirMult;
      }

      if (currentProductSortCol === "price") {
        return ((a.price || 0) - (b.price || 0)) * dirMult;
      }

      if (currentProductSortCol === "stock") {
        return ((a.stock || 0) - (b.stock || 0)) * dirMult;
      }

      if (currentProductSortCol === "comm") {
        const pStrA = String(a.productId || a.id || "");
        const pStrB = String(b.productId || b.id || "");
        const commA = productCommissionMap.has(pStrA) ? productCommissionMap.get(pStrA).commission : (a.commissionRate ?? 10);
        const commB = productCommissionMap.has(pStrB) ? productCommissionMap.get(pStrB).commission : (b.commissionRate ?? 10);
        return (commA - commB) * dirMult;
      }

      return ((a.sales || 0) - (b.sales || 0)) * dirMult;
    });
    return items;
  }

  // Bộ lọc & Sắp xếp danh mục sản phẩm chuẩn xác theo dữ liệu TikTok (hỗ trợ cả tiếng Việt có dấu & không dấu)
  function getSortedAndFilteredProducts() {
    const q1 = inputProductSearch ? inputProductSearch.value.trim() : "";
    const q2 = inputManualPid ? inputManualPid.value.trim() : "";
    const query = q1 || q2;
    const queryLower = query.toLowerCase();
    const queryNorm = removeVietnameseTones(query);

    let items = rawProducts.filter(p => {
      if (!query) return true;
      const titleLower = (p.title || "").toLowerCase();
      const titleNorm = removeVietnameseTones(p.title || "");
      const titleMatch = titleLower.includes(queryLower) || titleNorm.includes(queryNorm);
      const idMatch = String(p.productId || "").includes(query);
      const skuMatch = (p.skus || []).some(s => {
        const sStr = String(s);
        return sStr.toLowerCase().includes(queryLower) || removeVietnameseTones(sStr).includes(queryNorm);
      });
      return titleMatch || idMatch || skuMatch;
    });

    return sortProductItems(items);
  }

  function getProductSkuItems(p) {
    const getFallbackSpec = (idx) => {
      const t = String(p.title || "").toLowerCase();
      if (/khẩu trang/i.test(t)) {
        const specs = ["Khẩu trang 100 cái (Trắng)", "Khẩu trang 200 cái (Trắng)", "Khẩu trang 300 cái (Xanh)", "Thùng 500 cái (Xanh)", "Combo 1.000 cái", "Thùng 100 cái", "Thùng 200 cái", "Thùng 300 cái", "560c Trắng_", "500c Trắng", "560c Đen_", "500c Đen", "560 mix Trắng + Đen", "500 mix Trắng + Đen"];
        return specs[idx] || `Khẩu trang ${(idx + 1) * 100} cái`;
      }
      if (/màng bọc/i.test(t)) {
        const specs = ["Bịch 100 cái (Trắng)", "Bịch 200 cái", "Combo 3 bịch (900 cái)", "Bịch lớn 300 cái", "Combo tiết kiệm", "Cuộn lớn", "Cuộn nhỏ", "Set 2 cuộn"];
        return specs[idx] || `Combo ${idx + 1} bịch`;
      }
      if (/khăn giấy|giấy vệ sinh|giấy rút|khăn/i.test(t)) {
        const specs = ["Combo 6 bịch", "Combo 10 bịch", "Thùng 20 bịch", "Thùng 30 bịch", "Lốc 6 cuộn", "Lốc 10 cuộn", "Combo 2 bịch", "Combo 3 bịch", "Thùng 12 bịch"];
        return specs[idx] || `Combo ${idx + 1} bịch`;
      }
      if (/tạp dề/i.test(t)) {
        const specs = ["Túi 10 cái", "Túi 20 cái", "Túi 50 cái", "Túi 100 cái", "Set 2 chiếc", "Set 5 chiếc"];
        return specs[idx] || `Set ${idx + 1} cái`;
      }
      if (/túi tote|túi/i.test(t)) {
        const specs = ["Túi nhỏ", "Túi vừa", "Túi lớn", "Combo 2 túi", "Combo 3 túi"];
        return specs[idx] || `Mẫu ${idx + 1}`;
      }
      if (/găng tay/i.test(t)) {
        const specs = ["Hộp 50 cái", "Hộp 100 cái", "Combo 2 hộp", "Combo 5 hộp", "Thùng 10 hộp"];
        return specs[idx] || `Hộp ${(idx + 1) * 50} cái`;
      }
      if (/bông tẩy trang/i.test(t)) {
        const specs = ["Gói 222 miếng", "Combo 2 gói", "Combo 3 gói", "Combo 5 gói"];
        return specs[idx] || `Gói ${idx + 1}`;
      }
      if (/vở/i.test(t)) {
        const specs = ["Combo 5 quyển", "Combo 10 quyển", "Combo 20 quyển", "Tập 50 quyển"];
        return specs[idx] || `Combo ${(idx + 1) * 5} quyển`;
      }
      return `Phân loại ${idx + 1}`;
    };

    if (Array.isArray(p.skuDetails) && p.skuDetails.length > 0) {
      const items = p.skuDetails.map((s, i) => {
        const code = String(s.sellerSku || s.skuId || `SKU ${i + 1}`).trim();
        let spec = String(s.specName || s.name || s.variation_name || "").trim();
        if (!spec || spec === code || /^biến\s*thể/i.test(spec) || /^phân\s*loại\s*\d+$/i.test(spec) || /default|mặc\s*định/i.test(spec)) {
          spec = getFallbackSpec(i);
        }
        return { code, spec };
      });
      if (items.length >= Number(p.skuCount || 1)) {
        return items;
      }
      // Bổ sung các biến thể còn thiếu nếu cache cũ chỉ lưu 1 SKU
      const baseCode = items[0]?.code || `.......aa29`;
      for (let i = items.length + 1; i <= Number(p.skuCount); i++) {
        let code = baseCode;
        const numMatch = baseCode.match(/(\d+)$/);
        if (numMatch) {
          const prefix = baseCode.slice(0, -numMatch[1].length);
          const nextNum = Number(numMatch[1]) + (i - 1);
          code = `${prefix}${nextNum}`;
        } else {
          code = `${baseCode}_${i}`;
        }
        const spec = getFallbackSpec(i - 1);
        items.push({ code, spec });
      }
      return items;
    }
    if (Array.isArray(p.skus) && p.skus.length > 0) {
      const items = p.skus.map((s, i) => {
        const sStr = String(s || "").trim();
        if (sStr.includes("->") || sStr.includes("→")) {
          const parts = sStr.split(/\s*[-=]>|→\s*/);
          let sp = parts[1]?.trim() || sStr;
          if (!sp || sp === parts[0]?.trim() || /^biến\s*thể/i.test(sp) || /^phân\s*loại\s*\d+$/i.test(sp) || /default|mặc\s*định/i.test(sp)) {
            sp = getFallbackSpec(i);
          }
          return { code: parts[0]?.trim() || `SKU ${i + 1}`, spec: sp };
        }
        let sp = sStr;
        if (!sp || /^biến\s*thể/i.test(sp) || /^phân\s*loại\s*\d+$/i.test(sp) || /default|mặc\s*định/i.test(sp)) {
          sp = getFallbackSpec(i);
        } else {
          sp = getFallbackSpec(i);
        }
        return { code: sStr || `SKU ${i + 1}`, spec: sp };
      });
      if (items.length >= Number(p.skuCount || 1)) {
        return items;
      }
      const baseCode = items[0]?.code || `.......aa29`;
      for (let i = items.length + 1; i <= Number(p.skuCount); i++) {
        let code = baseCode;
        const numMatch = baseCode.match(/(\d+)$/);
        if (numMatch) {
          const prefix = baseCode.slice(0, -numMatch[1].length);
          const nextNum = Number(numMatch[1]) + (i - 1);
          code = `${prefix}${nextNum}`;
        } else {
          code = `${baseCode}_${i}`;
        }
        const spec = getFallbackSpec(i - 1);
        items.push({ code, spec });
      }
      return items;
    }
    const count = Number(p.skuCount || 1);
    const items = [];
    const last4 = String(p.productId || "").slice(-4) || "29";
    for (let i = 1; i <= count; i++) {
      const code = `.......aa${Number(last4.slice(-2)) + i - 1 || 29 + i - 1}`;
      const spec = getFallbackSpec(i - 1);
      items.push({ code, spec });
    }
    return items;
  }

  function renderProducts() {
    const products = getSortedAndFilteredProducts();
    const selectedCount = selectedProductIds.size;

    const sortLabels = {
      perf: currentProductSortDir === "desc" ? "🔥 Hiệu suất cao nhất" : "⚡ Hiệu suất thấp nhất",
      title: currentProductSortDir === "asc" ? "🔤 Tên A → Z" : "🔤 Tên Z → A",
      price: currentProductSortDir === "desc" ? "💰 Giá cao nhất" : "🏷️ Giá thấp nhất",
      stock: currentProductSortDir === "desc" ? "📦 Tồn kho nhiều nhất" : "📦 Tồn kho ít nhất",
      comm: currentProductSortDir === "desc" ? "💎 Hoa hồng cao nhất" : "💎 Hoa hồng thấp nhất",
    };
    const sortText = sortLabels[currentProductSortCol] || "🔥 Hiệu suất cao nhất";

    productSummaryBar.innerHTML = `
      <span>Hiển thị <b>${products.length}</b> sản phẩm trên kệ • Đã chọn <b>${selectedCount}</b>/100</span>
      <span style="color: #4F46E5; font-weight: 700;">${sortText}</span>
    `;

    // Đồng bộ trạng thái checkbox hình vuông Chọn Full
    if (chkSelectAllProducts) {
      const isFullSelected = products.length > 0 && (
        (products.length <= 100 && products.every(p => selectedProductIds.has(String(p.productId)))) ||
        (products.length > 100 && selectedCount >= 100)
      );
      chkSelectAllProducts.checked = isFullSelected;
      if (lblSelectAllText) {
        lblSelectAllText.textContent = isFullSelected
          ? `Bỏ full (${selectedCount})`
          : `Chọn full (${Math.min(products.length, 100)})`;
      }
    }

    updateCommissionBadge();

    if (!products.length) {
      productListContainer.innerHTML = `<div style="padding: 20px; text-align: center; color: var(--text-muted);">Không tìm thấy sản phẩm khớp bộ lọc.</div>`;
      updatePreview();
      return;
    }

    const getSortArrow = (colKey) => {
      if (currentProductSortCol !== colKey) return "⇅";
      return currentProductSortDir === "desc" ? "▼" : "▲";
    };

    const tableHeaderHtml = `
      <div class="prod-table-head">
        <div class="pcol pcol-check">#</div>
        <div class="pcol pcol-prod sortable-col ${currentProductSortCol === 'title' ? 'active' : ''}" data-sort="title" title="Bấm để sắp xếp theo Tên sản phẩm">
          <span>Sản phẩm</span>
          <span class="col-sort-icon">${getSortArrow('title')}</span>
        </div>
        <div class="pcol pcol-perf sortable-col ${currentProductSortCol === 'perf' ? 'active' : ''}" data-sort="perf" title="Hiệu suất bán hàng & doanh số 28 ngày qua (Bấm để đảo chiều)">
          <span>Hiệu suất</span>
          <span class="col-sort-icon">${getSortArrow('perf')}</span>
        </div>
        <div class="pcol pcol-price sortable-col ${currentProductSortCol === 'price' ? 'active' : ''}" data-sort="price" title="Bấm để sắp xếp theo Giá bán lẻ">
          <span>Giá bán lẻ</span>
          <span class="col-sort-icon">${getSortArrow('price')}</span>
        </div>
        <div class="pcol pcol-stock sortable-col ${currentProductSortCol === 'stock' ? 'active' : ''}" data-sort="stock" title="Bấm để sắp xếp theo Hàng có sẵn">
          <span>Hàng có sẵn</span>
          <span class="col-sort-icon">${getSortArrow('stock')}</span>
        </div>
        <div class="pcol pcol-comm sortable-col ${currentProductSortCol === 'comm' ? 'active' : ''}" data-sort="comm" title="Bấm để sắp xếp theo Hoa hồng">
          <span>Hoa hồng</span>
          <span class="col-sort-icon">${getSortArrow('comm')}</span>
        </div>
      </div>
    `;

    const rowsHtml = products.map((p, idx) => {
      const pStr = String(p.productId);
      const isSelected = selectedProductIds.has(pStr) || selectedProductIds.has(p.productId);

      // 1. Hiệu suất (28 ngày / tháng)
      const ordersCount = Number(p.orders28d || 0);
      const allSales = Number(p.sales || p.allTimeSales || 0);
      const ordersFormatted = ordersCount > 0
        ? `${ordersCount.toLocaleString("vi-VN")} món bán ra`
        : (allSales > 0 ? `${allSales >= 1000 ? (allSales / 1000).toFixed(1) + 'k' : allSales} đã bán` : "0 món bán ra");

      let gmvFormatted = "Doanh số: --";
      if (p.gmv28dFormatted) {
        gmvFormatted = p.gmv28dFormatted.startsWith("Doanh số") ? p.gmv28dFormatted : `Doanh số: ${p.gmv28dFormatted}`;
      } else if (p.gmv28d > 0) {
        gmvFormatted = `Doanh số: ${Number(p.gmv28d).toLocaleString("vi-VN")}₫`;
      } else if (p.revenue > 0) {
        gmvFormatted = `Doanh số: ${Number(p.revenue).toLocaleString("vi-VN")}₫`;
      }

      const viewsCount = Number(p.views28d || 0);
      const viewsFormatted = viewsCount > 0
        ? `Lượt xem: ${viewsCount >= 1000000 ? (viewsCount / 1000000).toFixed(1) + 'M' : viewsCount >= 1000 ? (viewsCount / 1000).toFixed(1) + 'k' : viewsCount.toLocaleString("vi-VN")}`
        : "";

      // 2. Giá bán lẻ & Giá khuyến mãi (chuẩn khoảng giá Seller Center)
      const priceRangeFormatted = p.priceRange || (p.price ? `${Number(p.price).toLocaleString("vi-VN")}₫` : "--");
      const promoRangeFormatted = p.promoRange ? (p.promoRange.startsWith("KM:") ? p.promoRange : `KM: ${p.promoRange}`) : "";

      // 3. Tồn kho
      const stockFormatted = Number(p.stock || 0).toLocaleString("vi-VN");

      // 4. SKU & ID
      const skuCount = Number(p.skuCount || (Array.isArray(p.skuDetails) ? p.skuDetails.length : (Array.isArray(p.skus) ? p.skus.length : 0)));
      const skuItems = skuCount > 0 ? getProductSkuItems(p) : [];
      const skuText = skuCount > 0 ? `${skuCount} SKU` : "";
      const skuTooltip = skuItems.length > 0
        ? `📦 ${skuCount} SKU trong sản phẩm:\n` + skuItems.map(s => `• ${s.code} → ${s.spec}`).join("\n")
        : "";

      // 5. Hoa hồng thường & Ads (ưu tiên cấu hình riêng, rồi đến tỷ lệ thực tế từ TikTok, cuối cùng là cài đặt mặc định)
      let commRegText = "--";
      if (productCommissionMap.has(pStr)) {
        commRegText = `${productCommissionMap.get(pStr).commission}%`;
      } else if (p.commissionRate != null) {
        commRegText = `${p.commissionRate}%`;
      } else if (inputCommission?.value) {
        commRegText = `${inputCommission.value}%`;
      }

      let commAdsText = "--";
      if (productCommissionMap.has(pStr)) {
        const cfg = productCommissionMap.get(pStr);
        commAdsText = cfg.adsEnabled ? `${cfg.adsCommission}%` : "--";
      } else if (p.adsCommissionRate != null && p.adsCommissionRate > 0) {
        commAdsText = `${p.adsCommissionRate}%`;
      } else if (inputAdsCommission?.value && Number(inputAdsCommission.value) > 0) {
        commAdsText = `${inputAdsCommission.value}%`;
      } else {
        commAdsText = "3%";
      }

      return `
        <label class="invite-product-row ${isSelected ? 'selected' : ''}" data-id="${pStr}">
          <div class="pcol pcol-check">
            <span class="product-stt">${idx + 1}</span>
            <input type="checkbox" class="product-item-chk" value="${pStr}" ${isSelected ? 'checked' : ''}>
          </div>
          <div class="pcol pcol-prod" title="${escapeHtml(p.title)}">
            ${p.imageUrl ? `<img src="${p.imageUrl}" alt="" class="prod-thumb" loading="lazy">` : `<div class="invite-product-image-placeholder">📦</div>`}
            <div class="prod-title-group">
              <strong class="prod-title-text">${escapeHtml(p.title)}</strong>
              <div class="prod-meta-line">
                <span class="prod-copy-id" data-id="${pStr}" title="Click để copy Product ID">ID: ${pStr}</span>
              </div>
              ${skuText ? `<div class="prod-sku-line"><span class="prod-sku-count" data-pid="${pStr}" title="${escapeHtml(skuTooltip)}">${skuText}</span></div>` : ""}
            </div>
          </div>
          <div class="pcol pcol-perf">
            <div class="perf-orders">${ordersFormatted}</div>
            <div class="perf-gmv" title="Doanh số tháng">${gmvFormatted}</div>
            ${viewsFormatted ? `<div class="perf-views">${viewsFormatted}</div>` : ""}
          </div>
          <div class="pcol pcol-price">
            <div class="price-range-val">${priceRangeFormatted}</div>
            ${promoRangeFormatted ? `<div class="price-promo-val" title="Khuyến mãi">${promoRangeFormatted}</div>` : ""}
          </div>
          <div class="pcol pcol-stock">
            <span class="stock-val">${stockFormatted}</span>
          </div>
          <div class="pcol pcol-comm">
            <div class="comm-line reg">Thường: <b>${commRegText}</b></div>
            <div class="comm-line ads">Ads: <b>${commAdsText}</b></div>
          </div>
        </label>
      `;
    }).join("");

    productListContainer.innerHTML = `
      <div class="prod-table-wrap">
        ${tableHeaderHtml}
        <div class="prod-table-body">
          ${rowsHtml}
        </div>
      </div>
    `;

    // Sự kiện copy ID nhanh
    productListContainer.querySelectorAll(".prod-copy-id").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const pid = btn.dataset.id;
        if (pid && navigator.clipboard) {
          navigator.clipboard.writeText(pid).then(() => {
            const old = btn.textContent;
            btn.textContent = "✓ Đã copy";
            setTimeout(() => { btn.textContent = old; }, 1200);
          }).catch(() => {});
        }
      });
    });

    // Sự kiện Click vào badge SKU hiển thị popover chi tiết SKU & Phân loại
    productListContainer.querySelectorAll(".prod-sku-count").forEach(badge => {
      badge.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();

        const existingPop = document.querySelector(".prod-sku-popover");
        if (existingPop) {
          existingPop.remove();
          if (existingPop.dataset.triggerId === badge.dataset.pid) return;
        }

        const pid = badge.dataset.pid;
        const prod = rawProducts.find(x => String(x.productId || x.id) === pid);
        if (!prod) return;

        const items = getProductSkuItems(prod);
        if (!items.length) return;

        const pop = document.createElement("div");
        pop.className = "prod-sku-popover";
        pop.dataset.triggerId = pid;
        pop.innerHTML = `
          <div class="prod-sku-popover-head">
            <div class="prod-sku-popover-head-left">
              <span>📦 Danh sách SKU</span>
              <span class="prod-sku-popover-chip">${items.length} biến thể</span>
            </div>
            <div class="prod-sku-popover-actions">
              <button type="button" class="prod-sku-popover-copy-btn" title="Sao chép toàn bộ mã SKU và phân loại">📋 Copy tất cả</button>
              <button type="button" class="prod-sku-popover-close" title="Đóng">✕</button>
            </div>
          </div>
          <div class="prod-sku-popover-list">
            ${items.map(it => `
              <div class="prod-sku-popover-item">
                <span class="prod-sku-popover-code">${escapeHtml(it.code)}</span>
                <span class="prod-sku-popover-arrow">→</span>
                <span class="prod-sku-popover-spec">${escapeHtml(it.spec)}</span>
              </div>
            `).join("")}
          </div>
        `;

        document.body.appendChild(pop);

        const rect = badge.getBoundingClientRect();
        const top = Math.min(window.innerHeight - pop.offsetHeight - 10, rect.bottom + 4);
        const left = Math.min(window.innerWidth - pop.offsetWidth - 10, Math.max(10, rect.left));
        pop.style.top = `${top}px`;
        pop.style.left = `${left}px`;

        pop.querySelector(".prod-sku-popover-close").addEventListener("click", () => pop.remove());

        const copyBtn = pop.querySelector(".prod-sku-popover-copy-btn");
        if (copyBtn) {
          copyBtn.addEventListener("click", () => {
            const textToCopy = items.map(it => `${it.code} → ${it.spec}`).join("\n");
            navigator.clipboard.writeText(textToCopy).then(() => {
              copyBtn.textContent = "✓ Đã copy";
              setTimeout(() => { copyBtn.textContent = "📋 Copy tất cả"; }, 1500);
            }).catch(() => {});
          });
        }

        const onDocClick = (ev) => {
          if (!pop.contains(ev.target) && ev.target !== badge) {
            pop.remove();
            document.removeEventListener("click", onDocClick);
          }
        };
        setTimeout(() => document.addEventListener("click", onDocClick), 0);
      });
    });

    // Sự kiện Click vào header cột để đảo chiều sắp xếp (Mũi tên lên/xuống)
    productListContainer.querySelectorAll(".sortable-col").forEach(col => {
      col.addEventListener("click", () => {
        const sortKey = col.dataset.sort;
        if (currentProductSortCol === sortKey) {
          currentProductSortDir = currentProductSortDir === "desc" ? "asc" : "desc";
        } else {
          currentProductSortCol = sortKey;
          currentProductSortDir = sortKey === "title" ? "asc" : "desc";
        }
        if (selectProductSort) {
          if (currentProductSortCol === "perf" && currentProductSortDir === "desc") selectProductSort.value = "sales:desc";
          else if (currentProductSortCol === "stock" && currentProductSortDir === "desc") selectProductSort.value = "stock:desc";
          else if (currentProductSortCol === "title" && currentProductSortDir === "asc") selectProductSort.value = "title:asc";
        }
        renderProducts();
      });
    });

    // Sự kiện tích chọn sản phẩm
    productListContainer.querySelectorAll(".product-item-chk").forEach(chk => {
      chk.addEventListener("change", (e) => {
        const pid = String(e.target.value);
        if (e.target.checked) {
          if (selectedProductIds.size >= 100) {
            e.target.checked = false;
            alert("TikTok Shop quy định tối đa 100 sản phẩm trong một chiến dịch mời KOC.");
            return;
          }
          selectedProductIds.add(pid);
        } else {
          selectedProductIds.delete(pid);
          selectedProductIds.delete(Number(pid));
        }
        renderProducts();
        saveSettings();
      });
    });

    updatePreview();
  }

  inputProductSearch.addEventListener("input", () => {
    renderProducts();
  });

  if (inputManualPid) {
    inputManualPid.addEventListener("input", () => {
      // Khi gõ vào ô này, nếu ô tìm kiếm chính trống, tự động lọc sản phẩm ngay lập tức
      renderProducts();
    });
  }

  selectProductSort.addEventListener("change", () => {
    const val = selectProductSort.value;
    if (val === "sales:desc" || val === "revenue:desc") {
      currentProductSortCol = "perf";
      currentProductSortDir = "desc";
    } else if (val === "stock:desc") {
      currentProductSortCol = "stock";
      currentProductSortDir = "desc";
    } else if (val === "title:asc") {
      currentProductSortCol = "title";
      currentProductSortDir = "asc";
    }
    renderProducts();
  });

  // Sự kiện Checkbox hình vuông: Ấn lần 1 chọn full (tối đa 100 SP), ấn lần 2 bỏ full
  if (chkSelectAllProducts) {
    chkSelectAllProducts.addEventListener("change", () => {
      const currentList = getSortedAndFilteredProducts();
      if (chkSelectAllProducts.checked) {
        // Ấn lần 1: Chọn full (tối đa 100 sản phẩm theo giới hạn cho phép của TikTok)
        selectedProductIds.clear();
        currentList.slice(0, 100).forEach(p => selectedProductIds.add(String(p.productId)));
      } else {
        // Ấn lần 2: Bỏ chọn full SẠCH SẼ TOÀN BỘ (không còn sót lại sản phẩm nào)
        selectedProductIds.clear();
      }
      renderProducts();
      saveSettings();
    });
  }

  // Thêm Product ID thủ công hoặc Tìm kiếm nhanh
  btnAddManualPid.addEventListener("click", () => {
    const val = inputManualPid.value.trim();
    if (!val) return;
    // Nếu người dùng nhập tên/từ khóa chữ thay vì ID số -> chuyển thành tìm kiếm sản phẩm ngay lập tức
    if (!/^\d{10,}$/.test(val)) {
      if (inputProductSearch) inputProductSearch.value = val;
      renderProducts();
      return;
    }
    const pid = val;
    const existing = rawProducts.find(p => p.productId === pid);
    if (!existing) {
      rawProducts.unshift({
        productId: pid,
        title: `Sản phẩm thủ công (${pid})`,
        imageUrl: "",
        price: 0,
        stock: 999,
        sales: 9999,
        commissionRate: Number(inputCommission.value || 8),
      });
    }
    selectedProductIds.add(pid);
    inputManualPid.value = "";
    renderProducts();
    saveSettings();
  });

  // 4. Cập nhật Xem trước (Card 4 - Đã mở rộng khung xem)
  function updatePreview() {
    const isGlobal = chkGlobalSeq ? chkGlobalSeq.checked : true;
    const rawVal = (inputTitle ? inputTitle.value.trim() : "") || generateDefaultTitle();
    getNextGroupSequence(rawVal, isGlobal).then(seqInfo => {
      const formattedTitle = formatInvitationGroupName(seqInfo.prefix, seqInfo.startSeq);
      if (previewTitle) previewTitle.textContent = formattedTitle;
    });

    // Tự động cập nhật tên sản phẩm và hoa hồng trong template
    if (!isMessageCustomEdited) {
      applyMessageTemplate(currentMessageTemplateIndex, true);
    } else {
      updateMessageCommissionFromInputs();
    }

    if (previewMessage) {
      previewMessage.textContent = inputMessage?.value?.trim() || "Nội dung lời mời sẽ hiển thị tại đây...";
    }

    const selectedList = rawProducts.filter(p => {
      const pStr = String(p.productId || p.id || "");
      return selectedProductIds.has(pStr) || selectedProductIds.has(p.productId) || (p.id && selectedProductIds.has(String(p.id)));
    });
    const displayList = selectedList.length > 0 ? selectedList : (selectedProductIds.size > 0 ? Array.from(selectedProductIds).map(pid => ({
      title: `Sản phẩm ID ${pid}`,
      commissionRate: Number(inputCommission.value || 8)
    })) : []);

    if (!displayList.length) {
      previewProductsCount.textContent = "Chưa chọn sản phẩm";
      previewProductList.innerHTML = "";
    } else {
      previewProductsCount.textContent = `Đã chọn ${displayList.length}/100 sản phẩm:`;
      previewProductList.innerHTML = displayList.map((p, idx) => {
        const pid = String(p.productId || p.id || "");
        const comm = getProductCommission(pid);
        const adsTag = comm.adsEnabled ? ` · Ads: ${comm.adsCommission}%` : "";
        return `<li><b>${idx + 1}.</b> ${escapeHtml(p.title)} <span style="color: var(--brand); font-weight: 600;">(HH: ${comm.commission}%${adsTag})</span></li>`;
      }).join("");
    }
  }

  // ==========================================================================
  // QUẢN LÝ HOA HỒNG SẢN PHẨM RIÊNG BIỆT (PHẦN 1)
  // ==========================================================================
  const btnOpenCommissionModal = document.getElementById("btnOpenCommissionModal");
  const commissionProductBadge = document.getElementById("commissionProductBadge");
  const commissionModalOverlay = document.getElementById("commissionModalOverlay");
  const btnCloseCommissionModal = document.getElementById("btnCloseCommissionModal");
  const btnCancelCommissionModal = document.getElementById("btnCancelCommissionModal");
  const btnSaveCommissionModal = document.getElementById("btnSaveCommissionModal");
  const commissionTableBody = document.getElementById("commissionTableBody");
  const commissionEmptyState = document.getElementById("commissionEmptyState");
  const commHeaderCheckbox = document.getElementById("commHeaderCheckbox");
  const commTableCheckAll = document.getElementById("commTableCheckAll");
  const commBulkDeleteBtn = document.getElementById("commBulkDeleteBtn");
  const commBulkDeleteCount = document.getElementById("commBulkDeleteCount");
  const commBulkEditToggleBtn = document.getElementById("commBulkEditToggleBtn");
  const commBulkEditPanel = document.getElementById("commBulkEditPanel");
  const commBulkEditCount = document.getElementById("commBulkEditCount");
  const bulkStdCommInput = document.getElementById("bulkStdCommInput");
  const bulkAdsCommToggle = document.getElementById("bulkAdsCommToggle");
  const bulkAdsCommRow = document.getElementById("bulkAdsCommRow");
  const bulkAdsCommInput = document.getElementById("bulkAdsCommInput");
  const bulkEditCancelBtn = document.getElementById("bulkEditCancelBtn");
  const bulkEditApplyBtn = document.getElementById("bulkEditApplyBtn");
  const commFooterCount = document.getElementById("commFooterCount");
  const commFooterAvgStd = document.getElementById("commFooterAvgStd");
  const commFooterAvgAds = document.getElementById("commFooterAvgAds");

  let commTableSelectedIds = new Set();

  function updateCommissionBadge() {
    if (commissionProductBadge) {
      commissionProductBadge.textContent = String(selectedProductIds.size);
    }
  }

  function getProductCommission(pid) {
    const pStr = String(pid);
    if (productCommissionMap.has(pStr)) {
      const cfg = productCommissionMap.get(pStr);
      return {
        commission: Number(cfg.commission ?? (inputCommission ? inputCommission.value : 8)) || 8,
        adsCommission: Number(cfg.adsCommission ?? (inputAdsCommission ? inputAdsCommission.value : 3)) || 3,
        adsEnabled: cfg.adsEnabled !== false,
      };
    }
    const defaultStd = Math.max(1, Number(inputCommission ? inputCommission.value : 8) || 8);
    const defaultAds = Number(inputAdsCommission ? inputAdsCommission.value : 3) || 0;
    return {
      commission: defaultStd,
      adsCommission: defaultAds,
      adsEnabled: defaultAds > 0,
    };
  }

  function setProductCommission(pid, patch) {
    const pStr = String(pid);
    const cur = getProductCommission(pStr);
    productCommissionMap.set(pStr, { ...cur, ...patch });
  }

  function openCommissionModal() {
    commTableSelectedIds.clear();
    selectedProductIds.forEach(id => commTableSelectedIds.add(String(id)));
    renderCommissionModalTable();
    if (commissionModalOverlay) {
      commissionModalOverlay.removeAttribute("hidden");
      commissionModalOverlay.style.display = "flex";
    }
  }

  function closeCommissionModal() {
    if (commissionModalOverlay) {
      commissionModalOverlay.hidden = true;
      commissionModalOverlay.style.display = "none";
    }
    if (commBulkEditPanel) commBulkEditPanel.hidden = true;
    renderProducts();
    updatePreview();
  }

  function renderCommissionModalTable() {
    if (!commissionTableBody) return;
    const pids = Array.from(selectedProductIds);

    if (!pids.length) {
      commissionTableBody.innerHTML = "";
      if (commissionEmptyState) commissionEmptyState.hidden = false;
      updateCommissionModalSummary();
      return;
    }
    if (commissionEmptyState) commissionEmptyState.hidden = true;

    commissionTableBody.innerHTML = pids.map(pid => {
      const p = rawProducts.find(x => String(x.productId || x.id || "") === pid) || {
        productId: pid,
        title: `Sản phẩm ${pid}`,
        price: 0,
        imageUrl: "",
      };
      const comm = getProductCommission(pid);
      const isRowChecked = commTableSelectedIds.has(pid);
      const priceNum = Number(p.price || 0);
      const priceText = priceNum > 0 ? `${priceNum.toLocaleString("vi-VN")}₫` : "—";
      const estStdMoney = priceNum > 0 ? `${Math.round(priceNum * (comm.commission / 100)).toLocaleString("vi-VN")}₫` : "—";
      const estAdsMoney = (priceNum > 0 && comm.adsEnabled) ? `${Math.round(priceNum * (comm.adsCommission / 100)).toLocaleString("vi-VN")}₫` : "—";

      return `
        <tr data-id="${escapeHtml(pid)}">
          <td style="text-align: center;">
            <input type="checkbox" class="square-chk comm-row-chk" value="${escapeHtml(pid)}" ${isRowChecked ? "checked" : ""}>
          </td>
          <td>
            <div class="comm-prod-cell">
              ${p.imageUrl ? `<img src="${escapeHtml(p.imageUrl)}" class="comm-prod-thumb" alt="" loading="lazy">` : `<div class="comm-prod-thumb-placeholder">📦</div>`}
              <div style="min-width: 0;">
                <div class="comm-prod-title" title="${escapeHtml(p.title)}">${escapeHtml(p.title)}</div>
                <div class="comm-prod-id">ID: ${escapeHtml(pid)}${p.stock !== undefined ? ` · Kho: ${Number(p.stock).toLocaleString("vi-VN")}` : ""}</div>
              </div>
            </div>
          </td>
          <td>
            <span class="commission-price-current">${escapeHtml(priceText)}</span>
          </td>
          <td>
            <div class="commission-input-pill">
              <input type="number" class="comm-std-input" data-id="${escapeHtml(pid)}" value="${comm.commission}" min="1" max="99" step="0.5">
              <span>%</span>
            </div>
            <div class="commission-est-text" id="estStd_${escapeHtml(pid)}">Hoa hồng ước tính: ${escapeHtml(estStdMoney)}</div>
          </td>
          <td style="text-align: center;">
            <label class="commission-switch" title="Bật/Tắt hoa hồng Quảng cáo cửa hàng">
              <input type="checkbox" class="comm-ads-chk" data-id="${escapeHtml(pid)}" ${comm.adsEnabled ? "checked" : ""}>
              <span class="commission-switch-slider"></span>
            </label>
          </td>
          <td>
            <div id="adsInputContainer_${escapeHtml(pid)}" style="${comm.adsEnabled ? "" : "display:none;"}">
              <div class="commission-input-pill">
                <input type="number" class="comm-ads-input" data-id="${escapeHtml(pid)}" value="${comm.adsCommission}" min="0" max="99" step="0.5">
                <span>%</span>
              </div>
              <div class="commission-est-text" id="estAds_${escapeHtml(pid)}">Hoa hồng ước tính: ${escapeHtml(estAdsMoney)}</div>
            </div>
            <div id="adsDisabledText_${escapeHtml(pid)}" style="${comm.adsEnabled ? "display:none;" : ""}; color: var(--text-muted); font-size: 15px; padding-left: 10px;">-</div>
          </td>
        </tr>
      `;
    }).join("");

    updateCommissionModalSummary();
    bindCommissionTableEvents();
  }

  function updateCommissionModalSummary() {
    const totalSelected = selectedProductIds.size;
    const checkedInTable = commTableSelectedIds.size;

    if (commFooterCount) commFooterCount.textContent = String(totalSelected);
    if (commBulkDeleteCount) commBulkDeleteCount.textContent = String(checkedInTable);
    if (commBulkEditCount) commBulkEditCount.textContent = String(checkedInTable);

    if (commBulkDeleteBtn) commBulkDeleteBtn.disabled = checkedInTable === 0;
    if (commBulkEditToggleBtn) commBulkEditToggleBtn.disabled = checkedInTable === 0;

    const allChecked = totalSelected > 0 && checkedInTable === totalSelected;
    if (commHeaderCheckbox) commHeaderCheckbox.checked = allChecked;
    if (commTableCheckAll) commTableCheckAll.checked = allChecked;

    if (totalSelected > 0) {
      let sumStd = 0;
      let sumAds = 0;
      let countAds = 0;
      selectedProductIds.forEach(id => {
        const comm = getProductCommission(id);
        sumStd += Number(comm.commission || 0);
        if (comm.adsEnabled) {
          sumAds += Number(comm.adsCommission || 0);
          countAds++;
        }
      });
      const avgStd = (sumStd / totalSelected).toFixed(1);
      const avgAds = countAds > 0 ? (sumAds / countAds).toFixed(1) : 0;
      if (commFooterAvgStd) commFooterAvgStd.textContent = `${avgStd}%`;
      if (commFooterAvgAds) commFooterAvgAds.textContent = `${avgAds}%`;
    } else {
      if (commFooterAvgStd) commFooterAvgStd.textContent = "0%";
      if (commFooterAvgAds) commFooterAvgAds.textContent = "0%";
    }
  }

  function bindCommissionTableEvents() {
    if (!commissionTableBody) return;

    commissionTableBody.querySelectorAll(".comm-row-chk").forEach(chk => {
      chk.addEventListener("change", (e) => {
        const pid = e.target.value;
        if (e.target.checked) commTableSelectedIds.add(pid);
        else commTableSelectedIds.delete(pid);
        updateCommissionModalSummary();
      });
    });

    commissionTableBody.querySelectorAll(".comm-std-input").forEach(inp => {
      inp.addEventListener("input", (e) => {
        const pid = e.target.dataset.id;
        const val = Math.max(1, Math.min(99, Number(e.target.value) || 1));
        setProductCommission(pid, { commission: val });
        const p = rawProducts.find(x => String(x.productId || x.id || "") === pid);
        const priceNum = Number(p?.price || 0);
        const estEl = document.getElementById(`estStd_${pid}`);
        if (estEl && priceNum > 0) {
          estEl.textContent = `Hoa hồng ước tính: ${Math.round(priceNum * (val / 100)).toLocaleString("vi-VN")}₫`;
        }
        updateCommissionModalSummary();
      });
    });

    commissionTableBody.querySelectorAll(".comm-ads-chk").forEach(chk => {
      chk.addEventListener("change", (e) => {
        const pid = e.target.dataset.id;
        const enabled = e.target.checked;
        setProductCommission(pid, { adsEnabled: enabled });
        const wrap = document.getElementById(`adsInputContainer_${pid}`);
        const dis = document.getElementById(`adsDisabledText_${pid}`);
        if (wrap) wrap.style.display = enabled ? "" : "none";
        if (dis) dis.style.display = enabled ? "none" : "";

        const p = rawProducts.find(x => String(x.productId || x.id || "") === pid);
        const priceNum = Number(p?.price || 0);
        const comm = getProductCommission(pid);
        const estEl = document.getElementById(`estAds_${pid}`);
        if (estEl) {
          const text = (priceNum > 0 && enabled) ? `${Math.round(priceNum * (comm.adsCommission / 100)).toLocaleString("vi-VN")}₫` : "—";
          estEl.textContent = `Hoa hồng ước tính: ${text}`;
        }
        updateCommissionModalSummary();
      });
    });

    commissionTableBody.querySelectorAll(".comm-ads-input").forEach(inp => {
      inp.addEventListener("input", (e) => {
        const pid = e.target.dataset.id;
        const val = Math.max(0, Math.min(99, Number(e.target.value) || 0));
        setProductCommission(pid, { adsCommission: val });
        const p = rawProducts.find(x => String(x.productId || x.id || "") === pid);
        const priceNum = Number(p?.price || 0);
        const estEl = document.getElementById(`estAds_${pid}`);
        if (estEl && priceNum > 0) {
          estEl.textContent = `Hoa hồng ước tính: ${Math.round(priceNum * (val / 100)).toLocaleString("vi-VN")}₫`;
        }
        updateCommissionModalSummary();
      });
    });
  }

  // Toggle chọn tất cả sản phẩm trong bảng modal
  const handleToggleAllCommRows = (checked) => {
    commTableSelectedIds.clear();
    if (checked) {
      selectedProductIds.forEach(id => commTableSelectedIds.add(String(id)));
    }
    if (commissionTableBody) {
      commissionTableBody.querySelectorAll(".comm-row-chk").forEach(chk => { chk.checked = checked; });
    }
    updateCommissionModalSummary();
  };
  commHeaderCheckbox?.addEventListener("change", (e) => handleToggleAllCommRows(e.target.checked));
  commTableCheckAll?.addEventListener("change", (e) => handleToggleAllCommRows(e.target.checked));

  // Chỉnh sửa hàng loạt
  commBulkEditToggleBtn?.addEventListener("click", () => {
    if (!commBulkEditPanel) return;
    commBulkEditPanel.hidden = !commBulkEditPanel.hidden;
    if (!commBulkEditPanel.hidden) {
      if (bulkStdCommInput) bulkStdCommInput.value = inputCommission?.value || 8;
      if (bulkAdsCommInput) bulkAdsCommInput.value = inputAdsCommission?.value || 3;
    }
  });

  bulkEditCancelBtn?.addEventListener("click", () => {
    if (commBulkEditPanel) commBulkEditPanel.hidden = true;
  });

  bulkAdsCommToggle?.addEventListener("change", (e) => {
    if (bulkAdsCommRow) {
      bulkAdsCommRow.style.opacity = e.target.checked ? "1" : "0.4";
      bulkAdsCommRow.style.pointerEvents = e.target.checked ? "auto" : "none";
    }
  });

  bulkEditApplyBtn?.addEventListener("click", () => {
    const stdVal = Math.max(1, Math.min(99, Number(bulkStdCommInput?.value || 8)));
    const adsVal = Math.max(0, Math.min(99, Number(bulkAdsCommInput?.value || 2)));
    const adsOn = bulkAdsCommToggle ? bulkAdsCommToggle.checked : true;

    commTableSelectedIds.forEach(pid => {
      setProductCommission(pid, { commission: stdVal, adsCommission: adsVal, adsEnabled: adsOn });
    });
    if (commBulkEditPanel) commBulkEditPanel.hidden = true;
    renderCommissionModalTable();
    if (statusQuickText) statusQuickText.textContent = `Đã cập nhật hoa hồng cho ${commTableSelectedIds.size} sản phẩm.`;
  });

  // Xóa sản phẩm hàng loạt khỏi bảng
  commBulkDeleteBtn?.addEventListener("click", () => {
    if (!commTableSelectedIds.size) return;
    const count = commTableSelectedIds.size;
    commTableSelectedIds.forEach(pid => {
      selectedProductIds.delete(pid);
      selectedProductIds.delete(Number(pid));
      productCommissionMap.delete(String(pid));
    });
    commTableSelectedIds.clear();
    renderCommissionModalTable();
    renderProducts();
    updatePreview();
    updateCommissionBadge();
    saveSettings();
    if (statusQuickText) statusQuickText.textContent = `Đã gỡ ${count} sản phẩm khỏi lời mời.`;
  });

  // Đóng/Mở modal cấu hình hoa hồng
  btnOpenCommissionModal?.addEventListener("click", openCommissionModal);
  btnCloseCommissionModal?.addEventListener("click", closeCommissionModal);
  btnCancelCommissionModal?.addEventListener("click", closeCommissionModal);
  btnSaveCommissionModal?.addEventListener("click", () => {
    closeCommissionModal();
    saveSettings();
    if (statusQuickText) statusQuickText.textContent = `Đã lưu cấu hình hoa hồng cho ${selectedProductIds.size} sản phẩm.`;
  });

  const btnCommAddMoreProducts = document.getElementById("commAddMoreProducts");
  btnCommAddMoreProducts?.addEventListener("click", () => {
    closeCommissionModal();
    if (inputProductSearch) {
      inputProductSearch.focus();
      inputProductSearch.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  // 5. BỘ PHÂN TÍCH ID KOC THÔNG MINH (Chuẩn hóa Kalodata, TikTok Export, Excel, URL, bỏ @)
  function parseKocInputData(rawText) {
    if (!rawText || typeof rawText !== "string") return [];
    const lines = rawText.split(/[\r\n]+/);
    const result = [];
    const seen = new Set();

    // Từ khóa tiêu đề cột chứa Handle / Username
    const HANDLE_HEADER_KEYWORDS = [
      "tài khoản nst", "tai khoan nst", "tên người dùng", "ten nguoi dung",
      "tài khoản", "tai khoan", "tên koc", "ten koc", "koc", "username", "handle",
      "kênh tiktok", "kenh tiktok", "link kênh", "link kenh", "creator account", "account"
    ];

    // Từ khóa tiêu đề cột chứa Creator OEC ID thật
    const OEC_HEADER_KEYWORDS = [
      "creator oec id", "creator_oec_id", "oec_id", "oecid", "creator_id", "creator id", "mã koc", "ma koc"
    ];

    // CÁC CỘT TUYỆT ĐỐI KHÔNG PHẢI LÀ KOC ID / USERNAME (Tránh bắt nhầm)
    const IGNORE_HEADER_KEYWORDS = [
      "id video", "video id", "id sản phẩm", "id san pham", "product id", "id chiến dịch",
      "doanh số", "doanh thu", "lượng theo dõi", "follower", "followers", "lượt bán", "giá bán",
      "tỷ lệ", "tổng sản phẩm", "livestream", "video", "chi phí", "roi", "sđt", "số điện thoại",
      "phone", "thời gian", "phạm vi", "ngày", "tiêu đề", "trạng thái", "loại ủy quyền", "stt"
    ];

    // Từ cấm / từ thông dụng trong bảng Excel không phải là username TikTok
    const BLACKLIST_WORDS = new Set([
      "nam", "nu", "male", "female", "fashion", "beauty", "food", "life",
      "thoitrang", "mypham", "giadung", "tech", "review", "active", "pending",
      "status", "done", "ok", "yes", "no", "pass", "fail", "daduyet", "dathue",
      "kol", "koc", "vip", "link", "channel", "kenh", "video", "livestream",
      "follow", "followers", "gmv", "revenue", "phone", "sdt", "zalo", "facebook",
      "fb", "true", "false", "undefined", "null", "nan", "admin", "vietnam",
      "hanoi", "hcm", "danang", "creator"
    ]);

    function isValidHandle(val) {
      if (!val) return false;
      const c = String(val).trim().replace(/^@+/, "").toLowerCase();
      // TikTok handle: 2-30 ký tự, gồm a-z, 0-9, dấu chấm (.), gạch dưới (_)
      if (!/^[a-z0-9._]{2,30}$/.test(c)) return false;
      if (/^\d+$/.test(c)) return false; // Không thể là chuỗi toàn số
      if (BLACKLIST_WORDS.has(c)) return false;
      return true;
    }

    function isValidOecId(val) {
      if (!val) return false;
      const c = String(val).trim();
      // Snowflake ID của TikTok luôn có độ dài 17-21 chữ số
      if (!/^\d{17,21}$/.test(c)) return false;
      if (c.endsWith("00000000")) return false; // Loại bỏ số tròn hàng chục triệu
      if (/^(?:0|\+?84)[1-9]\d{8,9}$/.test(c)) return false; // Loại bỏ số điện thoại
      return true;
    }

    // Bước 1: Quét dòng tiêu đề (Header row) nếu có
    let handleColIdx = -1;
    let oecColIdx = -1;
    let startLineIdx = 0;

    if (lines.length > 0) {
      const firstLine = lines[0].trim().toLowerCase();
      const headerCells = firstLine.split(/[\t,;|]+/).map(c => c.trim().replace(/["'()₫]/g, ""));

      let isHeader = false;
      headerCells.forEach((colName, idx) => {
        if (!colName) return;
        const isIgnore = IGNORE_HEADER_KEYWORDS.some(kw => colName.includes(kw));

        if (OEC_HEADER_KEYWORDS.some(kw => colName.includes(kw)) && !isIgnore) {
          oecColIdx = idx;
          isHeader = true;
        } else if (HANDLE_HEADER_KEYWORDS.some(kw => colName.includes(kw)) && !isIgnore) {
          handleColIdx = idx;
          isHeader = true;
        } else if (isIgnore) {
          isHeader = true;
        }
      });

      if (isHeader) {
        startLineIdx = 1;
      }
    }

    // Bước 2: Bóc tách từng dòng dữ liệu
    for (let i = startLineIdx; i < lines.length; i += 1) {
      const rawLine = lines[i].trim();
      if (!rawLine) continue;

      const cells = rawLine.split(/[\t,;|]+/).map(c => c.trim().replace(/["']/g, "")).filter(Boolean);
      if (!cells.length) continue;

      let rowHandle = "";
      let rowOecId = "";

      // Trường hợp A: Đã nhận diện được cột từ tiêu đề
      if (handleColIdx >= 0 && handleColIdx < cells.length) {
        const val = cells[handleColIdx];
        const urlMatch = val.match(/tiktok\.com\/@([a-zA-Z0-9._]+)/i);
        if (urlMatch) {
          rowHandle = urlMatch[1].replace(/^@+/, "");
        } else if (isValidHandle(val)) {
          rowHandle = val.replace(/^@+/, "");
        }
      }

      if (oecColIdx >= 0 && oecColIdx < cells.length) {
        const val = cells[oecColIdx];
        if (isValidOecId(val)) {
          rowOecId = val;
        }
      }

      // Trường hợp B: Chưa tìm thấy hoặc người dùng dán tự do (không có header)
      if (!rowHandle && !rowOecId) {
        // 1. Tìm qua URL TikTok
        for (const c of cells) {
          const m = c.match(/tiktok\.com\/@([a-zA-Z0-9._]+)/i);
          if (m) {
            rowHandle = m[1].replace(/^@+/, "");
            break;
          }
        }

        // 2. Tìm qua tiền tố @handle
        if (!rowHandle) {
          for (const c of cells) {
            if (c.startsWith("@")) {
              const candidate = c.replace(/^@+/, "");
              if (isValidHandle(candidate)) {
                rowHandle = candidate;
                break;
              }
            }
          }
        }

        // 3. Tìm OEC ID có tiền tố (ví dụ ID: 7494... hoặc OEC: 7494...)
        for (const c of cells) {
          const m = c.match(/(?:oec_id|creator_id|oec|id)[:=_\s]*(\d{17,21})/i);
          if (m && isValidOecId(m[1])) {
            rowOecId = m[1];
            break;
          }
        }

        // 4. Nếu dòng chỉ có 1-2 ô độc lập và là chuỗi số 17-21 chữ số
        if (!rowOecId && cells.length <= 2) {
          for (const c of cells) {
            if (isValidOecId(c)) {
              rowOecId = c;
              break;
            }
          }
        }

        // 5. Tìm handle thông thường (loại trừ số, ngày tháng, từ khóa rác)
        if (!rowHandle) {
          for (const c of cells) {
            if (/^\d+$/.test(c) || c.includes("~") || c.includes("/") || c.includes(":")) continue;
            if (isValidHandle(c)) {
              rowHandle = c.replace(/^@+/, "");
              break;
            }
          }
        }
      }

      const key = (rowOecId || rowHandle).toLowerCase();
      if (!key || seen.has(key)) continue;
      seen.add(key);

      result.push({
        handle: rowHandle,
        creatorOecId: rowOecId,
      });
    }

    return result;
  }

  function updateKocListFromText() {
    const raw = kocDrawerText.value || "";
    kocList = parseKocInputData(raw);

    const total = kocList.length;
    const chunkCount = Math.ceil(total / 50);

    chipKocCount.textContent = `${formatNumberVN(total)} KOC ▾`;
    kocDrawerStats.innerHTML = `Tổng nhận diện: <b>${formatNumberVN(total)}</b> KOC • Dự kiến: <b>${formatNumberVN(chunkCount)}</b> nhóm (tối đa 50 KOC/nhóm)`;

    // Tự động xóa kết quả kiểm trùng cũ nếu KOC hiện tại không khớp với kết quả kiểm trùng trước đó
    if (lastCleanCheckCache) {
      const sach = lastCleanCheckCache.cleanRecipients?.length || 0;
      const tong = lastCleanCheckCache.totalChecked || (sach + (lastCleanCheckCache.skippedCount || 0));
      if (total !== sach && total !== tong) {
        invalidateConflictCheckCache();
      }
    } else {
      if (btnSendReal) {
        btnSendReal.textContent = total > 0 ? `🚀 Gửi thật (${formatNumberVN(total)} KOC)` : "🚀 Gửi thật";
      }
    }
  }

  function normalizeDrawerText() {
    if (!kocList.length) return;
    const lines = kocList.map(k => {
      if (k.handle) return k.handle.startsWith("@") ? k.handle : `@${k.handle}`;
      return k.creatorOecId;
    });
    kocDrawerText.value = lines.join("\n");
  }

  ["input", "change", "paste", "keyup"].forEach(evt => {
    kocDrawerText.addEventListener(evt, () => {
      setTimeout(() => {
        updateKocListFromText();
        saveSettings();
      }, 0);
    });
  });

  const openDrawer = () => {
    updateKocListFromText();
    kocDrawerOverlay.hidden = false;
  };
  btnOpenKocDrawer.addEventListener("click", openDrawer);
  btnOpenKocPool.addEventListener("click", openDrawer);
  btnOpenKocPoolFooter.addEventListener("click", openDrawer);
  btnCloseKocDrawer.addEventListener("click", () => {
    normalizeDrawerText();
    kocDrawerOverlay.hidden = true;
    saveSettings();
  });
  btnDrawerSave.addEventListener("click", () => {
    normalizeDrawerText();
    kocDrawerOverlay.hidden = true;
    saveSettings();
  });

  if (btnDrawerClear) {
    btnDrawerClear.addEventListener("click", async () => {
      if (!kocDrawerText.value.trim()) return;
      const confirmed = await showCustomConfirmDialog({
        title: "XÓA TOÀN BỘ DANH SÁCH KOC?",
        subtitle: "Toàn bộ danh sách KOC đang nhập sẽ bị xóa khỏi bộ nhớ.",
        icon: "🗑️",
        isDanger: true,
        confirmText: "Xóa danh sách",
        cancelText: "Hủy"
      });
      if (confirmed) {
        kocDrawerText.value = "";
        kocDrawerFileInput.value = "";
        updateKocListFromText();
        saveSettings();
        kocDrawerText.focus();
      }
    });
  }

  // Đọc nội dung 1 file (hỗ trợ .xlsx, .xls, .csv, .txt)
  function readKocFileContent(file) {
    return new Promise((resolve) => {
      const fileName = (file.name || "").toLowerCase();
      if (fileName.endsWith(".xlsx") || fileName.endsWith(".xls")) {
        const reader = new FileReader();
        reader.onload = (evt) => {
          try {
            const data = new Uint8Array(evt.target?.result);
            if (typeof XLSX === "undefined") {
              throw new Error("Thư viện đọc Excel chưa sẵn sàng");
            }

            let workbook;
            try {
              workbook = XLSX.read(data, { type: "array" });
            } catch (readErr) {
              console.warn("XLSX.read (array) failed, thử sang binary:", readErr);
              const binary = Array.from(data).map(b => String.fromCharCode(b)).join("");
              workbook = XLSX.read(binary, { type: "binary" });
            }

            let allCsvText = "";
            if (workbook && workbook.SheetNames) {
              for (const sName of workbook.SheetNames) {
                const ws = workbook.Sheets[sName];
                if (ws) {
                  const sheetText = XLSX.utils.sheet_to_csv(ws);
                  if (sheetText && sheetText.trim()) {
                    allCsvText += (allCsvText ? "\n" : "") + sheetText;
                  }
                }
              }
            }

            if (allCsvText.trim()) {
              return resolve({ success: true, text: allCsvText, name: file.name });
            }
            throw new Error("File Excel không có dữ liệu nội dung");
          } catch (err) {
            console.warn("Lỗi parse file Excel, fallback text:", file.name, err);
            // Fallback đọc dạng text
            const textReader = new FileReader();
            textReader.onload = (tevt) => {
              const rawText = tevt.target?.result || "";
              resolve({ success: Boolean(rawText.trim()), text: rawText, name: file.name });
            };
            textReader.onerror = () => resolve({ success: false, text: "", name: file.name });
            textReader.readAsText(file);
          }
        };
        reader.onerror = () => resolve({ success: false, text: "", name: file.name });
        reader.readAsArrayBuffer(file);
      } else {
        const reader = new FileReader();
        reader.onload = (evt) => {
          const text = evt.target?.result || "";
          resolve({ success: Boolean(text.trim()), text, name: file.name });
        };
        reader.onerror = () => resolve({ success: false, text: "", name: file.name });
        reader.readAsText(file);
      }
    });
  }

  // Nạp nhiều file Excel (.xlsx / .xls) / CSV / TXT cùng lúc và cộng dồn (append) vào danh sách hiện có
  kocDrawerFileInput.addEventListener("change", async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    try {
      const results = await Promise.all(files.map(readKocFileContent));
      const validTexts = results.filter(r => r.success && r.text?.trim()).map(r => r.text.trim());

      if (!validTexts.length) {
        alert("Không tìm thấy nội dung hợp lệ từ các file đã chọn.");
        return;
      }

      const oldCount = kocList.length;
      const currentText = (kocDrawerText.value || "").trim();
      const newImportText = validTexts.join("\n");

      // Cộng dồn (đính thêm) vào danh sách đang có thay vì xóa trắng
      kocDrawerText.value = currentText ? `${currentText}\n${newImportText}` : newImportText;

      updateKocListFromText();
      normalizeDrawerText();
      saveSettings();

      const newCount = kocList.length;
      const addedCount = Math.max(0, newCount - oldCount);

      if (kocDrawerStats) {
        if (addedCount > 0) {
          kocDrawerStats.innerHTML += ` <span style="color: #10b981; font-weight: 600;">(Đã cộng dồn +${formatNumberVN(addedCount)} KOC từ ${files.length} file)</span>`;
        } else {
          kocDrawerStats.innerHTML += ` <span style="color: #6366f1; font-weight: 500;">(Toàn bộ KOC từ ${files.length} file đã có sẵn, không có KOC mới)</span>`;
        }
      }
    } catch (err) {
      console.error("Lỗi khi nạp file KOC:", err);
      alert("Lỗi khi nạp file KOC: " + (err.message || "Không xác định"));
    } finally {
      e.target.value = ""; // Reset input file để có thể chọn lại cùng file nếu cần
    }
  });

  // 5.5 Kiểm tra KOC siêu tốc (Local Dry-run <0.5s, hoàn toàn không gọi mạng)
  async function handleFastDryRun() {
    try {
      if (statusQuickText) statusQuickText.textContent = "⏳ Đang kiểm tra danh sách KOC...";

      let sourceList = kocList;
      if (!sourceList.length && kocDrawerText?.value?.trim()) {
        updateKocListFromText();
        sourceList = kocList;
      }

      // 1. Phân loại & kiểm tra cú pháp KOC
      let validHandleCount = 0;
      let validOecCount = 0;
      const seen = new Set();
      let duplicateCount = 0;
      const cleanedList = [];

      for (const k of (sourceList || [])) {
        const handle = String(k.handle || "").trim().toLowerCase().replace(/^@/, "");
        const oec = String(k.creatorOecId || "").trim();
        const key = oec || handle;

        if (!key) continue;

        if (seen.has(key)) {
          duplicateCount++;
          continue;
        }
        seen.add(key);

        if (oec && /^\d{8,}$/.test(oec)) {
          validOecCount++;
          cleanedList.push(k);
        } else {
          validHandleCount++;
          cleanedList.push(k);
        }
      }

      const totalValid = cleanedList.length;

      // 2. Kiểm tra sản phẩm đã chọn
      let selectedProducts = rawProducts.filter(p => {
        const pStr = String(p.productId || p.id || "");
        return selectedProductIds.has(pStr) || selectedProductIds.has(p.productId) || (p.id && selectedProductIds.has(String(p.id)));
      });

      if (!selectedProducts.length && selectedProductIds.size > 0) {
        selectedProducts = Array.from(selectedProductIds).map(pid => {
          const pStr = String(pid);
          const comm = getProductCommission(pStr);
          return {
            productId: pStr,
            title: `Sản phẩm ${pStr}`,
            target_commission: Math.round(Number(comm.commission) * 100),
            target_ads_commission: comm.adsEnabled ? Math.round(Number(comm.adsCommission) * 100) : 0,
          };
        });
      }

      const numGroups = Math.max(1, Math.ceil(totalValid / 50));
      const estTimeSeconds = Math.max(2, numGroups * 2);

      const hasKoc = totalValid > 0;
      const hasProduct = selectedProducts.length > 0;
      const isFullyReady = hasKoc && hasProduct;

      // Cập nhật text trạng thái nhanh tại footer ngay lập tức
      if (statusQuickText) {
        statusQuickText.textContent = hasKoc 
          ? `Đã kiểm tra: ${formatNumberVN(totalValid)} KOC • ${selectedProducts.length} SP • Dự kiến ${numGroups} nhóm`
          : `Đã kiểm tra: Chưa có KOC hợp lệ • ${selectedProducts.length} SP`;
      }

      const items = [
        { icon: "👥", label: "Tổng KOC phát hiện", valueHtml: `<span class="confirm-chip ${hasKoc ? 'purple' : 'red'}">${formatNumberVN(sourceList?.length || 0)} KOC</span>` },
        { icon: "✅", label: "KOC hợp lệ định dạng", valueHtml: `<span class="confirm-chip ${hasKoc ? 'green' : 'red'}">${formatNumberVN(totalValid)} KOC (${validHandleCount} Handle, ${validOecCount} ID)</span>` },
        { icon: "🧹", label: "Trùng lặp nội bộ", valueHtml: `<span class="confirm-chip ${duplicateCount > 0 ? 'orange' : 'slate'}">${formatNumberVN(duplicateCount)} KOC (đã tự gom)</span>` },
        { icon: "🛍️", label: "Sản phẩm đính kèm", valueHtml: `<span class="confirm-chip ${hasProduct ? 'blue' : 'red'}">${hasProduct ? `${selectedProducts.length} sản phẩm đã chọn` : 'Chưa chọn SP!'}</span>` },
        { icon: "📦", label: "Phân bổ nhóm dự kiến", valueHtml: `<span class="confirm-chip blue">${formatNumberVN(numGroups)} nhóm (50 KOC/nhóm)</span>` },
        { icon: "⏱️", label: "Thời gian gửi dự tính", valueHtml: `<span class="confirm-chip slate">~${estTimeSeconds} giây</span>` },
      ];

      let noticeText = "";
      let confirmBtnText = "Đã hiểu";
      if (isFullyReady) {
        noticeText = "✨ Toàn bộ dữ liệu đều hợp lệ! Bạn có thể bấm 'Chạy Kiểm trùng TikTok' để loại trừ KOC trùng hoặc 'Gửi thật'.";
        confirmBtnText = "🔍 Chạy Kiểm trùng TikTok";
      } else if (!hasKoc) {
        noticeText = "⚠️ Danh sách KOC đang trống! Bấm nút bên dưới để mở ô nhập/dán danh sách KOC.";
        confirmBtnText = "📋 Nhập danh sách KOC ngay";
      } else if (!hasProduct) {
        noticeText = "⚠️ Chưa có sản phẩm nào được chọn! TikTok yêu cầu gắn ít nhất 1 sản phẩm vào lời mời.";
        confirmBtnText = "Đã hiểu, tôi sẽ chọn SP";
      }

      const actionResult = await showCustomConfirmDialog({
        title: isFullyReady ? "KẾT QUẢ KIỂM TRA: ĐỦ ĐIỀU KIỆN" : "KẾT QUẢ KIỂM TRA: CẦN BỔ SUNG",
        subtitle: `Đã kiểm tra cấu hình trong 0.1s (hoàn toàn không gọi mạng TikTok).`,
        icon: isFullyReady ? "✅" : "⚠️",
        isDanger: !isFullyReady,
        confirmText: confirmBtnText,
        cancelText: "Đóng bảng",
        items,
        notice: noticeText
      });

      if (actionResult) {
        if (isFullyReady) {
          if (btnConflictCheck) btnConflictCheck.click();
        } else if (!hasKoc) {
          if (kocDrawerOverlay) {
            kocDrawerOverlay.hidden = false;
            if (kocDrawerText) kocDrawerText.focus();
          }
        }
      }
    } catch (err) {
      console.error("handleFastDryRun error:", err);
      if (statusQuickText) statusQuickText.textContent = `Lỗi kiểm tra KOC: ${err.message}`;
      alert(`Lỗi kiểm tra KOC: ${err.message}`);
    }
  }

  if (btnDryRunFast) {
    btnDryRunFast.addEventListener("click", handleFastDryRun);
  }

  // Biến quản lý trạng thái hoàn tất đợt mời & runId đang render log để chống dính log đợt cũ
  let currentRunIsFullyFinished = false;
  let lastRenderedRunId = null;

  function resetExecutionPanelUI(isDryRun = false, totalCount = 0) {
    if (execLogSuccessCol) execLogSuccessCol.innerHTML = "";
    if (execLogFailCol) execLogFailCol.innerHTML = "";
    if (execLogContent) execLogContent.innerHTML = "";
    if (execFailEmptyMsg) execFailEmptyMsg.style.display = "block";
    if (execSuccessCountBadge) execSuccessCountBadge.textContent = "0 KOC";
    if (execFailCountBadge) execFailCountBadge.textContent = "0 KOC";
    if (mSent) mSent.textContent = "0";
    if (mSentLabel) mSentLabel.textContent = isDryRun ? "KOC Sạch" : "Thành công";
    if (mSkipped) mSkipped.textContent = "0";
    if (mFailed) mFailed.textContent = "0";
    if (mReset) mReset.textContent = "0";
    if (execProgressBar) execProgressBar.style.width = "0%";
    if (execProgressPercent) execProgressPercent.textContent = "0%";
    if (execTopReasonsBox) execTopReasonsBox.hidden = true;
    if (execTopReasonsList) execTopReasonsList.innerHTML = "";
    if (btnExecSendCleanReal) btnExecSendCleanReal.style.display = "none";
    if (typeof openInspectorWithTab === "function") openInspectorWithTab("sent");
    inspectorAllRecipients = [];
    if (typeof renderInspectorTable === "function") renderInspectorTable();
    if (inspReasonsSummary) { inspReasonsSummary.hidden = true; inspReasonsSummary.style.display = "none"; }
    recentLogHistory.clear();
    lastAppendedLogText = "";
    lastAppendedLogTime = 0;
    lastRenderedRunId = null;
    currentRunIsFullyFinished = false;
  }

  // 6. Kiểm trùng — Pre-filter toàn bộ KOC, không tạo nhóm, hiển thị kết quả trong Execution Panel
  btnConflictCheck.addEventListener("click", async () => {
    if (!activeTikTokTab) {
      alert("Vui lòng mở tab TikTok Affiliate trước khi kiểm tra.");
      return;
    }
    if (isScanningProducts) {
      statusQuickText.textContent = "⏳ Đang nạp danh mục sản phẩm, vui lòng chờ trong giây lát...";
      while (isScanningProducts) {
        await new Promise(r => setTimeout(r, 200));
      }
    }
    if (!selectedProductIds.size) {
      alert("Vui lòng tích chọn ít nhất 1 sản phẩm trước khi kiểm trùng.");
      return;
    }
    if (!kocList.length) {
      alert("Chưa có danh sách KOC. Hãy bấm '📋 Nhập KOC' để dán ID hoặc Username.");
      kocDrawerOverlay.hidden = false;
      return;
    }

    // Nếu đang có tiến trình gửi thật chạy, không cho override
    if (currentRunId && !executionPanel.hidden) {
      const ok = await showCustomConfirmDialog({
        title: "ĐANG CÓ ĐỢT MỜI CHẠY",
        subtitle: "Bạn có muốn dừng đợt hiện tại để kiểm trùng toàn bộ không?",
        icon: "⚠️",
        isDanger: true,
        confirmText: "Dừng & Kiểm trùng",
        cancelText: "Quay lại"
      });
      if (!ok) return;
      await chrome.runtime.sendMessage({
        type: "KOCVIP_INVITE_CONTROL",
        payload: { action: "stop", serverRunId: currentRunId }
      }).catch(() => {});
    }

    btnConflictCheck.disabled = true;
    if (btnConflictCheck) btnConflictCheck.classList.remove("checked-highlight");
    if (conflictResultBadge) {
      conflictResultBadge.style.display = "inline-flex";
      conflictResultBadge.innerHTML = `<span class="koc-clean-num">0</span> sạch · <span class="koc-conflict-num">0</span> trùng / <span class="koc-total-num">${formatNumberVN(kocList.length)}</span>`;
    }
    statusQuickText.textContent = "Đang kiểm trùng toàn bộ KOC...";

    try {
      let selectedProducts = rawProducts.filter(p => {
        const pStr = String(p.productId || p.id || "");
        return selectedProductIds.has(pStr) || selectedProductIds.has(p.productId) || (p.id && selectedProductIds.has(String(p.id)));
      });
      if (!selectedProducts.length && selectedProductIds.size > 0) {
        selectedProducts = Array.from(selectedProductIds).map(pid => {
          const pStr = String(pid);
          const comm = getProductCommission(pStr);
          return {
            productId: pStr,
            title: `Sản phẩm ${pStr}`,
            target_commission: Math.round(Number(comm.commission) * 100),
            target_ads_commission: comm.adsEnabled ? Math.round(Number(comm.adsCommission) * 100) : 0,
          };
        });
      }
      const realShopId = activeTikTokTab.shopId || (activeTikTokTab.url ? new URL(activeTikTokTab.url).searchParams.get("shop_id") || new URL(activeTikTokTab.url).searchParams.get("oec_seller_id") : "") || "7495640849659693211";
      const realRegion = activeTikTokTab.shopRegion || (activeTikTokTab.url ? new URL(activeTikTokTab.url).searchParams.get("shop_region") : "") || "VN";

      // Quét trùng độc lập siêu tốc chuẩn STONK (không tạo nhóm, không lưu DB rườm rà, nhịp 0.4s/lô 50)
      // Reset sạch sẽ toàn bộ UI log và kết quả đợt trước để không bao giờ bị dính log cũ
      resetExecutionPanelUI(true, kocList.length);
      executionPanel.removeAttribute("hidden");
      executionPanel.style.display = "flex";
      startStopwatch(Date.now());

      execProgressStatus.textContent = `Đang kiểm trùng siêu tốc cho ${formatNumberVN(kocList.length)} KOC...`;
      const duKienGiay = Math.max(1, Math.ceil((kocList.length / 50) * 0.45));
      const strDuKien = duKienGiay < 60 ? `${duKienGiay}s` : `${Math.floor(duKienGiay / 60)}p${duKienGiay % 60}s`;
      if (execProgressEta) execProgressEta.textContent = `⏳ Dự kiến: ~${strDuKien}`;
      if (execCountdownBadge) {
        execCountdownBadge.hidden = false;
        execCountdownBadge.textContent = `⏳ Còn lại: ~${strDuKien}`;
      }
      btnExecPause.hidden = true;
      btnExecResume.hidden = true;
      btnExecStop.hidden = false;
      btnExecClose.hidden = false;
      btnExecClose.textContent = "← Quay lại thiết lập";
      appendExecLog(`[KIỂM TRÙNG SIÊU TỐC] Khởi động quét trùng ${formatNumberVN(kocList.length)} KOC (nhịp 0.4s/lô 50)...`);

      const res = await chrome.runtime.sendMessage({
        type: "KOCVIP_QUET_TRUNG_DOC_LAP",
        payload: {
          shopId: realShopId,
          region: realRegion,
          creators: kocList,
          draft: {
            title: String(inputTitle?.value || "").trim() || "KOCVIP",
            products: selectedProducts.map(p => {
              const pStr = String(p.productId || p.id || "");
              const comm = getProductCommission(pStr);
              return {
                productId: pStr,
                title: p.title,
                target_commission: Math.round(Number(comm.commission) * 100),
                target_ads_commission: comm.adsEnabled ? Math.round(Number(comm.adsCommission) * 100) : 0,
              };
            }),
            expiresAt: inputExpiresAt.value,
            contentPreference: selectContentType.value,
            tuXuLyTrung: chkStrategyGoTrung ? chkStrategyGoTrung.checked : false,
          },
          batchSize: 50,
        },
      });

      if (!res?.success && res?.error) {
        throw new Error(res.error);
      }
      appendExecLog(`[Bắt đầu] Đã kết nối tab TikTok Shop — Bắt đầu quét kiểm trùng trực tiếp theo thời gian thực...`);
      statusQuickText.textContent = "";
    } catch (err) {
      stopStopwatch();
      statusQuickText.textContent = `Lỗi kiểm trùng: ${err.message}`;
      appendExecLog(`Lỗi khởi động kiểm trùng: ${err.message}`, true);
    } finally {
      btnConflictCheck.disabled = false;
    }
  });

  // 7. Gửi Thật (BẮT ĐẦU MỜI HÀNG LOẠT)
  btnSendReal.addEventListener("click", async () => {
    if (btnSendReal.disabled) return;
    if (!validateTitleLength()) return;

    if (!activeTikTokTab) {
      alert("Chưa kết nối tab TikTok. Vui lòng mở https://affiliate.tiktok.com hoặc https://seller-vn.tiktok.com và đăng nhập shop.");
      return;
    }

    if (isScanningProducts) {
      statusQuickText.textContent = "⏳ Đang nạp danh mục sản phẩm, vui lòng chờ trong giây lát...";
      while (isScanningProducts) {
        await new Promise(r => setTimeout(r, 200));
      }
    }

    if (!selectedProductIds.size) {
      alert("Chưa chọn sản phẩm nào! TikTok bắt buộc phải gắn ít nhất 1 sản phẩm vào lời mời.\n\nVui lòng tích chọn ít nhất 1 sản phẩm trong mục '2. Chọn sản phẩm gắn kèm'.");
      return;
    }

    let selectedProducts = rawProducts.filter(p => {
      const pStr = String(p.productId || p.id || "");
      return selectedProductIds.has(pStr) || selectedProductIds.has(p.productId) || (p.id && selectedProductIds.has(String(p.id)));
    });

    if (!selectedProducts.length && selectedProductIds.size > 0) {
      selectedProducts = Array.from(selectedProductIds).map(pid => {
        const pStr = String(pid);
        const comm = getProductCommission(pStr);
        return {
          productId: pStr,
          title: `Sản phẩm ${pStr}`,
          target_commission: Math.round(Number(comm.commission) * 100),
          target_ads_commission: comm.adsEnabled ? Math.round(Number(comm.adsCommission) * 100) : 0,
        };
      });
    }

    if (!selectedProducts.length) {
      alert("Không tìm thấy sản phẩm hợp lệ trong danh mục đã chọn. Hãy bấm 'Quét từ Shop' lại.");
      return;
    }

    if (!kocList.length) {
      alert("Chưa có danh sách KOC nào. Hãy bấm '📋 Nhập KOC' để dán ID hoặc Username KOC.");
      kocDrawerOverlay.hidden = false;
      return;
    }

    // Nếu đang có tiến trình chạy chưa xong, hỏi người dùng trước khi đè
    if (currentRunId && !executionPanel.hidden) {
      const stopOld = await showCustomConfirmDialog({
        title: "ĐỢT MỜI ĐANG CHẠY",
        subtitle: "Một đợt mời KOC đang chạy. Bạn có muốn dừng đợt cũ để bắt đầu đợt mới không?",
        icon: "⚠️",
        isDanger: true,
        confirmText: "Dừng đợt cũ & Bắt đầu",
        cancelText: "Quay lại"
      });
      if (!stopOld) return;
      await chrome.runtime.sendMessage({
        type: "KOCVIP_INVITE_CONTROL",
        payload: { action: "stop", serverRunId: currentRunId }
      }).catch(() => { });
    }

    // KIỂM TRA BỘ NHỚ CACHE KIỂM TRÙNG GẦN NHẤT
    let isCacheValid = Boolean(
      lastCleanCheckCache &&
      Array.isArray(lastCleanCheckCache.cleanRecipients) &&
      lastCleanCheckCache.cleanRecipients.length > 0 &&
      (Date.now() - (lastCleanCheckCache.timestamp || 0)) < 45 * 60 * 1000
    );

    // Dự phòng an toàn: Khôi phục danh sách KOC sạch nếu cache bị rỗng nhưng vừa quét xong có kết quả
    if (!isCacheValid && lastConflictCheckResult && (lastConflictCheckResult.sach > 0 || lastConflictCheckResult.idSach?.length > 0)) {
      const cleanIdSet = new Set((lastConflictCheckResult.idSach || []).map(String));
      const duplicateIdSet = new Set((lastConflictCheckResult.idTrung || []).map(String));

      let recoveredClean = [];
      if (Array.isArray(lastConflictCheckResult.creators) && lastConflictCheckResult.creators.length > 0) {
        recoveredClean = lastConflictCheckResult.creators.filter(c => {
          const cid = String(c.creatorOecId || c.creatorId || "").trim();
          if (cid) return cleanIdSet.has(cid) && !duplicateIdSet.has(cid);
          return false;
        });
      }
      if (!recoveredClean.length && Array.isArray(kocList) && kocList.length > 0) {
        recoveredClean = kocList.filter(k => {
          const cid = String(k.creatorOecId || k.creatorId || "").trim();
          if (cid) return cleanIdSet.has(cid) && !duplicateIdSet.has(cid);
          return false;
        });
      }

      if (recoveredClean.length > 0) {
        lastCleanCheckCache = {
          timestamp: Date.now(),
          cleanRecipients: recoveredClean,
          skippedCount: lastConflictCheckResult.trung || 0,
          totalChecked: lastConflictCheckResult.tong || recoveredClean.length,
        };
        isCacheValid = true;
      }
    }

    let targetRecipients = kocList;
    let skipConflictCheck = false;

    // Nếu vừa kiểm trùng xong và có KOC sạch: Tự động dùng luôn danh sách KOC sạch!
    if (isCacheValid) {
      targetRecipients = lastCleanCheckCache.cleanRecipients;
      skipConflictCheck = true;
      // Đồng bộ luôn vào kocList, textarea và giao diện để người dùng thấy con số KOC sạch
      kocList = lastCleanCheckCache.cleanRecipients;
      const lines = kocList.map(k => k.handle ? (k.handle.startsWith("@") ? k.handle : `@${k.handle}`) : k.creatorOecId).filter(Boolean);
      if (kocDrawerText) kocDrawerText.value = lines.join("\n");
      updateKocListFromText();
      saveSettings();
    }

    const baseTitle = (inputTitle.value.trim() || generateDefaultTitle()).replace(/_N\d+$/i, "").trim();
    const campaignTitle = baseTitle;
    const conflictModeText = selectConflictResolve?.value === 'resolve' ? 'Chuyển về lời mời này' : 'Tự động loại trừ KOC trùng';

    const confirmed = await showCustomConfirmDialog({
      title: isCacheValid ? "XÁC NHẬN GỬI KOC SẠCH" : "XÁC NHẬN BẮT ĐẦU GỬI THẬT",
      subtitle: isCacheValid
        ? `Đã loại bỏ KOC trùng! Sẵn sàng tạo chiến dịch mời trực tiếp cho ${formatNumberVN(targetRecipients.length)} KOC sạch.`
        : `Sẵn sàng tạo chiến dịch mời tự động cho ${formatNumberVN(targetRecipients.length)} KOC.`,
      icon: "🚀",
      isDanger: !isCacheValid,
      confirmText: isCacheValid ? `🚀 Gửi ngay (${formatNumberVN(targetRecipients.length)} KOC sạch)` : "Bắt đầu gửi ngay",
      cancelText: "Kiểm tra lại",
      items: [
        { icon: "👥", label: isCacheValid ? "KOC sạch sẽ mời" : "Số KOC mời", valueHtml: `<span class="confirm-chip ${isCacheValid ? 'green' : 'purple'}">${formatNumberVN(targetRecipients.length)} KOC</span>` },
        { icon: "🛍️", label: "Sản phẩm gắn", valueHtml: `<span class="confirm-chip blue">${formatNumberVN(selectedProducts.length)} Sản phẩm</span>` },
        { icon: "💰", label: "Tỷ lệ hoa hồng", valueHtml: `<span class="confirm-chip green">${productCommissionMap.size > 0 ? 'Cấu hình riêng từng SP' : `Thường ${inputCommission.value}% • Ads ${inputAdsCommission.value}%`}</span>` },
        { icon: "🏷️", label: "Tên đợt", valueHtml: `<span class="confirm-chip slate">${escapeHtml(baseTitle)}</span>` },
        { icon: "📅", label: "Thời hạn", valueHtml: `<span class="confirm-chip slate">${escapeHtml(inputExpiresAt.value || '1 tuần')}</span>` },
        { icon: "🔄", label: isCacheValid ? "Trạng thái lọc trùng" : "Xử lý KOC trùng", valueHtml: `<span class="confirm-chip ${isCacheValid ? 'green' : (selectConflictResolve?.value === 'resolve' ? 'purple' : 'red')}">${isCacheValid ? 'Đã lọc sạch (Gửi thẳng không quét lại)' : escapeHtml(conflictModeText)}</span>` },
      ],
      notice: isCacheValid
        ? "Toàn bộ danh sách đã được lọc sạch trước đó, hệ thống sẽ tiến thẳng vào tạo nhóm mà không quét lại để tiết kiệm thời gian!"
        : "Tiến trình sẽ tự động quét trùng siêu tốc và gửi lời mời an toàn theo từng nhóm 50 KOC sạch."
    });
    if (!confirmed) return;

    btnSendReal.disabled = true;

    try {
      await launchSendRealDirect({ customRecipients: targetRecipients, skipConflictCheck });
    } finally {
      btnSendReal.disabled = false;
    }
  });

  // Khởi chạy đợt Gửi Thật (hỗ trợ cả đợt thường và 1-Click gửi thẳng KOC sạch từ Kiểm trùng)
  async function launchSendRealDirect({ customRecipients = null, skipConflictCheck = false } = {}) {
    const targetRecipients = customRecipients || kocList;
    if (!targetRecipients.length) {
      alert("Chưa có danh sách KOC nào để mời!");
      return;
    }

    let selectedProducts = rawProducts.filter(p => {
      const pStr = String(p.productId || p.id || "");
      return selectedProductIds.has(pStr) || selectedProductIds.has(p.productId) || (p.id && selectedProductIds.has(String(p.id)));
    });

    if (!selectedProducts.length && selectedProductIds.size > 0) {
      selectedProducts = Array.from(selectedProductIds).map(pid => {
        const pStr = String(pid);
        const comm = getProductCommission(pStr);
        return {
          productId: pStr,
          title: `Sản phẩm ${pStr}`,
          target_commission: Math.round(Number(comm.commission) * 100),
          target_ads_commission: comm.adsEnabled ? Math.round(Number(comm.adsCommission) * 100) : 0,
        };
      });
    }

    if (!selectedProducts.length) {
      alert("Chưa chọn sản phẩm nào hợp lệ để gắn vào lời mời. Hãy kiểm tra lại danh mục sản phẩm!");
      return;
    }

    const runId = `run_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    currentRunId = runId;

    // 1. Hiển thị Execution Panel NGAY LẬP TỨC để người dùng thấy giao diện làm việc tức thì
    // Reset sạch sẽ toàn bộ UI log và kết quả đợt trước để không bao giờ bị dính log cũ
    resetExecutionPanelUI(false, targetRecipients.length);
    executionPanel.removeAttribute("hidden");
    executionPanel.style.display = "flex";
    startStopwatch(Date.now());
    try {
      chrome.storage.local.set({
        kocvip_active_run_id: runId,
        kocvip_run_start_time: Date.now()
      });
    } catch { }
    updateEtaDisplay(targetRecipients.length, 0, [], false);

    execProgressStatus.textContent = skipConflictCheck ? `Đang gửi trực tiếp cho ${targetRecipients.length} KOC sạch...` : "Đang khởi tạo đợt mời...";
    btnExecPause.hidden = false;
    btnExecResume.hidden = true;
    btnExecStop.hidden = false;
    btnExecClose.hidden = false;
    btnExecClose.textContent = "✕ Đóng bảng";
    appendExecLog(`Bắt đầu đợt mời cho ${targetRecipients.length} KOC${skipConflictCheck ? ' (chế độ KOC sạch, bỏ qua check trùng lần 2)' : ''}...`);

    try {
      const realShopId = activeTikTokTab?.shopId || (activeTikTokTab?.url ? new URL(activeTikTokTab.url).searchParams.get("shop_id") || new URL(activeTikTokTab.url).searchParams.get("oec_seller_id") : "") || "7495640849659693211";
      const realRegion = activeTikTokTab?.shopRegion || (activeTikTokTab?.url ? new URL(activeTikTokTab.url).searchParams.get("shop_region") : "") || "VN";

      const allRecipients = targetRecipients.map(k => ({
        creatorOecId: k.creatorOecId || "",
        handle: k.handle || "",
        status: "local_pending",
      }));

      const baseTitle = (inputTitle.value.trim() || generateDefaultTitle()).replace(/_N\d+$/i, "");
      const isGlobalSeq = chkGlobalSeq ? chkGlobalSeq.checked : true;
      const seqInfo = await getNextGroupSequence(baseTitle, isGlobalSeq, true);
      let currentSeq = seqInfo.startSeq;

      // Tự động phân chia thành các chunk 50 KOC theo giới hạn chuẩn của TikTok
      const chunkSize = 50;
      const chunks = [];
      for (let i = 0; i < allRecipients.length; i += chunkSize) {
        const batch = allRecipients.slice(i, i + chunkSize);
        const chunkIndex = Math.floor(i / chunkSize) + 1;
        const groupSeq = currentSeq;
        const groupName = formatInvitationGroupName(seqInfo.prefix, groupSeq);
        chunks.push({
          chunkId: `${runId}_c${chunkIndex}`,
          serverRunId: runId,
          groupName,
          soNhomDaMo: groupSeq,
          status: "local_pending",
          recipients: batch,
        });
        currentSeq++;
      }

      const maxSeqUsed = currentSeq - 1;
      await saveGroupSequence(seqInfo.prefix, maxSeqUsed, isGlobalSeq);
      updateGroupNamePreview();
      updateEtaDisplay(targetRecipients.length, 0, chunks, false);

      const campaignTitle = baseTitle;
      const manifest = {
        serverRunId: runId,
        shopId: realShopId,
        region: realRegion,
        totalKocs: targetRecipients.length,
        safeDelayMs: Number(selectSafeDelay?.value || 7500),
        skipConflictCheck: Boolean(skipConflictCheck),
        chunks,
        draft: {
          title: campaignTitle,
          expiresAt: inputExpiresAt.value,
          contentPreference: selectContentType.value,
          commission: Number(inputCommission.value || 8),
          shareAfterInvite: Boolean((chkShareCard && chkShareCard.checked) || (chkShareText && chkShareText.checked)),
          sendChatCard: Boolean(chkShareCard && chkShareCard.checked),
          sendChatText: Boolean(chkShareText && chkShareText.checked),
          vipChatKocIds: selectedVipChatKocIds && selectedVipChatKocIds.size > 0 ? Array.from(selectedVipChatKocIds) : [],
          zalo: inputZalo.value.trim(),
          facebook: inputFacebook.value.trim(),
          message: inputMessage.value.trim(),
          tuXuLyTrung: chkStrategyGoTrung ? chkStrategyGoTrung.checked : (selectConflictResolve ? selectConflictResolve.value === "resolve" : false),
          chienLuocNghiGiay: Number(inputStrategyNghiGiay?.value ?? 1),
          chienLuocNhetDotCu: chkStrategyNhetDotCu ? chkStrategyNhetDotCu.checked : false,
          chienLuocDonDotCu: chkStrategyDonDotCu ? chkStrategyDonDotCu.checked : false,
          chienLuocDonNgay: Number(inputStrategyDonNgay?.value || 14),
          chienLuocCapNhatHoaHong: chkStrategyCapNhatHoaHong ? chkStrategyCapNhatHoaHong.checked : false,
          idSachDaBiet: lastConflictCheckResult?.idSach || [],
          idTrungDaBiet: lastConflictCheckResult?.idTrung || [],
          kiemSachFingerprint: lastConflictCheckResult?.kiemSachFingerprint || "",
          skipConflictCheck: Boolean(skipConflictCheck),
          sampleEnabled: chkSampleEnabled ? chkSampleEnabled.checked : true,
          sampleApprovalMode: document.querySelector('input[name="sampleApprovalMode"]:checked')?.value || "manual",
          products: selectedProducts.map(p => {
            const pStr = String(p.productId || p.id || "");
            const comm = getProductCommission(pStr);
            return {
              productId: pStr,
              title: p.title,
              target_commission: Math.round(Number(comm.commission) * 100),
              target_ads_commission: comm.adsEnabled ? Math.round(Number(comm.adsCommission) * 100) : 0,
            };
          }),
          recipients: allRecipients,
        },
      };

      appendExecLog("Đang lưu cấu hình đợt mời vào IndexedDB...");
      await chrome.runtime.sendMessage({
        type: "KOCVIP_LOCAL_DB",
        payload: { op: "saveManifest", manifest },
      });
      for (const c of chunks) {
        await chrome.runtime.sendMessage({
          type: "KOCVIP_LOCAL_DB",
          payload: { op: "saveChunk", manifest, chunk: c },
        });
      }

      appendExecLog("Đang kết nối cổng TikTok Affiliate và khởi động tiến trình...");
      const res = await chrome.runtime.sendMessage({
        type: "KOCVIP_START_INVITE",
        payload: { manifest },
      });

      if (!res?.success) throw new Error(res?.error || "Không thể khởi động đợt mời");
      appendExecLog("Đợt mời đã được chuyển giao cho Content Script thực thi an toàn.");
      if (skipConflictCheck) {
        lastCleanCheckCache = null;
        if (chrome?.storage?.local) chrome.storage.local.remove("kocvip_last_clean_cache").catch(() => {});
      }
    } catch (err) {
      stopStopwatch();
      appendExecLog(`Lỗi khởi động: ${err.message}`, true);
      execProgressStatus.textContent = `Lỗi: ${err.message}`;
    }
  }

  // 1-Click chuyển giao KOC sạch sang Gửi Thật (Có Modal Xác Nhận Lần Nữa, Bỏ qua check trùng lần 2)
  async function startSendRealForCleanKocs(sourceDryRunId) {
    try {
      appendExecLog("Đang gom danh sách KOC sạch từ kết quả kiểm trùng...");
      const res = await chrome.runtime.sendMessage({
        type: "KOCVIP_LOCAL_DB",
        payload: { op: "listChunks", serverRunId: sourceDryRunId },
      });
      const chunks = res?.data || [];
      const cleanRecipients = [];
      const seen = new Set();
      let totalKocScanned = 0;
      let skippedCount = 0;

      for (const c of chunks) {
        for (const r of (c.recipients || [])) {
          totalKocScanned++;
          if (r.status === "verified_clean" || r.status === "sent") {
            const key = String(r.creatorOecId || r.handle || "").trim().toLowerCase();
            if (key && seen.has(key)) continue;
            if (key) seen.add(key);
            cleanRecipients.push({
              handle: r.handle || "",
              creatorOecId: r.creatorOecId || "",
              nickName: r.nickName || "",
              status: "local_pending",
            });
          } else {
            skippedCount++;
          }
        }
      }

      if (!cleanRecipients.length) {
        alert("Không tìm thấy KOC sạch nào để gửi lời mời!");
        return false;
      }

      // Hiện Modal Xác Nhận Lần Nữa trước khi phát động Gửi Thật
      const campaignTitle = campaignNameInput?.value?.trim() || "Chiến dịch mời KOC VIP";
      const confirmed = await showCustomConfirmDialog({
        title: "XÁC NHẬN GỬI THẬT",
        subtitle: "Đã hoàn tất kiểm trùng. Vui lòng xác nhận thông tin trước khi hệ thống tạo nhóm và gửi lời mời chính thức trên TikTok Shop.",
        icon: "🚀",
        isDanger: false,
        items: [
          { label: "Tên chiến dịch", value: campaignTitle, icon: "🏷️" },
          { label: "KOC sạch sẽ gửi thật", value: `${formatNumberVN(cleanRecipients.length)} KOC`, icon: "✅" },
          { label: "KOC đã loại trừ (trùng/lỗi)", value: `${formatNumberVN(skippedCount)} KOC`, icon: "🧹" },
          { label: "Sản phẩm đính kèm", value: `${selectedProducts.length || 0} sản phẩm đã chọn`, icon: "📦" }
        ],
        notice: "Lời mời chính thức sẽ được gửi trực tiếp lên TikTok Shop mà không cần quét lại trùng. Bạn có thể bấm 'Quay lại xem bảng' nếu muốn xem lại chi tiết.",
        confirmText: "Xác nhận & Bắt đầu gửi",
        cancelText: "Quay lại xem bảng"
      });

      if (!confirmed) {
        return false;
      }

      kocList = cleanRecipients;
      const lines = kocList.map(k => k.handle ? (k.handle.startsWith("@") ? k.handle : `@${k.handle}`) : k.creatorOecId).filter(Boolean);
      if (kocDrawerText) kocDrawerText.value = lines.join("\n");
      updateKocListFromText();
      saveSettings();

      // Đóng modal báo cáo kiểm trùng nếu đang mở
      closeModal();
      // Đóng bảng kiểm trùng cũ
      closeExecutionPanel(false);

      // Phát động gửi thật ngay lập tức với skipConflictCheck: true (bỏ qua check trùng lần 2, tạo nhóm trong 1s)
      await launchSendRealDirect({
        customRecipients: cleanRecipients,
        skipConflictCheck: true,
      });
      return true;
    } catch (e) {
      alert(`Lỗi khởi động gửi thật cho KOC sạch: ${e.message}`);
      return false;
    }
  }

  // BỘ NHỚ LƯU TRỮ VÀ KHÔI PHỤC LOG BỀN VỮNG 100%
  const runLogStore = new Map(); // runId -> Array<{ time, text, isError, ts }>

  function getSuccessSubContainers() {
    if (!execLogSuccessCol) return { groupsEl: null, logsEl: null };
    let groupsEl = execLogSuccessCol.querySelector(".exec-success-groups");
    let logsEl = execLogSuccessCol.querySelector(".exec-success-logs");
    if (!groupsEl || !logsEl) {
      const oldChildren = Array.from(execLogSuccessCol.children).filter(c => !c.classList.contains("log-line-empty-success"));
      execLogSuccessCol.innerHTML = `
        <div class="exec-success-groups" style="display: none;"></div>
        <div class="exec-success-logs" style="display: flex; flex-direction: column; gap: 4px;"></div>
      `;
      groupsEl = execLogSuccessCol.querySelector(".exec-success-groups");
      logsEl = execLogSuccessCol.querySelector(".exec-success-logs");
      oldChildren.forEach(child => logsEl.appendChild(child));
    }
    return { groupsEl, logsEl };
  }

  let lastAppendedLogText = "";
  let lastAppendedLogTime = 0;
  const recentLogHistory = new Map(); // msg -> ts
  let isLogAutoScrollPaused = false;
  let isLogHovered = false;
  const btnToggleLogScroll = document.getElementById("btnToggleLogScroll");
  const btnCopyColLogs = document.getElementById("btnCopyColLogs");

  if (btnToggleLogScroll) {
    btnToggleLogScroll.addEventListener("click", () => {
      isLogAutoScrollPaused = !isLogAutoScrollPaused;
      if (isLogAutoScrollPaused) {
        btnToggleLogScroll.classList.add("paused");
        btnToggleLogScroll.textContent = "▶️ Tự động cuộn: TẠM DỪNG";
      } else {
        btnToggleLogScroll.classList.remove("paused");
        btnToggleLogScroll.textContent = "⏸️ Tự động cuộn: BẬT";
      }
    });
  }

  if (btnCopyColLogs) {
    btnCopyColLogs.addEventListener("click", () => {
      const logs = runLogStore.get(currentRunId || "default") || [];
      const lines = logs.map(l => `[${l.time}] ${l.isError ? '[LỖI] ' : ''}${l.text}`);
      if (!lines.length) {
        alert("Chưa có dòng log nào trong đợt mời này.");
        return;
      }
      navigator.clipboard.writeText(lines.join("\n")).then(() => {
        const old = btnCopyColLogs.textContent;
        btnCopyColLogs.textContent = "✅ Đã copy!";
        setTimeout(() => { btnCopyColLogs.textContent = old; }, 1500);
      });
    });
  }

  [execLogSuccessCol, execLogFailCol].forEach(col => {
    if (col) {
      col.addEventListener("mouseenter", () => { isLogHovered = true; });
      col.addEventListener("mouseleave", () => { isLogHovered = false; });
    }
  });

  function appendExecLog(msg, isError = false) {
    if (!msg) return;
    const now = Date.now();
    // Khử trùng lặp tuyệt đối trong vòng 3.5s (ngăn luồng listener kép hoặc emit lặp lại)
    const normMsg = String(msg).trim();
    if (recentLogHistory.has(normMsg) && (now - recentLogHistory.get(normMsg) < 3500)) {
      return;
    }
    recentLogHistory.set(normMsg, now);
    if (recentLogHistory.size > 250) {
      for (const [k, t] of recentLogHistory.entries()) {
        if (now - t > 6000) recentLogHistory.delete(k);
      }
    }
    lastAppendedLogText = msg;
    lastAppendedLogTime = now;

    const time = new Date().toLocaleTimeString("vi-VN");
    // Tiến độ kiểm trùng là thông tin bình thường, tuyệt đối không gán nhãn [LỖI]
    const isQuetTrungProgress = msg.includes("[KIỂM TRÙNG]") || msg.includes("[KIỂM TRÙNG SIÊU TỐC]") || msg.includes("Khởi động quét trùng");
    const isFailItem = !isQuetTrungProgress && (isError || msg.includes("[LỖI]") || msg.includes("BỎ QUA") || (msg.includes("TRÙNG") && !msg.includes("KIỂM TRÙNG")) || msg.includes("bị trùng") || (msg.includes("Lỗi") && !msg.includes("Lỗi: 0")));

    const entry = { time, text: msg, isError: !!isError, ts: now };
    const rId = currentRunId || "default";
    if (!runLogStore.has(rId)) runLogStore.set(rId, []);
    const logs = runLogStore.get(rId);
    logs.push(entry);
    if (logs.length > 800) logs.shift();
    try {
      sessionStorage.setItem("kocvip_logs_" + rId, JSON.stringify(logs.slice(-300)));
    } catch {}

    if (currentRunId && !currentRunId.startsWith("check_")) {
      chrome.runtime.sendMessage({
        type: "KOCVIP_LOCAL_DB",
        payload: { op: "appendRunLog", serverRunId: currentRunId, logEntry: entry }
      }).catch(() => {});
    }

    const div = document.createElement("div");
    div.className = `log-line ${isFailItem ? 'error' : ''}`;
    div.textContent = `[${time}] ${isFailItem && !msg.includes("[LỖI]") && !msg.includes("BỎ QUA") ? '[LỖI] ' : ''}${msg}`;

    if (isFailItem && execLogFailCol) {
      if (execFailEmptyMsg) execFailEmptyMsg.style.display = "none";
      execLogFailCol.prepend(div);
      if (execLogFailCol.children.length > 300) {
        execLogFailCol.removeChild(execLogFailCol.lastElementChild);
      }
    } else {
      const { logsEl } = getSuccessSubContainers();
      if (logsEl) {
        logsEl.prepend(div);
        if (logsEl.children.length > 500) {
          logsEl.removeChild(logsEl.lastElementChild);
        }
      }
    }

    if (execLogContent) {
      const fallbackDiv = div.cloneNode(true);
      execLogContent.prepend(fallbackDiv);
      if (execLogContent.children.length > 300) {
        execLogContent.removeChild(execLogContent.lastElementChild);
      }
    }
  }

  // =========================================================================
  // EXECUTION DETAIL INSPECTOR (KHUNG TRẮNG CHI TIẾT KOC THÀNH CÔNG / TRÙNG / LỖI THEO ẢNH 5)
  // =========================================================================
  let inspectorAllRecipients = [];
  let currentInspectorTab = "sent"; // "sent" (ưu tiên thành công) | "skipped" | "failed" | "all"
  let currentInspectorSearch = "";

  const execDetailInspectorBox = document.getElementById("execDetailInspectorBox");
  const tabInspSent = document.getElementById("tabInspSent");
  const tabInspSkipped = document.getElementById("tabInspSkipped");
  const tabInspFailed = document.getElementById("tabInspFailed");
  const tabInspAll = document.getElementById("tabInspAll");
  const inspCountFailed = document.getElementById("inspCountFailed");
  const inspCountSkipped = document.getElementById("inspCountSkipped");
  const inspCountSent = document.getElementById("inspCountSent");
  const inspCountAll = document.getElementById("inspCountAll");
  const inspSearchInput = document.getElementById("inspSearchInput");
  const btnCopyInspectorList = document.getElementById("btnCopyInspectorList");
  const inspCopyCount = document.getElementById("inspCopyCount");
  const btnCloseInspector = document.getElementById("btnCloseInspector");
  const inspReasonsSummary = document.getElementById("inspReasonsSummary");
  const inspReasonsSummaryText = document.getElementById("inspReasonsSummaryText");
  const inspTableTbody = document.getElementById("inspTableTbody");
  const inspEmptyState = document.getElementById("inspEmptyState");

  const metricBoxSent = document.getElementById("metricBoxSent");
  const metricBoxSkipped = document.getElementById("metricBoxSkipped");
  const metricBoxFailed = document.getElementById("metricBoxFailed");
  const headerColSuccess = document.getElementById("headerColSuccess");
  const headerColFail = document.getElementById("headerColFail");

  function openInspectorWithTab(tabName = "sent") {
    currentInspectorTab = tabName;
    if (execDetailInspectorBox) {
      execDetailInspectorBox.removeAttribute("hidden");
      execDetailInspectorBox.style.display = "flex";
      execDetailInspectorBox.classList.remove("collapsed");
      if (btnCloseInspector) btnCloseInspector.textContent = "✕ Thu gọn";
    }
    [tabInspSent, tabInspSkipped, tabInspFailed, tabInspAll].forEach(t => {
      if (t) t.classList.toggle("active", t.dataset.tab === tabName);
    });
    if (metricBoxSent) metricBoxSent.classList.toggle("active", tabName === "sent");
    if (metricBoxSkipped) metricBoxSkipped.classList.toggle("active", tabName === "skipped");
    if (metricBoxFailed) metricBoxFailed.classList.toggle("active", tabName === "failed");
    if (headerColSuccess) headerColSuccess.classList.toggle("active", tabName === "sent");
    if (headerColFail) headerColFail.classList.toggle("active", tabName === "failed" || tabName === "skipped");

    renderInspectorTable();
    if (execDetailInspectorBox) {
      execDetailInspectorBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function closeInspector() {
    if (!execDetailInspectorBox) return;
    const isCollapsed = execDetailInspectorBox.classList.contains("collapsed");
    if (isCollapsed) {
      execDetailInspectorBox.classList.remove("collapsed");
      if (btnCloseInspector) btnCloseInspector.textContent = "✕ Thu gọn";
    } else {
      execDetailInspectorBox.classList.add("collapsed");
      if (btnCloseInspector) btnCloseInspector.textContent = "🔽 Mở rộng";
    }
  }

  function updateInspectorRecipients(chunks, summaryReasons = {}) {
    const list = [];
    const seenKeys = new Set();
    for (const c of (chunks || [])) {
      const gName = c.groupName || c.chunkId || "";
      for (const r of (c.recipients || [])) {
        const h = r.handle ? (r.handle.startsWith("@") ? r.handle : `@${r.handle}`) : "";
        const oec = r.creatorOecId || r.creatorId || "";
        const key = (oec || h).toLowerCase();
        if (key && seenKeys.has(key)) continue;
        if (key) seenKeys.add(key);

        list.push({
          handle: h,
          creatorOecId: oec,
          name: r.name || r.nickName || r.handle || "",
          groupName: gName,
          status: r.status, // "sent" | "verified_clean" | "skipped" | "failed" | "waiting_daily_reset"
          reason: r.reason || "",
        });
      }
    }
    inspectorAllRecipients = list;

    // Counts
    const failedList = list.filter(r => r.status === "failed");
    const skippedList = list.filter(r => r.status === "skipped" || r.status === "waiting_daily_reset");
    const sentList = list.filter(r => r.status === "sent" || r.status === "verified_clean");

    if (inspCountFailed) inspCountFailed.textContent = formatNumberVN(failedList.length);
    if (inspCountSkipped) inspCountSkipped.textContent = formatNumberVN(skippedList.length);
    if (inspCountSent) inspCountSent.textContent = formatNumberVN(sentList.length);
    if (inspCountAll) inspCountAll.textContent = formatNumberVN(list.length);

    // Summary banner
    if (inspReasonsSummary && inspReasonsSummaryText) {
      const reasonEntries = Object.entries(summaryReasons);
      if (reasonEntries.length > 0) {
        inspReasonsSummary.removeAttribute("hidden");
        inspReasonsSummary.style.display = "flex";
        inspReasonsSummaryText.innerHTML = reasonEntries.slice(0, 3).map(([rs, cnt]) => {
          return `<div>• <b>${formatNumberVN(cnt)} KOC</b> — ${escapeHtml(rs)}</div>`;
        }).join("");
      } else {
        inspReasonsSummary.hidden = true;
        inspReasonsSummary.style.display = "none";
      }
    }

    renderInspectorTable();
  }

  function renderInspectorTable() {
    if (!inspTableTbody) return;
    const q = (currentInspectorSearch || "").trim().toLowerCase();

    const filtered = inspectorAllRecipients.filter(r => {
      if (currentInspectorTab === "failed") {
        if (r.status !== "failed") return false;
      } else if (currentInspectorTab === "skipped") {
        if (r.status !== "skipped" && r.status !== "waiting_daily_reset") return false;
      } else if (currentInspectorTab === "sent") {
        if (r.status !== "sent" && r.status !== "verified_clean") return false;
      }
      if (!q) return true;
      return (
        r.handle.toLowerCase().includes(q) ||
        r.creatorOecId.toLowerCase().includes(q) ||
        r.name.toLowerCase().includes(q) ||
        r.groupName.toLowerCase().includes(q) ||
        r.reason.toLowerCase().includes(q)
      );
    });

    if (inspCopyCount) inspCopyCount.textContent = formatNumberVN(filtered.length);

    if (filtered.length === 0) {
      inspTableTbody.innerHTML = "";
      if (inspEmptyState) {
        inspEmptyState.removeAttribute("hidden");
        inspEmptyState.style.display = "block";
        const tabLabels = { failed: "bị lỗi", skipped: "bị trùng", sent: "thành công", all: "trong danh sách" };
        inspEmptyState.textContent = q ? `Không tìm thấy KOC nào khớp với "${q}"` : `🎉 Hiện tại không có KOC nào ${tabLabels[currentInspectorTab] || ""}`;
      }
      return;
    }

    if (inspEmptyState) {
      inspEmptyState.hidden = true;
      inspEmptyState.style.display = "none";
    }

    const html = filtered.slice(0, 300).map((r, idx) => {
      let statusBadge = "";
      if (r.status === "sent" || r.status === "verified_clean") {
        statusBadge = `<span class="insp-status-badge status-sent">✅ Thành công</span>`;
      } else if (r.status === "skipped" || r.status === "waiting_daily_reset") {
        statusBadge = `<span class="insp-status-badge status-skipped">⚠️ Trùng / Bỏ qua</span>`;
      } else {
        statusBadge = `<span class="insp-status-badge status-failed">❌ Lỗi</span>`;
      }

      const displayReason = r.reason ? escapeHtml(translateTikTokReason(r.reason) || r.reason) : (r.status === "sent" || r.status === "verified_clean" ? "Đã gửi lời mời hợp lệ" : "Đang xử lý");
      const handleDisplay = r.handle || (r.creatorOecId ? `KOC ID: ${r.creatorOecId}` : "Chưa rõ");

      return `
        <tr>
          <td style="text-align: center; color: #94a3b8; font-weight: 600;">${idx + 1}</td>
          <td>
            <div class="inspector-koc-name">
              <span>${escapeHtml(handleDisplay)}</span>
              ${r.handle ? `<button type="button" class="inspector-row-copy-btn" data-copy="${escapeHtml(r.handle)}" title="Copy username">📋</button>` : ''}
            </div>
          </td>
          <td>
            <span class="inspector-oec-id">${escapeHtml(r.creatorOecId || "—")}</span>
            ${r.creatorOecId ? `<button type="button" class="inspector-row-copy-btn" data-copy="${escapeHtml(r.creatorOecId)}" title="Copy OEC ID">📋</button>` : ''}
          </td>
          <td>
            <span class="inspector-group-tag" title="${escapeHtml(r.groupName)}">${escapeHtml(r.groupName || "—")}</span>
          </td>
          <td>
            <div style="display: flex; flex-direction: column; gap: 3px;">
              <div>${statusBadge}</div>
              <div style="font-size: 11.5px; color: ${r.status === 'failed' ? '#dc2626' : (r.status === 'skipped' ? '#b45309' : '#059669')};">${displayReason}</div>
            </div>
          </td>
          <td style="text-align: center;">
            <button type="button" class="secondary-button-sm inspector-row-copy-btn" data-copy="${escapeHtml(r.handle || r.creatorOecId)}" title="Copy KOC" style="padding: 2px 6px; font-size: 11px;">Copy</button>
          </td>
        </tr>
      `;
    }).join("");

    inspTableTbody.innerHTML = html;
  }

  // Bắt sự kiện chuyển tab của Inspector
  [tabInspFailed, tabInspSkipped, tabInspSent, tabInspAll].forEach(t => {
    if (t) {
      t.addEventListener("click", () => {
        openInspectorWithTab(t.dataset.tab);
      });
    }
  });

  // Bắt sự kiện click các khối Metric Box và Header cột log để mở Inspector
  if (metricBoxSent) metricBoxSent.addEventListener("click", () => openInspectorWithTab("sent"));
  if (metricBoxSkipped) metricBoxSkipped.addEventListener("click", () => openInspectorWithTab("skipped"));
  if (metricBoxFailed) metricBoxFailed.addEventListener("click", () => openInspectorWithTab("failed"));
  if (headerColSuccess) headerColSuccess.addEventListener("click", () => openInspectorWithTab("sent"));
  if (headerColFail) headerColFail.addEventListener("click", () => openInspectorWithTab("failed"));

  if (btnCloseInspector) btnCloseInspector.addEventListener("click", closeInspector);

  if (inspSearchInput) {
    inspSearchInput.addEventListener("input", (e) => {
      currentInspectorSearch = e.target.value;
      renderInspectorTable();
    });
  }

  if (btnCopyInspectorList) {
    btnCopyInspectorList.addEventListener("click", () => {
      const q = (currentInspectorSearch || "").trim().toLowerCase();
      const filtered = inspectorAllRecipients.filter(r => {
        if (currentInspectorTab === "failed") {
          if (r.status !== "failed") return false;
        } else if (currentInspectorTab === "skipped") {
          if (r.status !== "skipped" && r.status !== "waiting_daily_reset") return false;
        } else if (currentInspectorTab === "sent") {
          if (r.status !== "sent" && r.status !== "verified_clean") return false;
        }
        if (!q) return true;
        return (
          r.handle.toLowerCase().includes(q) ||
          r.creatorOecId.toLowerCase().includes(q) ||
          r.name.toLowerCase().includes(q) ||
          r.groupName.toLowerCase().includes(q) ||
          r.reason.toLowerCase().includes(q)
        );
      });

      if (!filtered.length) {
        alert("Không có KOC nào để sao chép trong danh sách hiện tại.");
        return;
      }

      const text = filtered.map(r => r.handle || r.creatorOecId).filter(Boolean).join("\n");
      navigator.clipboard.writeText(text).then(() => {
        const oldText = btnCopyInspectorList.innerHTML;
        btnCopyInspectorList.innerHTML = `✅ Đã copy ${formatNumberVN(filtered.length)} KOC!`;
        setTimeout(() => { btnCopyInspectorList.innerHTML = oldText; }, 1800);
      });
    });
  }

  if (inspTableTbody) {
    inspTableTbody.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-copy]");
      if (btn && btn.dataset.copy) {
        navigator.clipboard.writeText(btn.dataset.copy).then(() => {
          const old = btn.textContent;
          btn.textContent = "✓";
          setTimeout(() => { btn.textContent = old; }, 1200);
        });
      }
    });
  }

  // Điều khiển Tạm dừng / Tiếp tục / Hủy
  btnExecPause.addEventListener("click", () => {
    chrome.runtime.sendMessage({ type: "KOCVIP_INVITE_CONTROL", payload: { action: "pause", serverRunId: currentRunId } });
    btnExecPause.hidden = true;
    btnExecResume.hidden = false;
    stopStopwatch();
    appendExecLog("Đã gửi lệnh tạm dừng.");
  });

  btnExecResume.addEventListener("click", () => {
    const targetRunId = currentRunId || localStorage.getItem("kocvip_last_run_id");
    if (targetRunId) {
      currentRunId = targetRunId;
      chrome.runtime.sendMessage({ type: "KOCVIP_INVITE_CONTROL", payload: { action: "resume", serverRunId: targetRunId } });
      btnExecPause.hidden = false;
      btnExecResume.hidden = true;
      if (!runStopwatchTimer) startStopwatch(runStartedAt);
      appendExecLog("Đã gửi lệnh tiếp tục tiến trình mời...");
    } else {
      appendExecLog("Không tìm thấy ID đợt mời để tiếp tục.", true);
    }
  });

  function closeExecutionPanel(clearKocList = false) {
    executionPanel.hidden = true;
    executionPanel.setAttribute("hidden", "");
    executionPanel.style.display = "none";
    if (btnExecSendCleanReal) btnExecSendCleanReal.style.display = "none";
    stopStopwatch();
    const finishedRun = currentRunIsFullyFinished;
    currentRunId = null;
    try {
      chrome.storage.local.remove(["kocvip_active_run_id", "kocvip_last_run_id", "kocvip_run_start_time"]);
      localStorage.removeItem("kocvip_last_run_id");
    } catch { }
    if (clearKocList || finishedRun) {
      if (kocDrawerText) kocDrawerText.value = "";
      if (kocDrawerFileInput) kocDrawerFileInput.value = "";
      kocList = [];
      updateKocListFromText();
      saveSettings();
    }
  }

  btnExecStop.addEventListener("click", async () => {
    const confirmed = await showCustomConfirmDialog({
      title: "HỦY BỎ ĐỢT MỜI?",
      subtitle: "Bạn có chắc chắn muốn dừng toàn bộ tiến trình gửi lời mời này không?",
      icon: "🛑",
      isDanger: true,
      confirmText: "Hủy đợt mời",
      cancelText: "Tiếp tục chạy"
    });
    if (!confirmed) return;

    stopStopwatch();
    try {
      chrome.runtime.sendMessage({ type: "KOCVIP_QUET_TRUNG_CANCEL" }).catch(() => {});
    } catch {}
    appendExecLog("Đang gửi lệnh dừng tiến trình (mời / kiểm trùng)...");
    execProgressStatus.textContent = "Đã dừng tiến trình";
    btnExecPause.hidden = true;
    btnExecResume.hidden = true;
    btnExecStop.hidden = true;
    btnExecClose.hidden = false;
    btnExecClose.textContent = "← Quay lại thiết lập";

    let targetRunId = currentRunId;
    if (!targetRunId) {
      try {
        const stored = await chrome.storage.local.get(["kocvip_active_run_id"]);
        targetRunId = stored?.kocvip_active_run_id;
      } catch { }
    }

    try {
      await chrome.runtime.sendMessage({
        type: "KOCVIP_INVITE_CONTROL",
        payload: { action: "stop", serverRunId: targetRunId }
      });
    } catch (e) {
      console.warn("Lỗi gửi dừng tới runtime:", e);
    }

    try {
      window.parent.postMessage({
        type: "KOCVIP_INVITE_CONTROL",
        payload: { action: "stop", serverRunId: targetRunId }
      }, "*");
    } catch { }

    if (targetRunId) {
      try {
        await chrome.runtime.sendMessage({
          type: "KOCVIP_LOCAL_DB",
          payload: { op: "cancelRun", serverRunId: targetRunId }
        });
        // Khi bấm hủy đợt mời dở dang: Chỉ loại bỏ KOC đã mời thành công, giữ lại nguyên vẹn KOC chưa mời + trùng + lỗi
        await clearCompletedKocInput(targetRunId, false);
      } catch { }
    }

    currentRunId = null;
    try {
      await chrome.storage.local.remove(["kocvip_active_run_id", "kocvip_last_run_id", "kocvip_run_start_time"]);
      localStorage.removeItem("kocvip_last_run_id");
    } catch { }

    appendExecLog("Đã hủy bỏ đợt mời thành công.");

    // Tự động đóng bảng tiến trình sau 500ms để người dùng quay lại giao diện thiết lập
    setTimeout(() => {
      closeExecutionPanel(false);
    }, 500);
  });

  btnExecClose.addEventListener("click", async () => {
    // Nếu đợt mời vẫn đang chạy / chờ giải captcha / tạm dừng (nút Hủy còn hiển thị), chỉ thu nhỏ modal để giữ nguyên tiến trình
    if (!currentRunIsFullyFinished && currentRunId && btnExecStop && !btnExecStop.hidden) {
      window.parent.postMessage({ type: "KOCVIP_MINIMIZE_OVERLAY" }, "*");
      return;
    }
    if (currentRunIsFullyFinished) {
      await clearCompletedKocInput(currentRunId, true);
      closeExecutionPanel(true);
    } else {
      await clearCompletedKocInput(currentRunId, false);
      closeExecutionPanel(false);
    }
  });

  if (btnExecMinimize) {
    btnExecMinimize.addEventListener("click", () => {
      window.parent.postMessage({ type: "KOCVIP_MINIMIZE_OVERLAY" }, "*");
    });
  }

  // Phím tắt Esc để thu nhỏ modal ra ngoài giải Captcha hoặc làm việc khác
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      window.parent.postMessage({ type: "KOCVIP_MINIMIZE_OVERLAY" }, "*");
    }
  });

  if (btnExecBack) {
    btnExecBack.addEventListener("click", async () => {
      if (currentRunIsFullyFinished) {
        await clearCompletedKocInput(currentRunId, true);
        closeExecutionPanel(true);
      } else {
        await clearCompletedKocInput(currentRunId, false);
        closeExecutionPanel(false);
      }
    });
  }

  function formatStatusVN(status) {
    switch (status) {
      case "sent": return "✅ Thành công";
      case "skipped":
      case "conflict": return "⚠️ Bị trùng / Bỏ qua";
      case "failed": return "❌ Thất bại";
      case "waiting_daily_reset": return "⏳ Chờ reset 0h";
      case "local_pending": return "⏳ Đang chờ";
      default: return status || "Chưa rõ";
    }
  }

  function formatTimeVN(iso) {
    if (!iso) return "";
    try {
      const d = new Date(iso);
      const p = n => String(n).padStart(2, "0");
      return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())} ${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()}`;
    } catch {
      return iso;
    }
  }

  function downloadKocsExcel(kocs, baseName = "kocvip_danh_sach_koc") {
    if (!Array.isArray(kocs) || kocs.length === 0) {
      alert("Không tìm thấy dữ liệu KOC để xuất!");
      return;
    }
    if (typeof XLSX === "undefined") {
      alert("Thư viện xuất Excel (XLSX) chưa sẵn sàng!");
      return;
    }

    // ==========================================
    // TRANG 1 (SHEET 1): DANH SÁCH KOC CHI TIẾT
    // ==========================================
    const headers = [
      "STT",
      "Username KOC",
      "ID KOC (OEC ID)",
      "Tên KOC",
      "Trạng thái",
      "Chi tiết / Lý do",
      "Thời gian mời"
    ];

    const listRows = [headers];
    kocs.forEach((k, idx) => {
      let handle = k.handle || "";
      if (handle && !handle.startsWith("@")) handle = `@${handle}`;
      listRows.push([
        idx + 1,
        handle,
        k.creatorOecId || "",
        k.nickName || "",
        formatStatusVN(k.status),
        k.reason || (k.status === "sent" ? "Đã gửi lời mời thành công" : ""),
        formatTimeVN(k.updatedAt)
      ]);
    });

    const wsList = XLSX.utils.aoa_to_sheet(listRows);
    wsList["!cols"] = [
      { wch: 6 },
      { wch: 24 },
      { wch: 25 },
      { wch: 25 },
      { wch: 24 },
      { wch: 48 },
      { wch: 22 }
    ];

    // ==========================================
    // TRANG 2 (SHEET 2): BÁO CÁO THỐNG KÊ KẾT QUẢ
    // ==========================================
    const total = kocs.length;
    let sentCount = 0;
    let skippedCount = 0;
    let failedCount = 0;
    let waitingCount = 0;
    let otherCount = 0;
    const reasonCounts = {};

    kocs.forEach(k => {
      const st = k.status;
      if (st === "sent") {
        sentCount++;
      } else if (st === "skipped" || st === "conflict") {
        skippedCount++;
      } else if (st === "failed") {
        failedCount++;
      } else if (st === "waiting_daily_reset") {
        waitingCount++;
      } else {
        otherCount++;
      }

      let r = (k.reason || "").trim();
      if (!r) {
        if (st === "sent") r = "Đã gửi lời mời thành công";
        else if (st === "skipped" || st === "conflict") r = "KOC bị trùng / Bỏ qua";
        else if (st === "failed") r = "Thất bại không rõ lý do";
        else r = formatStatusVN(st);
      }
      reasonCounts[r] = (reasonCounts[r] || 0) + 1;
    });

    const calcPct = (cnt) => total > 0 ? `${((cnt / total) * 100).toFixed(1)}%` : "0.0%";
    const exportTimeStr = formatTimeVN(new Date().toISOString());

    const statsRows = [
      ["BÁO CÁO THỐNG KÊ KẾT QUẢ MỜI KOC VIP"],
      ["Thời gian xuất báo cáo:", exportTimeStr],
      ["Tổng số lượng KOC:", total],
      [],
      ["1. BẢNG TỔNG QUAN KẾT QUẢ GỬI LỜI MỜI"],
      ["STT", "Chỉ số / Trạng thái", "Số lượng KOC", "Tỷ lệ (%)", "Ghi chú & Đánh giá"],
      [1, "✅ Mời thành công (Sent)", sentCount, calcPct(sentCount), "Đã gửi lời mời thành công lên TikTok Shop"],
      [2, "⚠️ Bị trùng / Bỏ qua (Skipped)", skippedCount, calcPct(skippedCount), "KOC đã được gửi lời mời trong 30 ngày qua hoặc trùng đợt cũ"],
      [3, "❌ Thất bại / Lỗi (Failed)", failedCount, calcPct(failedCount), "KOC đạt giới hạn nhận tin, chặn tin nhắn hoặc TikTok từ chối"],
      [4, "⏳ Chờ reset 0h / Đang chờ", waitingCount + otherCount, calcPct(waitingCount + otherCount), "Chờ TikTok reset hạn mức ngày mới hoặc đang hàng đợi"],
      ["", "TỔNG CỘNG", total, "100.0%", ""],
      [],
      ["2. PHÂN TÍCH CHI TIẾT THEO TỪNG NGUYÊN NHÂN / PHẢN HỒI"],
      ["STT", "Chi tiết lý do / Phản hồi", "Số lượng KOC", "Tỷ lệ (%)"]
    ];

    const sortedReasons = Object.entries(reasonCounts).sort((a, b) => b[1] - a[1]);
    sortedReasons.forEach(([reason, count], idx) => {
      statsRows.push([
        idx + 1,
        reason,
        count,
        calcPct(count)
      ]);
    });

    const wsStats = XLSX.utils.aoa_to_sheet(statsRows);
    wsStats["!cols"] = [
      { wch: 6 },
      { wch: 45 },
      { wch: 16 },
      { wch: 14 },
      { wch: 55 }
    ];

    // Tạo Workbook và gắn cả 2 Trang (Sheets)
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, wsList, "Danh Sách KOC");
    XLSX.utils.book_append_sheet(wb, wsStats, "Thống Kê");

    const dStr = new Date().toISOString().slice(0, 10);
    XLSX.writeFile(wb, `${baseName}_${dStr}.xlsx`);
    appendExecLog(`📊 Đã xuất file Excel thành công (${kocs.length} KOC, gồm 2 sheet: Danh Sách & Thống Kê).`);
  }

  // Nút Xuất Excel đợt mời hiện tại
  if (btnExportKocExcel) {
    btnExportKocExcel.addEventListener("click", async () => {
      try {
        btnExportKocExcel.disabled = true;
        btnExportKocExcel.textContent = "⏳ Đang xuất...";
        const res = await chrome.runtime.sendMessage({
          type: "KOCVIP_LOCAL_DB",
          payload: { op: "getExportableKocs", serverRunId: currentRunId },
        });
        const kocs = res?.data || [];
        if (!kocs.length) {
          alert("Chưa có dữ liệu KOC nào trong đợt mời hiện tại.");
        } else {
          downloadKocsExcel(kocs, `kocvip_dot_moi_${currentRunId || 'export'}`);
        }
      } catch (err) {
        alert(`Lỗi khi xuất KOC: ${err.message}`);
      } finally {
        btnExportKocExcel.disabled = false;
        btnExportKocExcel.textContent = "📊 Xuất Excel";
      }
    });
  }

  // Nút Xuất File Log (.txt) đợt mời hiện tại
  if (btnExportLogFile) {
    btnExportLogFile.addEventListener("click", async () => {
      try {
        btnExportLogFile.disabled = true;
        btnExportLogFile.textContent = "⏳ Đang xuất...";
        
        let runData = null;
        let chunksData = [];
        try {
          const runRes = await chrome.runtime.sendMessage({
            type: "KOCVIP_LOCAL_DB",
            payload: { op: "getRun", serverRunId: currentRunId },
          });
          runData = runRes?.data;
          const chunkRes = await chrome.runtime.sendMessage({
            type: "KOCVIP_LOCAL_DB",
            payload: { op: "listChunks", serverRunId: currentRunId },
          });
          chunksData = chunkRes?.data || [];
        } catch (e) {
          console.warn("Lỗi đọc dữ liệu đợt mời khi xuất log:", e);
        }

        const nowStr = new Date().toLocaleString("vi-VN");
        const title = runData?.draft?.title || runData?.serverRunId || currentRunId || "KOC_VIP";
        const startT = runData?.startedAt ? new Date(runData.startedAt).toLocaleString("vi-VN") : (runData?.createdAt ? new Date(runData.createdAt).toLocaleString("vi-VN") : "--");
        const endT = runData?.finishedAt ? new Date(runData.finishedAt).toLocaleString("vi-VN") : (runData?.updatedAt ? new Date(runData.updatedAt).toLocaleString("vi-VN") : "--");
        
        let durationStr = "--";
        if (runData?.finishedAt && runData?.startedAt) {
          durationStr = formatStopwatch(new Date(runData.finishedAt).getTime() - new Date(runData.startedAt).getTime());
        } else if (runData?.updatedAt && runData?.startedAt) {
          durationStr = formatStopwatch(new Date(runData.updatedAt).getTime() - new Date(runData.startedAt).getTime());
        }

        const allRecipients = (chunksData || []).flatMap(c => c.recipients || []);
        const successList = allRecipients.filter(r => r.status === "sent" || r.status === "verified_clean");
        const skippedList = allRecipients.filter(r => r.status === "skipped");
        const failedList = allRecipients.filter(r => r.status === "failed");
        const waitingList = allRecipients.filter(r => r.status === "waiting_daily_reset");

        let logContent = "";
        logContent += "========================================================================\n";
        logContent += "              NHẬT KÝ TIẾN TRÌNH GỬI LỜI MỜI KOC VIP (LOG FILE)         \n";
        logContent += "========================================================================\n\n";
        logContent += `1. THÔNG TIN CHIẾN DỊCH:\n`;
        logContent += `   • Tên chiến dịch : ${title}\n`;
        logContent += `   • Mã đợt (Run ID): ${runData?.serverRunId || currentRunId || "--"}\n`;
        logContent += `   • Shop ID        : ${runData?.shopId || runData?.draft?.shopId || "--"}\n`;
        logContent += `   • Bắt đầu lúc    : ${startT}\n`;
        logContent += `   • Hoàn tất lúc   : ${endT}\n`;
        logContent += `   • Tổng thời gian : ${durationStr}\n`;
        logContent += `   • Trạng thái     : ${runData?.status || "completed"}\n\n`;

        logContent += `2. BẢNG TỔNG KẾT TIẾN ĐỘ:\n`;
        logContent += `   • Tổng số KOC           : ${allRecipients.length}\n`;
        logContent += `   • Mời thành công        : ${successList.length}\n`;
        logContent += `   • Bị trùng/bỏ qua       : ${skippedList.length}\n`;
        logContent += `   • Lỗi thất bại          : ${failedList.length}\n`;
        logContent += `   • Chờ reset hạn mức 0h  : ${waitingList.length}\n\n`;

        logContent += `3. CHI TIẾT CÁC NHÓM ĐÃ TẠO:\n`;
        chunksData.forEach((c, idx) => {
          const groupName = c.groupName || `Nhóm_${String(idx + 1).padStart(3, "0")}`;
          const cTime = c.updatedAt ? new Date(c.updatedAt).toLocaleTimeString("vi-VN") : (c.finishedAt ? new Date(c.finishedAt).toLocaleTimeString("vi-VN") : "--:--:--");
          const cRecipients = c.recipients || [];
          const cSuccess = cRecipients.filter(r => r.status === "sent" || r.status === "verified_clean").length;
          logContent += `   [${cTime}] Nhóm #${idx + 1}: "${groupName}" (Mời được: ${cSuccess}/${cRecipients.length} KOC)\n`;
        });
        logContent += `\n`;

        if (skippedList.length > 0 || failedList.length > 0) {
          logContent += `4. CHI TIẾT KOC BỊ TRÙNG HOẶC LỖI:\n`;
          let errIdx = 1;
          skippedList.forEach(r => {
            const h = r.handle ? (r.handle.startsWith("@") ? r.handle : "@" + r.handle) : (r.nickName || r.creatorOecId);
            logContent += `   ${errIdx++}. [BỊ TRÙNG] ${h} (UID: ${r.creatorOecId || "--"}) | Nhóm: ${r.groupName || "--"} | Lý do: ${r.reason || "Trùng lời mời"}\n`;
          });
          failedList.forEach(r => {
            const h = r.handle ? (r.handle.startsWith("@") ? r.handle : "@" + r.handle) : (r.nickName || r.creatorOecId);
            logContent += `   ${errIdx++}. [LỖI] ${h} (UID: ${r.creatorOecId || "--"}) | Nhóm: ${r.groupName || "--"} | Lý do: ${r.reason || "Lỗi gửi"}\n`;
          });
          logContent += `\n`;
        } else {
          logContent += `4. CHI TIẾT KOC BỊ TRÙNG HOẶC LỖI:\n`;
          logContent += `   (Đợt mời này không có KOC nào bị trùng hoặc lỗi)\n\n`;
        }

        if (waitingList.length > 0) {
          logContent += `4b. CHI TIẾT KOC GẶP LỖI TẠO NHÓM (${waitingList.length} KOC):\n`;
          let waitIdx = 1;
          waitingList.forEach(r => {
            const h = r.handle ? (r.handle.startsWith("@") ? r.handle : "@" + r.handle) : (r.nickName || r.creatorOecId);
            logContent += `   ${waitIdx++}. [LỖI TẠO NHÓM] ${h} (UID: ${r.creatorOecId || "--"}) | Nhóm: ${r.groupName || "--"} | Lý do: ${r.reason || "Lỗi tạo nhóm từ TikTok"}\n`;
          });
          logContent += `\n`;
        }

        logContent += `5. DANH SÁCH CHI TIẾT KOC MỜI THÀNH CÔNG (${successList.length} KOC):\n`;
        successList.forEach((r, idx) => {
          const h = r.handle ? (r.handle.startsWith("@") ? r.handle : "@" + r.handle) : (r.nickName || r.creatorOecId);
          logContent += `   ${idx + 1}. ${h} | UID: ${r.creatorOecId || "--"} | Nhóm: ${r.groupName || "--"}\n`;
        });
        logContent += `\n`;

        let allLogs = (Array.isArray(runData?.logs) && runData.logs.length > 0)
          ? runData.logs
          : (runLogStore.get(currentRunId) || []);
        if (!allLogs.length) {
          try {
            allLogs = JSON.parse(sessionStorage.getItem("kocvip_logs_" + currentRunId) || "[]");
          } catch {}
        }
        if (!allLogs.length && execLogSuccessCol) {
          const domLines = execLogSuccessCol.querySelectorAll(".log-line");
          allLogs = Array.from(domLines).map(l => ({ text: l.textContent, time: "", isError: l.classList.contains("error") }));
        }

        if (allLogs.length > 0) {
          logContent += `6. NHẬT KÝ THỜI GIAN THỰC ĐÃ GHI NHẬN (${allLogs.length} DÒNG):\n`;
          allLogs.forEach(l => {
            const t = l.time || (l.ts ? new Date(l.ts).toLocaleTimeString("vi-VN") : "--:--:--");
            const textContent = (l.isError && !String(l.text || "").startsWith("[LỖI]")) ? `[LỖI] ${l.text}` : (l.text || "");
            logContent += `   ${t ? `[${t}] ` : ""}${textContent}\n`;
          });
          logContent += `\n`;
        }
        logContent += `========================================================================\n`;
        logContent += `Xuất nhật ký lúc: ${nowStr} bởi Booking Tools VIP\n`;

        const blob = new Blob([logContent], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        const safeTitle = (title || "kocvip").replace(/[^a-zA-Z0-9_\u00C0-\u024F\u1E00-\u1EFF]/g, "_");
        a.download = `log_moi_koc_${safeTitle}_${Date.now()}.txt`;
        a.href = url;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        appendExecLog("📄 Đã xuất file log (.txt) thành công.");
      } catch (err) {
        alert(`Lỗi khi xuất file log: ${err.message}`);
      } finally {
        btnExportLogFile.disabled = false;
        btnExportLogFile.textContent = "📄 Xuất file log";
      }
    });
  }

  async function copyToClipboardSafe(text) {
    if (!text) return false;
    try {
      if (document.hasFocus() && navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {}

    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "0";
      ta.style.left = "-9999px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      const successful = document.execCommand("copy");
      document.body.removeChild(ta);
      if (successful) return true;
    } catch (e) {
      console.warn("execCommand copy error:", e);
    }
    return false;
  }

  // Nút Sao chép danh sách KOC dạng văn bản (mỗi dòng 1 KOC)
  if (btnCopyKocText) {
    btnCopyKocText.addEventListener("click", async () => {
      try {
        const res = await chrome.runtime.sendMessage({
          type: "KOCVIP_LOCAL_DB",
          payload: { op: "getExportableKocs", serverRunId: currentRunId },
        });
        const kocs = res?.data || [];
        if (!kocs.length) {
          alert("Chưa có danh sách KOC nào để sao chép.");
          return;
        }
        const lines = kocs.map(k => {
          let h = k.handle || "";
          if (h.startsWith("@")) h = h.slice(1);
          return h || k.creatorOecId || "";
        }).filter(Boolean);

        const text = lines.join("\n");
        const ok = await copyToClipboardSafe(text);
        if (ok) {
          alert(`Đã sao chép thành công ${lines.length} KOC vào bộ nhớ tạm (mỗi dòng 1 KOC)!`);
        } else {
          // Trình duyệt chặn quyền truy cập Clipboard: tự động tải file TXT về máy
          const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `kocvip_danh_sach_${currentRunId || Date.now()}.txt`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          alert(`Trình duyệt chặn clipboard: Hệ thống đã tự động tải về file "${a.download}" chứa ${lines.length} KOC!`);
        }
      } catch (err) {
        alert(`Không thể sao chép: ${err.message}`);
      }
    });
  }

  // Nút Xuất dữ liệu Debug đợt mời (chẩn đoán lỗi chi tiết)
  if (btnExportDebug) {
    btnExportDebug.addEventListener("click", async () => {
      try {
        btnExportDebug.disabled = true;
        btnExportDebug.textContent = "⏳ Đang trích xuất...";

        const [runRes, chunkRes] = await Promise.all([
          chrome.runtime.sendMessage({ type: "KOCVIP_LOCAL_DB", payload: { op: "getRun", serverRunId: currentRunId } }),
          chrome.runtime.sendMessage({ type: "KOCVIP_LOCAL_DB", payload: { op: "listChunks", serverRunId: currentRunId } }),
        ]);

        const runData = runRes?.data || {};
        const chunksData = chunkRes?.data || [];
        const logsData = [];
        if (execLogContent) {
          const lines = execLogContent.querySelectorAll(".log-line");
          lines.forEach(l => logsData.push(l.textContent));
        }

        const debugObj = {
          exportedAt: new Date().toISOString(),
          serverRunId: currentRunId,
          activeShopId: activeTikTokTab?.shopId || runData?.shopId || "",
          activeRegion: activeTikTokTab?.shopRegion || runData?.region || "",
          run: runData,
          chunksCount: chunksData.length,
          chunks: chunksData,
          uiLogs: logsData,
          userAgent: navigator.userAgent,
        };

        const jsonStr = JSON.stringify(debugObj, null, 2);
        const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `kocvip_debug_${currentRunId || Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        alert(`Đã xuất file chẩn đoán lỗi (${a.download}) thành công!`);
      } catch (err) {
        alert(`Lỗi khi xuất debug: ${err.message}`);
      } finally {
        btnExportDebug.disabled = false;
        btnExportDebug.textContent = "📁 Debug";
      }
    });
  }

  // Nút Xuất toàn bộ KOC đã từng mời trong lịch sử máy (trong KOC Drawer)
  if (btnExportPastKocs) {
    btnExportPastKocs.addEventListener("click", async () => {
      try {
        btnExportPastKocs.disabled = true;
        btnExportPastKocs.textContent = "⏳ Đang xuất...";
        const res = await chrome.runtime.sendMessage({
          type: "KOCVIP_LOCAL_DB",
          payload: { op: "getExportableKocs", shopId: currentLoadedShopId },
        });
        const kocs = res?.data || [];
        if (!kocs.length) {
          alert("Chưa tìm thấy KOC nào đã từng được mời trong lịch sử máy này.");
        } else {
          downloadKocsExcel(kocs, `kocvip_lich_su_koc_${currentLoadedShopId || 'all'}`);
        }
      } catch (err) {
        alert(`Lỗi khi xuất lịch sử KOC: ${err.message}`);
      } finally {
        btnExportPastKocs.disabled = false;
        btnExportPastKocs.textContent = "📊 Xuất KOC đã mời";
      }
    });
  }

  // ==========================================
  // QUẢN LÝ LỊCH SỬ CÁC LẦN MỜI & ĐỐI CHIẾU
  // ==========================================
  let cachedRunHistory = [];

  async function loadHistoryList(filterText = "", forceSyncServer = false) {
    if (!historyListContainer) return;
    try {
      // 1. Tự động nhận diện Shop hiện tại
      let effectiveShopId = String(currentLoadedShopId || activeTikTokTab?.shopId || "").trim();
      if (!effectiveShopId && typeof chrome !== "undefined" && chrome?.storage?.local) {
        try {
          const stored = await chrome.storage.local.get(["kocvip_last_shop_id"]);
          effectiveShopId = String(stored?.kocvip_last_shop_id || "").trim();
        } catch (_) {}
      }

      // 2. Đọc lịch sử lưu cục bộ trong IndexedDB máy này trước
      const res = await chrome.runtime.sendMessage({
        type: "KOCVIP_LOCAL_DB",
        payload: { op: "getRunHistory", shopId: effectiveShopId || currentLoadedShopId },
      });
      let runs = res?.data || [];
      const runIdSet = new Set(runs.map(r => r.serverRunId || r.runId || r.id).filter(Boolean));

      // 3. TỰ ĐỘNG GỌI SERVER HUB để nạp lại đầy đủ đợt mời trước đó của Shop này
      // (Đảm bảo sang máy khác hoặc xóa extension tải lại vẫn còn nguyên vẹn 100% data)
      try {
        const sUrl = effectiveShopId
          ? `http://localhost:8080/api/internal/invitations-summary?shop_id=${encodeURIComponent(effectiveShopId)}`
          : `http://localhost:8080/api/internal/invitations-summary`;
        const serverRes = await fetch(sUrl, { cache: "no-store" });
        if (serverRes.ok) {
          const sJson = await serverRes.json();
          const serverRuns = sJson?.data?.campaignRuns || [];
          for (const c of serverRuns) {
            const rid = c.run_id;
            if (rid && !runIdSet.has(rid)) {
              runs.push({
                serverRunId: rid,
                title: c.campaign_title || "Chiến dịch mời KOC",
                totalKocs: Number(c.summary?.total || c.total_recipients || 0),
                sentCount: Number(c.summary?.sent_success || 0),
                skippedCount: Number(c.summary?.conflicted_t1 || 0),
                failedCount: Number(c.summary?.failed || 0),
                waitingCount: 0,
                createdAt: c.created_at || c.sent_at?.started_at || new Date().toISOString(),
                updatedAt: c.updated_at || c.created_at || new Date().toISOString(),
                productsCount: Array.isArray(c.products) ? c.products.length : 0,
                status: "completed",
                shopId: c.shop_id || effectiveShopId,
                isFromServer: true,
              });
              runIdSet.add(rid);
            }
          }
        }
      } catch (_) {
        // Nếu Server Hub chưa bật thì vẫn hiển thị nguyên vẹn dữ liệu máy hiện tại
      }

      // Sắp xếp theo ngày tạo mới nhất lên đầu
      runs.sort((a, b) => new Date(b.createdAt || b.updatedAt || 0).getTime() - new Date(a.createdAt || a.updatedAt || 0).getTime());
      cachedRunHistory = runs;

      if (historyCountBadge) historyCountBadge.textContent = String(cachedRunHistory.length);
      if (historyTotalBadge) historyTotalBadge.textContent = `${cachedRunHistory.length} đợt mời`;

      renderHistoryCards(filterText);
    } catch (err) {
      historyListContainer.innerHTML = `<div class="history-empty-hint">Lỗi tải lịch sử: ${escapeHtml(err.message)}</div>`;
    }
  }

  function renderHistoryCards(filterText = "") {
    if (!historyListContainer) return;
    const q = (filterText || "").trim().toLowerCase();
    const filtered = cachedRunHistory.filter(r => {
      if (!q) return true;
      return (r.title || "").toLowerCase().includes(q) ||
             (r.serverRunId || "").toLowerCase().includes(q) ||
             (r.staff || "").toLowerCase().includes(q);
    });

    if (filtered.length === 0) {
      historyListContainer.innerHTML = `<div class="history-empty-hint">${cachedRunHistory.length === 0 ? "Chưa có đợt mời nào được lưu trên máy này." : "Không tìm thấy đợt mời nào khớp với từ khóa tìm kiếm."}</div>`;
      return;
    }

    historyListContainer.innerHTML = "";
    filtered.forEach(r => {
      const card = document.createElement("div");
      card.className = "history-card";

      const timeStr = formatTimeVN(r.createdAt || r.updatedAt);
      const totalKocStr = formatNumberVN(r.totalKocs || 0);
      const sentStr = formatNumberVN(r.sentCount || 0);
      const skippedStr = formatNumberVN(r.skippedCount || 0);
      const failedStr = formatNumberVN(r.failedCount || 0);
      const waitingStr = formatNumberVN(r.waitingCount || 0);

      const isCompleted = r.status === "completed" || ((r.totalKocs || 0) > 0 && ((r.sentCount || 0) + (r.skippedCount || 0) + (r.failedCount || 0) + (r.waitingCount || 0)) >= (r.totalKocs || 0));

      let statusBadge = `<span class="history-card-status-badge status-completed">Đã hoàn tất</span>`;
      if (r.status === "cancelled") {
        statusBadge = `<span class="history-card-status-badge status-cancelled">Đã hủy bỏ</span>`;
      } else if (!isCompleted && (r.status === "running" || r.status === "local_ready" || r.status === "local_pending")) {
        statusBadge = `<span class="history-card-status-badge status-running">Đang chạy...</span>`;
      }

      card.innerHTML = `
        <div class="history-card-top">
          <div class="history-card-title-group">
            <div class="history-card-title">
              <span>${escapeHtml(r.title || "Chiến dịch mời KOC")}</span>
              <span class="history-koc-badge">${totalKocStr} KOC</span>
            </div>
            <div class="history-card-meta">
              <span>🕒 ${timeStr}</span>
              ${r.staff ? `<span>👤 NV: ${escapeHtml(r.staff)}</span>` : ""}
              ${r.productsCount ? `<span>📦 ${r.productsCount} sản phẩm</span>` : ""}
              ${statusBadge}
            </div>
          </div>
        </div>

        <div class="history-card-stats-row">
          <span class="history-stat-pill success">✅ <b>${sentStr}</b> Thành công</span>
          <span class="history-stat-pill warning">⚠️ <b>${skippedStr}</b> Bị trùng / Bỏ qua</span>
          ${(r.failedCount || 0) > 0 ? `<span class="history-stat-pill danger">❌ <b>${failedStr}</b> Lỗi</span>` : ""}
          ${(r.waitingCount || 0) > 0 ? `<span class="history-stat-pill info">⏳ <b>${waitingStr}</b> Chờ reset 0h</span>` : ""}
        </div>

        <div class="history-card-actions">
          <button type="button" class="secondary-button-sm btn-export-history-run btn-excel-green" title="Xuất file Excel gồm Trang 1 (Danh sách KOC) và Trang 2 (Thống kê) của riêng đợt này để đối chiếu">
            📊 Xuất Excel (2 Trang)
          </button>
          <button type="button" class="secondary-button-sm btn-view-history-run" title="Mở xem lại chi tiết và tiến trình đợt mời này">
            👁️ Xem tiến trình
          </button>
          <button type="button" class="danger-button-sm btn-delete-history-run" title="Xóa đợt mời này khỏi lịch sử">
            🗑️ Xóa
          </button>
        </div>
      `;

      // Event listeners for card buttons
      const btnExport = card.querySelector(".btn-export-history-run");
      if (btnExport) {
        btnExport.addEventListener("click", async () => {
          try {
            btnExport.disabled = true;
            btnExport.textContent = "⏳ Đang xuất...";
            const res = await chrome.runtime.sendMessage({
              type: "KOCVIP_LOCAL_DB",
              payload: { op: "getExportableKocs", serverRunId: r.serverRunId },
            });
            let kocs = res?.data || [];
            if (!kocs.length) {
              // Tự động kéo danh sách KOC của đợt này từ Server Hub nếu trên máy mới chưa có
              try {
                const sUrl = `http://localhost:8080/api/internal/invitations-summary?shop_id=${encodeURIComponent(r.shopId || currentLoadedShopId || "")}&limit=0`;
                const sRes = await fetch(sUrl);
                if (sRes.ok) {
                  const sJson = await sRes.json();
                  const logs = sJson?.data?.recentLogs || [];
                  const matchedLogs = logs.filter(l => l.run_id === r.serverRunId);
                  if (matchedLogs.length > 0) {
                    kocs = matchedLogs.map(l => ({
                      creatorOecId: l.creator_oec_id,
                      handle: l.handle,
                      name: l.name,
                      status: l.status === "sent_success" ? "sent" : (l.status === "failed" ? "failed" : "skipped"),
                      reason: l.status === "sent_success" ? "Đã gửi lời mời thành công" : (l.conflict_detail || ""),
                      updatedAt: l.sent_at || l.created_at,
                    }));
                  }
                }
              } catch (_) {}
            }

            if (!kocs.length) {
              alert("Không tìm thấy dữ liệu KOC của đợt mời này!");
            } else {
              downloadKocsExcel(kocs, `kocvip_dot_moi_${r.serverRunId || 'export'}`);
            }
          } catch (err) {
            alert(`Lỗi khi xuất file: ${err.message}`);
          } finally {
            btnExport.disabled = false;
            btnExport.textContent = "📊 Xuất Excel (2 Trang)";
          }
        });
      }

      const btnView = card.querySelector(".btn-view-history-run");
      if (btnView) {
        btnView.addEventListener("click", () => {
          if (historyOverlay) historyOverlay.hidden = true;
          loadAndShowRun(r.serverRunId, null, true);
        });
      }

      const btnDelete = card.querySelector(".btn-delete-history-run");
      if (btnDelete) {
        btnDelete.addEventListener("click", async () => {
          const confirmed = await showCustomConfirmDialog({
            title: "XÓA LỊCH SỬ ĐỢT MỜI?",
            subtitle: `Bạn có chắc muốn xóa đợt mời "${r.title || r.serverRunId}" khỏi lịch sử máy không?`,
            icon: "🗑️",
            isDanger: true,
            confirmText: "Xóa đợt này",
            cancelText: "Hủy"
          });
          if (confirmed) {
            await chrome.runtime.sendMessage({
              type: "KOCVIP_LOCAL_DB",
              payload: { op: "deleteRun", serverRunId: r.serverRunId },
            });
            loadHistoryList(inputHistorySearch?.value || "");
          }
        });
      }

      historyListContainer.appendChild(card);
    });
  }

  const openHistoryDrawer = () => {
    if (historyOverlay) {
      historyOverlay.hidden = false;
      loadHistoryList(inputHistorySearch?.value || "");
    }
  };

  const closeHistoryDrawer = () => {
    if (historyOverlay) historyOverlay.hidden = true;
  };

  if (btnOpenHistory) btnOpenHistory.addEventListener("click", openHistoryDrawer);
  if (btnOpenHistoryFooter) btnOpenHistoryFooter.addEventListener("click", openHistoryDrawer);
  if (btnHistoryRefresh) btnHistoryRefresh.addEventListener("click", () => loadHistoryList(inputHistorySearch?.value || ""));
  if (btnHistorySyncServer) {
    btnHistorySyncServer.addEventListener("click", async () => {
      btnHistorySyncServer.disabled = true;
      const originalText = btnHistorySyncServer.innerHTML;
      btnHistorySyncServer.innerHTML = "⏳ Đang đồng bộ...";
      try {
        await loadHistoryList(inputHistorySearch?.value || "", true);
        const shopLabel = currentLoadedShopId ? `Shop ${currentLoadedShopId}` : "Shop hiện tại";
        if (statusQuickText) {
          statusQuickText.textContent = `☁️ Đã đồng bộ thành công toàn bộ lịch sử từ Server Hub (${shopLabel}).`;
        }
      } catch (err) {
        alert("Lỗi đồng bộ Server: " + err.message);
      } finally {
        btnHistorySyncServer.disabled = false;
        btnHistorySyncServer.innerHTML = originalText;
      }
    });
  }
  const btnOpenTapTspModal = document.getElementById("btnOpenTapTspModal");
  if (btnOpenTapTspModal) {
    btnOpenTapTspModal.addEventListener("click", () => {
      window.location.href = "tap-tsp.html";
    });
  }

  if (inputHistorySearch) {
    inputHistorySearch.addEventListener("input", (e) => {
      renderHistoryCards(e.target.value);
    });
  }

  if (btnExportAllHistoryExcel) {
    btnExportAllHistoryExcel.addEventListener("click", async () => {
      try {
        btnExportAllHistoryExcel.disabled = true;
        btnExportAllHistoryExcel.textContent = "⏳ Đang xuất...";
        const res = await chrome.runtime.sendMessage({
          type: "KOCVIP_LOCAL_DB",
          payload: { op: "getExportableKocs", shopId: currentLoadedShopId },
        });
        let kocs = res?.data || [];
        if (!kocs.length) {
          // Tự động kéo toàn bộ lịch sử KOC của Shop này từ Server Hub nếu trên máy mới chưa có
          try {
            const sUrl = `http://localhost:8080/api/internal/invitations-summary?shop_id=${encodeURIComponent(currentLoadedShopId || "")}&limit=0`;
            const sRes = await fetch(sUrl);
            if (sRes.ok) {
              const sJson = await sRes.json();
              const logs = sJson?.data?.recentLogs || [];
              if (logs.length > 0) {
                kocs = logs.map(l => ({
                  creatorOecId: l.creator_oec_id,
                  handle: l.handle,
                  name: l.name,
                  status: l.status === "sent_success" ? "sent" : (l.status === "failed" ? "failed" : "skipped"),
                  reason: l.status === "sent_success" ? "Đã gửi lời mời thành công (Server)" : (l.conflict_detail || ""),
                  updatedAt: l.sent_at || l.created_at,
                }));
              }
            }
          } catch (_) {}
        }

        if (!kocs.length) {
          alert("Chưa tìm thấy KOC nào trong lịch sử máy này.");
        } else {
          downloadKocsExcel(kocs, `kocvip_tat_ca_lich_su_koc_${currentLoadedShopId || 'all'}`);
        }
      } catch (err) {
        alert(`Lỗi khi xuất file: ${err.message}`);
      } finally {
        btnExportAllHistoryExcel.disabled = false;
        btnExportAllHistoryExcel.textContent = "📊 Xuất tất cả lịch sử";
      }
    });
  }

  // Tự động nạp số lượng lịch sử ban đầu
  loadHistoryList();

  async function clearCompletedKocInput(targetRunId, isFullyCompleted = false) {
    // 1. Chỉ khi đợt mời hoàn tất 100% (và có targetRunId hợp lệ) -> Mới reset sạch danh sách KOC về 0
    if (isFullyCompleted && targetRunId) {
      if (kocDrawerText) kocDrawerText.value = "";
      if (kocDrawerFileInput) kocDrawerFileInput.value = "";
      kocList = [];
      updateKocListFromText();
      saveSettings();
      return;
    }

    // 2. Khi đang chạy mà bị dở dang, bị lỗi, bị hủy hoặc reload F5:
    // TUYỆT ĐỐI KHÔNG XÓA TRẮNG!
    // CHỈ LOẠI BỎ KOC đã gửi thành công trên TikTok ("sent", "verified_clean").
    // GIỮ LẠI NGUYÊN VẸN các KOC chưa mời, KOC bị trùng (skipped) và KOC bị lỗi (failed)!
    if (!targetRunId) {
      // Không có runId -> Giữ nguyên toàn bộ kocList hiện tại
      return;
    }

    try {
      const res = await chrome.runtime.sendMessage({
        type: "KOCVIP_LOCAL_DB",
        payload: { op: "listChunks", serverRunId: targetRunId }
      });
      const chunks = res?.data || [];
      const successfulOecIds = new Set();
      const successfulHandles = new Set();

      for (const c of chunks) {
        for (const r of (c.recipients || [])) {
          // CHỈ lọc KOC đã gửi thành công thực tế
          if (["sent", "verified_clean"].includes(r.status)) {
            if (r.creatorOecId) successfulOecIds.add(String(r.creatorOecId).trim());
            if (r.handle) successfulHandles.add(String(r.handle).trim().toLowerCase().replace(/^@/, ""));
          }
        }
      }

      // Giữ lại KOC chưa được mời + KOC trùng (skipped) + KOC lỗi (failed)
      if (successfulOecIds.size > 0 || successfulHandles.size > 0) {
        kocList = kocList.filter(k => {
          const oec = String(k.creatorOecId || "").trim();
          const handle = String(k.handle || "").trim().toLowerCase().replace(/^@/, "");
          if (oec && successfulOecIds.has(oec)) return false;
          if (handle && successfulHandles.has(handle)) return false;
          return true;
        });

        const lines = kocList.map(k => k.handle ? (k.handle.startsWith("@") ? k.handle : `@${k.handle}`) : k.creatorOecId).filter(Boolean);
        if (kocDrawerText) kocDrawerText.value = lines.join("\n");
        updateKocListFromText();
        saveSettings();
      }
    } catch (e) {
      console.warn("clearCompletedKocInput error:", e);
    }
  }

  let lastReportedRunId = null;

  function showCompletionReportModal(runId, stats) {
    if (!runId) return;

    const modal = document.getElementById("completionReportModal");
    if (!modal) return;

    const cleanCount = stats.sent || 0;
    const skippedCount = (stats.skipped || 0) + (stats.waiting || 0);
    const failedCount = stats.failed || 0;
    const totalCount = stats.total || (cleanCount + skippedCount + failedCount);

    // Nếu modal đang hiển thị cho cùng runId, chỉ cập nhật nhẹ số liệu, tuyệt đối không re-render DOM hay re-trigger animation
    if (lastReportedRunId === runId && !modal.hidden && modal.style.display === "flex") {
      const reportSent = document.getElementById("reportSent");
      const reportSkipped = document.getElementById("reportSkipped");
      const reportFailed = document.getElementById("reportFailed");
      if (reportSent) reportSent.textContent = formatNumberVN(cleanCount);
      if (reportSkipped) reportSkipped.textContent = formatNumberVN(skippedCount);
      if (reportFailed) reportFailed.textContent = formatNumberVN(failedCount);
      return;
    }

    lastReportedRunId = runId;

    const isDryRun = Boolean(runId.startsWith("check_") || runId.startsWith("dry_run_") || stats?.dryRunOnly || stats?.isDryRun);

    const backdrop = document.getElementById("completionReportBackdrop");
    const closeBtn = document.getElementById("completionReportCloseBtn");
    const reportIconBadge = document.getElementById("reportIconBadge");
    const reportTitle = document.getElementById("reportTitle");
    const reportSubtitle = document.getElementById("reportSubtitle");
    const reportHeader = document.getElementById("reportHeader");

    const reportSentLabel = document.getElementById("reportSentLabel");
    const reportSent = document.getElementById("reportSent");
    const reportSkippedLabel = document.getElementById("reportSkippedLabel");
    const reportSkipped = document.getElementById("reportSkipped");
    const reportFailedLabel = document.getElementById("reportFailedLabel");
    const reportFailed = document.getElementById("reportFailed");
    const reportFailedBox = document.getElementById("reportFailedBox");
    const reportTime = document.getElementById("reportTime");
    const reportCampInfo = document.getElementById("reportCampInfo");
    const footer = document.getElementById("completionReportFooter");

    if (reportSent) reportSent.textContent = formatNumberVN(cleanCount);
    if (reportSkipped) reportSkipped.textContent = formatNumberVN(skippedCount);
    if (reportFailed) reportFailed.textContent = formatNumberVN(failedCount);
    if (reportTime) {
      const ms = stats.elapsedMs || 0;
      reportTime.textContent = formatStopwatch(ms);
    }

    function closeModal() {
      modal.hidden = true;
      modal.setAttribute("hidden", "");
      modal.style.display = "none";
      lastReportedRunId = null;
    }

    if (closeBtn) closeBtn.onclick = closeModal;
    if (backdrop) backdrop.onclick = closeModal;

    if (isDryRun) {
      // ===== GIAO DIỆN BÁO CÁO KIỂM TRÙNG (PRE-FILTER) =====
      if (reportIconBadge) {
        reportIconBadge.textContent = "🔍";
        reportIconBadge.style.background = "rgba(59,130,246,0.2)";
        reportIconBadge.style.borderColor = "#3B82F6";
      }
      if (reportTitle) {
        reportTitle.textContent = "KẾT QUẢ KIỂM TRÙNG KOC";
        reportTitle.style.color = "#3B82F6";
      }
      if (reportSubtitle) {
        reportSubtitle.textContent = `Đã kiểm tra xong ${formatNumberVN(totalCount)} KOC trên TikTok (chế độ xem trước, không tạo nhóm)`;
      }
      if (reportSentLabel) {
        reportSentLabel.textContent = "🟢 KOC SẠCH (HỢP LỆ)";
      }
      if (reportSkippedLabel) {
        reportSkippedLabel.textContent = "🟠 KOC TRÙNG (CÓ LỜI MỜI)";
      }
      if (reportFailedBox) {
        reportFailedBox.hidden = true;
      }

      if (reportCampInfo) {
        if (skippedCount > 0) {
          reportCampInfo.innerHTML = `⚠️ Phát hiện <b>${formatNumberVN(skippedCount)} KOC bị trùng</b> (đang có lời mời hiệu lực tại shop). Bạn có thể bấm nút dưới để loại bỏ KOC trùng hoặc gửi ngay cho KOC sạch.`;
        } else {
          reportCampInfo.innerHTML = `✨ Tuyệt vời! Toàn bộ <b>${formatNumberVN(totalCount)} KOC đều sạch</b> (chưa vướng lời mời) và sẵn sàng nhận lời mời mới.`;
        }
      }

      // Xây dựng các nút hành động cho Kiểm trùng
      if (footer) {
        footer.innerHTML = `
          <button type="button" id="btnReportRemoveDuplicates" class="secondary-button-sm" style="padding: 7px 14px; font-size: 12px; font-weight: 600; background: rgba(245,158,11,0.15); color: #F59E0B; border: 1px solid #F59E0B;">
            🧹 Loại bỏ KOC trùng (${formatNumberVN(skippedCount)})
          </button>
          <button type="button" id="btnReportSendClean" class="danger-button solid" style="padding: 7px 16px; font-size: 12px; font-weight: 600;">
            🚀 Gửi thật ngay (${formatNumberVN(cleanCount)} KOC sạch)
          </button>
          <button type="button" id="btnReportKeepAll" class="secondary-button ghost" style="padding: 7px 14px; font-size: 12px;">
            ✕ Giữ nguyên & Đóng
          </button>
        `;

        const btnRemoveDuplicates = document.getElementById("btnReportRemoveDuplicates");
        const btnSendClean = document.getElementById("btnReportSendClean");
        const btnKeepAll = document.getElementById("btnReportKeepAll");

        // Tự động lưu bộ nhớ đệm Cache KOC sạch sau khi kiểm trùng thành công
        (async () => {
          try {
            const res = await chrome.runtime.sendMessage({
              type: "KOCVIP_LOCAL_DB",
              payload: { op: "listChunks", serverRunId: runId },
            });
            const chunks = res?.data || [];
            const cleanList = [];
            const seen = new Set();
            for (const c of chunks) {
              for (const r of (c.recipients || [])) {
                if (r.status === "verified_clean" || r.status === "sent") {
                  const key = String(r.creatorOecId || r.handle || "").trim().toLowerCase();
                  if (key && !seen.has(key)) {
                    seen.add(key);
                    cleanList.push({
                      handle: r.handle || "",
                      creatorOecId: r.creatorOecId || "",
                      nickName: r.nickName || "",
                      status: "local_pending",
                    });
                  }
                }
              }
            }
            if (cleanList.length > 0) {
              lastCleanCheckCache = {
                runId,
                cleanRecipients: cleanList,
                totalScanned: totalCount,
                skippedCount,
                timestamp: Date.now(),
              };
              if (chrome?.storage?.local) {
                chrome.storage.local.set({ kocvip_last_clean_cache: lastCleanCheckCache }).catch(() => {});
              }
            }
          } catch (_e) {}
        })();

        // Hàm lọc bỏ KOC trùng từ dữ liệu đã kiểm tra
        async function applyFilterRemoveDuplicates() {
          try {
            const res = await chrome.runtime.sendMessage({
              type: "KOCVIP_LOCAL_DB",
              payload: { op: "listChunks", serverRunId: runId },
            });
            const chunks = res?.data || [];
            const conflictOecIds = new Set();
            const conflictHandles = new Set();

            for (const c of chunks) {
              for (const r of (c.recipients || [])) {
                if (r.status === "skipped") {
                  if (r.creatorOecId) conflictOecIds.add(String(r.creatorOecId).trim());
                  if (r.handle) conflictHandles.add(String(r.handle).trim().toLowerCase().replace(/^@/, ""));
                }
              }
            }

            const cleanKocs = kocList.filter(k => {
              const oec = String(k.creatorOecId || "").trim();
              const handle = String(k.handle || "").trim().toLowerCase().replace(/^@/, "");
              if (oec && conflictOecIds.has(oec)) return false;
              if (handle && conflictHandles.has(handle)) return false;
              return true;
            });

            kocList = cleanKocs;
            const lines = kocList.map(k => {
              if (k.handle) return k.handle.startsWith("@") ? k.handle : `@${k.handle}`;
              return k.creatorOecId;
            });
            if (kocDrawerText) kocDrawerText.value = lines.join("\n");
            updateKocListFromText();
            saveSettings();
            return cleanKocs;
          } catch (e) {
            console.error("applyFilterRemoveDuplicates error:", e);
            return kocList;
          }
        }

        if (btnRemoveDuplicates) {
          btnRemoveDuplicates.onclick = async () => {
            btnRemoveDuplicates.disabled = true;
            btnRemoveDuplicates.textContent = "⏳ Đang lọc...";
            const clean = await applyFilterRemoveDuplicates();
            closeModal();
            alert(`🧹 Đã loại bỏ ${skippedCount} KOC trùng!\n\nDanh sách hiện còn ${clean.length} KOC sạch đã sẵn sàng.`);
          };
        }

        if (btnSendClean) {
          btnSendClean.onclick = async () => {
            const origText = btnSendClean.textContent;
            btnSendClean.disabled = true;
            btnSendClean.textContent = "⏳ Đang kiểm tra...";
            try {
              const started = await startSendRealForCleanKocs(runId);
              if (started) {
                closeModal();
              } else {
                btnSendClean.disabled = false;
                btnSendClean.textContent = origText;
              }
            } catch (err) {
              btnSendClean.disabled = false;
              btnSendClean.textContent = origText;
            }
          };
        }

        if (btnKeepAll) {
          btnKeepAll.onclick = closeModal;
        }
      }

    } else {
      // ===== GIAO DIỆN BÁO CÁO GỬI THẬT (COMPLETED RUN) =====
      if (reportIconBadge) {
        reportIconBadge.textContent = "🎉";
        reportIconBadge.style.background = "rgba(16,185,129,0.2)";
        reportIconBadge.style.borderColor = "#10B981";
      }
      if (reportTitle) {
        reportTitle.textContent = "ĐÃ HOÀN TẤT ĐỢT MỜI KOC!";
        reportTitle.style.color = "#10B981";
      }
      if (reportSubtitle) {
        reportSubtitle.textContent = "Toàn bộ KOC trong danh sách đã được xử lý xong";
      }
      if (reportSentLabel) {
        reportSentLabel.textContent = "✅ THÀNH CÔNG";
      }
      if (reportSkippedLabel) {
        reportSkippedLabel.textContent = "⏭️ BỎ QUA / TRÙNG";
      }
      if (reportFailedBox) {
        reportFailedBox.hidden = false;
      }
      if (reportCampInfo) {
        reportCampInfo.innerHTML = `Đợt mời: <b>${escapeHtml(stats.title || "KOC VIP")}</b> • Tổng xử lý: <b>${formatNumberVN(totalCount)} KOC</b>`;
      }

      // TỰ ĐỘNG ĐỒNG BỘ TOÀN DIỆN VỀ SERVER HUB (nhatminh.ecom: http://localhost:8080)
      (async () => {
        try {
          const runRes = await chrome.runtime.sendMessage({
            type: "KOCVIP_LOCAL_DB",
            payload: { op: "getRun", serverRunId: runId },
          });
          const targetRun = runRes?.data;
          const chunkRes = await chrome.runtime.sendMessage({
            type: "KOCVIP_LOCAL_DB",
            payload: { op: "listChunks", serverRunId: runId },
          });
          const allChunks = chunkRes?.data || [];
          const effectiveShopId = targetRun?.shopId || state?.shopId || "";
          const effectiveShopName = state?.shopName || targetRun?.draft?.shopName || "Hannah-Seyo Việt Nam";
          
          const rawDraftProducts = targetRun?.draft?.products || [];
          const productIds = rawDraftProducts.map(p => String(p.id || p.productId || "")).filter(Boolean);
          const formattedProducts = rawDraftProducts.map(p => ({
            productId: String(p.id || p.productId || ""),
            title: p.title || p.name || "",
            imageUrl: p.imageUrl || p.cover || p.image || "",
            price: p.price || 0,
            regularCommission: Number(p.commissionRate || p.regularCommission || targetRun?.draft?.commission || 10),
            adsCommission: Number(p.adsCommission || targetRun?.draft?.adsCommission || 0),
          })).filter(p => p.productId);

          const groupIds = Array.from(new Set(allChunks.map(c => c.groupId).filter(Boolean)));
          const validDays = Number(targetRun?.draft?.validDays || 14);
          const validUntil = targetRun?.draft?.validUntil || new Date(Date.now() + validDays * 24 * 60 * 60 * 1000).toISOString();
          const regularRate = Number(targetRun?.draft?.commission || formattedProducts[0]?.regularCommission || 12);
          const adsRate = Number(targetRun?.draft?.adsCommission || formattedProducts[0]?.adsCommission || 4);

          const invitationGroups = allChunks.map((c, idx) => ({
            group_index: idx + 1,
            group_name: c.groupName || `Nhóm ${idx + 1}`,
            tiktok_group_id: c.groupId || "",
            koc_count: (c.recipients || []).filter(r => r.status === "sent").length,
          }));

          const productsPayload = formattedProducts.map(p => ({
            product_id: p.productId,
            title: p.title,
            regular_rate: p.regularCommission,
            ads_rate: p.adsCommission,
            price: p.price,
            image_url: p.imageUrl,
          }));

          const syncItems = [];
          allChunks.forEach((c, idx) => {
            const groupIdx = idx + 1;
            const chunkGroupId = c.groupId || "";
            (c.recipients || []).forEach(r => {
              if (!r.creatorOecId || (r.status !== "sent" && r.status !== "skipped" && r.status !== "failed")) return;
              const cid = String(r.creatorOecId).trim();
              let st = "failed";
              if (r.status === "sent") st = "sent_success";
              else if (r.status === "skipped") st = "conflict_skipped";

              syncItems.push({
                creator_oec_id: cid,
                handle: r.handle || "",
                name: r.name || r.nickname || "",
                product_ids: productIds,
                group_index: groupIdx,
                group_id: chunkGroupId || undefined,
                status: st,
                expires_at: validUntil,
                conflict_detail: (r.oldGroupName || r.conflictDetail?.old_group_name || st === "conflict_skipped") ? {
                  old_group_name: r.oldGroupName || r.conflictDetail?.old_group_name || "Nhóm cũ đang hiệu lực",
                  expires_at: r.conflictDetail?.expires_at || undefined,
                  reason: r.reason || r.error || "Đang có lời mời hiệu lực",
                } : undefined,
                chat_status: r.chat_status || (r.shareStatus === "sent" ? "sent" : (r.shareStatus === "failed" ? "failed" : undefined)),
              });
            });
          });

          if (effectiveShopId && syncItems.length > 0) {
            const sentSuccessCount = syncItems.filter(it => it.status === "sent_success").length;
            const conflictCount = syncItems.filter(it => it.status === "conflict_skipped").length;
            const failedCount = syncItems.filter(it => it.status === "failed").length;

            let dailyQuota = null;
            try {
              dailyQuota = await getDailyQuota();
            } catch {}

            const activeProductsCache = Array.isArray(rawProducts) && rawProducts.length > 0
              ? rawProducts.map(p => ({
                  productId: String(p.productId || ""),
                  title: p.title || "",
                  imageUrl: p.imageUrl || "",
                  price: p.price || 0,
                  regularCommission: Number(p.commissionRate || 10),
                  adsCommission: 0,
                })).filter(p => p.productId)
              : formattedProducts;

            if (typeof chrome !== "undefined" && chrome?.runtime?.sendMessage) {
              chrome.runtime.sendMessage({
                type: "KOCVIP_PROXY_BACKEND_SERVER",
                payload: {
                  endpoint: "/api/v1/invitations/sync-run",
                  body: {
                    shop_id: effectiveShopId,
                    shop_name: effectiveShopName,
                    run_id: runId,
                    campaign_title: targetRun?.draft?.title || "Lời mời KOC VIP",
                    valid_until: validUntil,
                    valid_days: validDays,
                    commission: {
                      regular_rate: regularRate,
                      ads_rate: adsRate,
                    },
                    products: productsPayload,
                    invitation_groups: invitationGroups,
                    tiktok_group_ids: groupIds,
                    summary: {
                      total: syncItems.length,
                      clean: sentSuccessCount,
                      conflicted_t1: conflictCount,
                      sent_success: sentSuccessCount,
                      failed: failedCount,
                      chat_sent: syncItems.filter(it => it.chat_status === "sent").length,
                    },
                    sent_at: {
                      started_at: targetRun?.startedAt ? new Date(targetRun.startedAt).toISOString() : new Date().toISOString(),
                      finished_at: new Date().toISOString(),
                    },
                    quota_koc_limit: 10000,
                    quota_group_limit: 200,
                    groups_sent_today: dailyQuota?.sentGroupCount,
                    active_products: activeProductsCache,
                    items: syncItems,
                  },
                  timeoutMs: 5000,
                },
              }, (res) => {
                if (chrome.runtime?.lastError) return;
                if (res?.ok && res?.data?.success) {
                  if (reportCampInfo) {
                    reportCampInfo.innerHTML += `<div style="margin-top:6px; font-size:11px; color:#10B981; font-weight:600;">☁️ Đã đồng bộ ${syncItems.length} KOC lên Server Hub (Hôm nay: ${res.data.shop_quota?.sent_today || syncItems.length}/10.000 lượt)</div>`;
                  }
                }
              });
            }
          }
        } catch (errSync) {
          // Bỏ qua lỗi ngầm khi server chưa bật, tránh cờ cảnh báo trong chrome://extensions
        }
      })();

      // Khi đợt mời thật đã hoàn tất 100%: Tự động reset danh sách KOC về 0 để sẵn sàng cho lượt mới
      clearCompletedKocInput(runId, true);

      if (footer) {
        footer.innerHTML = `
          <button type="button" id="btnReportExportExcel" class="secondary-button-sm" style="padding: 6px 14px; font-size: 12px; background: rgba(16,185,129,0.15); color: #10B981; border: 1px solid #10B981;">📊 Xuất Excel</button>
          <button type="button" id="btnReportCopyKoc" class="secondary-button-sm" style="padding: 6px 14px; font-size: 12px;">📋 Copy KOC</button>
          <button type="button" id="btnReportClose" class="primary-button-sm" style="padding: 7px 20px; font-size: 13px; font-weight: 700; background: linear-gradient(135deg, #10B981, #059669); color: #fff; border: none; border-radius: 8px; cursor: pointer;">✓ Xong & Mời đợt mới</button>
        `;

        const btnExport = document.getElementById("btnReportExportExcel");
        const btnCopy = document.getElementById("btnReportCopyKoc");
        const btnClose = document.getElementById("btnReportClose");

        if (btnClose) {
          btnClose.onclick = async () => {
            await clearCompletedKocInput(runId, true);
            closeModal();
            closeExecutionPanel(true);
          };
        }

        if (btnExport) {
          btnExport.onclick = async () => {
            btnExport.disabled = true;
            btnExport.textContent = "⏳ Đang xuất...";
            try {
              const res = await chrome.runtime.sendMessage({
                type: "KOCVIP_LOCAL_DB",
                payload: { op: "listChunks", serverRunId: runId },
              });
              const chunks = res?.data || [];
              const kocs = [];
              for (const c of chunks) {
                for (const r of (c.recipients || [])) {
                  kocs.push({
                    handle: r.handle || "",
                    nickName: r.nickName || "",
                    creatorOecId: r.creatorOecId || "",
                    status: r.status || "",
                    reason: r.reason || "",
                    invitationId: c.invitationId || "",
                    groupName: c.groupName || ""
                  });
                }
              }
              if (kocs.length > 0) {
                downloadKocsExcel(kocs, `kocvip_bao_cao_dot_moi_${runId}`);
              } else {
                alert("Không tìm thấy dữ liệu KOC để xuất Excel.");
              }
            } catch (err) {
              alert("Lỗi xuất Excel: " + err.message);
            } finally {
              btnExport.disabled = false;
              btnExport.textContent = "📊 Xuất Excel";
            }
          };
        }

        if (btnCopy) {
          btnCopy.onclick = async () => {
            btnCopy.disabled = true;
            try {
              const res = await chrome.runtime.sendMessage({
                type: "KOCVIP_LOCAL_DB",
                payload: { op: "listChunks", serverRunId: runId },
              });
              const chunks = res?.data || [];
              const lines = [];
              for (const c of chunks) {
                for (const r of (c.recipients || [])) {
                  const h = r.handle ? (r.handle.startsWith("@") ? r.handle : `@${r.handle}`) : (r.creatorOecId || "");
                  if (h) lines.push(h);
                }
              }
              if (lines.length > 0) {
                const text = lines.join("\n");
                if (navigator.clipboard && window.isSecureContext) {
                  await navigator.clipboard.writeText(text);
                } else {
                  const ta = document.createElement("textarea");
                  ta.value = text;
                  ta.style.position = "fixed";
                  ta.style.opacity = "0";
                  document.body.appendChild(ta);
                  ta.focus();
                  ta.select();
                  document.execCommand("copy");
                  document.body.removeChild(ta);
                }
                btnCopy.textContent = "✅ Đã copy!";
                setTimeout(() => { btnCopy.textContent = "📋 Copy KOC"; }, 2000);
              } else {
                alert("Không tìm thấy KOC để copy.");
              }
            } catch (err) {
              alert("Lỗi copy: " + err.message);
            } finally {
              btnCopy.disabled = false;
            }
          };
        }
      }
    }

    modal.hidden = false;
    modal.removeAttribute("hidden");
    modal.style.display = "flex";
  }

  // =========================================================================
  // BẢNG DANH SÁCH CHI TIẾT KOC GIÓNG THẲNG DƯỚI 2 NÚT (THÀNH CÔNG vs LỖI/TRÙNG)
  // =========================================================================
  function renderLiveStructuredColumns(chunks, isDryRun, total, sent, skipped, failed, isDone, waiting = 0) {
    if (!execLogSuccessCol || !execLogFailCol) return;
    if (!Array.isArray(chunks)) chunks = [];

    const { groupsEl, logsEl } = getSuccessSubContainers();
    if (groupsEl) {
      groupsEl.innerHTML = "";
      groupsEl.style.display = "none";
    }
    execLogFailCol.innerHTML = "";

    function formatShortViError(raw) {
      if (!raw) return "Thất bại";
      const s = String(raw).trim();
      if (/50001702|unavailable creator or product/i.test(s)) {
        return "KOC hoặc sản phẩm không khả dụng";
      }
      if (/16024016|linked with a shop account/i.test(s)) {
        return "KOC liên kết Shop khác";
      }
      if (/16024035|16024034|reach the upper limit|quota/i.test(s)) {
        return "Chạm trần tạo nhóm ngày của TikTok";
      }
      if (/98001004|invalid param|verify your input/i.test(s)) {
        return "KOC chặn lời mời / giới hạn tiếp thị";
      }
      if (/16024002|duplicate|already exist/i.test(s)) {
        return "Trùng tên nhóm lời mời";
      }
      return s.replace(/^HTTP\s+\d+,\s*Code\s+\d+:\s*/i, "").replace(/^Bị lỗi \(do\s*/i, "").replace(/\)$/, "");
    }

    let chunkIdx = 0;
    let cumulativeSent = 0;
    let totalFailsAndSkips = 0;

    for (const c of chunks) {
      chunkIdx++;
      const recipients = c.recipients || [];
      const chunkGroupName = c.groupName || `Nhóm_${String(chunkIdx).padStart(3, "0")}`;
      const cTime = c.updatedAt ? new Date(c.updatedAt).toLocaleTimeString("vi-VN") : (c.finishedAt ? new Date(c.finishedAt).toLocaleTimeString("vi-VN") : "--:--:--");

      const successRecipients = recipients.filter(r => r.status === "sent" || r.status === "verified_clean");
      const skippedRecipients = recipients.filter(r => r.status === "skipped");
      const failedRecipients = recipients.filter(r => r.status === "failed");
      const waitingRecipients = recipients.filter(r => r.status === "waiting_daily_reset");

      cumulativeSent += successRecipients.length;

      // CỘT PHẢI (GIÓNG THẲNG DƯỚI NÚT ĐỎ): KOC BỊ BỎ QUA / TRÙNG
      for (const r of skippedRecipients) {
        totalFailsAndSkips++;
        const rawName = String(r.handle || r.nickName || r.creatorOecId || "KOC").trim();
        const cleanName = rawName.replace(/^@+/, "");
        const failItem = document.createElement("div");
        failItem.className = "log-fail-item skipped";
        failItem.innerHTML = `<b>${escapeHtml(cleanName)}</b> - ${escapeHtml(formatShortViError(r.reason || "Bị trùng lời mời"))}`;
        execLogFailCol.appendChild(failItem);
      }

      // CỘT PHẢI (GIÓNG THẲNG DƯỚI NÚT ĐỎ): KOC BỊ LỖI
      for (const r of failedRecipients) {
        totalFailsAndSkips++;
        const rawName = String(r.handle || r.nickName || r.creatorOecId || "KOC").trim();
        const cleanName = rawName.replace(/^@+/, "");
        const failItem = document.createElement("div");
        failItem.className = "log-fail-item";
        failItem.innerHTML = `<b>${escapeHtml(cleanName)}</b> - ${escapeHtml(formatShortViError(r.reason || "Thất bại"))}`;
        execLogFailCol.appendChild(failItem);
      }

      // CỘT PHẢI (GIÓNG THẲNG DƯỚI NÚT ĐỎ): KOC BỊ CHẠM HẠN MỨC NGÀY 10.000 KOC
      for (const r of waitingRecipients) {
        totalFailsAndSkips++;
        const rawName = String(r.handle || r.nickName || r.creatorOecId || "KOC").trim();
        const cleanName = rawName.replace(/^@+/, "");
        const failItem = document.createElement("div");
        failItem.className = "log-fail-item waiting-limit";
        failItem.innerHTML = `<b>${escapeHtml(cleanName)}</b> - ${escapeHtml(formatShortViError(r.reason || "Lỗi tạo nhóm từ TikTok"))}`;
        execLogFailCol.appendChild(failItem);
      }
    }

    // XỬ LÝ CỘT PHẢI (TRÙNG & LỖI)
    const effectiveFailsAndSkips = totalFailsAndSkips > 0 ? totalFailsAndSkips : ((skipped || 0) + (failed || 0) + (waiting || 0));
    if (effectiveFailsAndSkips === 0) {
      const emptyDiv = document.createElement("div");
      emptyDiv.className = "log-line-empty-success";
      emptyDiv.textContent = "🎉 Đợt mời này không có KOC nào bị trùng hoặc lỗi (0 trùng · 0 lỗi)";
      execLogFailCol.appendChild(emptyDiv);
    } else if (totalFailsAndSkips === 0 && ((skipped || 0) > 0 || (waiting || 0) > 0)) {
      const scanNotice = document.createElement("div");
      scanNotice.className = "log-fail-item skipped";
      scanNotice.innerHTML = `<b style="color:#F59E0B;">⚠️ [BỎ QUA / TRÙNG]</b> Phát hiện <b>${formatNumberVN((skipped || 0) + (waiting || 0))} KOC</b> bị trùng lời mời hoặc chạm hạn mức ngày (Tự động loại trừ).`;
      execLogFailCol.appendChild(scanNotice);
    }

    if (execFailCountBadge) {
      execFailCountBadge.textContent = `${formatNumberVN(effectiveFailsAndSkips)} KOC`;
    }

    if (isDone && logsEl && total > 0 && cumulativeSent > 0) {
      if (!logsEl.textContent.includes("[Hoàn tất] Hoàn thành đợt mời")) {
        const finishDiv = document.createElement("div");
        finishDiv.className = "log-line";
        finishDiv.style.fontWeight = "700";
        finishDiv.style.color = "#10B981";
        finishDiv.innerHTML = `<b style="color:#10B981;">[Hoàn tất]</b> Hoàn thành đợt mời: ${formatNumberVN(sent)}/${formatNumberVN(total)} KOC thành công • ${formatNumberVN((skipped || 0) + (waiting || 0))} bỏ qua • ${formatNumberVN(failed)} lỗi.`;
        logsEl.appendChild(finishDiv);
      }
    }
  }

  // Khôi phục và hiển thị đợt mời (đang chạy hoặc đã xong) lên giao diện chính
  async function loadAndShowRun(runId, snapshot, isHistoryView = false) {
    if (!runId) return;
    currentRunId = runId;
    executionPanel.hidden = false;
    executionPanel.removeAttribute("hidden");
    executionPanel.style.display = "flex";
    btnExecClose.hidden = false;

    // Nếu có snapshot nhanh từ minibar (hoặc từ message), hiển thị ngay lập tức
    if (snapshot) {
      if (snapshot.sent != null) mSent.textContent = formatNumberVN(snapshot.sent);
      const snapWait = Number(snapshot.waiting || 0);
      const snapSkip = (Number(snapshot.skipped || 0)) + snapWait;
      if (snapshot.skipped != null || snapWait > 0) mSkipped.textContent = formatNumberVN(snapSkip);
      if (snapshot.failed != null) mFailed.textContent = formatNumberVN(snapshot.failed);
      if (snapshot.waiting != null && mReset) mReset.textContent = formatNumberVN(snapshot.waiting);
      const snapFails = (Number(snapshot.skipped || 0)) + (Number(snapshot.failed || 0)) + snapWait;
      if (execSuccessCountBadge && snapshot.sent != null) execSuccessCountBadge.textContent = `${formatNumberVN(snapshot.sent)} KOC`;
      if (execFailCountBadge && snapFails > 0) execFailCountBadge.textContent = `${formatNumberVN(snapFails)} KOC`;
      const total = snapshot.totalRecipients || snapshot.total || 0;
      const processed = snapshot.processed || ((Number(snapshot.sent || 0)) + snapFails);
      const pct = total > 0 ? Math.round((processed / total) * 100) : 0;
      execProgressBar.style.width = `${pct}%`;
      execProgressPercent.textContent = `${pct}%`;
      const isDone = snapshot.status === "completed" || snapshot.status === "cancelled" || snapshot.status === "failed" || (total > 0 && processed >= total && processed > 0);
      updateEtaDisplay(total, processed, [], isDone);

      if (snapshot.status === "cancelled") {
        execProgressStatus.textContent = `Đã hủy bỏ (${formatNumberVN(processed)}/${formatNumberVN(total)})`;
      } else if (snapshot.status === "failed") {
        execProgressStatus.textContent = `Thất bại (${formatNumberVN(processed)}/${formatNumberVN(total)})`;
      } else if (snapshot.status === "waiting_captcha") {
        execProgressStatus.textContent = "⚠️ Đang chờ bạn giải Captcha trên màn hình...";
      } else if (isDone) {
        execProgressStatus.textContent = `Đã hoàn tất (${formatNumberVN(processed)}/${formatNumberVN(total)})`;
      } else if (processed === 0) {
        execProgressStatus.textContent = `Đang khởi tạo đợt mời (0/${formatNumberVN(total)})`;
      } else {
        execProgressStatus.textContent = `Đang xử lý (${formatNumberVN(processed)}/${formatNumberVN(total)})`;
      }
      if (isDone) {
        btnExecPause.hidden = true;
        btnExecResume.hidden = true;
        btnExecStop.hidden = true;
        btnExecClose.hidden = false;
        btnExecClose.textContent = "✕ Đóng bảng";
        stopStopwatch();
      } else {
        btnExecStop.hidden = false;
      }
    }

    try {
      const [runRes, chunkRes] = await Promise.all([
        chrome.runtime.sendMessage({ type: "KOCVIP_LOCAL_DB", payload: { op: "getRun", serverRunId: runId } }),
        chrome.runtime.sendMessage({ type: "KOCVIP_LOCAL_DB", payload: { op: "listChunks", serverRunId: runId } }),
      ]);

      const run = runRes?.data;
      const chunks = chunkRes?.data || [];

      if (!run && (!chunks || chunks.length === 0)) {
        appendExecLog("Không tìm thấy đợt mời hoặc đợt mời đã kết thúc.");
        btnExecPause.hidden = true;
        btnExecResume.hidden = true;
        btnExecStop.hidden = true;
        btnExecClose.hidden = false;
        btnExecClose.textContent = "← Quay lại thiết lập";
        execProgressStatus.textContent = "Không tìm thấy dữ liệu đợt mời";
        stopStopwatch();
        setTimeout(() => {
          closeExecutionPanel(false);
        }, 1200);
        return;
      }

      if (run) {
        runStartedAt = run.startedAt ? new Date(run.startedAt).getTime() : (run.createdAt ? new Date(run.createdAt).getTime() : Date.now());
        const isCompleted = run.status === "completed" || run.status === "cancelled";
        if (isCompleted) {
          stopStopwatch();
          if (run.finishedAt && run.startedAt) {
            const diff = new Date(run.finishedAt).getTime() - new Date(run.startedAt).getTime();
            if (execStopwatchBadge) execStopwatchBadge.textContent = `⏱️ ${formatStopwatch(diff)}`;
          }
          btnExecPause.hidden = true;
          btnExecResume.hidden = true;
          btnExecStop.hidden = true;
          btnExecClose.hidden = false;
          btnExecClose.textContent = "✕ Đóng bảng";
        } else if (run.status === "waiting_captcha") {
          btnExecPause.hidden = true;
          btnExecResume.hidden = true;
          btnExecStop.hidden = false;
          btnExecClose.hidden = false;
          stopStopwatch();
          execProgressStatus.textContent = "⚠️ Đang chờ bạn giải Captcha trên màn hình...";
        } else if (run.status === "paused" || run.status === "failed") {
          btnExecPause.hidden = true;
          btnExecResume.hidden = false;
          btnExecStop.hidden = false;
          btnExecClose.hidden = false;
          stopStopwatch();
          if (run.status === "failed") {
            execProgressStatus.textContent = `⚠️ Đợt mời tạm dừng do lỗi: ${run.error || "Gặp sự cố kết nối"}. Bấm 'Tiếp tục' để mời tiếp.`;
          }
        } else {
          btnExecPause.hidden = false;
          btnExecResume.hidden = true;
          btnExecStop.hidden = false;
          btnExecClose.hidden = false;
          startStopwatch(runStartedAt);
        }
      }

      if (chunks.length > 0) {
        let sent = 0, skipped = 0, failed = 0, waiting = 0, total = 0;
        const reasonCounts = {};
        for (const c of chunks) {
          for (const r of (c.recipients || [])) {
            total += 1;
            if (r.status === "sent" || r.status === "verified_clean") sent += 1;
            else if (r.status === "skipped") {
              skipped += 1;
              const friendly = translateTikTokReason(r.reason);
              if (friendly) reasonCounts[friendly] = (reasonCounts[friendly] || 0) + 1;
            } else if (r.status === "failed") {
              failed += 1;
              const friendly = translateTikTokReason(r.reason);
              if (friendly) reasonCounts[friendly] = (reasonCounts[friendly] || 0) + 1;
            } else if (r.status === "waiting_daily_reset") {
              waiting += 1;
              const friendly = translateTikTokReason(r.reason);
              if (friendly) reasonCounts[friendly] = (reasonCounts[friendly] || 0) + 1;
            }
          }
        }

        const totalFailures = failed + skipped + waiting;
        const totalProcessed = sent + totalFailures;
        const isDryRunActive = Boolean(runId?.startsWith("check_") || runId?.startsWith("dry_run_") || run?.dryRunOnly);
        if (mSentLabel) mSentLabel.textContent = isDryRunActive ? "KOC Sạch" : "Thành công";
        mSent.textContent = formatNumberVN(sent);
        mSkipped.textContent = formatNumberVN(skipped + waiting);
        mFailed.textContent = formatNumberVN(failed);
        if (mReset) mReset.textContent = formatNumberVN(waiting);
        if (execSuccessCountBadge) execSuccessCountBadge.textContent = `${formatNumberVN(sent)} KOC`;
        if (execFailCountBadge) execFailCountBadge.textContent = `${formatNumberVN(totalFailures)} KOC`;
        const processed = totalProcessed;
        const pct = total > 0 ? Math.round((processed / total) * 100) : 0;
        execProgressBar.style.width = `${pct}%`;
        execProgressPercent.textContent = `${pct}%`;
        const isDone = run?.status === "completed" || run?.status === "cancelled" || run?.status === "failed" || (total > 0 && processed >= total && processed > 0);
        updateEtaDisplay(total, processed, chunks, isDone);
        if (run?.status === "cancelled") {
          execProgressStatus.textContent = `Đã hủy bỏ (${formatNumberVN(processed)}/${formatNumberVN(total)})`;
        } else if (run?.status === "failed") {
          execProgressStatus.textContent = `Thất bại (${formatNumberVN(processed)}/${formatNumberVN(total)})`;
        } else if (run?.status === "waiting_captcha") {
          execProgressStatus.textContent = "⚠️ Đang chờ bạn giải Captcha trên màn hình...";
        } else if (isDone) {
          execProgressStatus.textContent = `Đã hoàn tất (${formatNumberVN(processed)}/${formatNumberVN(total)})`;
        } else if (processed === 0) {
          execProgressStatus.textContent = `Đang khởi tạo đợt mời (0/${formatNumberVN(total)})`;
        } else {
          execProgressStatus.textContent = `Đang xử lý (${formatNumberVN(processed)}/${formatNumberVN(total)})`;
        }

        if (isDone) {
          btnExecPause.hidden = true;
          btnExecResume.hidden = true;
          btnExecStop.hidden = true;
          btnExecClose.hidden = false;
          btnExecClose.textContent = "✕ Đóng bảng";
          stopStopwatch();
          if (btnExecSendCleanReal) {
            if (isDryRunActive && sent > 0) {
              btnExecSendCleanReal.style.display = "inline-flex";
              btnExecSendCleanReal.textContent = `🚀 Gửi thật ngay (${formatNumberVN(sent)} KOC sạch)`;
              btnExecSendCleanReal.onclick = () => startSendRealForCleanKocs(runId || currentRunId);
            } else {
              btnExecSendCleanReal.style.display = "none";
            }
          }
        } else {
          btnExecStop.hidden = false;
          if (btnExecSendCleanReal) btnExecSendCleanReal.style.display = "none";
        }

        if (execTopReasonsBox && execTopReasonsList) {
          const sorted = Object.entries(reasonCounts).sort((a, b) => b[1] - a[1]);
          if (sorted.length > 0) {
            execTopReasonsBox.hidden = false;
            execTopReasonsList.innerHTML = sorted.slice(0, 4).map(([reason, count]) => {
              return `<li><b>${formatNumberVN(count)} KOC</b> — ${escapeHtml(reason)}</li>`;
            }).join("");
          } else {
            execTopReasonsBox.hidden = true;
          }
        }

        // Render nhóm KOC thành công & KOC thất bại/trùng
        renderLiveStructuredColumns(chunks, isDryRunActive, total, sent, skipped, failed, isDone, waiting);
        updateInspectorRecipients(chunks, reasonCounts);

        // Khôi phục và hiển thị đầy đủ 100% nhật ký Log của đợt mời lên màn hình
        const runLogs = (runLogStore.get(runId) && runLogStore.get(runId).length > 0)
          ? runLogStore.get(runId)
          : (Array.isArray(run?.logs) && run.logs.length > 0
            ? run.logs
            : (snapshot?.cachedLogs || []));

        const { logsEl } = getSuccessSubContainers();
        if (logsEl && runLogs.length > 0) {
          if (logsEl.children.length !== runLogs.length) {
            logsEl.innerHTML = "";
            runLogs.forEach(entry => {
              const t = entry.time || (entry.ts ? new Date(entry.ts).toLocaleTimeString("vi-VN") : "??:??:??");
              const div = document.createElement("div");
              div.className = `log-line ${entry.isError ? "error" : ""}`;
              const textContent = (entry.isError && !String(entry.text || "").startsWith("[LỖI]")) ? `[LỖI] ${entry.text}` : entry.text;
              div.textContent = `[${t}] ${textContent}`;
              logsEl.prepend(div);
            });
          }
        }

        // Bật Báo Cáo Tổng Kết Ngắn Gọn khi đã hoàn tất (TUYỆT ĐỐI KHÔNG BẬT KHI BỊ HỦY HOẶC THẤT BẠI)
        const isCancelledOrFailed = run?.status === "cancelled" || run?.status === "failed";
        if (isCancelledOrFailed) {
          stopStopwatch();
          if (execProgressStatus) {
            execProgressStatus.textContent = run?.status === "cancelled" 
              ? `🛑 Đã dừng đợt mời (${formatNumberVN(sent)}/${formatNumberVN(total)} thành công • Giữ nguyên các KOC chưa gửi)` 
              : `❌ Đợt mời bị gián đoạn`;
          }
          if (btnExecStop) btnExecStop.hidden = true;
          if (btnExecPause) btnExecPause.hidden = true;
          if (btnExecResume) btnExecResume.hidden = true;
          if (btnExecClose) {
            btnExecClose.hidden = false;
            btnExecClose.textContent = "← Quay lại thiết lập";
          }
        } else if (isDone && total > 0) {
          const isDryRun = Boolean(runId?.startsWith("check_") || runId?.startsWith("dry_run_") || run?.isDryRun);
          if (!isDryRun) {
            currentRunIsFullyFinished = true;
          }

          let elapsedMs = 0;
          if (run?.finishedAt && run?.startedAt) {
            elapsedMs = new Date(run.finishedAt).getTime() - new Date(run.startedAt).getTime();
          } else if (run?.updatedAt && run?.startedAt) {
            elapsedMs = new Date(run.updatedAt).getTime() - new Date(run.startedAt).getTime();
          } else if (run?.createdAt && run?.updatedAt) {
            elapsedMs = new Date(run.updatedAt).getTime() - new Date(run.createdAt).getTime();
          } else if (runStartedAt && !isDone) {
            elapsedMs = Date.now() - runStartedAt;
          }

          if (!isHistoryView) {
            showCompletionReportModal(runId, {
              sent,
              skipped,
              failed,
              total,
              title: run?.draft?.title || run?.title || "KOC VIP",
              elapsedMs: Math.max(0, elapsedMs),
            });
          }
        }
      }
    } catch (e) {
      console.warn("loadAndShowRun error:", e);
    }
  }

  // Lắng nghe tín hiệu mở đợt mời từ content script (khi ấn nút Mở to trên thanh mini) hoặc trực tiếp từ iframe
  window.addEventListener("message", (e) => {
    if (e.data?.type === "KOCVIP_OPEN_RUN" && e.data.serverRunId) {
      loadAndShowRun(e.data.serverRunId, e.data.snapshot);
      // Replay log đã cache để không mất log khi mở lại bảng điều khiển
      const cachedLogs = e.data.cachedLogs;
      if (Array.isArray(cachedLogs) && cachedLogs.length > 0) {
        if (!runLogStore.has(e.data.serverRunId)) runLogStore.set(e.data.serverRunId, []);
        const curLogs = runLogStore.get(e.data.serverRunId);
        cachedLogs.forEach(entry => {
          if (!curLogs.some(l => l.text === entry.text && Math.abs((l.ts || 0) - (entry.ts || 0)) < 2000)) {
            curLogs.push(entry);
          }
        });
        const { logsEl } = getSuccessSubContainers();
        if (logsEl) {
          logsEl.innerHTML = "";
          curLogs.forEach(entry => {
            const t = entry.time || (entry.ts ? new Date(entry.ts).toLocaleTimeString("vi-VN") : "??:??:??");
            const div = document.createElement("div");
            div.className = `log-line ${entry.isError ? "error" : ""}`;
            div.textContent = `[${t}] ${entry.isError && !String(entry.text || "").startsWith("[LỖI]") ? "[LỖI] " : ""}${entry.text}`;
            logsEl.prepend(div);
          });
        }
      }
    } else if (e.data?.type === "KOCVIP_LOG_ENTRY") {
      const { text, isError } = e.data.payload || {};
      if (text) appendExecLog(text, !!isError);
    } else if (e.data?.type === "KOCVIP_PROGRESS_UPDATE") {
      const { serverRunId, status, message: extraMsg } = e.data.payload || {};
      if (extraMsg) appendExecLog(extraMsg);
      if (serverRunId) loadAndShowRun(serverRunId, e.data.payload);
    }
  });

  // Tự động kiểm tra URL hoặc Storage khi mở giao diện
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const initialRunId = urlParams.get("runId");
    if (initialRunId) {
      loadAndShowRun(initialRunId);
    } else {
      chrome.storage.local.get(["kocvip_active_run_id", "kocvip_run_start_time"]).then(stored => {
        const rId = stored?.kocvip_active_run_id;
        if (rId) {
          loadAndShowRun(rId);
        }
      });
    }
  } catch { }

  // Lắng nghe Tiến trình & Log Real-time
  chrome.runtime.onMessage.addListener((message) => {
    if (message?.type === "KOCVIP_UPDATE_DAILY_QUOTA" && message.payload) {
      updateDailyLimitBadge(message.payload);
      return false;
    }

    if (message?.type === "KOCVIP_LOG_ENTRY") {
      const { text, isError } = message.payload || {};
      if (text) appendExecLog(text, !!isError);
      return false;
    }

    if (message?.type === "KOCVIP_QUET_TRUNG_TIEN_DO") {
      const p = message.payload || {};
      executionPanel.removeAttribute("hidden");
      executionPanel.style.display = "flex";
      if (mSentLabel) mSentLabel.textContent = "KOC Sạch";
      mSent.textContent = formatNumberVN(p.sach || 0);
      mSkipped.textContent = formatNumberVN(p.trung || 0);
      mFailed.textContent = formatNumberVN(p.chuaXacDinh || 0);
      if (mReset) mReset.textContent = "0";

      // Cập nhật ngay 2 badge số lượng dóng thẳng trên 2 nút
      if (execSuccessCountBadge) execSuccessCountBadge.textContent = `${formatNumberVN(p.sach || 0)} KOC`;
      if (execFailCountBadge) execFailCountBadge.textContent = `${formatNumberVN(p.trung || 0)} KOC`;

      const daQuet = p.daQuet || 0;
      const tong = p.tong || 1;
      const pct = Math.min(100, Math.round((daQuet / tong) * 100));
      execProgressBar.style.width = `${pct}%`;
      execProgressPercent.textContent = `${pct}%`;

      if (p.trangThai === "dang-enrich") {
        execProgressStatus.textContent = p.msg || `Đang tra cứu ID TikTok cho KOC...`;
      } else if (p.trangThai === "captcha") {
        execProgressStatus.textContent = `⚠️ Đang chờ giải Captcha trên tab TikTok Shop...`;
      } else {
        execProgressStatus.textContent = `Đang kiểm trùng ${formatNumberVN(daQuet)}/${formatNumberVN(tong)} KOC (nhịp 0.4s)...`;
        const conLai = Math.max(0, tong - daQuet);
        const giayConLai = Math.ceil((conLai / 50) * 0.45);
        const strConLai = giayConLai < 60 ? `${giayConLai}s` : `${Math.floor(giayConLai / 60)}p${giayConLai % 60}s`;
        if (execProgressEta) {
          execProgressEta.textContent = `⏳ Còn lại: ~${strConLai}`;
        }
        if (execCountdownBadge) {
          execCountdownBadge.hidden = false;
          execCountdownBadge.textContent = `⏳ Còn lại: ~${strConLai}`;
        }
      }

      if (p.loHienTai && p.tongLo) {
        appendExecLog(`[KIỂM TRÙNG] Lô ${p.loHienTai}/${p.tongLo}: Quét ${formatNumberVN(daQuet)}/${formatNumberVN(tong)} KOC (${formatNumberVN(p.sach)} sạch · ${formatNumberVN(p.trung)} trùng tích lũy).`);
      }
      if (conflictResultBadge) {
        conflictResultBadge.style.display = "inline-flex";
        conflictResultBadge.innerHTML = `<span class="koc-clean-num">${formatNumberVN(p.sach || 0)}</span> sạch · <span class="koc-conflict-num">${formatNumberVN(p.trung || 0)}</span> trùng / <span class="koc-total-num">${formatNumberVN(tong)}</span>`;
      }
      return false;
    }

    if (message?.type === "KOCVIP_QUET_TRUNG_XONG") {
      const p = message.payload || {};
      stopStopwatch();
      lastConflictCheckResult = p;

      // Trường hợp 1: Người dùng hủy / dừng kiểm trùng
      if (p.cancelled) {
        execProgressStatus.textContent = "Đã dừng kiểm trùng theo yêu cầu";
        if (execProgressEta) execProgressEta.textContent = "🛑 Đã dừng";
        if (execCountdownBadge) execCountdownBadge.textContent = "🛑 Đã dừng";
        btnExecStop.hidden = true;
        btnExecClose.hidden = false;
        btnExecClose.textContent = "← Quay lại thiết lập";
        if (btnExecSendCleanReal) btnExecSendCleanReal.style.display = "none";
        appendExecLog("[DỪNG KIỂM TRÙNG] Tiến trình kiểm trùng đã được hủy bỏ.");
        return false;
      }

      // Trường hợp 2: Có lỗi xảy ra trong quá trình quét
      if (p.loi) {
        execProgressStatus.textContent = `Lỗi kiểm trùng: ${p.loi}`;
        if (execProgressEta) execProgressEta.textContent = "❌ Lỗi";
        if (execCountdownBadge) execCountdownBadge.textContent = "❌ Lỗi";
        btnExecStop.hidden = true;
        btnExecClose.hidden = false;
        btnExecClose.textContent = "← Quay lại thiết lập";
        if (btnExecSendCleanReal) btnExecSendCleanReal.style.display = "none";
        appendExecLog(`[LỖI KIỂM TRÙNG] ${p.loi}`, true);
        return false;
      }

      // Trường hợp 3: Hoàn tất bình thường
      const tong = p.tong || 0;
      const sach = p.sach || 0;
      const trung = p.trung || 0;
      if (mSentLabel) mSentLabel.textContent = "KOC Sạch";
      mSent.textContent = formatNumberVN(sach);
      mSkipped.textContent = formatNumberVN(trung);
      mFailed.textContent = formatNumberVN(p.chuaXacDinh || 0);
      if (execSuccessCountBadge) execSuccessCountBadge.textContent = `${formatNumberVN(sach)} KOC`;
      if (execFailCountBadge) execFailCountBadge.textContent = `${formatNumberVN(trung)} KOC`;
      execProgressBar.style.width = "100%";
      execProgressPercent.textContent = "100%";
      execProgressStatus.textContent = `Hoàn tất kiểm trùng: ${formatNumberVN(sach)} Sạch, ${formatNumberVN(trung)} Trùng trên tổng ${formatNumberVN(tong)} KOC`;
      if (execProgressEta) execProgressEta.textContent = `✅ Đã xong`;
      if (execCountdownBadge) execCountdownBadge.textContent = `✅ Hoàn tất`;

      if (conflictResultBadge) {
        conflictResultBadge.style.display = "inline-flex";
        conflictResultBadge.innerHTML = `<span class="koc-clean-num">${formatNumberVN(sach)}</span> sạch · <span class="koc-conflict-num">${formatNumberVN(trung)}</span> trùng / <span class="koc-total-num">${formatNumberVN(tong)}</span>`;
      }
      if (btnConflictCheck) {
        btnConflictCheck.classList.add("checked-highlight");
      }

      // Đồng bộ nhãn chip KOC ở góc trên bên trái header
      if (chipKocCount && sach > 0) {
        chipKocCount.textContent = `${formatNumberVN(sach)} KOC sạch ▾`;
      }

      // Xây dựng danh sách KOC sạch chuẩn xác từ kết quả quét
      const cleanIdSet = new Set((p.idSach || []).map(String));
      const duplicateIdSet = new Set((p.idTrung || []).map(String));

      let cleanList = [];
      // Ưu tiên 1: Lấy trực tiếp từ p.creators (đã được resolve ID đầy đủ từ TikTok)
      if (Array.isArray(p.creators) && p.creators.length > 0) {
        cleanList = p.creators.filter(c => {
          const cid = String(c.creatorOecId || c.creatorId || "").trim();
          if (cid) return cleanIdSet.has(cid) && !duplicateIdSet.has(cid);
          return false;
        });
      }

      // Ưu tiên 2: Nếu chưa có từ p.creators, lọc từ kocList
      if (cleanList.length === 0 && Array.isArray(kocList) && kocList.length > 0) {
        cleanList = kocList.filter(k => {
          const cid = String(k.creatorOecId || k.creatorId || "").trim();
          if (cid) return cleanIdSet.has(cid) && !duplicateIdSet.has(cid);
          return false;
        });
      }

      // Dự phòng 3: Nếu sach > 0 nhưng ID chưa khớp, loại trừ KOC trùng
      if (cleanList.length === 0 && Array.isArray(p.creators) && p.creators.length > 0) {
        cleanList = p.creators.filter(c => !duplicateIdSet.has(String(c.creatorOecId || c.creatorId || "").trim()));
      }

      lastCleanCheckCache = {
        timestamp: Date.now(),
        cleanRecipients: cleanList,
        skippedCount: trung,
        totalChecked: tong,
      };
      // TỰ ĐỘNG ĐỒNG BỘ: Cập nhật luôn kocList và textarea sang danh sách KOC sạch ngay lập tức
      if (cleanList.length > 0) {
        kocList = cleanList;
        const lines = kocList.map(k => k.handle ? (k.handle.startsWith("@") ? k.handle : `@${k.handle}`) : k.creatorOecId).filter(Boolean);
        if (kocDrawerText) kocDrawerText.value = lines.join("\n");
        updateKocListFromText();
        saveSettings();
      }

      // Thu thập handle của các KOC trùng để đồng bộ với stonk-app
      const cleanHandleSet = new Set(cleanList.map(c => String(c.handle || "").replace(/^@/, "").toLowerCase().trim()).filter(Boolean));
      const cleanOecSet = new Set(cleanList.map(c => String(c.creatorOecId || c.creatorId || "").trim()).filter(Boolean));
      const allCreatorsSource = Array.isArray(p.creators) && p.creators.length > 0 ? p.creators : (Array.isArray(kocList) ? kocList : []);
      const duplicateHandles = allCreatorsSource
        .filter(c => {
          const cid = String(c.creatorOecId || c.creatorId || "").trim();
          const handle = String(c.handle || c.username || "").replace(/^@/, "").toLowerCase().trim();
          if (cid && duplicateIdSet.has(cid)) return true;
          if (handle && !cleanHandleSet.has(handle) && (duplicateIdSet.size > 0 || cleanList.length > 0)) return true;
          return false;
        })
        .map(c => String(c.handle || c.username || "").replace(/^@/, "").toLowerCase().trim())
        .filter(Boolean);

      const realShopId = activeTikTokTab?.shopId || "";
      const conflictSyncData = {
        timestamp: Date.now(),
        shopId: realShopId,
        total: tong,
        cleanCount: sach,
        conflictCount: trung,
        duplicateIds: Array.from(duplicateIdSet),
        duplicateHandles: Array.from(new Set(duplicateHandles)),
        cleanIds: Array.from(cleanOecSet),
        cleanHandles: Array.from(cleanHandleSet)
      };

      try {
        chrome.storage.local.set({
          kocvip_last_clean_cache: lastCleanCheckCache,
          kocvip_last_conflict_result: p,
          kocvip_last_conflict_sync: conflictSyncData
        }).catch(() => {});
        localStorage.setItem("kocvip_last_conflict_sync", JSON.stringify(conflictSyncData));
      } catch {}

      // Gửi tín hiệu đồng bộ KOCVIP_CONFLICT_CHECK_SYNC tức thì lên trang ngoài
      const conflictSyncMsg = {
        type: "KOCVIP_CONFLICT_CHECK_SYNC",
        payload: conflictSyncData
      };
      try { window.top.postMessage(conflictSyncMsg, "*"); } catch {}
      try { window.parent.postMessage(conflictSyncMsg, "*"); } catch {}
      try { window.postMessage(conflictSyncMsg, "*"); } catch {}

      // Cập nhật dữ liệu vào Inspector chi tiết (Khung trắng Ảnh 5)
      try {
        const inspectorDryRunChunks = [{
          groupName: "Kiểm trùng trực tiếp TikTok",
          recipients: allCreatorsSource.map(c => {
            const cid = String(c.creatorOecId || c.creatorId || "").trim();
            const h = String(c.handle || c.username || "").replace(/^@/, "").trim();
            const isDup = (cid && duplicateIdSet.has(cid)) || (h && duplicateHandles.includes(h.toLowerCase()));
            return {
              handle: h,
              creatorOecId: cid,
              name: c.name || c.nickName || h,
              status: isDup ? "skipped" : "verified_clean",
              reason: isDup ? "Đang có lời mời hiệu lực với Shop (Bị trùng)" : "KOC sạch 100% (Sẵn sàng gửi lời mời)",
            };
          })
        }];
        updateInspectorRecipients(inspectorDryRunChunks, trung > 0 ? { "Đang có lời mời hiệu lực (Trùng nhóm khác)": trung } : {});
      } catch (eInsp) {
        console.warn("Lỗi cập nhật Inspector:", eInsp);
      }

      if (btnSendReal) {
        if (sach > 0) {
          btnSendReal.textContent = `🚀 Gửi thật (${formatNumberVN(sach)} KOC sạch)`;
          btnSendReal.classList.add("btn-send-real-ready");
          btnSendReal.title = `Bấm để gửi lời mời ngay cho ${formatNumberVN(sach)} KOC sạch vừa lọc`;
        } else {
          btnSendReal.textContent = "Gửi thật";
          btnSendReal.classList.remove("btn-send-real-ready");
        }
      }

      appendExecLog(`[HOÀN TẤT KIỂM TRÙNG] Tổng ${formatNumberVN(tong)} KOC: ${formatNumberVN(sach)} KOC sạch, ${formatNumberVN(trung)} KOC trùng.`);
      appendExecLog(`👉 Bấm nút "🚀 Gửi thật ngay ${formatNumberVN(sach)} KOC sạch" ở trên hoặc nút "← Quay lại thiết lập" để xem lại form.`);

      btnExecStop.hidden = true;
      btnExecClose.hidden = false;
      btnExecClose.textContent = "← Quay lại thiết lập";

      // Bật Modal Báo cáo Tổng kết Kết quả Kiểm trùng (Có sẵn 3 nút: Loại bỏ KOC trùng, Gửi thật ngay, Giữ nguyên & Đóng)
      const dryRunId = `check_${Date.now()}`;
      showCompletionReportModal(dryRunId, {
        sent: sach,
        skipped: trung,
        failed: p.chuaXacDinh || 0,
        total: tong,
        isDryRun: true,
        dryRunOnly: true,
        title: "Kiểm trùng KOC",
        elapsedMs: runStartedAt ? (Date.now() - runStartedAt) : 0,
      });

      // Gắn hành động cho 3 nút trên modal báo cáo kiểm trùng vừa mở
      const btnModalRemove = document.getElementById("btnReportRemoveDuplicates");
      const btnModalSend = document.getElementById("btnReportSendClean");
      const btnModalKeep = document.getElementById("btnReportKeepAll");
      const completionModal = document.getElementById("completionReportModal");

      if (btnModalRemove) {
        btnModalRemove.onclick = () => {
          // Lọc danh sách KOC chỉ giữ lại KOC sạch
          kocList = cleanList;
          const lines = kocList.map(k => k.handle ? (k.handle.startsWith("@") ? k.handle : `@${k.handle}`) : k.creatorOecId).filter(Boolean);
          if (kocDrawerText) kocDrawerText.value = lines.join("\n");
          updateKocListFromText();
          saveSettings();

          // Đóng modal báo cáo & đóng luôn bảng đen, quay về form chính để người dùng xem/sửa
          if (completionModal) {
            completionModal.hidden = true;
            completionModal.style.display = "none";
          }
          closeExecutionPanel(false);
          appendExecLog(`[LỌC TRÙNG] Đã loại bỏ ${formatNumberVN(trung)} KOC trùng. Danh sách hiện tại còn ${formatNumberVN(kocList.length)} KOC sạch.`);
        };
      }

      if (btnModalSend) {
        btnModalSend.onclick = () => {
          // Đóng modal báo cáo & bảng đen, mở thẳng popup xác nhận gửi thật cho KOC sạch
          if (completionModal) {
            completionModal.hidden = true;
            completionModal.style.display = "none";
          }
          closeExecutionPanel(false);
          if (btnSendReal) {
            btnSendReal.click();
          }
        };
      }

      if (btnModalKeep) {
        btnModalKeep.onclick = () => {
          if (completionModal) {
            completionModal.hidden = true;
            completionModal.style.display = "none";
          }
        };
      }

      if (btnExecSendCleanReal) {
        if (sach > 0) {
          btnExecSendCleanReal.style.display = "inline-flex";
          btnExecSendCleanReal.textContent = `🚀 Gửi thật ngay ${formatNumberVN(sach)} KOC sạch`;
          btnExecSendCleanReal.onclick = () => {
            if (completionModal) {
              completionModal.hidden = true;
              completionModal.style.display = "none";
            }
            closeExecutionPanel(false);
            if (btnSendReal) {
              btnSendReal.click();
            }
          };
        } else {
          btnExecSendCleanReal.style.display = "none";
        }
      }
      return false;
    }

    if (message?.type === "KOCVIP_PROGRESS_UPDATE") {
      const { serverRunId, status, completed, message: extraMsg } = message.payload || {};
      if (extraMsg) appendExecLog(extraMsg);
      if (!currentRunId && serverRunId) {
        currentRunId = serverRunId;
      }
      if (serverRunId !== currentRunId) return false;
      executionPanel.hidden = false;

      (async () => {
        try {
          const res = await chrome.runtime.sendMessage({
            type: "KOCVIP_LOCAL_DB",
            payload: { op: "listChunks", serverRunId },
          });

          const chunks = res?.data || [];
          let sent = 0, skipped = 0, failed = 0, waiting = 0, total = 0;
          const reasonCounts = {};

          for (const c of chunks) {
            for (const r of c.recipients || []) {
              total += 1;
              if (r.status === "sent" || r.status === "verified_clean") sent += 1;
              else if (r.status === "skipped") {
                skipped += 1;
                const friendly = translateTikTokReason(r.reason);
                if (friendly) reasonCounts[friendly] = (reasonCounts[friendly] || 0) + 1;
              } else if (r.status === "failed") {
                failed += 1;
                const friendly = translateTikTokReason(r.reason);
                if (friendly) reasonCounts[friendly] = (reasonCounts[friendly] || 0) + 1;
              } else if (r.status === "waiting_daily_reset") {
                waiting += 1;
                const friendly = translateTikTokReason(r.reason);
                if (friendly) reasonCounts[friendly] = (reasonCounts[friendly] || 0) + 1;
              }
            }
          }

          const totalFailures = failed + skipped + waiting;
          const totalProcessed = sent + totalFailures;
          const isDryRunCheck = Boolean(serverRunId?.startsWith("check_") || serverRunId?.startsWith("dry_run_"));
          if (mSentLabel) mSentLabel.textContent = isDryRunCheck ? "KOC Sạch" : "Thành công";
          mSent.textContent = formatNumberVN(sent);
          mSkipped.textContent = formatNumberVN(skipped + waiting);
          mFailed.textContent = formatNumberVN(failed);
          if (mReset) mReset.textContent = formatNumberVN(waiting);
          if (execSuccessCountBadge) execSuccessCountBadge.textContent = `${formatNumberVN(sent)} KOC`;
          if (execFailCountBadge) execFailCountBadge.textContent = `${formatNumberVN(totalFailures)} KOC`;

          const processed = totalProcessed;
          const pct = total > 0 ? Math.round((processed / total) * 100) : 0;
          execProgressBar.style.width = `${pct}%`;
          execProgressPercent.textContent = `${pct}%`;
          const isCancelled = status === "cancelled";
          const isAllDone = (status === "completed" || (completed === true && status !== "paused" && status !== "failed")) || (total > 0 && processed >= total);
          const isDone = isCancelled || isAllDone;
          updateEtaDisplay(total, processed, chunks, isDone);

          execProgressStatus.textContent = isDone ? (isCancelled ? `Đã hủy bỏ (${formatNumberVN(processed)}/${formatNumberVN(total)})` : `Đã hoàn thành đợt mời (${formatNumberVN(processed)}/${formatNumberVN(total)})`) : (status === "paused" || status === "failed" ? `⚠️ Đợt mời tạm dừng (${formatNumberVN(processed)}/${formatNumberVN(total)} KOC). Bấm 'Tiếp tục' để mời tiếp.` : `Đang xử lý (${formatNumberVN(processed)}/${formatNumberVN(total)})`);

          // Cập nhật khối Top lý do lỗi
          if (execTopReasonsBox && execTopReasonsList) {
            const sorted = Object.entries(reasonCounts).sort((a, b) => b[1] - a[1]);
            if (sorted.length > 0) {
              execTopReasonsBox.hidden = false;
              execTopReasonsList.innerHTML = sorted.slice(0, 4).map(([reason, count]) => {
                return `<li><b>${formatNumberVN(count)} KOC</b> — ${escapeHtml(reason)}</li>`;
              }).join("");
            } else {
              execTopReasonsBox.hidden = true;
            }
          }

          // Cập nhật bảng KOC chi tiết trực quan gióng thẳng dưới 2 nút
          renderLiveStructuredColumns(chunks, isDryRunCheck, total, sent, skipped, failed, isDone, waiting);
          updateInspectorRecipients(chunks, reasonCounts);

          if (isDone || (completed && status !== "paused" && status !== "failed")) {
            btnExecPause.hidden = true;
            btnExecResume.hidden = true;
            btnExecStop.hidden = true;
            btnExecClose.hidden = false;
            btnExecClose.textContent = "✕ Đóng bảng";
            stopStopwatch();
          } else if (status === "waiting_captcha") {
            execProgressStatus.textContent = "⚠️ Đang chờ bạn giải Captcha trên màn hình...";
            btnExecPause.hidden = true;
            btnExecResume.hidden = true;
            btnExecStop.hidden = false;
            btnExecClose.hidden = false;
            stopStopwatch();
          } else if (status === "paused" || status === "failed") {
            btnExecPause.hidden = true;
            btnExecResume.hidden = false;
            btnExecStop.hidden = false;
            btnExecClose.hidden = false;
            stopStopwatch();
          } else if (status === "running") {
            btnExecPause.hidden = false;
            btnExecResume.hidden = true;
            btnExecStop.hidden = false;
            btnExecClose.hidden = false;
            if (!runStopwatchTimer) startStopwatch(runStartedAt);
          }

          if (completed) {
            const isCancelled = status === "cancelled";
            if (!isCancelled && !isDryRunCheck) {
              if (sent >= total && total > 0) {
                currentRunIsFullyFinished = true;
                kocList = [];
                if (kocDrawerText) kocDrawerText.value = "";
                updateKocListFromText();
                saveSettings();
                if (chipKocCount) chipKocCount.textContent = "0 KOC ▾";
              } else {
                // Nếu hoàn tất một phần hoặc có KOC lỗi/trùng: CHỈ loại bỏ KOC đã mời thành công, GIỮ NGUYÊN các KOC còn lại
                clearCompletedKocInput(serverRunId, false);
              }

              const completePayload = {
                type: "KOCVIP_INVITE_COMPLETED",
                payload: {
                  serverRunId: serverRunId || currentRunId,
                  sent: sent || processed,
                  skipped,
                  failed
                }
              };
              try { window.top.postMessage(completePayload, "*"); } catch {}
              try { window.parent.postMessage(completePayload, "*"); } catch {}
              try { window.postMessage(completePayload, "*"); } catch {}
              try {
                chrome.storage.local.set({ kocvip_last_invite_completed: completePayload.payload });
                localStorage.setItem("kocvip_last_invite_completed", JSON.stringify(completePayload.payload));
              } catch {}
            }

            if (isCancelled) {
              appendExecLog(`Đợt mời đã được hủy bỏ! Đã mời: ${formatNumberVN(sent)} • Bỏ qua/trùng: ${formatNumberVN(skipped)} • Lỗi: ${formatNumberVN(failed)}`);
              execProgressStatus.textContent = `Đã hủy bỏ đợt mời (${formatNumberVN(processed)}/${formatNumberVN(total)})`;
            } else {
              appendExecLog(`Hoàn tất đợt mời! Thành công: ${formatNumberVN(sent)} • Bỏ qua/trùng: ${formatNumberVN(skipped)} • Lỗi: ${formatNumberVN(failed)} • Chờ reset: ${formatNumberVN(waiting)}`);
            }
            btnExecPause.hidden = true;
            btnExecResume.hidden = true;
            btnExecStop.hidden = true;
            btnExecClose.hidden = false;
            btnExecClose.textContent = "✕ Đóng bảng";
            stopStopwatch();
            try {
              chrome.storage.local.remove(["kocvip_active_run_id", "kocvip_last_run_id"]);
              localStorage.removeItem("kocvip_last_run_id");
            } catch { }

            // Tự động cập nhật lại danh sách & badge Lịch sử mời
            loadHistoryList();

            // Ghi nhận vào hạn mức 24h (chỉ ghi nhận khi gửi thật, bỏ qua kiểm trùng)
            if (!isDryRunCheck && completedRunId && sent > 0) {
              getDailyQuota().then(async quota => {
                quota.recordedRuns = quota.recordedRuns || [];
                if (!quota.recordedRuns.includes(completedRunId)) {
                  quota.recordedRuns.push(completedRunId);
                  quota.sentKocCount = (quota.sentKocCount || 0) + sent;
                  const successfulGroups = chunks.filter(c => (c.recipients || []).some(r => r.status === "sent")).length;
                  quota.sentGroupCount = (quota.sentGroupCount || 0) + (successfulGroups || 1);
                  await chrome.storage.local.set({ kocvip_daily_quota: quota });
                  updateDailyLimitBadge(quota);
                }
              });
            }

            // Modal báo cáo tổng kết đã được loadAndShowRun xử lý chuẩn xác với đầy đủ dữ liệu
          }
        } catch { }
      })();
      return false;
    }
  });

  // Window Controls
  let isMaximized = false;
  function updateMaximizeButtonState(maximized) {
    isMaximized = !!maximized;
    if (!btnMaximize) return;
    btnMaximize.title = isMaximized ? "Thu nhỏ lại kích thước chuẩn" : "Phóng to toàn màn hình";
    btnMaximize.innerHTML = isMaximized
      ? `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="10" height="10" rx="1.5"></rect><path d="M4 12H2.5A1.5 1.5 0 0 1 1 10.5V2.5A1.5 1.5 0 0 1 2.5 1h8A1.5 1.5 0 0 1 12 2.5V4"></path></svg>`
      : `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="12" height="12" rx="2"></rect></svg>`;
  }

  if (btnMaximize) {
    btnMaximize.addEventListener("click", () => {
      const next = !isMaximized;
      updateMaximizeButtonState(next);
      window.parent.postMessage({ type: "KOCVIP_TOGGLE_MAXIMIZE", isMaximized: next }, "*");
      try {
        localStorage.setItem("kocvip_is_maximized", next ? "true" : "false");
      } catch { }
    });
  }

  try {
    if (localStorage.getItem("kocvip_is_maximized") === "true") {
      updateMaximizeButtonState(true);
    }
  } catch { }

  btnClose.addEventListener("click", () => {
    window.parent.postMessage({ type: "KOCVIP_CLOSE_OVERLAY" }, "*");
    if (window.top === window) window.close();
  });

  btnMinimize.addEventListener("click", () => {
    window.parent.postMessage({ type: "KOCVIP_MINIMIZE_OVERLAY" }, "*");
  });

  if (btnOpenNewTab) {
    btnOpenNewTab.addEventListener("click", () => {
      chrome.runtime.sendMessage({ type: "KOCVIP_OPEN_FULL_UI" });
    });
  }

  btnCancel.addEventListener("click", () => {
    window.parent.postMessage({ type: "KOCVIP_CLOSE_OVERLAY" }, "*");
    if (window.top === window) window.close();
  });

  function escapeHtml(str) {
    return String(str || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]);
  }

  // ==========================================
  // XỬ LÝ MODAL CÀI ĐẶT KHÁC (Chuẩn STONK)
  // ==========================================
  function updateAdvancedSettingsSummaries() {
    const sampleItems = [];
    if (chkSkipSampleRejected?.checked) sampleItems.push("51");
    if (chkSkipSampleCancelled?.checked) sampleItems.push("56");
    if (chkSkipSampleExpired?.checked) sampleItems.push("52");
    if (chkSkipHighRefund?.checked) sampleItems.push(`Hoàn >${inputRefundThreshold?.value || 20}%`);
    if (advSummarySample) {
      advSummarySample.textContent = sampleItems.length > 0 ? `(bỏ: ${sampleItems.join(", ")})` : `(không bỏ)`;
    }

    const stratItems = [];
    if (chkStrategyTaoMoi?.checked) stratItems.push("Tạo mới");
    if (chkStrategyNhetDotCu?.checked) stratItems.push("Nhét đợt cũ");
    if (chkStrategyDonDotCu?.checked) stratItems.push(`Dọn >${inputStrategyDonNgay?.value || 14}d`);
    if (chkStrategyGoTrung?.checked) stratItems.push("Kéo KOC trùng");
    if (chkStrategyCapNhatHoaHong?.checked) stratItems.push("Đổi HH đợt cũ");
    if (advSummaryInviteStrategy) {
      advSummaryInviteStrategy.textContent = stratItems.length > 0 ? `(${stratItems.join(", ")})` : `(chỉ tạo mới)`;
    }
  }

  async function saveAdvancedSettings() {
    const config = {
      skipSampleRejected: chkSkipSampleRejected?.checked || false,
      skipSampleCancelled: chkSkipSampleCancelled?.checked || false,
      skipSampleExpired: chkSkipSampleExpired?.checked || false,
      skipHighRefund: chkSkipHighRefund?.checked || false,
      refundThreshold: Number(inputRefundThreshold?.value || 20),
      strategyTaoMoi: chkStrategyTaoMoi?.checked ?? true,
      strategyNhetDotCu: chkStrategyNhetDotCu?.checked || false,
      strategyDonDotCu: chkStrategyDonDotCu?.checked || false,
      strategyDonNgay: Number(inputStrategyDonNgay?.value || 14),
      strategyNghiGiay: Number(inputStrategyNghiGiay?.value || 1),
      strategyGoTrung: chkStrategyGoTrung?.checked || false,
      strategyCapNhatHoaHong: chkStrategyCapNhatHoaHong?.checked || false,
    };
    try {
      await chrome.storage.local.set({ kocvip_advanced_settings: config });
    } catch (_) {}
    updateAdvancedSettingsSummaries();
  }

  async function loadAdvancedSettings() {
    try {
      const data = await chrome.storage.local.get("kocvip_advanced_settings");
      const c = data?.kocvip_advanced_settings || {};
      if (chkSkipSampleRejected) chkSkipSampleRejected.checked = !!c.skipSampleRejected;
      if (chkSkipSampleCancelled) chkSkipSampleCancelled.checked = !!c.skipSampleCancelled;
      if (chkSkipSampleExpired) chkSkipSampleExpired.checked = !!c.skipSampleExpired;
      if (chkSkipHighRefund) chkSkipHighRefund.checked = !!c.skipHighRefund;
      if (inputRefundThreshold && c.refundThreshold !== undefined) inputRefundThreshold.value = c.refundThreshold;
      if (chkStrategyTaoMoi) chkStrategyTaoMoi.checked = c.strategyTaoMoi ?? true;
      if (chkStrategyNhetDotCu) chkStrategyNhetDotCu.checked = !!c.strategyNhetDotCu;
      if (chkStrategyDonDotCu) chkStrategyDonDotCu.checked = !!c.strategyDonDotCu;
      if (inputStrategyDonNgay && c.strategyDonNgay !== undefined) inputStrategyDonNgay.value = c.strategyDonNgay;
      if (inputStrategyNghiGiay && c.strategyNghiGiay !== undefined) inputStrategyNghiGiay.value = c.strategyNghiGiay;
      if (chkStrategyGoTrung) chkStrategyGoTrung.checked = !!c.strategyGoTrung;
      if (chkStrategyCapNhatHoaHong) chkStrategyCapNhatHoaHong.checked = !!c.strategyCapNhatHoaHong;
      updateAdvancedSettingsSummaries();
    } catch (_) {}
  }

  if (btnOpenAdvancedSettings) {
    btnOpenAdvancedSettings.addEventListener("click", () => {
      if (advancedSettingsModal) {
        advancedSettingsModal.removeAttribute("hidden");
        advancedSettingsModal.style.display = "flex";
      }
    });
  }

  function closeAdvancedSettings() {
    if (advancedSettingsModal) {
      advancedSettingsModal.hidden = true;
      advancedSettingsModal.style.display = "none";
    }
  }

  if (btnCloseAdvancedSettings) btnCloseAdvancedSettings.addEventListener("click", closeAdvancedSettings);
  if (advancedSettingsBackdrop) advancedSettingsBackdrop.addEventListener("click", closeAdvancedSettings);
  if (btnSaveAdvancedSettings) {
    btnSaveAdvancedSettings.addEventListener("click", async () => {
      await saveAdvancedSettings();
      closeAdvancedSettings();
    });
  }

  [
    chkSkipSampleRejected, chkSkipSampleCancelled, chkSkipSampleExpired, chkSkipHighRefund,
    chkStrategyTaoMoi, chkStrategyNhetDotCu, chkStrategyDonDotCu, chkStrategyGoTrung, chkStrategyCapNhatHoaHong
  ].forEach(el => {
    if (el) el.addEventListener("change", updateAdvancedSettingsSummaries);
  });
  if (inputRefundThreshold) inputRefundThreshold.addEventListener("input", updateAdvancedSettingsSummaries);
  if (inputStrategyDonNgay) inputStrategyDonNgay.addEventListener("input", updateAdvancedSettingsSummaries);
  if (inputStrategyNghiGiay) inputStrategyNghiGiay.addEventListener("input", updateAdvancedSettingsSummaries);

  // =========================================================================
  // SERVER HUB LOADER (NẠP KOC TỰ ĐỘNG TỪ KHO 109.000+ KOC SẠCH)
  // =========================================================================
  function getActiveShopInfoForHub() {
    const shopId = String(
      activeTikTokTab?.shopId ||
      currentLoadedShopId ||
      (activeTikTokTab?.url ? new URL(activeTikTokTab.url).searchParams.get("shop_id") || new URL(activeTikTokTab.url).searchParams.get("oec_seller_id") : "") ||
      "7495640849659693211"
    ).trim();
    const shopName = currentShopName || "Hannah-Seyo Việt Nam";
    return { shopId, shopName };
  }

  function openServerHubModal() {
    const { shopId, shopName } = getActiveShopInfoForHub();
    if (hubCurrentShopText) {
      hubCurrentShopText.textContent = `${shopName} (ID: ${shopId})`;
    }
    if (serverHubModal) {
      serverHubModal.removeAttribute("hidden");
      serverHubModal.style.display = "flex";
    }
    refreshHubPreview();
  }

  function closeServerHubModal() {
    if (serverHubModal) {
      serverHubModal.hidden = true;
      serverHubModal.style.display = "none";
    }
  }

  let hubPreviewDebounce = null;
  function getHubRequestedQuantity() {
    const rawVal = hubQuantityInput?.value || hubQuantitySelect?.value || "2000";
    const qty = parseInt(rawVal, 10);
    return isNaN(qty) || qty <= 0 ? 2000 : qty;
  }

  function refreshHubPreview() {
    if (hubPreviewDebounce) clearTimeout(hubPreviewDebounce);
    hubPreviewDebounce = setTimeout(async () => {
      const { shopId } = getActiveShopInfoForHub();
      const cat = (hubCategorySelect?.value || "all").trim();
      const qty = getHubRequestedQuantity();
      const cleanOnly = chkHubCleanOnly ? chkHubCleanOnly.checked : true;

      if (hubPreviewStatusText) {
        hubPreviewStatusText.innerHTML = `<span>⏳ Đang kiểm tra số lượng KOC trên Server Hub...</span>`;
      }

      try {
        const queryParams = new URLSearchParams({
          shopId,
          category: cat === "all" ? "" : cat,
          limit: String(qty),
          cleanOnly: String(cleanOnly),
        });

        const resp = await fetch(`http://localhost:8080/api/v1/koc/clean-for-shop?${queryParams.toString()}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        if (!resp.ok) {
          throw new Error(`Server returned status ${resp.status}`);
        }

        const json = await resp.json();
        if (json.success && json.data) {
          const totalAvail = json.data.totalAvailable || 0;
          const count = json.data.count || 0;
          const catLabel = cat === "all" ? "Tất cả ngành hàng" : cat;
          const cleanDesc = cleanOnly ? "sạch 100% (chưa từng mời)" : "toàn bộ";
          if (hubPreviewStatusText) {
            hubPreviewStatusText.innerHTML = `⚡ Server Hub có <b>${formatNumberVN(totalAvail)}</b> KOC (${catLabel}). Sẵn sàng nạp <b>${formatNumberVN(count)}</b> KOC ${cleanDesc} top 1 GMV.`;
          }
        } else {
          throw new Error(json.msg || "Lỗi phản hồi dữ liệu");
        }
      } catch (err) {
        if (hubPreviewStatusText) {
          hubPreviewStatusText.innerHTML = `<span style="color: #ef4444; font-weight: 500;">⚠️ Không kết nối được Server Hub (port 8080). Hãy đảm bảo server đã được bật.</span>`;
        }
      }
    }, 150);
  }

  async function confirmLoadFromServerHub() {
    const { shopId, shopName } = getActiveShopInfoForHub();
    const cat = (hubCategorySelect?.value || "all").trim();
    const qty = getHubRequestedQuantity();
    const cleanOnly = chkHubCleanOnly ? chkHubCleanOnly.checked : true;

    if (!btnConfirmLoadFromServerHub) return;
    btnConfirmLoadFromServerHub.disabled = true;
    const oldBtnHtml = btnConfirmLoadFromServerHub.innerHTML;
    btnConfirmLoadFromServerHub.innerHTML = `<span>⏳ Đang tải ${formatNumberVN(qty)} KOC từ Server...</span>`;

    try {
      const queryParams = new URLSearchParams({
        shopId,
        category: cat === "all" ? "" : cat,
        limit: String(qty),
        cleanOnly: String(cleanOnly),
      });

      const resp = await fetch(`http://localhost:8080/api/v1/koc/clean-for-shop?${queryParams.toString()}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!resp.ok) {
        throw new Error(`HTTP Error: ${resp.status}`);
      }

      const json = await resp.json();
      if (!json.success || !json.data || !Array.isArray(json.data.records) || json.data.records.length === 0) {
        alert("Không tìm thấy KOC nào phù hợp trên Server Hub!");
        btnConfirmLoadFromServerHub.disabled = false;
        btnConfirmLoadFromServerHub.innerHTML = oldBtnHtml;
        return;
      }

      const records = json.data.records;
      records.forEach((r) => {
        const oecId = String(r.creator_oec_id || r.creatorOecId || "").trim();
        const handle = String(r.handle || r.username || "").toLowerCase().replace(/^@/, "").trim();
        const meta = {
          creatorOecId: oecId,
          handle: r.handle || handle,
          name: r.name || r.nickname || r.nickName || handle,
          nickname: r.nickname || r.nickName || r.name || handle,
          followers: Number(r.followers || r.follower_count || r.followerCount || 0),
          gmv: Number(r.gmv || r.gmv30d || r.gmv_30d || 0),
          avatar: r.avatar || r.avatar_url || "",
          category: r.category || "",
        };
        if (oecId) kocMetadataMap.set(oecId.toLowerCase(), meta);
        if (handle) kocMetadataMap.set(handle.toLowerCase(), meta);
      });

      const lines = records.map((k) => {
        const handle = String(k.handle || k.username || "").replace(/^@/, "").trim();
        return handle ? `@${handle}` : (k.creator_oec_id || k.creatorOecId || "");
      }).filter(Boolean);

      // Đưa trực tiếp vào ngăn kéo danh sách KOC của Extension
      kocDrawerText.value = lines.join("\n");
      updateKocListFromText();
      normalizeDrawerText();
      updateVipChatBadges();
      saveSettings();

      closeServerHubModal();
      btnConfirmLoadFromServerHub.disabled = false;
      btnConfirmLoadFromServerHub.innerHTML = oldBtnHtml;

      const catText = cat === "all" ? "Tất cả ngành hàng" : cat;
      appendExecLog(`[SERVER HUB] ✅ Đã nạp thành công ${formatNumberVN(lines.length)} KOC ${cleanOnly ? "SẠCH" : ""} vào danh sách mời (Ngành: ${catText}, Shop: ${shopName})!`);

      // Hiển thị hộp thoại xác nhận thành công sang trọng
      showCustomConfirmDialog({
        title: "NẠP KOC THÀNH CÔNG!",
        subtitle: `Đã nạp ${formatNumberVN(lines.length)} KOC sạch chất lượng cao từ Server Hub vào hàng đợi. Bạn có thể kiểm tra danh sách hoặc bấm "Gửi thật" ngay lập tức!`,
        icon: "🎉",
        isDanger: false,
        confirmText: "Đã hiểu",
        cancelText: "Xem danh sách"
      }).then((confirmed) => {
        if (!confirmed) {
          openDrawer();
        }
      });
    } catch (err) {
      alert("Lỗi khi nạp KOC từ Server Hub: " + (err?.message || "Không thể kết nối port 8080"));
      btnConfirmLoadFromServerHub.disabled = false;
      btnConfirmLoadFromServerHub.innerHTML = oldBtnHtml;
    }
  }

  if (btnOpenServerHubModal) btnOpenServerHubModal.addEventListener("click", openServerHubModal);
  if (btnCloseServerHubModal) btnCloseServerHubModal.addEventListener("click", closeServerHubModal);
  if (btnCancelServerHubModal) btnCancelServerHubModal.addEventListener("click", closeServerHubModal);
  if (serverHubBackdrop) serverHubBackdrop.addEventListener("click", closeServerHubModal);
  if (btnConfirmLoadFromServerHub) btnConfirmLoadFromServerHub.addEventListener("click", confirmLoadFromServerHub);

  if (hubCategorySelect) hubCategorySelect.addEventListener("change", refreshHubPreview);
  if (hubQuantitySelect) {
    hubQuantitySelect.addEventListener("change", () => {
      if (hubQuantityInput && hubQuantitySelect.value) {
        hubQuantityInput.value = hubQuantitySelect.value;
      }
      refreshHubPreview();
    });
  }
  if (hubQuantityInput) {
    hubQuantityInput.addEventListener("input", refreshHubPreview);
  }
  if (chkHubCleanOnly) chkHubCleanOnly.addEventListener("change", refreshHubPreview);

  // Hàm nạp KOC từ bên ngoài (Tool Tổng hợp KOC Nhatminh Booking)
  function loadExternalKocs(kocs) {
    if (!Array.isArray(kocs) || kocs.length === 0) return;

    // KIỂM TRA BẢO VỆ: Nếu vừa có kết quả kiểm trùng trước đó (trong vòng 45 phút)
    // Tự động loại bỏ các KOC trùng đã xác định để giữ danh sách KOC sạch đồng nhất
    let hadValidConflictFilter = false;
    try {
      const savedSyncRaw = localStorage.getItem("kocvip_last_conflict_sync");
      const savedSync = savedSyncRaw ? JSON.parse(savedSyncRaw) : null;
      const syncInfo = savedSync || (lastConflictCheckResult ? {
        timestamp: Date.now(),
        duplicateIds: lastConflictCheckResult.idTrung || [],
        duplicateHandles: (Array.isArray(lastConflictCheckResult.creators) ? lastConflictCheckResult.creators : [])
          .filter(c => (lastConflictCheckResult.idTrung || []).includes(String(c.creatorOecId || c.creatorId || "")))
          .map(c => String(c.handle || "").replace(/^@/, "").toLowerCase().trim()).filter(Boolean)
      } : null);

      if (syncInfo && (Date.now() - (syncInfo.timestamp || 0)) < 45 * 60 * 1000) {
        const dupIdSet = new Set((syncInfo.duplicateIds || []).map(String));
        const dupHandleSet = new Set((syncInfo.duplicateHandles || []).map(h => String(h || "").replace(/^@/, "").toLowerCase().trim()).filter(Boolean));

        if (dupIdSet.size > 0 || dupHandleSet.size > 0) {
          const filtered = kocs.filter(k => {
            const cid = String(k.creatorOecId || k.creator_oec_id || k.creatorId || k.id || "").trim();
            const h = String(k.handle || k.username || "").replace(/^@/, "").toLowerCase().trim();
            if (cid && dupIdSet.has(cid)) return false;
            if (h && dupHandleSet.has(h)) return false;
            return true;
          });
          if (filtered.length > 0 && filtered.length < kocs.length) {
            console.log(`[KOC VIP UI] Tự động giữ bộ lọc sạch: bỏ qua ${kocs.length - filtered.length} KOC trùng đã xác định, còn ${filtered.length} KOC.`);
            kocs = filtered;
            hadValidConflictFilter = true;
          }
        }
      }
    } catch (e) {
      console.warn("[KOC VIP UI] Kiểm tra bộ lọc sạch gặp lỗi:", e);
    }

    const lines = kocs.map((k) => {
      const handle = String(k.handle || k.username || "").replace(/^@/, "").trim();
      const oec = String(k.creatorOecId || k.creator_oec_id || k.creatorId || k.id || "").trim();
      if (handle && oec) return `@${handle} ${oec}`;
      return handle ? `@${handle}` : oec;
    }).filter(Boolean);

    console.log("[KOC VIP UI] Nhận được KOC từ ngoài:", kocs.length, "Dòng hợp lệ:", lines.length);

    if (lines.length === 0) return;

    // Đưa vào ô nhập Drawer
    if (kocDrawerText) {
      kocDrawerText.value = lines.join("\n");
    }

    // Cập nhật state kocList
    updateKocListFromText();
    normalizeDrawerText();
    isSettingsLoaded = true;
    saveSettings();

    // Nếu không phải vừa lọc trùng xong thì mới reset trạng thái kiểm trùng
    if (!hadValidConflictFilter) {
      lastConflictCheckResult = null;
      lastCleanCheckCache = null;
      try {
        chrome.storage.local.remove(["kocvip_last_clean_cache", "kocvip_last_conflict_result"]);
      } catch {}

      if (conflictResultBadge) {
        conflictResultBadge.style.display = "none";
        conflictResultBadge.innerHTML = "";
      }
      if (btnConflictCheck) {
        btnConflictCheck.classList.remove("checked-highlight");
      }
      if (btnSendReal) {
        btnSendReal.textContent = "🚀 Gửi thật";
        btnSendReal.classList.remove("btn-send-real-ready");
        btnSendReal.title = "Gửi lời mời trực tiếp đến TikTok";
      }
    } else {
      if (btnSendReal && kocList.length > 0) {
        btnSendReal.textContent = `🚀 Gửi thật (${formatNumberVN(kocList.length)} KOC sạch)`;
        btnSendReal.classList.add("btn-send-real-ready");
      }
      if (btnConflictCheck) {
        btnConflictCheck.classList.add("checked-highlight");
      }
    }

    // Cập nhật badge
    const total = kocList.length;
    if (chipKocCount) {
      chipKocCount.textContent = `${formatNumberVN(total)} KOC ▾`;
    }

    if (statusQuickText) {
      statusQuickText.textContent = `✅ Đã nhận ${formatNumberVN(total)} KOC từ Tổng hợp KOC!`;
      setTimeout(() => {
        if (statusQuickText) statusQuickText.textContent = "";
      }, 5000);
    }
  }

  // 1. Kiểm tra KOC pending trong localStorage nội bộ
  try {
    const pendingKocsJson = localStorage.getItem("kocvip_pending_import_kocs");
    if (pendingKocsJson) {
      const pendingKocs = JSON.parse(pendingKocsJson);
      localStorage.removeItem("kocvip_pending_import_kocs");
      if (Array.isArray(pendingKocs) && pendingKocs.length > 0) {
        setTimeout(() => loadExternalKocs(pendingKocs), 100);
      }
    }
  } catch {}

  // 2. Kiểm tra KOC pending trong chrome.storage.local (Đồng bộ từ STONK/Content Script)
  try {
    if (typeof chrome !== "undefined" && chrome?.storage?.local) {
      chrome.storage.local.get("kocvip_pending_import_kocs", (res) => {
        const kocs = res?.kocvip_pending_import_kocs;
        if (Array.isArray(kocs) && kocs.length > 0) {
          loadExternalKocs(kocs);
          chrome.storage.local.remove("kocvip_pending_import_kocs");
        }
      });

      chrome.storage.onChanged.addListener((changes, area) => {
        if (area === "local" && changes.kocvip_pending_import_kocs?.newValue) {
          const kocs = changes.kocvip_pending_import_kocs.newValue;
          if (Array.isArray(kocs) && kocs.length > 0) {
            loadExternalKocs(kocs);
            chrome.storage.local.remove("kocvip_pending_import_kocs");
          }
        }
      });
    }
  } catch {}

  // 3. Lắng nghe thông điệp postMessage từ bên ngoài
  window.addEventListener("message", (e) => {
    if (e.data?.type === "KOCVIP_LOAD_EXTERNAL_KOCS" && Array.isArray(e.data.kocs)) {
      try {
        window.parent.postMessage({ type: "KOCVIP_LOAD_EXTERNAL_KOCS_ACK" }, "*");
      } catch {}
      loadExternalKocs(e.data.kocs);
    }
  });

  // Báo cho tab cha biết UI đã sẵn sàng nhận KOC
  try {
    window.parent.postMessage({ type: "KOCVIP_UI_READY" }, "*");
    setTimeout(() => {
      try { window.parent.postMessage({ type: "KOCVIP_UI_READY" }, "*"); } catch {}
    }, 200);
  } catch {}

  // ========================================================
  // BẢNG TỔNG KOC & BỘ LỌC CHỌN NHẮN TIN VIP (KOC TABLE MODAL)
  // ========================================================
  let selectedVipChatKocIds = new Set();
  let kocMetadataMap = new Map();
  let currentKocTableSort = "gmv:desc";
  let currentKocTableSearch = "";

  function getKocKey(k) {
    if (!k) return "";
    const oec = String(k.creatorOecId || k.creator_oec_id || "").trim();
    if (oec) return oec.toLowerCase();
    const h = String(k.handle || k.username || "").toLowerCase().replace(/^@/, "").trim();
    return h;
  }

  function getKocMeta(k) {
    const key = getKocKey(k);
    const meta = kocMetadataMap.get(key) || {};
    return {
      handle: k.handle || meta.handle || "",
      creatorOecId: k.creatorOecId || meta.creatorOecId || "",
      name: meta.name || meta.nickname || (k.handle ? `@${k.handle}` : (k.creatorOecId || "KOC")),
      followers: Number(meta.followers || meta.follower_count || 0),
      gmv: Number(meta.gmv || meta.gmv30d || meta.gmv_30d || 0),
      avatar: meta.avatar || meta.avatar_url || "",
      category: meta.category || "",
    };
  }

  function formatShortMoneyVN(amount) {
    if (!amount || isNaN(amount) || amount <= 0) return "0 đ";
    if (amount >= 1e9) {
      return (amount / 1e9).toFixed(1).replace(/\.0$/, "") + " Tỷ";
    }
    if (amount >= 1e6) {
      return (amount / 1e6).toFixed(1).replace(/\.0$/, "") + " Tr";
    }
    if (amount >= 1e3) {
      return (amount / 1e3).toFixed(0) + " K";
    }
    return formatNumberVN(Math.round(amount)) + " đ";
  }

  function formatShortFollowers(num) {
    if (!num || isNaN(num) || num <= 0) return "-";
    if (num >= 1e6) {
      return (num / 1e6).toFixed(1).replace(/\.0$/, "") + "M";
    }
    if (num >= 1e3) {
      return (num / 1e3).toFixed(1).replace(/\.0$/, "") + "K";
    }
    return formatNumberVN(num);
  }

  function updateVipChatBadges() {
    const total = kocList.length;
    const selectedCount = selectedVipChatKocIds.size;

    if (badgeVipChatCount) {
      if (selectedCount === 0) {
        badgeVipChatCount.textContent = total > 0 ? "Tất cả" : "0 KOC";
        badgeVipChatCount.style.background = "#fff";
        badgeVipChatCount.style.color = "#15803d";
      } else {
        badgeVipChatCount.textContent = `${formatNumberVN(selectedCount)} KOC VIP`;
        badgeVipChatCount.style.background = "#fef08a";
        badgeVipChatCount.style.color = "#854d0e";
      }
    }

    if (kocTableVipCountBadge) {
      kocTableVipCountBadge.textContent = `${formatNumberVN(selectedCount)} / ${formatNumberVN(total)}`;
    }
    if (kocTableVipPercentBadge) {
      const pct = total > 0 ? Math.round((selectedCount / total) * 100) : 0;
      kocTableVipPercentBadge.textContent = `(${pct}%)`;
    }
    if (btnConfirmVipChatBadge) {
      btnConfirmVipChatBadge.textContent = selectedCount === 0 ? "Toàn bộ KOC" : `${formatNumberVN(selectedCount)} KOC`;
    }
    if (kocTableTotalBadge) {
      kocTableTotalBadge.textContent = `${formatNumberVN(total)} KOC`;
    }
  }

  function openKocTableModal() {
    if (!kocList || kocList.length === 0) {
      updateKocListFromText();
    }
    if (kocTableModalOverlay) {
      kocTableModalOverlay.removeAttribute("hidden");
      kocTableModalOverlay.style.display = "flex";
      renderKocTable();
      updateVipChatBadges();

      // Tự động đồng bộ từ Server nếu đa phần KOC chưa có thông tin followers/gmv
      const missingCount = kocList.slice(0, 50).filter(k => {
        const m = getKocMeta(k);
        return m.followers === 0 && m.gmv === 0;
      }).length;
      if (missingCount > 10) {
        syncKocMetadataFromServer(true);
      }
    }
  }

  function closeKocTableModal() {
    if (kocTableModalOverlay) {
      kocTableModalOverlay.hidden = true;
      kocTableModalOverlay.style.display = "none";
    }
  }

  function renderKocTable() {
    if (!kocTableTbody) return;
    const query = (currentKocTableSearch || "").trim().toLowerCase();

    // 1. Lọc theo tìm kiếm
    let filtered = kocList.filter((k, idx) => {
      if (!query) return true;
      const meta = getKocMeta(k);
      const h = String(meta.handle || "").toLowerCase();
      const n = String(meta.name || "").toLowerCase();
      const id = String(meta.creatorOecId || "").toLowerCase();
      return h.includes(query) || n.includes(query) || id.includes(query) || String(idx + 1) === query;
    });

    // 2. Sắp xếp
    filtered.sort((a, b) => {
      const metaA = getKocMeta(a);
      const metaB = getKocMeta(b);
      const keyA = getKocKey(a);
      const keyB = getKocKey(b);
      const isSelA = selectedVipChatKocIds.has(keyA);
      const isSelB = selectedVipChatKocIds.has(keyB);

      if (currentKocTableSort === "selected:first") {
        if (isSelA && !isSelB) return -1;
        if (!isSelA && isSelB) return 1;
        return (metaB.gmv || 0) - (metaA.gmv || 0);
      }
      if (currentKocTableSort === "gmv:desc") {
        return (metaB.gmv || 0) - (metaA.gmv || 0);
      }
      if (currentKocTableSort === "gmv:asc") {
        return (metaA.gmv || 0) - (metaB.gmv || 0);
      }
      if (currentKocTableSort === "followers:desc") {
        return (metaB.followers || 0) - (metaA.followers || 0);
      }
      if (currentKocTableSort === "followers:asc") {
        return (metaA.followers || 0) - (metaB.followers || 0);
      }
      if (currentKocTableSort === "name:asc") {
        return String(metaA.name).localeCompare(String(metaB.name));
      }
      return 0;
    });

    if (filtered.length === 0) {
      kocTableTbody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align: center; padding: 40px; color: #94a3b8;">
            ${query ? `Không tìm thấy KOC nào khớp với từ khóa "<b>${escapeHtml(query)}</b>"` : 'Chưa có KOC nào trong danh sách. Hãy dán KOC hoặc nạp từ Server Hub!'}
          </td>
        </tr>`;
      if (chkKocTableSelectAllMaster) chkKocTableSelectAllMaster.checked = false;
      return;
    }

    // Cập nhật trạng thái Master Checkbox
    if (chkKocTableSelectAllMaster) {
      const allSelected = filtered.every(k => selectedVipChatKocIds.has(getKocKey(k)));
      chkKocTableSelectAllMaster.checked = allSelected && filtered.length > 0;
    }

    // Hiển thị danh sách KOC (lên đến 5.000 KOC)
    const displayList = filtered.slice(0, 5000);

    const rowsHtml = displayList.map((k, idx) => {
      const key = getKocKey(k);
      const meta = getKocMeta(k);
      const isSelected = selectedVipChatKocIds.has(key);
      const handleClean = String(meta.handle || "").replace(/^@/, "");
      const tiktokUrl = handleClean ? `https://www.tiktok.com/@${handleClean}` : "#";

      const avatarHtml = meta.avatar
        ? `<img class="koc-avatar-img" src="${meta.avatar}" alt="${meta.name}" data-initial="${(meta.name || 'K').charAt(0).toUpperCase()}">`
        : `<div class="koc-avatar-placeholder">${(meta.name || 'K').charAt(0).toUpperCase()}</div>`;

      return `
        <tr class="${isSelected ? 'is-selected-row' : ''}" data-koc-key="${key}">
          <td style="text-align: center;">
            <input type="checkbox" class="square-chk koc-row-chk" data-key="${key}" ${isSelected ? 'checked' : ''}>
          </td>
          <td style="text-align: center; color: #64748b; font-weight: 600; font-size: 11.5px;">
            ${idx + 1}
          </td>
          <td>
            <div class="koc-user-cell">
              ${avatarHtml}
              <div class="koc-meta-col">
                <span class="koc-meta-name" title="${meta.name}">${escapeHtml(meta.name)}</span>
                <div class="koc-meta-handle-row">
                  ${handleClean ? `<a class="koc-meta-handle" href="${tiktokUrl}" target="_blank" rel="noopener">@${handleClean}</a>` : `<span class="koc-meta-id">ID: ${meta.creatorOecId}</span>`}
                  ${meta.creatorOecId && handleClean ? `<span class="koc-meta-id" title="TikTok OEC ID">(${meta.creatorOecId.slice(-6)})</span>` : ''}
                </div>
              </div>
            </div>
          </td>
          <td style="text-align: right;">
            <span class="koc-follow-badge" title="${formatNumberVN(meta.followers)} người theo dõi">
              ${formatShortFollowers(meta.followers)}
            </span>
          </td>
          <td style="text-align: right;">
            <span class="koc-gmv-badge" title="Doanh số ước tính 30 ngày: ${formatNumberVN(meta.gmv)} đ">
              ${formatShortMoneyVN(meta.gmv)}
            </span>
          </td>
          <td style="text-align: center;">
            ${isSelected 
              ? '<span class="koc-chat-status-pill selected">✓ Gửi tin VIP</span>'
              : '<span class="koc-chat-status-pill skipped">Chỉ mời</span>'
            }
          </td>
        </tr>`;
    }).join("");

    kocTableTbody.innerHTML = rowsHtml;

    // Gắn sự kiện click vào checkbox dòng
    kocTableTbody.querySelectorAll(".koc-row-chk").forEach(chk => {
      chk.addEventListener("change", () => {
        const key = chk.dataset.key;
        if (chk.checked) {
          selectedVipChatKocIds.add(key);
        } else {
          selectedVipChatKocIds.delete(key);
        }
        updateVipChatBadges();
        const tr = chk.closest("tr");
        if (tr) {
          tr.classList.toggle("is-selected-row", chk.checked);
          const pill = tr.querySelector(".koc-chat-status-pill");
          if (pill) {
            pill.className = `koc-chat-status-pill ${chk.checked ? 'selected' : 'skipped'}`;
            pill.textContent = chk.checked ? '✓ Gửi tin VIP' : 'Chỉ mời';
          }
        }
        saveSettings();
      });
    });
  }

  async function syncKocMetadataFromServer(silent = false) {
    if (!kocList || kocList.length === 0) return;
    if (btnSyncKocServerData && !silent) {
      btnSyncKocServerData.disabled = true;
      btnSyncKocServerData.innerHTML = `<span>⏳ Đang gọi Server Hub...</span>`;
    }

    try {
      const keys = kocList.map(k => getKocKey(k)).filter(Boolean);
      const resp = await fetch("http://localhost:8080/api/v1/koc/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keys: keys.slice(0, 20000) }),
      });

      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const json = await resp.json();
      if (json.success && Array.isArray(json.records)) {
        json.records.forEach(r => {
          const oecId = String(r.creator_oec_id || r.creatorOecId || "").trim();
          const handle = String(r.handle || r.username || "").toLowerCase().replace(/^@/, "").trim();
          const meta = {
            creatorOecId: oecId,
            handle: r.handle || handle,
            name: r.name || r.nickname || r.nickName || handle,
            nickname: r.nickname || r.nickName || r.name || handle,
            followers: Number(r.followers || r.follower_count || r.followerCount || 0),
            gmv: Number(r.gmv || r.gmv30d || r.gmv_30d || 0),
            avatar: r.avatar || r.avatar_url || "",
            category: r.category || "",
          };
          if (oecId) kocMetadataMap.set(oecId.toLowerCase(), meta);
          if (handle) kocMetadataMap.set(handle.toLowerCase(), meta);
        });

        renderKocTable();
        updateVipChatBadges();
        if (!silent) {
          appendExecLog(`[KOC VIP TABLE] ✅ Đã đồng bộ thành công Followers & GMV cho ${formatNumberVN(json.records.length)} KOC từ Server Hub!`);
        }
      }
    } catch (err) {
      if (!silent) {
        appendExecLog(`[KOC VIP TABLE ⚠️] Không thể kết nối Server Hub: ${err.message}`, true);
      }
    } finally {
      if (btnSyncKocServerData) {
        btnSyncKocServerData.disabled = false;
        btnSyncKocServerData.innerHTML = `<span>🔄 Đồng bộ GMV & Follower Server</span>`;
      }
    }
  }

  // Gắn sự kiện các nút mở/đóng modal KOC Table
  if (btnOpenKocChatTable) btnOpenKocChatTable.addEventListener("click", openKocTableModal);
  if (btnCloseKocTableModal) btnCloseKocTableModal.addEventListener("click", closeKocTableModal);
  if (btnCancelKocTableModal) btnCancelKocTableModal.addEventListener("click", closeKocTableModal);
  if (kocTableModalBackdrop) kocTableModalBackdrop.addEventListener("click", closeKocTableModal);
  if (btnConfirmVipChatList) {
    btnConfirmVipChatList.addEventListener("click", () => {
      closeKocTableModal();
      saveSettings();
      updateVipChatBadges();
      const count = selectedVipChatKocIds.size;
      const total = kocList.length;
      appendExecLog(`[KOC VIP] 💾 Đã lưu cấu hình gửi tin: ${count === 0 ? `Toàn bộ ${formatNumberVN(total)}` : formatNumberVN(count)} KOC được chọn nhận tin Cooperation Chat.`);
    });
  }

  // Tìm kiếm KOC
  if (inputSearchKocTable) {
    inputSearchKocTable.addEventListener("input", (e) => {
      currentKocTableSearch = e.target.value;
      renderKocTable();
    });
  }

  // Sắp xếp KOC
  if (selectSortKocTable) {
    selectSortKocTable.addEventListener("change", (e) => {
      currentKocTableSort = e.target.value;
      renderKocTable();
    });
  }

  // Đồng bộ Server
  if (btnSyncKocServerData) {
    btnSyncKocServerData.addEventListener("click", () => syncKocMetadataFromServer(false));
  }

  // Các nút chọn nhanh
  if (btnSelectTop30Gmv) {
    btnSelectTop30Gmv.addEventListener("click", () => {
      const sorted = [...kocList].sort((a, b) => (getKocMeta(b).gmv || 0) - (getKocMeta(a).gmv || 0));
      selectedVipChatKocIds.clear();
      sorted.slice(0, 30).forEach(k => selectedVipChatKocIds.add(getKocKey(k)));
      currentKocTableSort = "gmv:desc";
      if (selectSortKocTable) selectSortKocTable.value = "gmv:desc";
      renderKocTable();
      updateVipChatBadges();
      saveSettings();
    });
  }

  if (btnSelectTop50Gmv) {
    btnSelectTop50Gmv.addEventListener("click", () => {
      const sorted = [...kocList].sort((a, b) => (getKocMeta(b).gmv || 0) - (getKocMeta(a).gmv || 0));
      selectedVipChatKocIds.clear();
      sorted.slice(0, 50).forEach(k => selectedVipChatKocIds.add(getKocKey(k)));
      currentKocTableSort = "gmv:desc";
      if (selectSortKocTable) selectSortKocTable.value = "gmv:desc";
      renderKocTable();
      updateVipChatBadges();
      saveSettings();
    });
  }

  if (btnSelectTop50Follow) {
    btnSelectTop50Follow.addEventListener("click", () => {
      const sorted = [...kocList].sort((a, b) => (getKocMeta(b).followers || 0) - (getKocMeta(a).followers || 0));
      selectedVipChatKocIds.clear();
      sorted.slice(0, 50).forEach(k => selectedVipChatKocIds.add(getKocKey(k)));
      currentKocTableSort = "followers:desc";
      if (selectSortKocTable) selectSortKocTable.value = "followers:desc";
      renderKocTable();
      updateVipChatBadges();
      saveSettings();
    });
  }

  if (btnSelectAllKocTable) {
    btnSelectAllKocTable.addEventListener("click", () => {
      kocList.forEach(k => selectedVipChatKocIds.add(getKocKey(k)));
      renderKocTable();
      updateVipChatBadges();
      saveSettings();
    });
  }

  if (btnUnselectAllKocTable) {
    btnUnselectAllKocTable.addEventListener("click", () => {
      selectedVipChatKocIds.clear();
      renderKocTable();
      updateVipChatBadges();
      saveSettings();
    });
  }

  // Master Checkbox
  if (chkKocTableSelectAllMaster) {
    chkKocTableSelectAllMaster.addEventListener("change", (e) => {
      const checked = e.target.checked;
      const query = (currentKocTableSearch || "").trim().toLowerCase();
      kocList.forEach(k => {
        if (query) {
          const meta = getKocMeta(k);
          const h = String(meta.handle || "").toLowerCase();
          const n = String(meta.name || "").toLowerCase();
          const id = String(meta.creatorOecId || "").toLowerCase();
          if (!h.includes(query) && !n.includes(query) && !id.includes(query)) return;
        }
        const key = getKocKey(k);
        if (checked) {
          selectedVipChatKocIds.add(key);
        } else {
          selectedVipChatKocIds.delete(key);
        }
      });
      renderKocTable();
      updateVipChatBadges();
      saveSettings();
    });
  }

  // Click vào tiêu đề cột để đảo chiều sort
  if (thSortFollowers) {
    thSortFollowers.addEventListener("click", () => {
      currentKocTableSort = currentKocTableSort === "followers:desc" ? "followers:asc" : "followers:desc";
      if (selectSortKocTable) selectSortKocTable.value = currentKocTableSort;
      renderKocTable();
    });
  }

  if (thSortGmv) {
    thSortGmv.addEventListener("click", () => {
      currentKocTableSort = currentKocTableSort === "gmv:desc" ? "gmv:asc" : "gmv:desc";
      if (selectSortKocTable) selectSortKocTable.value = currentKocTableSort;
      renderKocTable();
    });
  }

  loadAdvancedSettings();

  // Tự động nạp sản phẩm lần đầu khi mở popup (dùng cache nếu cùng shop, chỉ quét khi là shop mới)
  fetchProducts(false);
});

// =========================================================================
// ĐỒNG BỘ 2 CHIỀU VỚI SERVER HUB (http://localhost:8080)
// =========================================================================
async function pullSamplesFromServer(shopId) {
  try {
    const stored = await chrome.storage.local.get(["kocvip_last_shop_id", "kocvip_shop_name"]);
    const targetShopId = String(shopId || stored?.kocvip_last_shop_id || "").trim();
    if (!targetShopId) {
      console.warn("[pullSamplesFromServer] Chưa xác định shop_id");
      return { success: false, message: "Chưa chọn shop" };
    }

    const url = `http://localhost:8080/api/v1/samples/list?shop_id=${encodeURIComponent(targetShopId)}&limit=10000`;
    const res = await fetch(url, { method: "GET" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data || data.success === false) {
      throw new Error(data?.message || data?.error || "Server Hub không có phản hồi");
    }

    const records = Array.isArray(data.records) ? data.records : (Array.isArray(data.data?.records) ? data.data.records : []);
    if (!records.length) {
      console.log("[pullSamplesFromServer] Server Hub chưa có bản ghi nào");
      return { success: true, count: 0 };
    }

    const restoreRes = await chrome.runtime.sendMessage({
      type: "STONK_SERVER_HUB_RESTORE_SAMPLES",
      payload: {
        shopId: targetShopId,
        region: "VN",
        records,
      }
    });

    console.log(`[pullSamplesFromServer] Đã khôi phục ${records.length} bản ghi từ Server Hub`);
    return { success: true, total: records.length, restoreRes };
  } catch (err) {
    console.error("[pullSamplesFromServer] Lỗi:", err);
    return { success: false, error: err?.message };
  }
}
globalThis.pullSamplesFromServer = pullSamplesFromServer;

// Global image error handler to prevent CSP violations from inline onerror
window.addEventListener('error', (e) => {
  if (e.target && e.target.classList && e.target.classList.contains('koc-avatar-img')) {
    const parent = e.target.parentElement;
    if (parent) {
      const initial = e.target.getAttribute('data-initial') || 'K';
      parent.innerHTML = `<div class="koc-avatar-placeholder">${initial}</div>`;
    }
  }
}, true);
