export const MIN_MINUTES = 15;

export const ROOM_MAX_MINUTES = Object.freeze({
  'Phòng Sen': 120,
  'Phòng Trúc': 120,
  'Phòng Mai': 240,
});

const toMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

export function checkDuration(startTime, endTime, roomName) {
  const length = toMinutes(endTime) - toMinutes(startTime);
  if (length < MIN_MINUTES) return 'Mỗi lịch cần dài ít nhất 15 phút';

  const maxMinutes = ROOM_MAX_MINUTES[roomName];
  if (!maxMinutes) return 'Không tìm thấy phòng';
  if (length > maxMinutes) {
    return `Mỗi lịch tại ${roomName} dài tối đa ${maxMinutes / 60} giờ`;
  }
  return null;
}
