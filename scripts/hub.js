(() => {
  const root = document.body;
  const releasesEndpoint = root.getAttribute('data-releases-url') || '';
  const iconBase = root.getAttribute('data-icon-base') || '';
  const storeBase = root.getAttribute('data-store-base') || '';
  if (!releasesEndpoint) return;

  fetch(releasesEndpoint)
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status))))
    .then((d) => {
      const released = (d.apps || []).filter(
        (a) =>
          a.tag &&
          (a.assets || []).some(
            (x) => x.platform === 'linux' || x.platform === 'windows' || x.platform === 'android',
          ),
      );
      const summary = document.getElementById('hub-live-summary');
      if (summary) summary.textContent = released.length + ' released app(s) live in the store';
      const strip = document.getElementById('hub-app-strip');
      if (strip) {
        for (const app of released.slice(0, 6)) {
          const anchor = document.createElement('a');
          anchor.className = 'hub-app-chip';
          anchor.href = storeBase + '?app=' + encodeURIComponent(app.slug);
          const img = document.createElement('img');
          img.src = iconBase + encodeURIComponent(app.slug) + '.png';
          img.alt = '';
          img.loading = 'lazy';
          img.addEventListener('error', () => {
            img.style.display = 'none';
          });
          const label = document.createElement('span');
          label.textContent = app.displayName || app.name || app.slug;
          anchor.append(img, label);
          strip.append(anchor);
        }
      }
    })
    .catch(() => {
      const summary = document.getElementById('hub-live-summary');
      if (summary) summary.textContent = 'Ecosystem portal active';
    });
})();
