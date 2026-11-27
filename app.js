'use strict';

// The HTML names each piece of copy. The same keys exist in every language.
function renderLanguage(code, translations) {
  const text = translations[code];
  document.documentElement.lang = code;
  for (const element of document.querySelectorAll('[data-text]')) {
    element.textContent = text[element.dataset.text];
  }
  for (const image of document.querySelectorAll('[data-alt]')) {
    image.alt = text[image.dataset.alt];
  }
  for (const element of document.querySelectorAll('[data-label]')) {
    element.setAttribute('aria-label', text[element.dataset.label]);
  }
  const description = document.querySelector('meta[name="description"]');
  description.content = text[description.dataset.description];
  for (const button of document.querySelectorAll('#languages button')) {
    button.setAttribute('aria-pressed', String(button.lang === code));
  }
}

async function startGuide() {
  const response = await fetch('translations.json');
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  const translations = await response.json();
  const languages = document.querySelector('#languages');

  // Build buttons once so keyboard focus stays on the selected button.
  for (const [code, text] of Object.entries(translations)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.lang = code;
    button.textContent = text.languageName;
    button.addEventListener('click', () => {
      renderLanguage(code, translations);
      const url = new URL(location.href);
      url.searchParams.set('lang', code);
      history.replaceState(null, '', url);
    });
    languages.append(button);
  }

  const requested = new URL(location.href).searchParams.get('lang');
  const first = Object.keys(translations)[0];
  renderLanguage(Object.hasOwn(translations, requested) ? requested : first, translations);
  document.querySelector('#guide').hidden = false;

  // The guide starts hidden until its text is available. Restore direct section links.
  const section = document.getElementById(location.hash.slice(1));
  if (section) section.scrollIntoView();
}

startGuide().catch(error => {
  const notice = document.querySelector('#load-error');
  notice.querySelector('output').textContent = error.message;
  notice.hidden = false;
});
