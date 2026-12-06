import { bookings, checkAvailability } from './availability.mjs';

const form = document.querySelector('#request');
const result = document.querySelector('#result');
const list = document.querySelector('#bookings');

for (const booking of bookings) {
  const item = document.createElement('li');
  const id = document.createElement('strong');
  id.textContent = booking.id;
  const time = document.createElement('span');
  time.textContent = booking.start + '–' + booking.end;
  item.append(id, time);
  list.append(item);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const decision = checkAvailability({
    start: form.elements.start.value,
    durationMinutes: form.elements.durationMinutes.valueAsNumber,
    roomBlocked: form.elements.roomBlocked.checked,
    now: form.elements.now.value,
  });

  result.dataset.state = decision.isAvailable ? 'available' : 'unavailable';
  document.querySelector('#decision').textContent = decision.isAvailable ? 'Available' : 'Unavailable';
  document.querySelector('#isAvailable').textContent = String(decision.isAvailable);
  document.querySelector('#reasonCode').textContent = decision.reasonCode;
  document.querySelector('#message').textContent = decision.message;
  result.hidden = false;
});
