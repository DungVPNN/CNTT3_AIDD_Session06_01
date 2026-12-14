# So sánh lượt A và lượt B

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web / mã nguồn | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Màu chủ đạo `#b3121b` cho tiêu đề app, tab đang chọn, nút chính; nút `Hủy lịch` nền trắng viền `#b3121b` | Kiểm tra màu tab đang chọn, nút `Đặt phòng`, `Đặt phòng này`, `Hủy lịch` | Không đạt | Đạt | Lượt A dùng xanh dương `#2563eb` cho tab active & nút submit, nền `#fef2f2`/`#dc2626` cho `Hủy lịch` (`app-a/src/styles.css`). Lượt B dùng `--primary: #b3121b` cho `.brand`, `.nav-link.active`, `.btn-primary`, và viền/chữ `#b3121b` nền trắng cho `.btn-outline` (`app-b/src/styles.css`). |
| 2 | Thanh điều hướng 3 màn: `Đặt phòng`, `Phòng họp`, `Lịch của tôi` | Kiểm tra thanh nav trên cùng | Không đạt | Đạt | Lượt A chỉ có 2 tab (`Phòng họp`, `Lịch của tôi`) và ghép form `Đặt phòng` vào bên phải màn `Phòng họp` (`app-a/src/App.jsx`). Lượt B có đủ 3 mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi` ở thanh trên cùng (`app-b/src/App.jsx`). |
| 3 | Định dạng ngày hiển thị `DD/MM/YYYY`; API/SQLite giữ `YYYY-MM-DD` | Xem ngày hiển thị trên card và payload gửi API | Không đạt | Đạt | Lượt A hiển thị nguyên `2026-12-14` (`{booking.date}`) trên cả hai màn (`app-a/src/RoomsView.jsx`, `MyBookingsView.jsx`). Lượt B dùng `formatDateVN` hiển thị `14/12/2026` trên giao diện và giữ `YYYY-MM-DD` trong API/SQLite (`app-b/src/utils/date.js`). |
| 4 | Hiển thị danh sách bằng thẻ (cards), không dùng `<table>` | Kiểm tra bố cục danh sách phòng và lịch đặt | Đạt | Đạt | Cả Lượt A (`article.card`) và Lượt B (`.card-grid` + `article.card`) đều dùng thẻ, không dùng `<table>`. |
| 5 | Màn `Phòng họp`: lọc theo ngày, hiện sức chứa, khung giờ đã đặt hoặc `Còn trống cả ngày`, nút `Đặt phòng này` điền sẵn phòng & ngày | Kiểm tra bộ lọc ngày, nội dung thẻ phòng và bấm `Đặt phòng này` | Không đạt (một phần) | Đạt | Lượt A không có bộ lọc ngày trên màn `Phòng họp`, hiện cả tên người đặt và tiêu đề, nút tên `Chọn đặt phòng`. Lượt B có bộ lọc ngày (mặc định `2026-12-14`), hiện `HH:MM–HH:MM đã đặt` / `Còn trống cả ngày` và nút `Đặt phòng này` chuyển sang tab `Đặt phòng` với phòng và ngày điền sẵn (`app-b/src/components/RoomsView.jsx`). |
| 6 | Không thêm/sửa/xóa phòng họp | Kiểm tra UI và `server/index.js` | Đạt | Đạt | Cả Lượt A và Lượt B chỉ có `GET /api/rooms`, không có nút hay API thêm/sửa/xóa phòng. |
| 7 | Màn `Lịch của tôi`: thẻ gồm tiêu đề, tên phòng, `DD/MM/YYYY · HH:MM–HH:MM`, nhãn `Đã đặt`/`Đã hủy`, nút `Hủy lịch` chỉ hiện khi `Đã đặt` | Xem thẻ lịch và trạng thái nút | Không đạt | Đạt | Lượt A không có nhãn trạng thái `Đã đặt`/`Đã hủy` và dùng ngày `YYYY-MM-DD`. Lượt B hiển thị đủ các trường, nhãn `Đã đặt` (`#dcfce7`) / `Đã hủy` (`#e5e7eb`) và ẩn nút `Hủy lịch` khi đã hủy (`app-b/src/components/MyBookingsView.jsx`). |
| 8 | Hủy lịch bằng đổi trạng thái `cancelled` trong SQLite, không xóa dòng; lịch đã hủy không chặn đặt trùng giờ | Kiểm tra API hủy và bảng `bookings` | Không đạt | Đạt | Lượt A dùng `DELETE /api/bookings/:id` xóa hẳn dòng khỏi SQLite (`app-a/server/index.js`). Lượt B dùng `PATCH /api/bookings/:id/cancel` cập nhật `status = 'cancelled'` và lọc `status != 'cancelled'` khi kiểm tra trùng giờ (`app-b/server/index.js`). |
| 9 | Hỏi xác nhận tiếng Việt trước khi hủy lịch | Bấm `Hủy lịch` | Không đạt | Đạt | Lượt A bấm `Hủy lịch` là gọi `DELETE` ngay, không hỏi lại. Lượt B mở modal `"Xác nhận hủy lịch"` hỏi lại bằng tiếng Việt với nút `Quay lại` và `Xác nhận hủy` (`app-b/src/components/MyBookingsView.jsx`). |
| 10 | Một người dùng cố định `Nam`, không làm đăng nhập hay ô đổi tên | Kiểm tra header và form | Không đạt | Đạt | Lượt A tự thêm ô nhập `Người dùng:` trên header cho phép đổi tên (`app-a/src/App.jsx`). Lượt B giữ cố định `Nam`, không có đăng nhập hay ô đổi tên. |
| 11 | Thông báo tiếng Việt & không chép dữ liệu giả từ mockup (ví dụ "Ôn tập sprint") | Kiểm tra thông báo và dữ liệu khởi tạo `server/db.js` | Đạt | Đạt | Cả hai bản đều dùng thông báo tiếng Việt và chỉ giữ 3 lịch khởi tạo gốc trong `server/db.js`, không chép dữ liệu giả từ mockup. |

## Ghi nhanh cả hai lượt

- **Màn đã có từ trước có còn dùng được không**: Có. Cả hai lượt vẫn giữ và dùng được `BookingForm` (`POST /api/bookings`). Ở Lượt B, `BookingForm` nằm trong tab `Đặt phòng` và nhận thêm `prefill` (`roomId`, `date`) từ màn `Phòng họp`.
- **Agent thêm gì không được yêu cầu**:
  - Lượt A: Tự thêm ô nhập `Người dùng:` trên header, tự thêm bộ đếm số lượng lịch trên tab `Lịch của tôi (N)`, và tự thiết kế màu xanh dương `#2563eb`.
  - Lượt B: Không thêm tính năng ngoài yêu cầu; bám sát `AGENTS.md` và `docs/design/`.

## Kết luận (3–5 dòng)

- **Số quyết định đạt**: Lượt A **3 / 11** (chỉ đạt các điểm trùng với thói quen mặc định như dùng card, không CRUD phòng, tiếng Việt/không mockup), Lượt B **11 / 11**.
- **Quyết định agent không thể tự đoán**: Màu thương hiệu `#b3121b`, cách hủy lịch bằng đổi trạng thái `cancelled` thay vì `DELETE`, bắt buộc hỏi xác nhận trước khi hủy, định dạng ngày hiển thị `DD/MM/YYYY`, không thêm ô đổi người dùng, và bố cục 3 tab đúng theo mockup.
- **Dòng đã ghi trong AGENTS.md mà agent vẫn làm khác, và đã xử lý ra sao**: Không có dòng nào bị làm khác trong Lượt B; cả 11 quyết định đều được thực hiện đúng ngay từ lần chạy đầu tiên và đã vượt qua `npm run build` cùng kiểm tra schema SQLite.

## Ảnh chụp màn hình so sánh (Lượt A vs Lượt B)

| Màn hình | Lượt A (`app-a`) | Lượt B (`app-b`) |
|---|---|---|
| **Phòng họp** | ![Lượt A - Phòng họp](screenshots/turn-a-rooms.jpg) | ![Lượt B - Phòng họp](screenshots/turn-b-rooms.jpg) |
| **Lịch của tôi** | ![Lượt A - Lịch của tôi](screenshots/turn-a-my-bookings.jpg) | ![Lượt B - Lịch của tôi](screenshots/turn-b-my-bookings.jpg) |
| **Đặt phòng** | *(gộp bên phải màn Phòng họp)* | ![Lượt B - Đặt phòng](screenshots/turn-b-booking.jpg) |
