# Website Hệ Sinh Thái Phần Mềm FXEE — Future X Engineering Ecosystem

Trang web đa sheet (HTML / CSS / JS thuần, hỗ trợ Dark / Light mode, ảnh chụp thực tế phóng to Lightbox) gồm **1 trang Tổng quan Hệ sinh thái** và **5 Sheet giới thiệu chi tiết** cho từng phần mềm:

1. **Tổng quan Hệ sinh thái FXEE** (`#overview`) — Toàn cảnh 5 sản phẩm, quy trình liên thông khép kín, bảng tải nhanh, FAQ và liên hệ.
2. **Sheet FXEECAD** (`#fxeecad`) — v1.2.8, kèm ảnh chụp thực tế thẻ Home & thẻ FXEEREBAR + link tải chính chủ.
3. **Sheet FXEEPDF** (`#fxeepdf`) — v1.1.9, kèm 5 ảnh chụp thực tế từng tab (`Trang chủ`, `Chỉnh sửa`, `Chú thích`, `Chuyển đổi`, `Chữ ký số`) + bảng tổng hợp + link tải chính chủ.
4. **Sheet FXEEREBAR** (`#fxeerebar`) — v1.0.3, kèm 4 ảnh chụp thực tế (`Ribbon FXEEREBAR`, `Shopdrawing Dầm`, `Bảng thống kê BBS`, `Sơ đồ cắt thép 11.7m`) + link tải gói mô-đun & mã SHA-256.
5. **Sheet FXEE3D** (`#fxee3d`) — Alpha nội bộ (DirectX 12 / Vulkan PBR + Smart AutoModel 2D→3D), sẵn sàng cập nhật ảnh thực tế & link tải khi phát hành Beta.
6. **Sheet FXEEPROJECT** (`#fxeeproject`) — Lộ trình (Tiến độ Gantt/CPM, khối lượng & S-Curve liên thông), sẵn sàng cập nhật ảnh thực tế & link tải khi ra mắt.

## Mở xem ngay
Nháy đúp vào file **`index.html`** để mở trực tiếp trên trình duyệt (không cần cài server).

## Chỉnh sửa dữ liệu, link tải & hình ảnh
Mọi nội dung nằm gọn trong file **`data/software-data.js`** và thư mục ảnh **`assets/`**.
- Khi ra mắt **FXEE3D** hoặc **FXEEPROJECT**, chỉ cần đặt ảnh chụp thực tế vào `assets/`, điền `coverImage`, `image` trong `featureShowcases`, đổi `status: "released"` và dán link tải vào mảng `downloads`.
