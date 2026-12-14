# Quy ước dự án Đặt phòng họp

Tham chiếu thiết kế giao diện tại `docs/design/rooms.png` và `docs/design/my-bookings.png`. Chỉ giữ tối đa các quy ước kiểm chứng được trên web:

1. **Màu chủ đạo `#b3121b`**: Tên app (`Đặt phòng họp`), mục điều hướng đang chọn (chữ và gạch chân), nút chính (`Đặt phòng`, `Đặt phòng này`) dùng màu `#b3121b` (nền `#b3121b`, chữ trắng). Nút `Hủy lịch` dùng nền trắng, viền và chữ `#b3121b`.
2. **Thanh điều hướng 3 màn**: Trên cùng hiển thị tên app `Đặt phòng họp` và 3 mục: `Đặt phòng` (form đặt phòng hiện có), `Phòng họp`, `Lịch của tôi`.
3. **Định dạng ngày `DD/MM/YYYY`**: Mọi ngày hiển thị trên giao diện viết dạng `ngày/tháng/năm` (ví dụ `14/12/2026`). Trong API và SQLite vẫn giữ định dạng `YYYY-MM-DD` (ví dụ `2026-12-14`).
4. **Hiển thị danh sách bằng thẻ, không dùng bảng**: Cả màn `Phòng họp` và `Lịch của tôi` đều trình bày dạng lưới thẻ (cards), không dùng `<table>`, tự xuống dòng trên màn hình nhỏ.
5. **Màn `Phòng họp`**: Có bộ lọc chọn ngày, mỗi thẻ phòng hiển thị tên phòng, `Sức chứa: X người`, các khung giờ đã đặt trong ngày đó (dạng `HH:MM–HH:MM đã đặt`, chỉ tính lịch chưa hủy; nếu trống ghi `Còn trống cả ngày`), và nút `Đặt phòng này` chuyển sang màn `Đặt phòng` với phòng và ngày đó được điền sẵn.
6. **Không quản lý phòng**: Phòng họp do hành chính quản lý; app không có nút hay API thêm, sửa, xóa phòng.
7. **Màn `Lịch của tôi`**: Mỗi thẻ hiển thị tiêu đề cuộc họp, tên phòng, `DD/MM/YYYY · HH:MM–HH:MM`, nhãn trạng thái (`Đã đặt` nền xanh lá nhạt; `Đã hủy` nền xám nhạt), và nút `Hủy lịch` chỉ hiện với lịch `Đã đặt`.
8. **Hủy lịch chỉ đổi trạng thái, không xóa dòng**: Khi hủy, cập nhật trạng thái lịch trong SQLite thành `cancelled` (`Đã hủy`), giữ nguyên bản ghi để thống kê cuối tháng. Lịch đã hủy không chặn đặt trùng giờ.
9. **Hỏi xác nhận trước khi hủy**: Bấm `Hủy lịch` phải hiện bước xác nhận tiếng Việt hỏi lại người dùng trước khi thực hiện hủy.
10. **Một người dùng cố định `Nam`, không đăng nhập**: Không làm màn hình đăng nhập hay ô đổi tên người dùng; mặc định mọi thao tác gắn với `Nam`.
11. **Thông báo tiếng Việt & không chép dữ liệu giả từ mockup**: Mọi thông báo cho người dùng viết bằng tiếng Việt. Không chép dữ liệu mẫu trong ảnh thiết kế (ví dụ "Ôn tập sprint") vào database hay giao diện.
