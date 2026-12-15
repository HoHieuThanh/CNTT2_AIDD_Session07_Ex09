# Plan: Giới hạn thời lượng theo phòng

## Kết quả kiểm tra bản cũ

- Đặt mới 120 phút: đạt (HTTP 201); 121 phút: đạt yêu cầu từ chối (HTTP 400).
- Đặt mới 15 phút: đạt (HTTP 201); 14 phút: đạt yêu cầu từ chối (HTTP 400).
- Đổi lịch thành 08:00-12:00: không đạt; API trả HTTP 200, hủy lịch cũ và tạo lịch 4 giờ. Luồng `PATCH /api/bookings/:id/reschedule` chưa gọi kiểm tra thời lượng.

## Phạm vi sửa

| Task | File | Thay đổi | Cách kiểm |
|---|---|---|---|
| 1 | `server/duration.js` | Nhận hạn mức theo phòng; giữ mức tối thiểu 15 phút và trả lỗi tiếng Việt nêu đúng mức tối đa của phòng. | Thử 14, 15, 120, 121, 240 và 241 phút với các hạn mức 120/240. |
| 2 | `server/index.js` | Xác định phòng và hạn mức khi đặt mới; kiểm hạn mức hiện tại của phòng trước khi đổi lịch và trước khi mở transaction. | API: Mai 4 giờ thành công, Mai 4 giờ 1 phút từ chối; Sen/Trúc 2 giờ thành công, 2 giờ 1 phút từ chối. Đổi giờ vượt mức phải trả lỗi và giữ nguyên ID/dòng lịch cũ. |
| 3 | `src/BookingForm.jsx` | Đồng bộ thông báo giới hạn theo phòng được chọn để người dùng biết mức áp dụng. | Chọn từng phòng và xác nhận thông báo phù hợp; lỗi API vẫn hiển thị nếu vi phạm. |
| 4 | Kiểm hồi quy lịch cũ | Không sửa/hủy/từ chối lại lịch đã tồn tại; nếu người dùng đổi lịch cũ thì áp dụng mức hiện tại. | Dùng bản sao DB có lịch Mai dài hơn 4 giờ; xác nhận lịch vẫn còn trước khi đổi, rồi đổi vượt mức và xác nhận bị từ chối, lịch gốc còn hoạt động. |
| 5 | Toàn dự án | Build và thử hai ca đề bài. | `npm run build`; đặt Phòng Mai 4 giờ; đổi Phòng Sen thành 2 giờ 1 phút. |

## Rủi ro cần tránh

- Không cập nhật hoặc hủy hàng loạt lịch lịch sử.
- Kiểm tra lịch đổi giờ phải chạy trước transaction; khi bị từ chối không được hủy ID cũ hay tạo dòng thay thế.
- Không áp dụng mức 4 giờ cho Phòng Sen hoặc Phòng Trúc.

## Kết quả xác minh

| Phòng | Thao tác | Thời lượng | Phải thấy | Thấy |
|---|---|---:|---|---|
| Phòng Mai | Đặt mới | 4 giờ | Thành công | Giao diện báo “Đã đặt phòng”; lịch hiển thị 09:00–13:00. |
| Phòng Sen | Đổi giờ | 2 giờ 1 phút | Từ chối, lịch cũ còn | Giao diện báo tối đa 2 giờ; thẻ lịch vẫn giữ 09:00–10:00. |

Các giới hạn còn lại (Mai 4 giờ 1 phút, Sen 2 giờ 1 phút khi đặt mới, mốc 15/14 phút, đổi lịch và lịch lịch sử) được kiểm qua API trên bản sao cơ sở dữ liệu. `npm run build` thành công.
