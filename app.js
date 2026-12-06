(() => {
  const main = document.getElementById('main-content');
  const views = [...main.querySelectorAll('[data-page]')];
  const nav = document.querySelector('.main-header');
  const theme = document.querySelector('#theme');
  let previous = 'home';
  function route() {
    if (location.hash === '#main-content') { main.focus(); return; }
    const [candidate, section] = location.hash.slice(1).split('/');
    const name = views.some(view => view.dataset.page === candidate) ? candidate : 'home';
    for (const view of views) view.hidden = view.dataset.page !== name;
    for (const link of nav.querySelectorAll('a[href^="#"]')) {
      if (link.hash === '#' + name) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    for (const dropdown of nav.querySelectorAll('details')) dropdown.open = false;
    document.title = (name === 'home' ? '' : views.find(view => view.dataset.page === name).querySelector('h1').textContent + ' | ') + 'Swami Vivekanand Prep School';
    const target = section && document.getElementById(section);
    if (target && !target.closest('[hidden]')) target.scrollIntoView();
    else if (name !== previous || candidate === 'home') window.scrollTo(0, 0);
    previous = name;
  }
  window.addEventListener('hashchange',route);
  nav.addEventListener('click',event => {
    const link = event.target.closest('a[href^="#"]');
    if (link && (link.hash === location.hash || (!location.hash && link.hash === '#home'))) route();
  });
  document.addEventListener('click',event => {
    for (const dropdown of nav.querySelectorAll('details[open]')) if (!dropdown.contains(event.target)) dropdown.open = false;
  });
  document.addEventListener('keydown',event => {
    if(event.key !== 'Escape') return;
    const open = [...nav.querySelectorAll('details[open]')].find(item => item.contains(document.activeElement));
    if (open) { open.open = false; open.querySelector('summary').focus(); }
  });
  const loadTheme = () => {
    try { return localStorage.getItem('school-theme'); } catch { return null; }
  };
  function setTheme(dark) {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    theme.textContent = dark ? '☀' : '☾';
    theme.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  setTheme(loadTheme() === 'dark');
  theme.addEventListener('click',() => {
    const dark = document.documentElement.dataset.theme !== 'dark';
    setTheme(dark);
    try { localStorage.setItem('school-theme',dark ? 'dark' : 'light'); } catch {}
  });
  const filters = [...document.querySelectorAll('[data-filter]')];
  const notices = [...document.querySelectorAll('[data-category]')];
  for (const filter of filters) filter.addEventListener('click', () => {
    for (const other of filters) other.setAttribute('aria-pressed',String(other === filter));
    for (const notice of notices) notice.hidden = filter.dataset.filter !== 'All' && notice.dataset.category !== filter.dataset.filter;
  });
  const dialog = document.getElementById('detail');
  const title = document.getElementById('detail-title');
  const detail = document.getElementById('detail-text');
  const preview = document.getElementById('detail-image');
  for (const button of document.querySelectorAll('button[data-title]')) button.addEventListener('click',() => {
    title.textContent = button.dataset.title;
    detail.textContent = button.dataset.detail || 'Illustrative image. See the official gallery for school photographs.';
    preview.hidden = !button.dataset.image;
    if (button.dataset.image) {
      preview.src = 'https://images.unsplash.com/photo-' + button.dataset.image + '?auto=format&fit=crop&w=1280&q=85';
      preview.alt = 'Illustrative photo: '+button.dataset.title;
    } else preview.removeAttribute('src');
    dialog.showModal();
  });
  const search = document.getElementById('class-search');
  const rows = [...document.querySelectorAll('tbody tr')];
  search.addEventListener('input', () => {
    const q = search.value.trim().toLowerCase();
    for (const row of rows) row.hidden = !row.textContent.toLowerCase().includes(q);
    document.getElementById('no-classes').hidden = rows.some(row => !row.hidden);
  });
  route();
})();
