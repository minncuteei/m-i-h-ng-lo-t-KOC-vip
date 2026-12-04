/**
 * KOC VIP - TAP / TSP Bulk Registration Engine & UI Controller
 * Module hoàn toàn độc lập, an toàn, chạy trực tiếp trên ngữ cảnh TikTok Affiliate
 */

document.addEventListener("DOMContentLoaded", async () => {
  // ==========================================
  // 1. DOM ELEMENTS
  // ==========================================
  // Header & Navigation
  const btnBackToInvite = document.getElementById("btnBackToInvite");
  const btnClose = document.getElementById("btnClose");
  const btnMinimize = document.getElementById("btnMinimize");
  const btnMaximize = document.getElementById("btnMaximize");
  const btnCancel = document.getElementById("btnCancel");
  const btnFooterHistory = document.getElementById("btnFooterHistory");
  const btnOpenHistory = document.getElementById("btnOpenHistory");
  const historyCountBadge = document.getElementById("historyCountBadge");
  const shopStatusText = document.getElementById("shopStatusText");
  const btnSyncShopManual = document.getElementById("btnSyncShopManual");

  // Chips
  const chipProdCount = document.getElementById("chipProdCount");
  const chipTapCount = document.getElementById("chipTapCount");
  const btnChipSelectedProducts = document.getElementById("btnChipSelectedProducts");
  const btnChipLoadedTaps = document.getElementById("btnChipLoadedTaps");
  const btnOpenExcelModal = document.getElementById("btnOpenExcelModal");

  // Cột 1: Cấu hình
  const inputCampaignBatchName = document.getElementById("inputCampaignBatchName");
  const inputTotalCommission = document.getElementById("inputTotalCommission");
  const inputAdsCommission = document.getElementById("inputAdsCommission");
  const chkSkipHighCommission = document.getElementById("chkSkipHighCommission");
  const inputMaxAllowedCommission = document.getElementById("inputMaxAllowedCommission");
  const chkEnableSample = document.getElementById("chkEnableSample");
  const sampleQuotaGroup = document.getElementById("sampleQuotaGroup");
  const inputSampleQuota = document.getElementById("inputSampleQuota");
  const totalSampleEstimated = document.getElementById("totalSampleEstimated");
  const selectedProductStockDisplay = document.getElementById("selectedProductStockDisplay");
  const inputPhone = document.getElementById("inputPhone");
  const inputEmail = document.getElementById("inputEmail");
  const selectSafeDelay = document.getElementById("selectSafeDelay");

  // Cột 2: Sản phẩm
  const btnScanProducts = document.getElementById("btnScanProducts");
  const inputProductSearch = document.getElementById("inputProductSearch");
  const chkSelectAllProducts = document.getElementById("chkSelectAllProducts");
  const lblSelectAllText = document.getElementById("lblSelectAllText");
  const selectProductSort = document.getElementById("selectProductSort");
  const inputManualPid = document.getElementById("inputManualPid");
  const btnAddManualPid = document.getElementById("btnAddManualPid");
  const productSummaryText = document.getElementById("productSummaryText");
  const productListContainer = document.getElementById("productListContainer");

  // Quản lý hoa hồng từng sản phẩm (Modal)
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
  const commAddMoreProducts = document.getElementById("commAddMoreProducts");

  // Cột 3: Nguồn TAP & Xem trước
  const tabBtnManualIds = document.getElementById("tabBtnManualIds");
  const tabBtnExcel = document.getElementById("tabBtnExcel");
  const tabContentManual = document.getElementById("tabContentManual");
  const tabContentExcel = document.getElementById("tabContentExcel");
  const textareaCampaignIds = document.getElementById("textareaCampaignIds");
  const idParseStatus = document.getElementById("idParseStatus");
  const excelDropZone = document.getElementById("excelDropZone");
  const excelFileInput = document.getElementById("excelFileInput");
  const btnTriggerExcelUpload = document.getElementById("btnTriggerExcelUpload");
  const excelFilterRow = document.getElementById("excelFilterRow");
  const excelLoadedCountBadge = document.getElementById("excelLoadedCountBadge");
  const btnFilterSafeCommission = document.getElementById("btnFilterSafeCommission");
  const totalTapsReadyCount = document.getElementById("totalTapsReadyCount");
  const btnClearAllTaps = document.getElementById("btnClearAllTaps");
  const tapEmptyState = document.getElementById("tapEmptyState");
  const tapPreviewTable = document.getElementById("tapPreviewTable");
  const tapPreviewTableBody = document.getElementById("tapPreviewTableBody");

  // Preview Card & Check Buttons
  const btnCheckAgencyInfo = document.getElementById("btnCheckAgencyInfo");
  const btnOpenFirstCampaignLink = document.getElementById("btnOpenFirstCampaignLink");
  const previewSelectedProductName = document.getElementById("previewSelectedProductName");
  const previewSelectedProductCount = document.getElementById("previewSelectedProductCount");
  const previewProductsList = document.getElementById("previewProductsList");
  const previewTotalTapsCount = document.getElementById("previewTotalTapsCount");
  const previewCommissionRate = document.getElementById("previewCommissionRate");
  const previewSampleQuota = document.getElementById("previewSampleQuota");
  const previewEstimatedDuration = document.getElementById("previewEstimatedDuration");

  // Footer & Actions
  const footerStatusText = document.getElementById("footerStatusText");
  const btnValidateConfig = document.getElementById("btnValidateConfig");
  const btnStartBulkRegister = document.getElementById("btnStartBulkRegister");

  // Progress Overlay
  const tapProgressOverlay = document.getElementById("tapProgressOverlay");
  const progressSubtitle = document.getElementById("progressSubtitle");
  const btnPauseResumeRun = document.getElementById("btnPauseResumeRun");
  const btnStopRun = document.getElementById("btnStopRun");
  const statCompleted = document.getElementById("statCompleted");
  const statSuccess = document.getElementById("statSuccess");
  const statSkipped = document.getElementById("statSkipped");
  const statFailed = document.getElementById("statFailed");
  const progressBarFill = document.getElementById("progressBarFill");
  const progressBarText = document.getElementById("progressBarText");
  const progressBarETA = document.getElementById("progressBarETA");
  const liveLogContainer = document.getElementById("liveLogContainer");
  const btnExportExcelReport = document.getElementById("btnExportExcelReport");
  const btnCloseProgressModal = document.getElementById("btnCloseProgressModal");

  // ==========================================
  // 2. STATE MANAGEMENT
  // ==========================================
  let activeTikTokTab = null;
  let currentShopId = "";
  let currentShopName = "";
  let rawProducts = [];
  let selectedProductIds = new Set();
  let productCommissionMap = new Map(); // pid -> { commission: number, adsCommission: number, adsEnabled: boolean }
  let commTableSelectedIds = new Set();
  let loadedTapsList = []; // Mảng đối tượng { campaignId, partnerName, commissionRateReq, status, log }
  let isScanningProducts = false;
  let isRunning = false;
  let isPaused = false;
  let shouldStop = false;
  let currentRunResults = [];

  const DRAFT_STORAGE_KEY = "kocvip_tap_draft_state_v1";

  // ==========================================
  // 3. INITIALIZATION
  // ==========================================
  async function init() {
    setupWindowControls();
    setupNavigation();
    setupTabSwitchers();
    setupConfigEvents();
    setupProductEvents();
    setupCommissionModalEvents();
    setupTapSourceEvents();
    setupExcelUpload();
    setupExecutionEvents();

    loadCachedDefaults();
    loadDraftState();
    const hasLocalProducts = loadCachedProducts();
    await detectShopTab();

    // Nếu chưa có sản phẩm nào trong cache, bắt buộc fetch từ Shop
    if (!hasLocalProducts || rawProducts.length === 0) {
      await fetchProductsFromShop();
    } else {
      // Đã có cache: làm mới ngầm trong nền, người dùng có giao diện ngay lập tức 0ms
      fetchProductsFromShop(false).catch(() => {});
    }
    updateHistoryCountBadge();

    window.addEventListener("beforeunload", saveDraftState);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) saveDraftState();
    });
  }

  function setupNavigation() {
    btnBackToInvite?.addEventListener("click", () => {
      window.location.href = "index.html";
    });
  }

  function setupWindowControls() {
    const handleClose = () => {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: "KOCVIP_MINIMIZE_OVERLAY" }, "*");
      } else {
        window.close();
      }
    };
    btnClose?.addEventListener("click", handleClose);
    btnCancel?.addEventListener("click", handleClose);
    btnMinimize?.addEventListener("click", handleClose);
    btnMaximize?.addEventListener("click", () => {
      window.parent?.postMessage({ type: "KOCVIP_TOGGLE_MAXIMIZE" }, "*");
    });

    const showHistorySummary = () => {
      try {
        const history = JSON.parse(localStorage.getItem("kocvip_tap_history") || "[]");
        if (!history.length) {
          alert("Chưa có lịch sử đợt đăng ký TAP/TSP nào được ghi nhận trên máy này.");
          return;
        }
        const summary = history.slice(0, 10).map((h, i) => 
          `${i + 1}. [${new Date(h.timestamp).toLocaleString("vi-VN")}] ${h.name || "Đợt đăng ký TAP"}: ${h.total || 0} đối tác (Thành công: ${h.success || 0}, Thất bại: ${h.failed || 0})`
        ).join("\n\n");
        alert(`📜 LỊCH SỬ CÁC ĐỢT ĐĂNG KÝ TAP/TSP GẦN NHẤT:\n\n${summary}`);
      } catch (err) {
        alert("Lỗi khi đọc lịch sử: " + err.message);
      }
    };
    btnOpenHistory?.addEventListener("click", showHistorySummary);
    btnFooterHistory?.addEventListener("click", showHistorySummary);
  }

  function loadCachedDefaults() {
    const savedPhone = localStorage.getItem("kocvip_tap_phone") || localStorage.getItem("kocvip_last_phone") || "0943102588";
    if (inputPhone && !inputPhone.value) inputPhone.value = savedPhone || "0943102588";

    let savedEmail = localStorage.getItem("kocvip_tap_email") || "";
    if (!savedEmail || savedEmail === "brand@chamvn.com") {
      savedEmail = "nhatminh.ecommerce@gmail.com";
      localStorage.setItem("kocvip_tap_email", savedEmail);
    }
    if (inputEmail && !inputEmail.value) inputEmail.value = savedEmail;
  }

  function loadCachedProducts() {
    try {
      const cached = localStorage.getItem("kocvip_tap_cached_products");
      if (cached) {
        const list = JSON.parse(cached);
        if (Array.isArray(list) && list.length > 0) {
          rawProducts = list;
          const cachedShop = localStorage.getItem("kocvip_tap_cached_shop_name");
          if (cachedShop) {
            currentShopName = cachedShop;
            if (shopStatusText) {
              shopStatusText.textContent = `TikTok Shop: ${currentShopName} [Sẵn sàng]`;
            }
          }
          updateCommissionBadge();
          renderProducts();
          updateLiveCalculations();
          console.log("[TAP-TSP] Đã nạp tức thì", list.length, "sản phẩm từ LocalStorage");
          return true;
        }
      }
    } catch (e) {
      console.warn("[TAP-TSP] Lỗi nạp cache sản phẩm:", e);
    }
    return false;
  }

  let draftSaveDebounce = null;
  function saveDraftState() {
    clearTimeout(draftSaveDebounce);
    draftSaveDebounce = setTimeout(() => {
      try {
        const draft = {
          batchName: inputCampaignBatchName?.value || "",
          totalCommission: inputTotalCommission?.value || "14",
          adsCommission: inputAdsCommission?.value || "3",
          skipHighCommission: chkSkipHighCommission?.checked ?? true,
          maxAllowedCommission: inputMaxAllowedCommission?.value || "15",
          enableSample: chkEnableSample?.checked ?? true,
          sampleQuota: inputSampleQuota?.value || "20",
          phone: inputPhone?.value || "0943102588",
          email: inputEmail?.value || "nhatminh.ecommerce@gmail.com",
          safeDelay: selectSafeDelay?.value || "2000_3500",
          campaignIdsRaw: textareaCampaignIds?.value || "",
          loadedTapsList: loadedTapsList || [],
          selectedProductIds: Array.from(selectedProductIds),
          productCommissions: Array.from(productCommissionMap.entries()),
          savedAt: Date.now()
        };
        localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
        localStorage.setItem("kocvip_tap_selected_products", JSON.stringify(Array.from(selectedProductIds)));
      } catch (e) {
        console.warn("[TAP-TSP] Error saving draft state:", e);
      }
    }, 120);
  }

  function loadDraftState() {
    try {
      const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (raw) {
        const draft = JSON.parse(raw);
        if (inputCampaignBatchName && draft.batchName !== undefined) inputCampaignBatchName.value = draft.batchName;
        if (inputTotalCommission && draft.totalCommission !== undefined) inputTotalCommission.value = draft.totalCommission;
        if (inputAdsCommission && draft.adsCommission !== undefined) inputAdsCommission.value = draft.adsCommission;
        if (chkSkipHighCommission && draft.skipHighCommission !== undefined) chkSkipHighCommission.checked = draft.skipHighCommission;
        if (inputMaxAllowedCommission && draft.maxAllowedCommission !== undefined) inputMaxAllowedCommission.value = draft.maxAllowedCommission;
        if (chkEnableSample && draft.enableSample !== undefined) {
          chkEnableSample.checked = draft.enableSample;
          if (sampleQuotaGroup) sampleQuotaGroup.style.opacity = draft.enableSample ? "1" : "0.5";
        }
        if (inputSampleQuota && draft.sampleQuota !== undefined) inputSampleQuota.value = draft.sampleQuota;
        if (inputPhone && draft.phone) inputPhone.value = draft.phone;
        if (inputEmail && draft.email) inputEmail.value = draft.email;
        if (selectSafeDelay && draft.safeDelay) selectSafeDelay.value = draft.safeDelay;

        if (Array.isArray(draft.selectedProductIds)) {
          selectedProductIds = new Set(draft.selectedProductIds.map(String));
        }

        if (Array.isArray(draft.productCommissions)) {
          productCommissionMap = new Map(draft.productCommissions);
        }

        if (Array.isArray(draft.loadedTapsList) && draft.loadedTapsList.length > 0) {
          loadedTapsList = draft.loadedTapsList;
          if (textareaCampaignIds && draft.campaignIdsRaw) {
            textareaCampaignIds.value = draft.campaignIdsRaw;
          } else if (textareaCampaignIds) {
            textareaCampaignIds.value = loadedTapsList.map(t => t.campaignId).join("\n");
          }
          renderLoadedTapsTable();
          if (totalTapsReadyCount) totalTapsReadyCount.textContent = loadedTapsList.length;
          if (chipTapCount) chipTapCount.textContent = `${loadedTapsList.length} TAP ▾`;
          if (previewTotalTapsCount) previewTotalTapsCount.textContent = `${loadedTapsList.length} Agency / TAP`;
          if (idParseStatus) idParseStatus.innerHTML = `Đã nhận diện: <strong>${loadedTapsList.length}</strong> Campaign ID hợp lệ`;
          updateLiveCalculations();
        } else if (textareaCampaignIds && draft.campaignIdsRaw) {
          textareaCampaignIds.value = draft.campaignIdsRaw;
          doParseManualCampaignIds();
        }
      } else {
        const savedProds = JSON.parse(localStorage.getItem("kocvip_tap_selected_products") || "[]");
        if (Array.isArray(savedProds)) {
          selectedProductIds = new Set(savedProds.map(String));
        }
      }
    } catch (e) {
      console.warn("[TAP-TSP] Error loading draft state:", e);
    }
  }

  function updateHistoryCountBadge() {
    try {
      const history = JSON.parse(localStorage.getItem("kocvip_tap_history") || "[]");
      if (historyCountBadge) historyCountBadge.textContent = history.length;
    } catch {}
  }

  // ==========================================
  // 4. DETECT SHOP & PRODUCTS
  // ==========================================
  async function detectShopTab() {
    try {
      const res = await chrome.runtime.sendMessage({ type: "KOCVIP_GET_TIKTOK_TAB" });
      if (res?.success && res.tab) {
        activeTikTokTab = res.tab;
        currentShopId = res.tab.shopId || "";
        currentShopName = res.tab.shopName || "ChamVN";
        if (shopStatusText) {
          shopStatusText.textContent = `TikTok Shop: ${currentShopName} [${currentShopId ? currentShopId.slice(-6) : 'Sẵn sàng'}]`;
        }
      } else {
        if (shopStatusText) shopStatusText.textContent = "TikTok Shop: Sẵn sàng kết nối";
      }
    } catch (e) {
      if (shopStatusText) shopStatusText.textContent = "TikTok Shop: Sẵn sàng kết nối";
    }
  }

  btnSyncShopManual?.addEventListener("click", async () => {
    btnSyncShopManual.style.transform = "rotate(360deg)";
    await detectShopTab();
    await fetchProductsFromShop(true);
    setTimeout(() => { btnSyncShopManual.style.transform = "none"; }, 400);
  });

  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  async function fetchProductsFromShop(force = false) {
    if (isScanningProducts) return;
    isScanningProducts = true;
    btnScanProducts.disabled = true;
    btnScanProducts.textContent = "⏳ Đang quét...";
    if (productSummaryText) productSummaryText.textContent = "Đang kết nối kho hàng TikTok Shop...";

    try {
      const res = await chrome.runtime.sendMessage({
        type: "KOCVIP_REFRESH_PRODUCTS",
        payload: { page: 1, pageSize: 100, force: Boolean(force) }
      });

      if (!res?.success) throw new Error(res?.error || "Không thể nạp sản phẩm");
      const list = res.data?.products || [];

      // Nhận diện shop name
      if (res.data?.shopName) {
        currentShopName = res.data.shopName;
        if (shopStatusText) {
          shopStatusText.textContent = `TikTok Shop: ${currentShopName} [${currentShopId ? currentShopId.slice(-6) : 'Sẵn sàng'}]`;
        }
      }

      // Giữ nguyên toàn bộ cấu trúc gốc từ background (bao gồm imageUrl, commissionRate, adsCommissionRate, stock, sales...)
      rawProducts = list;

      // Lưu ngay vào localStorage để lần sau mở lên tức thì không cần gọi API
      try {
        if (Array.isArray(list) && list.length > 0) {
          localStorage.setItem("kocvip_tap_cached_products", JSON.stringify(list));
          if (currentShopName) {
            localStorage.setItem("kocvip_tap_cached_shop_name", currentShopName);
          }
        }
      } catch (eCache) {
        console.warn("[TAP-TSP] Không thể ghi cache sản phẩm:", eCache);
      }

      // Cập nhật badge & khôi phục từ draft/localStorage (KHÔNG tự tiện ép chọn SP)
      updateCommissionBadge();
      renderProducts();
      updateLiveCalculations();
    } catch (err) {
      console.warn("[TAP-TSP] fetchProducts error:", err);
      if (rawProducts.length === 0) {
        renderProducts();
      }
    } finally {
      isScanningProducts = false;
      btnScanProducts.disabled = false;
      btnScanProducts.textContent = "🔄 Quét từ Shop";
    }
  }

  btnScanProducts?.addEventListener("click", () => fetchProductsFromShop(true));

  // ==========================================
  // 5. RENDER PRODUCTS (CHUẨN FORM NHƯ APP.JS / ẢNH 1)
  // ==========================================
  function renderProducts() {
    const query = (inputProductSearch?.value || "").toLowerCase().trim();
    const sort = selectProductSort?.value || "sales:desc";

    let filtered = rawProducts.filter(p => {
      if (!query) return true;
      const titleLower = (p.title || "").toLowerCase();
      const idMatch = String(p.productId || "").includes(query);
      return titleLower.includes(query) || idMatch;
    });

    // Sắp xếp
    filtered.sort((a, b) => {
      if (sort === "stock:desc") return (b.stock || 0) - (a.stock || 0);
      if (sort === "sales:desc") return (b.sales || b.allTimeSales || 0) - (a.sales || a.allTimeSales || 0);
      if (sort === "revenue:desc") return (b.revenue || b.gmv28d || 0) - (a.revenue || a.gmv28d || 0);
      if (sort === "title:asc") return (a.title || "").localeCompare(b.title || "");
      return 0;
    });

    const selectedCount = selectedProductIds.size;
    if (productSummaryText) {
      productSummaryText.innerHTML = `Hiển thị <b>${filtered.length}</b> sản phẩm trên kệ • Đã chọn <b>${selectedCount}</b>/100`;
    }
    if (chipProdCount) {
      chipProdCount.textContent = `${selectedCount} SP ▾`;
    }

    // Đồng bộ trạng thái checkbox Chọn full
    if (chkSelectAllProducts) {
      const isFullSelected = filtered.length > 0 && (
        (filtered.length <= 100 && filtered.every(p => selectedProductIds.has(String(p.productId)))) ||
        (filtered.length > 100 && selectedCount >= 100)
      );
      chkSelectAllProducts.checked = isFullSelected;
      if (lblSelectAllText) {
        lblSelectAllText.textContent = isFullSelected
          ? `Bỏ full (${selectedCount})`
          : `Chọn full (${Math.min(filtered.length, 100)})`;
      }
    }

    if (!filtered.length) {
      productListContainer.innerHTML = `<div style="padding: 24px; text-align: center; color: var(--text-muted);">Không tìm thấy sản phẩm nào khớp bộ lọc.</div>`;
      updateLiveCalculations();
      return;
    }

    const tableHeaderHtml = `
      <div class="prod-table-head">
        <div class="pcol pcol-check">#</div>
        <div class="pcol pcol-prod">Sản phẩm</div>
        <div class="pcol pcol-perf" title="Hiệu suất bán hàng & doanh số 28 ngày qua (Đơn hàng, Doanh thu GMV, Lượt xem)">Hiệu suất</div>
        <div class="pcol pcol-price">Giá bán lẻ</div>
        <div class="pcol pcol-stock">Hàng có sẵn</div>
        <div class="pcol pcol-comm">Hoa hồng</div>
      </div>
    `;

    const rowsHtml = filtered.map((p, idx) => {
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
        ? `Lượt xem: ${viewsCount >= 1000 ? (viewsCount / 1000).toFixed(1) + 'k' : viewsCount.toLocaleString("vi-VN")}`
        : "";

      // 2. Giá bán lẻ & Giá khuyến mãi (chuẩn khoảng giá Seller Center)
      const priceRangeFormatted = p.priceRange || (p.price ? `${Number(p.price).toLocaleString("vi-VN")}₫` : "--");
      const promoRangeFormatted = p.promoRange ? (p.promoRange.startsWith("KM:") ? p.promoRange : `KM: ${p.promoRange}`) : "";

      // 3. Tồn kho
      const stockFormatted = Number(p.stock || 0).toLocaleString("vi-VN");

      // 4. SKU & ID
      const skuCount = Number(p.skuCount || (Array.isArray(p.skus) ? p.skus.length : 0));
      const skuText = skuCount > 0 ? `${skuCount} SKU` : "";

      // 5. Hoa hồng thường & Ads (ưu tiên tỷ lệ thực tế từ TikTok: 8%/12% thường, 3% Ads)
      const commRegText = p.commissionRate != null ? `${p.commissionRate}%` : `${inputTotalCommission?.value || 8}%`;
      const commAdsText = (p.adsCommissionRate != null && p.adsCommissionRate > 0) ? `${p.adsCommissionRate}%` : ((inputAdsCommission?.value && Number(inputAdsCommission.value) > 0) ? `${inputAdsCommission.value}%` : "3%");

      return `
        <label class="invite-product-row ${isSelected ? 'selected' : ''}" data-id="${pStr}">
          <div class="pcol pcol-check">
            <span class="product-stt">${idx + 1}</span>
            <input type="checkbox" class="product-item-chk prod-chk" value="${pStr}" ${isSelected ? 'checked' : ''}>
          </div>
          <div class="pcol pcol-prod" title="${escapeHtml(p.title)}">
            ${p.imageUrl ? `<img src="${p.imageUrl}" alt="" class="prod-thumb" loading="lazy">` : `<div class="invite-product-image-placeholder">📦</div>`}
            <div class="prod-title-group">
              <strong class="prod-title-text">${escapeHtml(p.title)}</strong>
              <div class="prod-meta-line">
                <span class="prod-copy-id" data-id="${pStr}" title="Click để copy Product ID">ID: ${pStr}</span>
              </div>
              ${skuText ? `<div class="prod-sku-line"><span class="prod-sku-count" title="${(p.skus || []).join(', ') || ''}">${skuText}</span></div>` : ""}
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

    // Sự kiện tích chọn sản phẩm
    productListContainer.querySelectorAll(".prod-chk").forEach(chk => {
      chk.addEventListener("change", (e) => {
        const pid = String(e.target.value);
        if (e.target.checked) {
          if (selectedProductIds.size >= 100) {
            e.target.checked = false;
            alert("Tối đa chọn 100 sản phẩm trong một đợt đăng ký.");
            return;
          }
          selectedProductIds.add(pid);
        } else {
          selectedProductIds.delete(pid);
          selectedProductIds.delete(Number(pid));
        }
        renderProducts();
        saveDraftState();
      });
    });

    updateLiveCalculations();
  }

  function setupProductEvents() {
    inputProductSearch?.addEventListener("input", () => renderProducts());
    selectProductSort?.addEventListener("change", () => renderProducts());

    chkSelectAllProducts?.addEventListener("change", (e) => {
      if (e.target.checked) {
        rawProducts.forEach(p => selectedProductIds.add(p.productId));
      } else {
        selectedProductIds.clear();
      }
      renderProducts();
      saveDraftState();
    });

    btnAddManualPid?.addEventListener("click", () => {
      const pid = (inputManualPid?.value || "").trim();
      if (!pid) return;
      if (!rawProducts.some(p => p.productId === pid)) {
        rawProducts.unshift({
          productId: pid,
          title: `Sản phẩm thủ công (${pid})`,
          stock: 1000,
          price: "--",
          image: "icons/icon128.png",
          openCommission: 1000,
          openAdsCommission: 300,
          soldCount: 0
        });
      }
      selectedProductIds.add(pid);
      inputManualPid.value = "";
      renderProducts();
      saveDraftState();
    });
  }

  // ==========================================
  // 5B. COMMISSION MODAL & CUSTOM PER-PRODUCT RATES
  // ==========================================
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
        commission: Number(cfg.commission ?? (inputTotalCommission ? inputTotalCommission.value : 8)) || 8,
        adsCommission: Number(cfg.adsCommission ?? (inputAdsCommission ? inputAdsCommission.value : 3)) || 3,
        adsEnabled: cfg.adsEnabled !== false,
      };
    }
    const prodList = (typeof rawProducts !== "undefined" && Array.isArray(rawProducts)) ? rawProducts : [];
    const prod = prodList.find(x => String(x.productId || x.id) === pStr);
    const prodComm = prod?.commissionRate != null ? Number(prod.commissionRate) : Math.max(1, Number(inputTotalCommission ? inputTotalCommission.value : 8) || 8);
    const prodAds = (prod?.adsCommissionRate != null && prod.adsCommissionRate > 0)
      ? Number(prod.adsCommissionRate)
      : (Number(inputAdsCommission ? inputAdsCommission.value : 3) || 3);
    return {
      commission: prodComm,
      adsCommission: prodAds,
      adsEnabled: prodAds > 0,
    };
  }

  function setProductCommission(pid, patch) {
    const pStr = String(pid);
    const cur = getProductCommission(pStr);
    productCommissionMap.set(pStr, { ...cur, ...patch });
    saveDraftState();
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
    updateLiveCalculations();
    saveDraftState();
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
      inp.addEventListener("change", (e) => {
        const pid = e.target.dataset.id;
        const val = Math.max(1, Math.min(99, Number(e.target.value) || 14));
        e.target.value = val;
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
        const container = document.getElementById(`adsInputContainer_${pid}`);
        const disabledText = document.getElementById(`adsDisabledText_${pid}`);
        if (container) container.style.display = enabled ? "" : "none";
        if (disabledText) disabledText.style.display = enabled ? "none" : "";
        updateCommissionModalSummary();
      });
    });

    commissionTableBody.querySelectorAll(".comm-ads-input").forEach(inp => {
      inp.addEventListener("change", (e) => {
        const pid = e.target.dataset.id;
        const val = Math.max(0, Math.min(99, Number(e.target.value) || 0));
        e.target.value = val;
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
      selectedProductIds.forEach(pid => {
        const c = getProductCommission(pid);
        sumStd += c.commission;
      });
      const avgStd = (sumStd / totalSelected).toFixed(1);
      if (commFooterAvgStd) commFooterAvgStd.textContent = `${avgStd}%`;
    } else {
      if (commFooterAvgStd) commFooterAvgStd.textContent = "0%";
    }
  }

  function setupCommissionModalEvents() {
    btnOpenCommissionModal?.addEventListener("click", openCommissionModal);
    btnCloseCommissionModal?.addEventListener("click", closeCommissionModal);
    btnCancelCommissionModal?.addEventListener("click", closeCommissionModal);
    btnSaveCommissionModal?.addEventListener("click", closeCommissionModal);
    commAddMoreProducts?.addEventListener("click", () => {
      closeCommissionModal();
      const s = document.getElementById("inputProductSearch");
      s?.focus();
    });

    const toggleAll = (checked) => {
      commTableSelectedIds.clear();
      if (checked) {
        selectedProductIds.forEach(id => commTableSelectedIds.add(String(id)));
      }
      commissionTableBody?.querySelectorAll(".comm-row-chk").forEach(chk => {
        chk.checked = checked;
      });
      updateCommissionModalSummary();
    };

    commHeaderCheckbox?.addEventListener("change", (e) => toggleAll(e.target.checked));
    commTableCheckAll?.addEventListener("change", (e) => toggleAll(e.target.checked));

    commBulkDeleteBtn?.addEventListener("click", () => {
      if (!commTableSelectedIds.size) return;
      commTableSelectedIds.forEach(id => {
        selectedProductIds.delete(id);
        selectedProductIds.delete(Number(id));
      });
      commTableSelectedIds.clear();
      updateCommissionBadge();
      renderCommissionModalTable();
      saveDraftState();
    });

    commBulkEditToggleBtn?.addEventListener("click", () => {
      if (commBulkEditPanel) {
        commBulkEditPanel.hidden = !commBulkEditPanel.hidden;
      }
    });

    bulkAdsCommToggle?.addEventListener("change", (e) => {
      if (bulkAdsCommRow) bulkAdsCommRow.style.display = e.target.checked ? "flex" : "none";
    });

    bulkEditCancelBtn?.addEventListener("click", () => {
      if (commBulkEditPanel) commBulkEditPanel.hidden = true;
    });

    bulkEditApplyBtn?.addEventListener("click", () => {
      const stdVal = bulkStdCommInput ? Number(bulkStdCommInput.value) : NaN;
      const adsEnabled = bulkAdsCommToggle ? bulkAdsCommToggle.checked : true;
      const adsVal = bulkAdsCommInput ? Number(bulkAdsCommInput.value) : NaN;

      commTableSelectedIds.forEach(pid => {
        const patch = {};
        if (!isNaN(stdVal) && stdVal > 0) patch.commission = stdVal;
        patch.adsEnabled = adsEnabled;
        if (!isNaN(adsVal) && adsVal >= 0) patch.adsCommission = adsVal;
        setProductCommission(pid, patch);
      });

      if (commBulkEditPanel) commBulkEditPanel.hidden = true;
      renderCommissionModalTable();
      saveDraftState();
    });
  }

  // ==========================================
  // 6. TAP SOURCES & EXCEL MANAGEMENT
  // ==========================================
  function setupTabSwitchers() {
    tabBtnManualIds?.addEventListener("click", () => {
      tabBtnManualIds.classList.add("active");
      tabBtnExcel.classList.remove("active");
      tabContentManual.hidden = false;
      tabContentExcel.hidden = true;
    });

    tabBtnExcel?.addEventListener("click", () => {
      tabBtnExcel.classList.add("active");
      tabBtnManualIds.classList.remove("active");
      tabContentExcel.hidden = false;
      tabContentManual.hidden = true;
    });

    btnOpenExcelModal?.addEventListener("click", () => {
      tabBtnExcel?.click();
    });
  }

  function setupTapSourceEvents() {
    textareaCampaignIds?.addEventListener("input", () => {
      parseManualCampaignIds();
      saveDraftState();
    });
    textareaCampaignIds?.addEventListener("paste", () => {
      setTimeout(() => {
        parseManualCampaignIds();
        saveDraftState();
      }, 50);
    });
    btnClearAllTaps?.addEventListener("click", () => {
      loadedTapsList = [];
      if (textareaCampaignIds) textareaCampaignIds.value = "";
      if (idParseStatus) idParseStatus.innerHTML = "Đã nhận diện: <strong>0</strong> Campaign ID hợp lệ";
      renderLoadedTapsTable();
      saveDraftState();
    });

    btnCheckAgencyInfo?.addEventListener("click", async () => {
      if (loadedTapsList.length === 0) {
        alert("Vui lòng nhập hoặc dán ít nhất 1 Campaign ID để kiểm tra!");
        textareaCampaignIds?.focus();
        return;
      }
      btnCheckAgencyInfo.disabled = true;
      btnCheckAgencyInfo.textContent = "⏳ Đang check...";
      try {
        await fetchMissingCampaignDetails(loadedTapsList.map(t => t.campaignId));
      } finally {
        btnCheckAgencyInfo.disabled = false;
        btnCheckAgencyInfo.textContent = "🔍 Check Agency";
      }
    });

    btnOpenFirstCampaignLink?.addEventListener("click", () => {
      if (loadedTapsList.length === 0) {
        alert("Chưa có Campaign ID nào để mở link kiểm tra!");
        textareaCampaignIds?.focus();
        return;
      }
      const firstId = loadedTapsList[0].campaignId;
      const url = `https://affiliate.tiktok.com/affiliate/partner/partner-collabs/agency/detail?campaign_id=${firstId}&tab=overview&shop_region=VN`;
      window.open(url, "_blank");
    });
  }

  const campaignDetailCache = new Map();
  let parseDebounceTimer = null;
  let fetchDetailQueueId = 0;

  function parseManualCampaignIds() {
    clearTimeout(parseDebounceTimer);
    parseDebounceTimer = setTimeout(() => {
      doParseManualCampaignIds();
    }, 200);
  }

  function doParseManualCampaignIds() {
    const raw = textareaCampaignIds?.value || "";
    const lines = raw.split(/[\n,;]+/).map(s => s.trim()).filter(s => /^\d{10,25}$/.test(s));
    const uniqueIds = Array.from(new Set(lines));

    if (idParseStatus) {
      idParseStatus.innerHTML = `Đã nhận diện: <strong>${uniqueIds.length}</strong> Campaign ID hợp lệ`;
    }

    // Merge vào loadedTapsList (Mặc định Sẵn sàng, KHÔNG tự động quay tròn gây treo UI)
    loadedTapsList = uniqueIds.map(id => {
      const existing = loadedTapsList.find(t => t.campaignId === id);
      if (existing) return existing;

      const cached = campaignDetailCache.get(id);
      const meta = cached ? extractCampaignMetadata(cached, id) : null;

      let partnerName = `Chiến dịch (${id.slice(-6)})`;
      let agencyName = "";
      let campaignName = "";
      let commRateReq = 10;

      if (meta) {
        agencyName = meta.agencyName || "";
        campaignName = meta.campaignName || "";
        if (agencyName && campaignName) {
          partnerName = `${agencyName} — ${campaignName}`;
        } else if (agencyName) {
          partnerName = agencyName;
        } else if (campaignName) {
          partnerName = campaignName;
        }
        if (meta.commissionRate != null) commRateReq = meta.commissionRate;
      }

      return {
        campaignId: id,
        partnerName,
        agencyName,
        campaignName,
        commissionRateReq: commRateReq,
        status: "ready",
        isLoadingDetail: false
      };
    });

    renderLoadedTapsTable();
    saveDraftState();
  }

  function extractCampaignMetadata(data, cid) {
    if (!data || typeof data !== "object") return null;
    const info = data.campaign_info || data.detail || data.campaign || data;
    
    // Agency / Partner Name
    const agencyName = (
      info.affiliate_partner_name ||
      data.affiliate_partner_name ||
      info.partner_name ||
      data.partner_name ||
      info.agency_name ||
      data.agency_name ||
      info.partner_info?.partner_name ||
      info.partner_info?.name ||
      info.partner_info?.agency_name ||
      info.creator_name ||
      ""
    ).trim();

    // Campaign Name
    const campaignName = (
      info.campaign_name ||
      data.campaign_name ||
      info.name ||
      data.name ||
      info.title ||
      data.title ||
      ""
    ).trim();

    // Commission Rate requested
    let commRate = null;
    const rawRate = info.commission_rate ?? data.commission_rate ?? info.target_commission_rate ?? data.target_commission_rate ?? info.min_commission_rate;
    if (rawRate != null) {
      const num = Number(rawRate);
      if (!isNaN(num) && num > 0) {
        commRate = num > 100 ? Math.round(num / 100) : num;
      }
    }

    if (!agencyName && !campaignName && commRate == null) {
      return null;
    }

    return {
      agencyName,
      campaignName,
      commissionRate: commRate
    };
  }

  async function fetchCampaignDetail(cid) {
    if (!cid) return null;
    if (campaignDetailCache.has(cid)) return campaignDetailCache.get(cid);

    try {
      const res = await callTikTokApi("/api/v1/affiliate/campaign/detail/get", "GET", { campaign_id: cid });
      const raw = res?.data || res?.result?.data || res?.result || res;
      if (raw) {
        campaignDetailCache.set(cid, raw);
        return raw;
      }
    } catch (e) {
      console.warn("[TAP-TSP] Error fetching campaign detail for", cid, e);
    }
    return null;
  }

  async function fetchMissingCampaignDetails(ids) {
    const queueId = ++fetchDetailQueueId;
    const needFetch = ids.filter(id => {
      const item = loadedTapsList.find(t => t.campaignId === id);
      return item;
    });

    if (!needFetch.length) return;

    // Đánh dấu đang tra
    needFetch.forEach(cid => {
      const item = loadedTapsList.find(t => t.campaignId === cid);
      if (item && !item.agencyName) item.isLoadingDetail = true;
    });
    renderLoadedTapsTable();

    if (idParseStatus) {
      idParseStatus.innerHTML = `Đã nhận diện: <strong>${ids.length}</strong> Campaign ID • <span style="color:var(--brand);">⏳ Đang gọi API kiểm tra Agency &amp; Chiến dịch...</span>`;
    }

    const CONCURRENCY = 3;
    let index = 0;

    async function worker() {
      while (index < needFetch.length) {
        if (queueId !== fetchDetailQueueId) return;
        const cid = needFetch[index++];
        const item = loadedTapsList.find(t => t.campaignId === cid);
        try {
          const detail = await fetchCampaignDetail(cid);
          if (detail && queueId === fetchDetailQueueId) {
            const meta = extractCampaignMetadata(detail, cid);
            if (meta && item) {
              item.agencyName = meta.agencyName;
              item.campaignName = meta.campaignName;
              if (meta.agencyName && meta.campaignName) {
                item.partnerName = `${meta.agencyName} — ${meta.campaignName}`;
              } else if (meta.agencyName) {
                item.partnerName = meta.agencyName;
              } else if (meta.campaignName) {
                item.partnerName = meta.campaignName;
              }
              if (meta.commissionRate != null) {
                item.commissionRateReq = meta.commissionRate;
              }
            }
          }
        } catch (e) {
          console.warn("[TAP-TSP] Error resolving campaign detail:", cid, e);
        } finally {
          if (item) item.isLoadingDetail = false;
          renderLoadedTapsTable();
        }
      }
    }

    const workers = [];
    for (let i = 0; i < Math.min(CONCURRENCY, needFetch.length); i++) {
      workers.push(worker());
    }
    await Promise.all(workers);

    if (queueId === fetchDetailQueueId && idParseStatus) {
      const resolvedCount = loadedTapsList.filter(t => t.agencyName || t.campaignName).length;
      idParseStatus.innerHTML = `Đã nhận diện: <strong>${ids.length}</strong> Campaign ID • <span style="color:var(--success); font-weight:600;">Đã nhận diện ${resolvedCount}/${ids.length} Agency &amp; Chiến dịch</span>`;
    }
    saveDraftState();
  }

  function setupExcelUpload() {
    btnTriggerExcelUpload?.addEventListener("click", () => excelFileInput?.click());
    excelDropZone?.addEventListener("click", (e) => {
      if (e.target !== btnTriggerExcelUpload) excelFileInput?.click();
    });

    excelDropZone?.addEventListener("dragover", (e) => {
      e.preventDefault();
      excelDropZone.classList.add("dragover");
    });
    excelDropZone?.addEventListener("dragleave", () => {
      excelDropZone.classList.remove("dragover");
    });
    excelDropZone?.addEventListener("drop", (e) => {
      e.preventDefault();
      excelDropZone.classList.remove("dragover");
      if (e.dataTransfer.files?.length) {
        processExcelFile(e.dataTransfer.files[0]);
      }
    });

    excelFileInput?.addEventListener("change", (e) => {
      if (e.target.files?.length) {
        processExcelFile(e.target.files[0]);
      }
    });

    btnFilterSafeCommission?.addEventListener("click", () => {
      const maxAllowed = Number(inputMaxAllowedCommission?.value || 15);
      loadedTapsList = loadedTapsList.filter(t => (t.commissionRateReq || 0) <= maxAllowed);
      renderLoadedTapsTable();
    });
  }

  async function processExcelFile(file) {
    if (!window.XLSX) {
      alert("Chưa tải được thư viện đọc Excel (XLSX). Vui lòng thử lại!");
      return;
    }

    try {
      if (footerStatusText) footerStatusText.textContent = `Đang đọc file: ${file.name}...`;
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data, { type: "array" });
      const firstSheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[firstSheetName];
      const jsonRows = XLSX.utils.sheet_to_json(sheet, { header: 1 });

      if (jsonRows.length < 2) {
        alert("File Excel không có dữ liệu hợp lệ!");
        return;
      }

      // Tìm index các cột
      let headerRowIndex = 0;
      let campaignIdCol = -1;
      let partnerNameCol = -1;
      let commissionCol = -1;

      for (let r = 0; r < Math.min(10, jsonRows.length); r++) {
        const row = jsonRows[r] || [];
        for (let c = 0; c < row.length; c++) {
          const val = String(row[c] || "").toLowerCase();
          if (val.includes("id chiến dịch") || val.includes("campaign_id") || val.includes("campaign id")) campaignIdCol = c;
          if (val.includes("tên đối tác") || val.includes("agency") || val.includes("partner")) partnerNameCol = c;
          if (val.includes("tỷ lệ hoa hồng") || val.includes("hoa hồng") || val.includes("commission")) commissionCol = c;
        }
        if (campaignIdCol !== -1) {
          headerRowIndex = r;
          break;
        }
      }

      // Nếu không tìm thấy cột có tên rõ ràng, tìm cột chứa chuỗi số 19 chữ số
      if (campaignIdCol === -1) {
        for (let r = 1; r < Math.min(20, jsonRows.length); r++) {
          const row = jsonRows[r] || [];
          for (let c = 0; c < row.length; c++) {
            if (/^\d{17,21}$/.test(String(row[c] || "").trim())) {
              campaignIdCol = c;
              break;
            }
          }
          if (campaignIdCol !== -1) break;
        }
      }

      if (campaignIdCol === -1) {
        alert("Không tìm thấy cột 'ID Chiến Dịch' trong file Excel!");
        return;
      }

      const parsedTaps = [];
      for (let r = headerRowIndex + 1; r < jsonRows.length; r++) {
        const row = jsonRows[r] || [];
        const cid = String(row[campaignIdCol] || "").trim();
        if (/^\d{10,25}$/.test(cid)) {
          let reqRate = 10;
          if (commissionCol !== -1 && row[commissionCol]) {
            const rawRate = String(row[commissionCol]).replace(/%/g, "").trim();
            reqRate = parseFloat(rawRate) || 10;
          }
          parsedTaps.push({
            campaignId: cid,
            partnerName: (partnerNameCol !== -1 ? String(row[partnerNameCol] || "").trim() : "") || `TAP ${cid.slice(-6)}`,
            commissionRateReq: reqRate,
            status: "ready"
          });
        }
      }

      // Lọc trùng ID
      const map = new Map();
      for (const t of parsedTaps) {
        if (!map.has(t.campaignId)) map.set(t.campaignId, t);
      }
      loadedTapsList = Array.from(map.values());

      if (excelFilterRow) excelFilterRow.hidden = false;
      if (excelLoadedCountBadge) excelLoadedCountBadge.textContent = `Đã nạp: ${loadedTapsList.length} TAP từ ${file.name}`;
      if (footerStatusText) footerStatusText.textContent = `Đã nạp thành công ${loadedTapsList.length} TAP từ file Excel!`;

      renderLoadedTapsTable();
      fetchMissingCampaignDetails(loadedTapsList.map(t => t.campaignId));
    } catch (err) {
      console.error(err);
      alert(`Lỗi đọc file Excel: ${err.message}`);
    }
  }

  function renderLoadedTapsTable() {
    const count = loadedTapsList.length;
    if (totalTapsReadyCount) totalTapsReadyCount.textContent = count;
    if (chipTapCount) chipTapCount.textContent = `${count} TAP ▾`;

    if (count === 0) {
      tapEmptyState.hidden = false;
      tapPreviewTable.hidden = true;
      tapPreviewTableBody.innerHTML = "";
    } else {
      tapEmptyState.hidden = true;
      tapPreviewTable.hidden = false;
      tapPreviewTableBody.innerHTML = loadedTapsList.slice(0, 100).map((t, idx) => {
        const agency = t.agencyName || "";
        const camp = t.campaignName || "";
        const displayName = t.partnerName || `Chiến dịch (${t.campaignId.slice(-6)})`;

        let nameHtml = "";
        if (agency) {
          nameHtml = `
            <span class="tap-agency-name" title="${escapeHtml(agency)}">🏢 ${escapeHtml(agency)}</span>
            ${camp && camp !== agency ? `<span class="tap-campaign-name" title="${escapeHtml(camp)}">🎯 ${escapeHtml(camp)}</span>` : ""}
            <span class="tap-id-sub">ID: ${t.campaignId}</span>
          `;
        } else if (camp) {
          nameHtml = `
            <span class="tap-campaign-name" title="${escapeHtml(camp)}">🎯 ${escapeHtml(camp)}</span>
            <span class="tap-id-sub">ID: ${t.campaignId}</span>
          `;
        } else {
          nameHtml = `
            <span class="tap-agency-name">${escapeHtml(displayName)}</span>
            <span class="tap-id-sub">ID: ${t.campaignId}</span>
          `;
        }

        const statusHtml = t.isLoadingDetail
          ? `<span style="color: var(--brand); font-size: 11px;">⏳ Đang tra...</span>`
          : `<span style="color: #059669; font-weight: 600;">Sẵn sàng</span>`;

        return `
          <tr>
            <td style="text-align: center; color: var(--text-muted); font-size: 11px;">${idx + 1}</td>
            <td title="${escapeHtml(t.partnerName)} (${t.campaignId})">${nameHtml}</td>
            <td style="text-align: center;"><span class="badge-pill ${t.commissionRateReq > 15 ? 'hot' : 'rate'}">${t.commissionRateReq}%</span></td>
            <td style="text-align: center;">${statusHtml}</td>
            <td style="text-align: center;">
              <button type="button" class="btn-table-check-link" data-cid="${t.campaignId}" title="Mở link kiểm tra chiến dịch ${t.campaignId} trên TikTok">
                🔗 Check
              </button>
            </td>
          </tr>
        `;
      }).join("");

      if (count > 100) {
        tapPreviewTableBody.innerHTML += `<tr><td colspan="5" style="text-align:center; color:#64748B;">... và còn ${count - 100} đối tác khác ...</td></tr>`;
      }

      // Gắn sự kiện mở link check trên từng dòng
      tapPreviewTableBody.querySelectorAll(".btn-table-check-link").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const cid = btn.dataset.cid;
          if (cid) {
            const url = `https://affiliate.tiktok.com/affiliate/partner/partner-collabs/agency/detail?campaign_id=${cid}&tab=overview&shop_region=VN`;
            window.open(url, "_blank");
          }
        });
      });
    }

    updateLiveCalculations();
  }

  // ==========================================
  // 7. REAL-TIME CALCULATIONS & PREVIEW
  // ==========================================
  function setupConfigEvents() {
    inputCampaignBatchName?.addEventListener("input", saveDraftState);
    inputTotalCommission?.addEventListener("input", () => { updateLiveCalculations(); saveDraftState(); });
    inputAdsCommission?.addEventListener("input", () => { updateLiveCalculations(); saveDraftState(); });
    inputMaxAllowedCommission?.addEventListener("input", saveDraftState);
    chkSkipHighCommission?.addEventListener("change", saveDraftState);
    inputSampleQuota?.addEventListener("input", () => { updateLiveCalculations(); saveDraftState(); });
    chkEnableSample?.addEventListener("change", (e) => {
      sampleQuotaGroup.style.opacity = e.target.checked ? "1" : "0.5";
      updateLiveCalculations();
      saveDraftState();
    });
    inputPhone?.addEventListener("change", () => {
      if (inputPhone.value.trim()) localStorage.setItem("kocvip_tap_phone", inputPhone.value.trim());
      saveDraftState();
    });
    inputEmail?.addEventListener("change", () => {
      if (inputEmail.value.trim()) localStorage.setItem("kocvip_tap_email", inputEmail.value.trim());
      saveDraftState();
    });
    selectSafeDelay?.addEventListener("change", saveDraftState);

    btnValidateConfig?.addEventListener("click", validateConfigAlert);
  }

  function updateLiveCalculations() {
    const quota = chkEnableSample?.checked ? Number(inputSampleQuota?.value || 0) : 0;
    const totalTaps = loadedTapsList.length;
    const totalSelectedProds = selectedProductIds.size;
    const totalEst = totalTaps * quota;

    if (totalSampleEstimated) totalSampleEstimated.textContent = totalEst.toLocaleString("vi-VN");

    // Lấy tồn kho của các sản phẩm đang chọn
    let totalStock = 0;
    let selectedNames = [];
    rawProducts.forEach(p => {
      if (selectedProductIds.has(p.productId)) {
        totalStock += p.stock;
        selectedNames.push(p.title);
      }
    });

    if (selectedProductStockDisplay) {
      selectedProductStockDisplay.textContent = totalStock.toLocaleString("vi-VN");
      if (totalEst > totalStock && totalEst > 0) {
        selectedProductStockDisplay.style.color = "var(--danger)";
        selectedProductStockDisplay.title = "Cảnh báo: Tồn kho không đủ cấp cho toàn bộ TAP!";
      } else {
        selectedProductStockDisplay.style.color = "var(--success)";
        selectedProductStockDisplay.title = "";
      }
    }

    // Cập nhật danh sách sản phẩm đăng ký theo dạng 1. 2. 3. (chữ thường, nhỏ hơn, ghi % hoa hồng)
    const selectedProds = rawProducts.filter(p => selectedProductIds.has(String(p.productId)) || selectedProductIds.has(p.productId));
    if (previewSelectedProductCount) {
      previewSelectedProductCount.textContent = selectedProds.length;
    }
    if (previewProductsList) {
      if (selectedProds.length === 0) {
        previewProductsList.innerHTML = `<div class="preview-prod-empty">Chưa chọn sản phẩm nào từ kho</div>`;
      } else {
        previewProductsList.innerHTML = selectedProds.map((p, idx) => {
          const comm = getProductCommission(p.productId);
          const commStr = `HH: ${comm.commission}%${comm.adsEnabled && comm.adsCommission > 0 ? ` · Ads: ${comm.adsCommission}%` : ""}`;
          return `
            <div class="preview-prod-item">
              <span class="preview-prod-num">${idx + 1}.</span>
              <div class="preview-prod-detail">
                <span class="preview-prod-title">${escapeHtml(p.title)}</span>
                <div class="preview-prod-meta">
                  <span>Kho: ${Number(p.stock || 0).toLocaleString('vi-VN')}</span>
                  <span>·</span>
                  <span>Giá: ${p.price ? Number(p.price).toLocaleString('vi-VN') + '₫' : '--'}</span>
                  <span>·</span>
                  <span>ID: ${p.productId}</span>
                  <span class="preview-comm-tag">${commStr}</span>
                </div>
              </div>
            </div>
          `;
        }).join("");
      }
    }

    if (previewTotalTapsCount) {
      previewTotalTapsCount.textContent = `${totalTaps} Agency / TAP`;
    }

    const totRate = inputTotalCommission?.value || 14;
    const adsRate = inputAdsCommission?.value || 3;
    if (previewCommissionRate) {
      previewCommissionRate.textContent = `${totRate}% (Ads: ${adsRate}%)`;
    }

    if (previewSampleQuota) {
      previewSampleQuota.textContent = chkEnableSample?.checked ? `${quota} mẫu / TAP` : "Không cấp mẫu";
    }

    if (previewEstimatedDuration) {
      const seconds = Math.round(totalTaps * 2.5);
      const minutes = (seconds / 60).toFixed(1);
      previewEstimatedDuration.textContent = totalTaps > 0 ? `~${minutes} phút (${seconds}s)` : "--";
    }

    updateCommissionBadge();
    saveDraftState();
  }

  function validateConfigAlert() {
    const errors = [];
    if (selectedProductIds.size === 0) errors.push("- Chưa chọn sản phẩm nào từ kho Shop!");
    if (loadedTapsList.length === 0) errors.push("- Chưa nạp Campaign ID của đối tác TAP/TSP!");
    const phone = (inputPhone?.value || "").trim();
    if (!phone) errors.push("- Chưa nhập Số điện thoại / Zalo liên hệ!");
    const totRate = parseFloat(inputTotalCommission?.value || 0);
    if (totRate <= 0) errors.push("- Tổng hoa hồng phải lớn hơn 0%!");

    if (errors.length > 0) {
      alert("⚠️ CÁC THÔNG SỐ CẦN BỔ SUNG:\n" + errors.join("\n"));
      return false;
    }

    alert(`✅ TẤT CẢ ĐIỀU KIỆN ĐÃ HỢP LỆ!\n• Đã chọn: ${selectedProductIds.size} sản phẩm\n• Mục tiêu: ${loadedTapsList.length} TAP/TSP\n• Hoa hồng: ${totRate}%\n• Sẵn sàng bấm 'BẮT ĐẦU ĐĂNG KÝ HÀNG LOẠT'!`);
    return true;
  }

  // ==========================================
  // 8. BULK EXECUTION ENGINE
  // ==========================================
  function setupExecutionEvents() {
    btnStartBulkRegister?.addEventListener("click", startBulkRegisterWorkflow);

    btnPauseResumeRun?.addEventListener("click", () => {
      isPaused = !isPaused;
      btnPauseResumeRun.textContent = isPaused ? "▶ Tiếp tục" : "⏸ Tạm dừng";
      logProgress(isPaused ? "⚠️ Đã tạm dừng tiến trình..." : "▶ Tiếp tục chạy...", "skip");
    });

    btnStopRun?.addEventListener("click", () => {
      shouldStop = true;
      btnStopRun.disabled = true;
      btnStopRun.textContent = "⏳ Đang dừng...";
      logProgress("🛑 Đã bấm dừng! Đang dừng các lượt gửi tiếp theo...", "fail");
    });

    btnCloseProgressModal?.addEventListener("click", () => {
      tapProgressOverlay.hidden = true;
    });

    document.getElementById("btnCloseProgressHeader")?.addEventListener("click", () => {
      tapProgressOverlay.hidden = true;
    });

    btnExportExcelReport?.addEventListener("click", exportRunReportExcel);
  }

  function isDuplicateRegistrationError(errReason, code, res) {
    if (!errReason && !code && !res) return false;
    const str = `${errReason || ""} ${JSON.stringify(res || "")}`.toLowerCase();
    const dupKeywords = [
      "already registered",
      "already",
      "registered",
      "duplicate",
      "repeated",
      "existed",
      "exist",
      "đã đăng ký",
      "đã được đăng ký",
      "đã tham gia",
      "đã tồn tại",
      "trùng",
      "trùng lặp",
      "lặp lại",
      "chờ xử lý",
      "pending",
      "under review",
      "has been added",
      "same product",
      "status error",
      "cannot repeat register",
      "conflict"
    ];
    const dupCodes = [30001, 30002, 30003, 10001, 10002, 10003, 3001, 3002];
    if (code && dupCodes.includes(Number(code))) return true;
    return dupKeywords.some(kw => str.includes(kw));
  }

  async function startBulkRegisterWorkflow() {
    if (selectedProductIds.size === 0) {
      alert("Vui lòng tích chọn ít nhất 1 sản phẩm trước khi gửi!");
      return;
    }
    if (loadedTapsList.length === 0) {
      alert("Vui lòng nạp danh sách Campaign ID của các đối tác TAP!");
      return;
    }
    const phone = (inputPhone?.value || "0943102588").replace(/^0/, "").trim();
    if (!phone) {
      alert("Vui lòng điền số điện thoại liên hệ của Shop!");
      inputPhone?.focus();
      return;
    }

    const totalRate = parseFloat(inputTotalCommission?.value || 14);
    const adsRate = parseFloat(inputAdsCommission?.value || 3);
    const quota = chkEnableSample?.checked ? Number(inputSampleQuota?.value || 0) : 0;
    const skipHigh = chkSkipHighCommission?.checked;
    const maxAllowedRate = Number(inputMaxAllowedCommission?.value || 15);
    const email = (inputEmail?.value || "nhatminh.ecommerce@gmail.com").trim() || "nhatminh.ecommerce@gmail.com";

    const productIdsArray = Array.from(selectedProductIds);

    // Mở Modal Tiến Trình & Reset các nút điều khiển
    tapProgressOverlay.hidden = false;
    btnCloseProgressModal.disabled = true;
    if (btnPauseResumeRun) {
      btnPauseResumeRun.style.display = "inline-flex";
      btnPauseResumeRun.textContent = "⏸ Tạm dừng";
    }
    if (btnStopRun) {
      btnStopRun.style.display = "inline-flex";
      btnStopRun.disabled = false;
      btnStopRun.textContent = "⏹ Dừng lại";
    }

    liveLogContainer.innerHTML = "";
    currentRunResults = [];
    isRunning = true;
    isPaused = false;
    shouldStop = false;

    let successCount = 0;
    let skippedCount = 0;
    let failedCount = 0;
    const totalTaps = loadedTapsList.length;

    logProgress(`🚀 BẮT ĐẦU ĐỢT ĐĂNG KÝ HÀNG LOẠT: ${totalTaps} ĐỐI TÁC TAP/TSP`, "ok");
    logProgress(`📦 Sản phẩm: ${productIdsArray.join(", ")} | Hoa hồng: ${totalRate}% (Ads: ${adsRate}%) | Mẫu: ${quota}`);

    const startTime = Date.now();

    for (let i = 0; i < totalTaps; i++) {
      if (shouldStop) break;

      while (isPaused) {
        await new Promise(r => setTimeout(r, 500));
        if (shouldStop) break;
      }
      if (shouldStop) break;

      const item = loadedTapsList[i];
      const cid = item.campaignId;
      const partnerName = item.partnerName || `TAP ${cid}`;
      const reqRate = item.commissionRateReq || 0;

      // 1. Kiểm tra an toàn tỷ lệ hoa hồng
      if (skipHigh && reqRate > maxAllowedRate) {
        skippedCount++;
        logProgress(`[${i + 1}/${totalTaps}] ⏭️ Bỏ qua ${partnerName} (${cid}): Đòi hoa hồng ${reqRate}% > mức cho phép (${maxAllowedRate}%)`, "skip");
        currentRunResults.push({
          campaignId: cid,
          agencyName: item.agencyName || "",
          campaignName: item.campaignName || "",
          partnerName,
          status: "Bỏ qua",
          reason: `Yêu cầu hoa hồng ${reqRate}% vượt trần ${maxAllowedRate}%`,
          time: new Date().toLocaleTimeString()
        });
        updateProgressUI(i + 1, totalTaps, successCount, skippedCount, failedCount, startTime);
        continue;
      }

      // 2. Chuẩn bị Payload
      const adsMap = {};
      productIdsArray.forEach(pid => {
        const c = getProductCommission(pid);
        adsMap[pid] = Math.round((c.adsEnabled ? c.adsCommission : 0) * 100);
      });

      const payload = {
        product_ids: productIdsArray,
        campaign_id: cid,
        total_commission_rate: Math.round(totalRate * 100),
        product_ads_commission_rate: adsMap,
        sample_quota: quota,
        campaign_contact_info: [
          { type: 88, value: phone, region_code: "VN#84" },
          { type: 82, value: email }
        ]
      };

      // 3. Gửi Request đăng ký trực tiếp
      try {
        logProgress(`[${i + 1}/${totalTaps}] ⏳ Đang gửi đăng ký tới ${partnerName} (${cid})...`);
        const res = await callTikTokRegisterApi(payload);

        if (res && (res.code === 0 || res.message === "success" || res.code === 200)) {
          successCount++;
          logProgress(`[${i + 1}/${totalTaps}] ✅ THÀNH CÔNG: ${partnerName} (${cid}) đã nhận đơn!`, "ok");
          currentRunResults.push({
            campaignId: cid,
            agencyName: item.agencyName || "",
            campaignName: item.campaignName || "",
            partnerName,
            status: "Thành công",
            reason: "Đã nộp đơn vào tab Chờ xử lý",
            time: new Date().toLocaleTimeString()
          });
        } else {
          const errReason = res?.message || (typeof res === "string" ? res : "Lỗi phản hồi từ TikTok");
          const isDuplicate = isDuplicateRegistrationError(errReason, res?.code, res);

          if (isDuplicate) {
            skippedCount++;
            logProgress(`[${i + 1}/${totalTaps}] ⏭️ Bỏ qua ${partnerName} (${cid}): Đã đăng ký sản phẩm này trước đó (Trùng)`, "skip");
            currentRunResults.push({
              campaignId: cid,
              agencyName: item.agencyName || "",
              campaignName: item.campaignName || "",
              partnerName,
              status: "Bỏ qua (Trùng)",
              reason: errReason || "Sản phẩm đã được đăng ký trong chiến dịch này",
              time: new Date().toLocaleTimeString()
            });
          } else {
            failedCount++;
            logProgress(`[${i + 1}/${totalTaps}] ❌ THẤT BẠI: ${partnerName} (${cid}): ${errReason}`, "fail");
            currentRunResults.push({
              campaignId: cid,
              agencyName: item.agencyName || "",
              campaignName: item.campaignName || "",
              partnerName,
              status: "Thất bại",
              reason: errReason,
              time: new Date().toLocaleTimeString()
            });
          }
        }
      } catch (err) {
        const errMsg = err?.message || String(err);
        if (isDuplicateRegistrationError(errMsg)) {
          skippedCount++;
          logProgress(`[${i + 1}/${totalTaps}] ⏭️ Bỏ qua ${partnerName} (${cid}): Đã đăng ký sản phẩm này trước đó (Trùng)`, "skip");
          currentRunResults.push({
            campaignId: cid,
            agencyName: item.agencyName || "",
            campaignName: item.campaignName || "",
            partnerName,
            status: "Bỏ qua (Trùng)",
            reason: errMsg,
            time: new Date().toLocaleTimeString()
          });
        } else {
          failedCount++;
          logProgress(`[${i + 1}/${totalTaps}] ❌ LỖI KẾT NỐI: ${partnerName} (${cid}): ${errMsg}`, "fail");
          currentRunResults.push({
            campaignId: cid,
            agencyName: item.agencyName || "",
            campaignName: item.campaignName || "",
            partnerName,
            status: "Lỗi mạng",
            reason: errMsg,
            time: new Date().toLocaleTimeString()
          });
        }
      }

      updateProgressUI(i + 1, totalTaps, successCount, skippedCount, failedCount, startTime);

      // Delay an toàn
      if (i < totalTaps - 1 && !shouldStop) {
        const delayRange = selectSafeDelay?.value || "2000_3500";
        const [minMs, maxMs] = delayRange.split("_").map(Number);
        const randomMs = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
        await new Promise(r => setTimeout(r, randomMs));
      }
    }

    // Hoàn tất đợt gửi - Ẩn nút dừng/tạm dừng, kích hoạt nút hoàn tất
    isRunning = false;
    btnCloseProgressModal.disabled = false;
    if (btnPauseResumeRun) btnPauseResumeRun.style.display = "none";
    if (btnStopRun) btnStopRun.style.display = "none";

    logProgress(`🏁 HOÀN TẤT ĐỢT ĐĂNG KÝ! Thành công: ${successCount} | Bỏ qua: ${skippedCount} | Thất bại: ${failedCount}`, "ok");

    // Lưu vào Lịch sử Local
    saveBatchRunToHistory({
      name: inputCampaignBatchName?.value || `Đợt đăng ký ${new Date().toLocaleDateString()}`,
      date: new Date().toLocaleString(),
      total: totalTaps,
      success: successCount,
      skipped: skippedCount,
      failed: failedCount,
      details: currentRunResults
    });
    updateHistoryCountBadge();
  }

  async function callTikTokApi(endpoint, method = "GET", query = {}, body = null) {
    // 1. Thử gọi trực tiếp fetch nếu iframe chạy trong ngữ cảnh TikTok
    try {
      if (window.location.hostname.includes("tiktok.com")) {
        const url = new URL(`https://affiliate.tiktok.com${endpoint}`);
        url.searchParams.set("aid", "4331");
        url.searchParams.set("app_name", "i18n_ecom_alliance");
        url.searchParams.set("shop_region", "VN");
        if (currentShopId) url.searchParams.set("oec_seller_id", currentShopId);
        Object.entries(query || {}).forEach(([k, v]) => {
          if (v != null && v !== "") url.searchParams.set(k, String(v));
        });

        const opts = {
          method,
          credentials: "include",
          headers: {}
        };
        if (body && method !== "GET") {
          opts.headers["Content-Type"] = "application/json";
          opts.body = JSON.stringify(body);
        }
        const res = await fetch(url.toString(), opts);
        return await res.json();
      }
    } catch (directErr) {
      console.warn("[TAP-TSP] Direct fetch fallback to chrome.runtime.sendMessage:", directErr);
    }

    // 2. Fallback qua background message -> local-invite-executor -> page-executor
    const msgRes = await chrome.runtime.sendMessage({
      type: "KOCVIP_CALL_TIKTOK_API",
      payload: {
        endpoint,
        method,
        query,
        body
      }
    });
    return msgRes?.result || msgRes;
  }

  async function callTikTokRegisterApi(payload) {
    return await callTikTokApi("/api/v1/affiliate/campaign/register", "POST", {}, payload);
  }

  function updateProgressUI(done, total, success, skipped, failed, startTime) {
    if (statCompleted) statCompleted.textContent = done;
    if (statSuccess) statSuccess.textContent = success;
    if (statSkipped) statSkipped.textContent = skipped;
    if (statFailed) statFailed.textContent = failed;

    const percent = Math.round((done / total) * 100);
    if (progressBarFill) progressBarFill.style.width = `${percent}%`;
    if (progressBarText) progressBarText.textContent = `${percent}% (${done}/${total})`;

    const elapsed = Date.now() - startTime;
    const avgPerItem = elapsed / done;
    const remainingItems = total - done;
    const etaSec = Math.round((avgPerItem * remainingItems) / 1000);
    if (progressBarETA) progressBarETA.textContent = `Ước tính còn lại: ~${etaSec}s`;
  }

  function logProgress(msg, type = "normal") {
    const time = new Date().toLocaleTimeString();
    const line = document.createElement("div");
    line.className = "log-entry";
    let statusClass = "";
    if (type === "ok") statusClass = "log-status-ok";
    else if (type === "skip") statusClass = "log-status-skip";
    else if (type === "fail") statusClass = "log-status-fail";

    line.innerHTML = `<span class="log-time">[${time}]</span> <span class="${statusClass}">${msg}</span>`;
    liveLogContainer.appendChild(line);
    liveLogContainer.scrollTop = liveLogContainer.scrollHeight;
  }

  function saveBatchRunToHistory(record) {
    try {
      const history = JSON.parse(localStorage.getItem("kocvip_tap_history") || "[]");
      history.unshift(record);
      localStorage.setItem("kocvip_tap_history", JSON.stringify(history.slice(0, 50)));
    } catch {}
  }

  function exportRunReportExcel() {
    if (!window.XLSX || currentRunResults.length === 0) {
      alert("Không có kết quả chạy để xuất báo cáo!");
      return;
    }

    const rows = currentRunResults.map((r, i) => ({
      "STT": i + 1,
      "Tên Agency": r.agencyName || "",
      "Tên Chiến Dịch": r.campaignName || "",
      "Tên Đối Tác": r.partnerName,
      "Campaign ID": r.campaignId,
      "Trạng Thái": r.status,
      "Chi Tiết / Lý Do": r.reason,
      "Thời Gian": r.time
    }));

    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "BaoCao_DangKy_TAP");
    const fileName = `BaoCao_DangKy_TAP_${new Date().toISOString().slice(0, 10)}.xlsx`;
    XLSX.writeFile(wb, fileName);
  }

  // Khởi chạy
  init();
});
