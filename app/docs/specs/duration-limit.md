# Spec: Giới hạn thời lượng theo phòng

## Vấn đề
Có người giữ phòng quá lâu hoặc đặt lịch quá ngắn so với nhu cầu sử dụng.

## Phạm vi
- Làm: mỗi lịch dài từ 15 phút trở lên; giới hạn tối đa phụ thuộc phòng. Phòng Mai tối đa 4 giờ; Phòng Sen và Phòng Trúc tối đa 2 giờ.
- Áp dụng giới hạn khi đặt lịch mới và khi người dùng chủ động đổi giờ.
- Không làm: hạn mức theo người; tự sửa, hủy hoặc từ chối lại các lịch đã đặt trước khi quy tắc này có hiệu lực.

## Hành vi
- Lịch ngắn hơn 15 phút hoặc vượt giới hạn của phòng không được lưu; giao diện hiển thị lời báo bằng tiếng Việt, nêu rõ giới hạn áp dụng.
- Lịch đã đặt trước khi đổi quy tắc được giữ nguyên, kể cả khi thời lượng vượt giới hạn mới của phòng. Không điều chỉnh dữ liệu lịch cũ tự động.
- Nếu người dùng chủ động đổi giờ một lịch cũ, thời lượng mới phải tuân theo giới hạn hiện tại của phòng đó. Khi đổi giờ bị từ chối, lịch cũ vẫn còn hiệu lực.

## Tiêu chí nghiệm thu
1. Đặt mới ở Phòng Mai từ 09:00 đến 13:00 (4 giờ) thành công; từ 09:00 đến 13:01 bị từ chối.
2. Đặt mới ở Phòng Sen hoặc Phòng Trúc từ 09:00 đến 11:00 (2 giờ) thành công; từ 09:00 đến 11:01 bị từ chối.
3. Đặt mới từ 09:00 đến 09:15 thành công; từ 09:00 đến 09:14 bị từ chối ở mọi phòng.
4. Đổi giờ một lịch ở Phòng Sen hoặc Phòng Trúc thành 08:00-10:01 bị từ chối và lịch cũ còn hiệu lực.
5. Lịch Phòng Mai đã tồn tại với thời lượng trên 4 giờ vẫn giữ nguyên sau khi áp dụng quy tắc; nếu chủ động đổi giờ lịch đó, thời lượng mới trên 4 giờ bị từ chối.
