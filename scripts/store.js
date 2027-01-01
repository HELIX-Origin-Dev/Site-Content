(() => {
  const endpoint = document.body.getAttribute('data-releases-url') || '';
  if (!endpoint) return;

  const iconBase = endpoint.replace('/releases.json', '/icon/');
  const spotlight = document.getElementById('spotlight');
  const catsEl = document.getElementById('cats');
  const grid = document.getElementById('grid');
  const pager = document.getElementById('pager');
  const testingSection = document.getElementById('testing-section');
  const testingGrid = document.getElementById('testing-grid');
  const q = document.getElementById('q');
  const pf = document.getElementById('pf');
  const af = document.getElementById('af');

  let apps = [];
  let activeCat = 'all';
  let page = 1;

  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const ua = (navigator.userAgent || '').toLowerCase();
  if (ua.includes('android')) pf.value = 'android';
  else if (ua.includes('win')) pf.value = 'windows';
  else if (ua.includes('linux')) pf.value = 'linux';
  if (/(arm64|aarch64)/.test(ua)) af.value = 'arm64';
  else if (/(x86_64|win64|wow64|amd64|x64)/.test(ua)) af.value = 'x64';

  const desktopMobile = (app) =>
    (app.assets || []).filter(
      (x) => x.platform === 'linux' || x.platform === 'windows' || x.platform === 'android',
    );

  function getPageSize() {
    const w = grid.clientWidth || window.innerWidth;
    const cols = Math.min(16, Math.max(1, Math.floor((w + 16) / (300 + 16))));
    return cols * 3;
  }

  const CATEGORY_LABELS = {
    ai: 'AI & Agents',
    apps: 'Apps',
    games: 'Games & Launchers',
    media: 'Media',
    music: 'Music',
    productivity: 'Productivity',
    reading: 'Reading & Galleries',
    video: 'Video',
  };

  function formatCategoryLabel(key) {
    return CATEGORY_LABELS[key] || key.charAt(0).toUpperCase() + key.slice(1);
  }

  function renderCats() {
    const cats = Array.from(new Set(apps.map((a) => (a.category || 'apps').toLowerCase()))).sort();
    catsEl.textContent = '';
    const addPill = (key, label) => {
      const btn = el('button', 'store-cat-pill' + (activeCat === key ? ' is-active' : ''), label);
      btn.type = 'button';
      btn.addEventListener('click', () => {
        activeCat = key;
        renderCats();
        render(true);
      });
      catsEl.append(btn);
    };
    addPill('all', 'All Apps');
    for (const c of cats) addPill(c, formatCategoryLabel(c));
  }

  function renderSpotlight(app) {
    spotlight.textContent = '';
    if (!app) {
      spotlight.hidden = true;
      return;
    }
    spotlight.hidden = false;
    const img = document.createElement('img');
    img.className = 'store-hero-icon';
    img.src = iconBase + encodeURIComponent(app.slug) + '.png';
    img.alt = '';
    img.addEventListener('error', () => {
      img.style.display = 'none';
    });
    const copy = el('div', 'store-hero-copy');
    copy.append(
      el('span', 'store-eyebrow', 'Featured Release · ' + app.tag),
      el('h1', '', app.displayName || app.name || app.slug),
      el('p', '', app.description || 'Latest verified release ready for download.'),
    );
    const actions = el('div', 'store-hero-actions');
    const list = desktopMobile(app);
    const matchDl =
      list.find(
        (x) =>
          (pf.value === 'all' || x.platform === pf.value) &&
          (af.value === 'all' || x.arch === af.value),
      ) || list[0];
    if (matchDl) {
      const a = el('a', 'o-btn o-btn-primary', 'Download ' + matchDl.platform.toUpperCase());
      a.href = matchDl.downloadUrl;
      a.rel = 'noopener';
      actions.append(a);
    }
    spotlight.append(img, copy, actions);
  }

  function render(resetPage) {
    if (resetPage) page = 1;
    const term = (q.value || '').trim().toLowerCase();
    const p = pf.value;
    const a = af.value;
    const list = apps.filter((app) => {
      if (activeCat !== 'all' && (app.category || 'apps').toLowerCase() !== activeCat) return false;
      const dl = desktopMobile(app);
      if (!dl.length) return false;
      const matchTarget = dl.some(
        (x) => (p === 'all' || x.platform === p) && (a === 'all' || x.arch === a),
      );
      const hay = (
        (app.displayName || app.name || '') +
        ' ' +
        (app.slug || '') +
        ' ' +
        (app.description || '')
      ).toLowerCase();
      return matchTarget && (!term || hay.includes(term));
    });
    renderSpotlight(!term && activeCat === 'all' ? list[0] : null);
    grid.textContent = '';
    if (!list.length) {
      pager.hidden = true;
      grid.append(el('p', '', 'No released apps match this filter yet.'));
    } else {
      const pageSize = getPageSize();
      const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
      if (page > totalPages) page = totalPages;
      const slice = list.slice((page - 1) * pageSize, page * pageSize);
      for (const app of slice) {
        const card = el('article', 'store-card');
        const head = el('div', 'store-card-head');
        const icon = document.createElement('img');
        icon.className = 'store-card-icon';
        icon.src = iconBase + encodeURIComponent(app.slug) + '.png';
        icon.alt = '';
        icon.loading = 'lazy';
        icon.addEventListener('error', () => {
          icon.style.display = 'none';
        });
        const meta = el('div', 'store-card-meta');
        meta.append(el('h2', '', app.displayName || app.name || app.slug), el('span', 'store-ver', app.tag));
        head.append(icon, meta);
        card.append(head);
        if (app.description) card.append(el('p', 'store-card-desc', app.description));
        const dl = desktopMobile(app);
        const tags = el('div', 'store-tags');
        const seen = new Set();
        for (const x of dl) {
          const k = x.platform + '-' + (x.arch || 'universal');
          if (seen.has(k)) continue;
          seen.add(k);
          tags.append(
            el(
              'span',
              'store-badge',
              x.arch && x.arch !== 'universal' ? x.platform + ' ' + x.arch : x.platform,
            ),
          );
        }
        card.append(tags);
        const actions = el('div', 'store-actions');
        for (const x of dl) {
          if ((p !== 'all' && x.platform !== p) || (a !== 'all' && x.arch !== a)) continue;
          const label =
            x.platform.charAt(0).toUpperCase() +
            x.platform.slice(1) +
            (x.arch && x.arch !== 'universal' ? ' ' + x.arch : '') +
            (x.format ? ' (.' + x.format + ')' : '');
          const link = el('a', 'o-btn o-btn-primary', 'Download ' + label);
          link.href = x.downloadUrl;
          link.rel = 'noopener';
          actions.append(link);
        }
        const sum = (app.assets || []).find((x) => x.platform === 'checksum');
        if (sum) {
          const s = el('a', 'o-btn', 'SHA256SUMS');
          s.href = sum.downloadUrl;
          s.rel = 'noopener';
          actions.append(s);
        }
        card.append(actions);
        grid.append(card);
      }
      pager.textContent = '';
      if (totalPages > 1) {
        pager.hidden = false;
        const prev = el('button', 'o-btn', 'Previous');
        prev.disabled = page <= 1;
        prev.addEventListener('click', () => {
          page--;
          render(false);
        });
        const info = el('span', 'store-badge', 'Page ' + page + ' of ' + totalPages);
        const next = el('button', 'o-btn', 'Next');
        next.disabled = page >= totalPages;
        next.addEventListener('click', () => {
          page++;
          render(false);
        });
        pager.append(prev, info, next);
      } else {
        pager.hidden = true;
      }
    }

    testingGrid.textContent = '';
    const testingApps = apps.filter((app) => {
      if (!app.releasesUrl) return false;
      const hay = (
        (app.displayName || app.name || '') +
        ' ' +
        (app.slug || '') +
        ' ' +
        (app.description || '')
      ).toLowerCase();
      return !term || hay.includes(term);
    });
    for (const app of testingApps) {
      const link = el('a', 'o-btn', (app.displayName || app.name || app.slug) + ' Releases');
      link.href = app.releasesUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      testingGrid.append(link);
    }
    testingSection.hidden = testingApps.length === 0;
  }

  q.addEventListener('input', () => render(true));
  pf.addEventListener('change', () => render(true));
  af.addEventListener('change', () => render(true));
  window.addEventListener('resize', () => {
    if (apps.length) render(false);
  });

  const appParam = new URLSearchParams(location.search).get('app');
  if (appParam) q.value = appParam;

  fetch(endpoint)
    .then((r) => {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then((d) => {
      apps = (d.apps || []).filter((app) => Boolean(app.tag) && desktopMobile(app).length > 0);
      renderCats();
      render(true);
    })
    .catch((e) => {
      grid.textContent = '';
      grid.append(el('p', '', 'Unable to load releases (' + e.message + ').'));
    });
})();
