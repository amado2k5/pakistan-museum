// Naqsh on every page: the switch between Paper and Lamp black, the field "Type a name", and the notes that open beside
// their words. Every page is complete without this file: it adds a movement and a shortcut, never content.
const root = document.documentElement;

// The switch of the theme. The choice stays on this device (the engine's theme.js reads it before the first paint).
const themes = document.querySelector('[data-themes]');
if (themes) {
  const show = () => { for (const b of themes.querySelectorAll('button')) b.setAttribute('aria-pressed', String((b.dataset.themeTo || '') === (root.getAttribute('data-theme') || ''))); };
  themes.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const to = b.dataset.themeTo || '';
    try { if (to) localStorage.setItem('theme', to); else localStorage.removeItem('theme'); } catch { /* Storage can be blocked; the choice then holds for this page. */ }
    if (to) root.setAttribute('data-theme', to); else root.removeAttribute('data-theme');
    show();
  });
  show();
}

// The field "Type a name": the typed letters go behind the "#" of the address, so that no server gets them.
for (const form of document.querySelectorAll('form[data-lookup]')) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = form.querySelector('input')?.value.trim() ?? '';
    location.assign(q ? `/search/#q=${encodeURIComponent(q)}` : '/search/');
  });
}

// The notes. A marked word is a link to its note at the foot of the page. Here the note opens beside its word (under its
// paragraph on a phone), and closes again. One note is open at a time.
const lines = document.querySelector('.note-lines');
const marked = [...document.querySelectorAll('a.marked[data-note]')];
if (marked.length && lines) {
  const leaf = document.querySelector('.leaf');
  const WIDE = matchMedia('(min-width: 768px), (orientation: landscape) and (min-width: 560px) and (max-height: 480px)');
  const openWords = lines.dataset.open ?? '';
  const closeWords = lines.dataset.close ?? '';
  let open = null;
  const wordOf = (n) => document.getElementById(`word-${n}`);
  const place = () => {
    if (!open) return;
    const { el, word } = open;
    const margin = leaf?.querySelector(':scope > .outer') ?? leaf?.querySelector(':scope > .inner');
    const beside = WIDE.matches && leaf && margin && getComputedStyle(leaf).position === 'relative';
    el.classList.toggle('beside', Boolean(beside));
    if (beside) {
      const [l, m, w] = [leaf.getBoundingClientRect(), margin.getBoundingClientRect(), word.getBoundingClientRect()];
      if (el.parentElement !== leaf) leaf.append(el);
      el.style.setProperty('left', `${m.left - l.left}px`);
      el.style.setProperty('width', `${m.width}px`);
      el.style.setProperty('top', `${w.top - l.top}px`);
    } else {
      for (const p of ['left', 'width', 'top']) el.style.removeProperty(p);
      (word.closest('p, li, dd, blockquote') ?? word).after(el);
    }
  };
  const close = (back) => {
    if (!open) return;
    open.el.remove();
    open.word.setAttribute('aria-expanded', 'false');
    open.word.title = openWords;
    if (back) open.word.focus();
    open = null;
  };
  const show = (n) => {
    const word = wordOf(n);
    const body = document.querySelector(`[data-note-body="${n}"]`);
    if (!word || !body) return;
    if (open?.word === word) { close(true); return; }
    close(false);
    const el = document.createElement('aside');
    el.className = 'open-note';
    el.setAttribute('role', 'note');
    const text = document.createElement('p');
    text.append(...body.cloneNode(true).childNodes);
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = closeWords;
    button.addEventListener('click', () => close(true));
    const last = document.createElement('p');
    last.append(button);
    el.append(text, last);
    open = { el, word };
    word.setAttribute('aria-expanded', 'true');
    word.title = closeWords;
    place();
  };
  for (const word of marked) {
    word.setAttribute('role', 'button');
    word.setAttribute('aria-expanded', 'false');
    word.title = openWords;
    word.addEventListener('click', (e) => { e.preventDefault(); show(word.dataset.note); });
    word.addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); show(word.dataset.note); } });
  }
  for (const a of lines.querySelectorAll('a[data-note]')) {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const word = wordOf(a.dataset.note);
      if (open?.word !== word) show(a.dataset.note);
      word?.scrollIntoView({ block: 'center' });
      word?.focus({ preventScroll: true });
    });
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(true); });
  addEventListener('resize', place);
  for (const d of document.querySelectorAll('.tongue-list')) d.addEventListener('toggle', place);
}
