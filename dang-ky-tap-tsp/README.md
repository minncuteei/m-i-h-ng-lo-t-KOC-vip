# MODULE: ĐĂNG KÝ HÀNG LOẠT CHIẾN DỊCH TAP / TSP (TIKTOK SHOP AFFILIATE)
**Vị trí:** `/Users/nhatminh/Downloads/mời hàng loạt KOC vip/dang-ky-tap-tsp/`  
**Tác giả:** KOC VIP Local Suite  
**Mục đích:** Tự động hóa đăng ký hàng loạt sản phẩm của Shop vào hàng chục, hàng trăm chiến dịch Agency / TAP / TSP trên TikTok Shop Affiliate.

---

## 1. CÁCH MỞ GIAO DIỆN

Bạn có thể mở giao diện bằng 2 cách cực kỳ tiện lợi:

1. **Cách 1 (Từ Extension Popup)**:
   - Bấm vào icon tiện ích **Mời KOC VIP** trên thanh công cụ trình duyệt.
   - Bấm nút màu xanh ngọc: **`🤝 Đăng Ký TAP / TSP (Hàng Loạt)`**.
   - Bảng điều khiển 3 cột rộng rãi sẽ mở ra trong một tab mới riêng biệt.

2. **Cách 2 (Từ Bảng Mời KOC hiện tại)**:
   - Khi đang mở bảng mời KOC (bấm chú gà viền hồng), trên thanh Speed-bar phía trên có nút màu xanh ngọc: **`🤝 Đăng ký TAP/TSP`**.
   - Bấm vào để chuyển ngay sang chế độ Đăng ký TAP/TSP.
   - Khi cần quay lại, bấm nút tím góc phải trên: **`📨 Quay lại Mời KOC`**.

---

## 2. CÁC TÍNH NĂNG CHÍNH

### Cột 1: Cấu hình gửi hàng loạt
- **Tổng hoa hồng (%) & Hoa hồng Ads (%)**: Tự động chuyển đổi sang dạng nhân 100 theo quy ước của TikTok (`14%` -> `1400`, `5%` -> `500`).
- **Bộ lọc an toàn chống lỗ (Smart Safety Guard)**: Tự động bỏ qua các TAP đòi hỏi hoa hồng cao hơn mức trần bạn cho phép (mặc định trần 15%, tránh rủi ro khi gặp TAP đòi $\ge 50\%$).
- **Phân bổ hàng mẫu (`sample_quota`)**: Nhập số lượng mẫu cấp cho mỗi TAP (mặc định 20 mẫu). Hệ thống tự động tính tổng mẫu cần và đối chiếu với tồn kho thực tế của Shop để cảnh báo.
- **Số điện thoại / Zalo liên hệ**: Tự động lưu và điền vào đơn đăng ký.
- **Độ trễ an toàn**: Giãn cách ngẫu nhiên 2.0s - 3.5s giữa các lượt gửi để chống checkpoint.

### Cột 2: Chọn sản phẩm trong kho Shop
- Quét trực tiếp danh mục sản phẩm từ kho Shop.
- Tự động nhận diện và hiển thị: Ảnh đại diện, Tên sản phẩm, Tồn kho, Giá bán, Lượt bán, Hoa hồng mở hiện tại.
- Hỗ trợ tìm kiếm theo tên (ví dụ: gõ *"trăng hoa"*), sắp xếp theo bán chạy hoặc tồn kho, chọn full hoặc chọn từng sản phẩm lẻ.

### Cột 3: Danh sách TAP/TSP mục tiêu & Xem trước
- **Dán ID thủ công**: Dán danh sách Campaign ID (mỗi dòng 1 ID).
- **Nạp từ File Excel**: Kéo thả hoặc chọn file Excel danh sách đối tác (hỗ trợ sẵn file `partner mcm tsp tap tiktok.xlsx` có hơn 1.750 đối tác). Tự động nhận diện cột `ID Chiến Dịch`, `Tên Đối Tác`, `Tỷ Lệ Hoa Hồng`.
- **Xem trước đợt gửi (Preview)**: Tóm tắt chi tiết trước khi bấm gửi.

---

## 3. TIẾN TRÌNH CHẠY & BÁO CÁO
- Bấm **`🚀 BẮT ĐẦU ĐĂNG KÝ HÀNG LOẠT`** để chạy.
- Cửa sổ hiển thị thanh tiến trình trực quan (`%`, số lượng thành công, bỏ qua, thất bại).
- Nhật ký trực tiếp (Live log) ghi lại phản hồi từ từng TAP theo thời gian thực.
- Có nút **Tạm dừng** và **Dừng hẳn**.
- Sau khi chạy xong, bấm nút **`📥 Xuất Báo Cáo Excel`** để tải file Excel kết quả chi tiết từng đối tác.

---

## 4. BẢO MẬT & ĐỘC LẬP
- Mã nguồn module này hoàn toàn độc lập, tách biệt với logic mời KOC cũ.
- Không sửa bậy vào hệ thống cơ sở dữ liệu mời KOC.
- Chạy 100% nội bộ trên trình duyệt, không gửi dữ liệu ra ngoài TikTok Shop.
