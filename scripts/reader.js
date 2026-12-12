(() => {
  document.documentElement.classList.add('js');
  const pages = [...document.querySelectorAll('.lesson')];
  const links = [...document.querySelectorAll('.nav-link')];
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } };
  const stored = read('angular-mastery-complete-v2', []);
  const completed = new Set(Array.isArray(stored) ? stored.filter(id => /^chapter-\d{2}$/.test(id)) : []);
  let toastTimer;
  const toast = message => { clearTimeout(toastTimer); document.getElementById('toast').textContent = message; toastTimer = setTimeout(() => document.getElementById('toast').textContent = '', 3500); };
  const sidebar = document.querySelector('.sidebar');
  const menu = document.getElementById('menu-button');
  const mobile = matchMedia('(max-width:800px)');
  function closeMenu() { sidebar.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); sidebar.inert = mobile.matches; }
  mobile.addEventListener('change', closeMenu);
  function updateProgress() {
    const total = [...completed].filter(id => document.getElementById(id)?.dataset.chapter).length;
    document.getElementById('progress-count').textContent = `${total} / ${pages.filter(page => page.dataset.chapter).length}`;
    document.getElementById('course-progress').value = total;
    links.forEach(a => a.classList.toggle('done', completed.has(a.hash.slice(1))));
    document.querySelectorAll('.complete-button').forEach(button => {
      const done = completed.has(button.dataset.chapter);
      button.textContent = done ? '✓ Completed · mark incomplete' : 'Mark chapter complete';
      button.setAttribute('aria-pressed', String(done));
    });
  }
  function navigate() {
    let hash;
    try { hash = decodeURIComponent(location.hash.slice(1)); } catch { hash = ''; }
    if (hash === 'main') { document.getElementById('main').focus(); return; }
    const target = document.getElementById(hash);
    const page = target?.closest('.lesson') ?? document.getElementById('home');
    pages.forEach(p => { const active = p === page; p.classList.toggle('active', active); p.hidden = !active; });
    links.forEach(a => { if (a.hash === '#' + page.id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    document.getElementById('breadcrumb').textContent = page.dataset.label;
    document.title = `${page.dataset.label} · Frontend Fundamentals - Book 1`;
    closeMenu();
    const h = page.querySelector('h1');
    if (h) h.tabIndex = -1;
    requestAnimationFrame(() => {
      if (target && target !== page) target.scrollIntoView({ behavior: 'instant' });
      else { window.scrollTo({ top: 0, behavior: 'instant' }); h?.focus({ preventScroll: true }); }
    });
  }
  document.getElementById('theme-button').addEventListener('click', () => {
    const dark = document.body.classList.toggle('dark');
    save('angular-mastery-dark-v2', dark); syncTheme();
  });
  function syncTheme() { const dark = document.body.classList.contains('dark'); document.getElementById('theme-button').textContent = dark ? '☀ Light' : '☾ Dark'; document.getElementById('theme-button').setAttribute('aria-pressed', String(dark)); }
  document.body.classList.toggle('dark', read('angular-mastery-dark-v2', false) === true); syncTheme();
  document.getElementById('print-button').addEventListener('click', () => window.print());
  document.getElementById('answers-button').addEventListener('click', () => {
    const details = [...document.querySelectorAll('.lesson.active .prose details')];
    if (!details.length) return toast('Open a chapter to rehearse its interview answers.');
    const open = details.some(d => !d.open); details.forEach(d => d.open = open);
    document.getElementById('answers-button').textContent = open ? 'Close answers' : 'Open answers';
  });
  menu.addEventListener('click', () => { const open = sidebar.classList.toggle('open'); sidebar.inert = !open && mobile.matches; menu.setAttribute('aria-expanded', String(open)); if (open) document.getElementById('search').focus(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && sidebar.classList.contains('open')) { closeMenu(); menu.focus(); } });
  let printDetails = [];
  window.addEventListener('beforeprint', () => { printDetails = [...document.querySelectorAll('.lesson.active details')].map(el => [el,el.open]); printDetails.forEach(([el])=>el.open=true); });
  window.addEventListener('afterprint', () => { printDetails.forEach(([el,open])=>el.open=open); });
  document.querySelectorAll('.complete-button').forEach(button => button.addEventListener('click', () => {
    const id = button.dataset.chapter;
    if (completed.has(id)) completed.delete(id); else completed.add(id);
    const persisted = save('angular-mastery-complete-v2', [...completed]); updateProgress();
    toast(persisted ? completed.has(id) ? 'One more idea made yours. Nice work! ✦' : 'Chapter ready for another visit.' : 'Progress updated for this session; browser storage is unavailable.');
  }));
  document.querySelectorAll('.copy-code').forEach(button => button.addEventListener('click', async () => {
    const code = button.parentElement.querySelector('code');
    try { await navigator.clipboard.writeText(code.textContent); toast('Code copied. Predict it, then try it.'); }
    catch { const range = document.createRange(); range.selectNodeContents(code); const selection = getSelection(); selection.removeAllRanges(); selection.addRange(range); toast('Code selected. Press Ctrl+C or ⌘C to copy.'); }
  }));
  const search = document.getElementById('search');
  const indexes = new Map(pages.map(p => [p.id, p.textContent.toLowerCase()]));
  search.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase(); let count = 0;
    links.forEach(link => {
      const match = !query || (indexes.get(link.hash.slice(1)) ?? '').includes(query);
      link.hidden = !match; if (match) count++;
    });
    document.getElementById('search-status').textContent = query ? `${count} matching ${count === 1 ? 'page' : 'pages'} · choose below` : 'Search every chapter and the field guide';
  });
  search.addEventListener('keydown', event => { if (event.key === 'Enter') { const first = links.find(a => !a.hidden); if (first) { location.hash = first.hash; if (location.hash === first.hash) navigate(); } } });
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', () => { if (location.hash === a.hash) navigate(); }));
  window.addEventListener('hashchange', () => { document.getElementById('answers-button').textContent = 'Open answers'; navigate(); });
  updateProgress(); navigate();
})();
