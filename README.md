# CrushEAUT — Ứng dụng Hẹn hò & Kết nối Sinh viên Đại học Công nghệ Đông Á

> **Lưu ý:** Dự án sinh viên độc lập (bản prototype & báo cáo phân tích), không phải kênh chính thức của Trường Đại học Công nghệ Đông Á (EAUT). Toàn bộ dữ liệu người dùng trong bản mẫu là dữ liệu giả lập (synthetic), không chứa thông tin cá nhân thật.

## Tổng quan
**CrushEAUT** là bản prototype web ứng dụng hẹn hò & kết nối sinh viên (Campus Dating PWA) tông màu **Xanh biển – Trắng**, thiết kế riêng cho cộng đồng sinh viên **Đại học Công nghệ Đông Á (`@eaut.edu.vn`)** tại cả **2 cơ sở Hà Nội (Phố Phan Tây Nhạc / Trịnh Văn Bô)** và **Bắc Ninh (Làng Đại học Võ Cường)**.

## Tính năng chính trong Prototype
- **Khám phá (Tinder Drag-to-Swipe)**: Kéo thả thẻ trái (`BỎ QUA`) / phải (`THÍCH`) / lên (`SUPER LIKE`), lộ thẻ người kế tiếp phía dưới, hỗ trợ phím `← → ↑`, hoàn tác (`↺`), gửi lời khen kèm gợi ý theo bối cảnh EAUT và bộ lọc 12 khoa (3 khối đào tạo).
- **Bản đồ trường 2D/3D**: Chuyển mượt giữa **Cơ sở Hà Nội** (12 tòa/khu thực tế tại Phan Tây Nhạc, tuyến buýt `49 - 50 - 97`) và **Cơ sở Bắc Ninh** (12 khu/tòa tại Võ Cường, tuyến `BN01 - 203`), hỗ trợ 3 chế độ **Tòa nhà | Môn học | Tiện ích**, nút chuyển **2D / 3D**, định vị mô phỏng trên thiết bị (`◎`) và chỉ đường đi bộ.
- **Lượt thích & Secret Crush**: Giới hạn bản thường 6 lượt thích/ngày & 1 hồ sơ thích bạn/ngày, lưới chọn tối đa 9 người thầm thích (`Secret Crush`).
- **Trò chuyện**: Cơ chế hết hạn kết nối sau 24 giờ, thẻ trích dẫn ảnh mở lời, **Chọn chỗ hẹn** từ bản đồ tiện ích và **Gửi danh thiếp MXH**.
- **Hồ sơ & CrushEAUT Pro (`20.000 đ / 1 năm`)**: Xem trước 6 ảnh, chỉnh sửa trực tiếp, đổi chế độ Sáng/Tối, minh họa VietQR/SePay và nhập mã kích hoạt thử (`EAUT2026`, `PROFREE`, `DONGAA20K`).

## Cấu trúc thư mục
```text
D:\crusheaut\
├── index.html          # Khung giao diện chính & đăng nhập @eaut.edu.vn
├── styles.css          # Hệ thiết kế Xanh biển – Trắng & Dark Mode
├── data.js             # Dữ liệu giả lập 12 khoa EAUT, 2 cơ sở & SVG nội tuyến
├── map3d.js            # Engine bản đồ khuôn viên 2D/3D thuần Canvas (offline)
├── app.js              # Toàn bộ logic tương tác 5 tab, Tinder swipe & Pro modal
├── vercel.json         # Cấu hình triển khai tĩnh trên Vercel
└── docs/               # Bộ 3 tài liệu phân tích & thiết kế (.docx)
    ├── Bao_Cao_Du_An_CrushEAUT.docx
    ├── Bao_Cao_Phan_Tich_Crush_App.docx
    └── Mo_Ta_Du_An_Crush_App.docx
```

## Chạy thử nhanh
- **Mở trực tiếp:** Nhấp đúp `index.html` bằng Chrome/Edge (chạy hoàn toàn offline, không cần cài Node hay build).
- **Chạy server cục bộ:** `python -m http.server 8765` (hoặc `uv run python -m http.server 8765`) rồi mở `http://127.0.0.1:8765/`.
- **Triển khai Vercel:** Kết nối repo GitHub này trên Vercel (Framework Preset: `Other`, Output Directory: `.`, không cần lệnh build).
ok
