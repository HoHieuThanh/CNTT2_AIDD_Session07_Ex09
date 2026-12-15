# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Revise only `ex09/app/docs/specs/duration-limit.md` to reflect `docs/change-request.md`. Preserve min duration 15 minutes and existing policy scope unless request requires otherwise. Set max duration by room: Phòng Mai 4 hours, Phòng Sen and Phòng Trúc 2 hours. Explicitly resolve at least one ambiguity: grandfather existing bookings (do not mutate/reject them retroactively); any future manual reschedule must satisfy the current room limit. Update acceptance criteria with clear room-specific boundaries, including 4 hours accepted in Mai, >4h rejected in Mai, and >2h rejected in Sen/Trúc; retain the 15-minute lower boundary. Do not edit the plan or code. Report exactly what changed. | Cập nhật riêng spec; nêu lịch cũ giữ nguyên và lần đổi lịch tiếp theo theo giới hạn hiện tại. | Đọc lại spec, xác nhận có 15 phút, mức trần theo phòng, xử lý lịch cũ/đổi lịch và đủ tiêu chí nghiệm thu. |
| 2 | Implement the revised spec in ex09/app code only (do not change spec/plan/ai-log/evidence). Follow docs/specs/duration-limit.md and docs/plans/duration-limit.md: min 15m for all rooms; max Mai 240m, Sen/Trúc 120m; enforce on new booking and reschedule; old bookings remain untouched; rejected reschedule must happen before mutation so original stays active. Update user-facing Vietnamese error to state room-specific max; ideally BookingForm reflects currently selected room's limit as planned. Do not test/build (I will do independent verification), and report changed files plus implementation details. | Cập nhật `server/duration.js`, `server/index.js`, `src/BookingForm.jsx`; agent không chạy build/test. | Tự rà code, build và kiểm API trên bản sao DB; thử lại giao diện đang mở. |

## 2. Quyết định đã chốt

| Tình huống | Bạn chọn | Lý do |
|---|---|---|
| Lịch đã đặt dài hơn giới hạn mới | Giữ nguyên, không sửa/hủy/từ chối lại tự động. Nếu người dùng tự đổi giờ, lịch mới phải đạt giới hạn hiện tại. | Đúng tin nhắn của chị Linh (“Mấy lịch đã đặt rồi thì thôi, đừng đụng vào”) và giữ lịch sử. |
| Mốc tối thiểu/tối đa chính xác | 15 phút, 2 giờ và 4 giờ được chấp nhận; thời lượng nhỏ hơn/trên mức trần bị từ chối. | Giữ logic inclusive của spec cũ và làm rõ ranh giới mới. |

## 3. Một chỗ agent làm lệch, làm thiếu hoặc tự đoán

- Không thấy chỗ lệch còn lại sau đối chiếu. Đã rà cách server lấy tên phòng khi đổi lịch, kiểm tra giới hạn trước transaction, trạng thái lịch cũ khi bị từ chối, giới hạn hiển thị trong form và thông báo lỗi tiếng Việt.
- Lần mở giao diện đầu tiên, API đang chạy bản server cũ nên từ chối Mai 4 giờ với mức chung 2 giờ. Sau khi người dùng khởi động lại `npm run server`, thử lại trên giao diện: Mai 4 giờ được nhận; đổi Sen thành 2 giờ 1 phút bị từ chối và lịch cũ vẫn 09:00–10:00. Dữ liệu thử UI dùng ngày 2099 để tránh va lịch hiện hành; các ca biên khác chạy trên bản sao DB.
