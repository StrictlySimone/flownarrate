// Shared by every page: theme, menu, search, back to top, copying, confirming, campaign labels.
// Each block works alone and does nothing when its element isn't on the page.
// Other scripts use window.FN.copy and window.FN.confirm.
window.FN = {};

(function theme(){
  const button = document.getElementById('theme-toggle');
  if (!button) return;
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const current = () => root.dataset.theme || (system.matches ? 'dark' : 'light');
  const label = () => { button.innerHTML = (current() === 'dark' ? 'Light' : 'Dark') + '<span class="sr-only"> mode</span>'; };
  button.addEventListener('click', () => {
    root.dataset.theme = current() === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('flownarrate-theme', root.dataset.theme); } catch(e) { /* storage unavailable: the choice lasts for this page */ }
    label();
  });
  system.addEventListener('change', label);
  label();
})();

(function menu(){
  const button = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  if (!button || !links) return;
  const set = open => {
    links.classList.toggle('open', open);
    button.setAttribute('aria-expanded', open);
    // The rest of the page is inert while the menu is open, so Tab stays inside the header.
    [...document.body.children].forEach(el => { if (!el.contains(button)) el.inert = open; });
  };
  const isOpen = () => button.getAttribute('aria-expanded') === 'true';
  button.addEventListener('click', () => set(!isOpen()));
  links.addEventListener('click', e => { if (isOpen() && e.target.closest('a, .search-open')) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) { set(false); button.focus(); } });
  document.addEventListener('click', e => { if (isOpen() && !e.target.closest('body > nav')) set(false); });
  matchMedia('(min-width: 900px)').addEventListener('change', () => set(false));
})();

(function search(){
  const opener = document.querySelector('.search-open');
  if (!opener || !window.HTMLDialogElement) return;
  // The blog and tools pages are the index, so a new post or tool is searchable as soon as it is listed there.
  const sources = [
    { url: '/blog.html', list: '#posts-grid .post', kind: 'Post' },
    { url: '/tools.html', list: '.listing .post', kind: 'Tool' }
  ];
  let box, input, status, results, entries;

  const build = () => {
    box = document.createElement('dialog');
    box.className = 'search';
    box.setAttribute('aria-labelledby', 'search-label');
    box.innerHTML = '<form><label id="search-label" for="search-input">Search posts and tools</label>' +
      '<button type="button" class="btn">Close</button>' +
      '<input id="search-input" type="search" autocomplete="off" spellcheck="false" enterkeyhint="go"></form>' +
      '<p class="search-status" role="status"></p><ul class="search-results" role="list"></ul>';
    document.body.append(box);
    input = box.querySelector('input');
    status = box.querySelector('.search-status');
    results = box.querySelector('ul');
    box.querySelector('.btn').addEventListener('click', () => box.close());
    box.addEventListener('click', e => { if (e.target === box) box.close(); });
    box.querySelector('form').addEventListener('submit', e => { e.preventDefault(); const first = results.querySelector('a'); if (first) first.click(); });
    input.addEventListener('input', show);
    results.addEventListener('click', e => { if (e.target.closest('a')) box.close(); });
    box.addEventListener('keydown', e => {
      // A search box uses the first Escape to clear itself; here it should close straight away.
      if (e.key === 'Escape') { e.preventDefault(); box.close(); }
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      const stops = [input, ...results.querySelectorAll('a')];
      const next = stops[stops.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1)];
      if (next) { e.preventDefault(); next.focus(); }
    });
  };

  const read = async source => {
    const reply = await fetch(source.url);
    if (!reply.ok) throw new Error(reply.status);
    const page = new DOMParser().parseFromString(await reply.text(), 'text/html');
    return [...page.querySelectorAll(source.list)].map(post => {
      const text = tag => post.querySelector(tag).textContent.trim();
      return { href: '/' + post.getAttribute('href'), title: text('h3'), about: text('p'), kind: source.kind, extra: text('.meta') };
    });
  };

  const load = async () => {
    status.innerHTML = '<span class="spinner" aria-hidden="true"></span>Loading…';
    try {
      entries = (await Promise.all(sources.map(read))).flat();
      entries.push({ href: '/about-maps-and-songs.html', title: 'Maps & Songs', about: 'A free app that measures your journey in songs instead of minutes.', kind: 'App', extra: 'music map walk bus tram train' });
      show();
    } catch(e) {
      status.textContent = 'Search couldn’t load. Check your connection, then try again. ';
      const again = document.createElement('button');
      again.type = 'button'; again.className = 'copy-btn'; again.textContent = 'Try again';
      again.addEventListener('click', () => { input.focus(); load(); });
      status.append(again);
    }
  };

  const show = () => {
    if (!entries) return;
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    const has = (text, word) => text.toLowerCase().includes(word);
    const found = !words.length ? [] : entries
      .filter(e => words.every(w => has([e.title, e.about, e.kind, e.extra].join(' '), w)))
      .sort((a, b) => words.filter(w => has(b.title, w)).length - words.filter(w => has(a.title, w)).length);
    status.textContent = !words.length ? 'Type a word, such as “dates” or “JSON”.'
      : found.length ? found.length + (found.length === 1 ? ' result' : ' results')
      : 'Nothing found. Try a shorter or different word.';
    results.replaceChildren(...found.map(e => {
      const item = document.createElement('li'), link = document.createElement('a'), about = document.createElement('p');
      link.href = e.href; link.textContent = e.title;
      about.textContent = e.kind + ': ' + e.about;
      item.append(link, about);
      return item;
    }));
  };

  const open = () => {
    if (!box) build();
    if (box.open) return;
    box.showModal();
    input.focus();
    input.select();
    if (!entries) load();
  };
  document.querySelectorAll('.search-open').forEach(b => b.addEventListener('click', open));
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'k' && !document.querySelector('dialog[open]')) { e.preventDefault(); open(); }
  });
})();

(function backToTop(){
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'to-top'; button.textContent = 'Back to top'; button.hidden = true;
  document.body.append(button);
  button.addEventListener('click', () => {
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    document.querySelector('.brand').focus({ preventScroll: true });
  });
  const update = () => { button.hidden = scrollY < innerHeight * 1.5; };
  addEventListener('scroll', update, { passive: true });
  update();
})();

// Copies text, then says so beside the button, where it can still be seen when the page is zoomed in.
FN.copy = function(button, text){
  let status = button.nextElementSibling;
  if (!status || status.getAttribute('role') !== 'status') {
    status = document.createElement('span');
    status.className = 'copy-status'; status.setAttribute('role', 'status');
    button.after(status);
  }
  const done = navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject();
  done.then(() => { status.textContent = 'Copied to clipboard'; },
    () => { status.textContent = 'Copying was blocked. Select the text and copy it yourself.'; });
};

// Asks before something that can't be undone. Resolves to true or false.
FN.confirm = function(title, detail, yes){
  return new Promise(resolve => {
    const box = document.createElement('dialog');
    box.className = 'confirm';
    box.setAttribute('aria-labelledby', 'confirm-title'); box.setAttribute('aria-describedby', 'confirm-detail');
    box.innerHTML = '<form method="dialog"><h2 id="confirm-title"></h2><p id="confirm-detail"></p>' +
      '<div class="confirm-actions"><button class="btn" value="no" autofocus>Cancel</button><button class="btn btn-primary" value="yes"></button></div></form>';
    box.querySelector('h2').textContent = title;
    box.querySelector('p').textContent = detail;
    box.querySelector('[value="yes"]').textContent = yes;
    box.addEventListener('close', () => { box.remove(); resolve(box.returnValue === 'yes'); });
    document.body.append(box);
    box.showModal();
  });
};

// Keeps utm_ campaign labels in the address while someone moves around the site. Nothing is stored or sent elsewhere.
(function campaign(){
  const labels = [...new URLSearchParams(location.search)].filter(([name]) => name.startsWith('utm_'));
  if (!labels.length) return;
  const keep = e => {
    const link = e.target.closest && e.target.closest('a[href]');
    if (!link || link.origin !== location.origin || link.getAttribute('href').startsWith('#')) return;
    const url = new URL(link.href);
    labels.forEach(([name, value]) => url.searchParams.set(name, value));
    link.href = url;
  };
  document.addEventListener('click', keep, true);
  document.addEventListener('auxclick', keep, true);
})();

(function year(){
  const el = document.getElementById('copyright-year');
  if (el) el.textContent = new Date().getFullYear();
})();
