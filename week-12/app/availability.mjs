import { parseTime, validateRequest } from './validation.mjs';

export const room = 'Room A-101';
export const bookings = Object.freeze([
  Object.freeze({ id: 'B1', start: '10:00', end: '11:00' }),
  Object.freeze({ id: 'B2', start: '14:00', end: '15:00' }),
]);

function formatTime(minutes) {
  const hours = String(Math.floor(minutes / 60)).padStart(2, '0');
  return hours + ':' + String(minutes % 60).padStart(2, '0');
}

function unavailable(reasonCode, message) {
  return { isAvailable: false, reasonCode, message };
}

export function checkAvailability(request) {
  const { startMinutes, endMinutes, nowMinutes, error } = validateRequest(request);
  if (error) return unavailable('invalid_time', error);
  if (startMinutes <= nowMinutes) {
    return unavailable('past_time', 'Choose a start time later than now.');
  }
  if (request.durationMinutes > 120) {
    return unavailable('too_long', 'A booking can last at most 120 minutes.');
  }
  if (request.roomBlocked) {
    return unavailable('room_blocked', room + ' is blocked.');
  }

  const overlap = bookings.find(
    (booking) => startMinutes < parseTime(booking.end) && endMinutes > parseTime(booking.start),
  );
  if (overlap) {
    return unavailable('overlap', 'Overlaps booking ' + overlap.id + ' (' + overlap.start + '–' + overlap.end + ').');
  }
  return {
    isAvailable: true,
    reasonCode: 'available',
    message: room + ' is available ' + request.start + '–' + formatTime(endMinutes) + '.',
  };
}
