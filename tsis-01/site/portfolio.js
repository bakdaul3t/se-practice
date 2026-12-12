import en from './lang/en.js';
import kk from './lang/kk.js';
import ru from './lang/ru.js';

const dictionaries = { en, kk, ru };
const header = document.querySelector('header');
const sections = [...document.querySelectorAll('main section')];
const chooser = document.querySelector('#chooser');
const destination = document.querySelector('#destination');
const feedback = document.querySelector('#feedback');
const languageButtons = document.querySelectorAll('[data-lang]');
let locale = 'en';

function updateOffset() {
  document.documentElement.style.setProperty('--offset', (header.offsetHeight + 16) + 'px');
}
updateOffset();
new ResizeObserver(updateOffset).observe(header);

function readingSection() {
  const edge = header.getBoundingClientRect().bottom + 18;
  return sections.filter(section => section.getBoundingClientRect().top <= edge).pop() || sections[0];
}

function renderLanguage() {
  const copy = dictionaries[locale];
  document.documentElement.lang = locale;
  document.title = copy.title;
  document.querySelector('meta[name="description"]').content = copy.description;
  for (const element of document.querySelectorAll('[data-text]')) {
    element.textContent = copy[element.dataset.text];
  }
  for (const image of document.querySelectorAll('img[data-alt]')) {
    image.alt = copy[image.dataset.alt];
  }
  for (const element of document.querySelectorAll('[data-label]')) {
    element.setAttribute('aria-label', copy[element.dataset.label]);
  }
  for (const control of languageButtons) {
    control.setAttribute('aria-pressed', String(control.dataset.lang === locale));
  }
  if (destination.hasAttribute('aria-invalid')) feedback.textContent = copy.error;
}

for (const button of languageButtons) {
  button.addEventListener('click', () => {
    if (button.dataset.lang === locale) return;
    const section = readingSection();
    const aboveHome = window.scrollY < 2;
    locale = button.dataset.lang;
    renderLanguage();
    updateOffset();
    if (aboveHome) window.scrollTo(0, 0);
    else section.scrollIntoView();
    button.focus({ preventScroll: true });
  });
}

function clearError() {
  destination.removeAttribute('aria-invalid');
  feedback.textContent = '';
}
destination.addEventListener('change', clearError);
chooser.addEventListener('submit', event => {
  event.preventDefault();
  if (!destination.value) {
    destination.setAttribute('aria-invalid', 'true');
    feedback.textContent = dictionaries[locale].error;
    destination.focus();
    return;
  }
  clearError();
  const section = document.getElementById(destination.value);
  location.hash = section.id;
  section.scrollIntoView();
  section.querySelector('h1, h2').focus({ preventScroll: true });
});

// Enable interactive controls only after their handlers are installed.
document.documentElement.classList.add('enhanced');
