import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bookings, checkAvailability } from './availability.mjs';

const defaults = { start: '11:30', durationMinutes: 60, now: '09:00', roomBlocked: false };

const sharedCases = [
  ['T1', {}, true, 'available'],
  ['T2', { start: '10:30' }, false, 'overlap'],
  ['T3', { roomBlocked: true }, false, 'room_blocked'],
  ['T4', { durationMinutes: 0 }, false, 'invalid_time'],
  ['T5', { durationMinutes: 121 }, false, 'too_long'],
  ['T6', { start: '08:00', durationMinutes: 30 }, false, 'past_time'],
  ['T7', { start: '13:00' }, true, 'available'],
];

function runCase(request, isAvailable, reasonCode) {
  const result = checkAvailability({ ...defaults, ...request });
  assert.equal(result.isAvailable, isAvailable);
  assert.equal(result.reasonCode, reasonCode);
  assert.ok(result.message.length > 0);
  return result.message;
}

test('shared contract and booking integrity', async (suite) => {
  for (const [id, request, isAvailable, reasonCode] of sharedCases) {
    await suite.test(id + ' ' + reasonCode, (caseTest) => {
      caseTest.diagnostic(runCase(request, isAvailable, reasonCode));
    });
  }

  await suite.test('T8 fixed bookings after T1–T7', (caseTest) => {
    assert.deepEqual(bookings, [
      { id: 'B1', start: '10:00', end: '11:00' },
      { id: 'B2', start: '14:00', end: '15:00' },
    ]);
    assert.throws(() => { bookings[0].start = '09:30'; }, TypeError);
    assert.throws(() => { bookings.pop(); }, TypeError);
    caseTest.diagnostic(bookings.map(({ id, start, end }) => id + ' ' + start + '–' + end).join(', '));
  });
});

test('adjacent boundaries and a direct B2 conflict', () => {
  runCase({ start: '11:00' }, true, 'available');
  assert.match(runCase({ start: '14:00' }, false, 'overlap'), /B2/);
  runCase({ start: '15:00' }, true, 'available');
});

test('midnight boundary and whole-minute limits', () => {
  assert.match(runCase({ start: '22:00', durationMinutes: 120 }, true, 'available'), /24:00/);
  runCase({ start: '22:00', durationMinutes: 121 }, false, 'invalid_time');
  runCase({ durationMinutes: 1 }, true, 'available');
});

test('strict precedence when several rules apply', () => {
  runCase({ start: '08:00', durationMinutes: 0, roomBlocked: true }, false, 'invalid_time');
  runCase({ start: '09:00', durationMinutes: 121, roomBlocked: true }, false, 'past_time');
  runCase({ start: '10:30', durationMinutes: 121, roomBlocked: true }, false, 'too_long');
  runCase({ start: '10:30', roomBlocked: true }, false, 'room_blocked');
});

test('malformed input receives plain, understandable feedback', () => {
  for (const durationMinutes of [NaN, Infinity, -5, 12.5, 'abc', '<img src=x onerror=alert(1)>']) {
    const message = runCase({ durationMinutes }, false, 'invalid_time');
    assert.match(message, /whole number of minutes/);
  }
  assert.match(runCase({ start: '9:00' }, false, 'invalid_time'), /HH:MM/);
  assert.match(runCase({ now: '24:00' }, false, 'invalid_time'), /HH:MM/);
});
