export function parseTime(value) {
  if (typeof value !== 'string' || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)) {
    return null;
  }
  const [hours, minutes] = value.split(':').map(Number);
  return hours * 60 + minutes;
}

export function validateRequest({ start, durationMinutes, now }) {
  const startMinutes = parseTime(start);
  const nowMinutes = parseTime(now);
  if (startMinutes === null || nowMinutes === null) {
    return { error: 'Enter a valid start time and current time (HH:MM).' };
  }

  if (
    typeof durationMinutes !== 'number' ||
    !Number.isInteger(durationMinutes) ||
    durationMinutes <= 0
  ) {
    return { error: 'Enter a positive whole number of minutes.' };
  }

  const endMinutes = startMinutes + durationMinutes;
  if (endMinutes > 24 * 60) {
    return { error: 'Choose a time and duration that end by 24:00.' };
  }

  return { startMinutes, endMinutes, nowMinutes };
}
