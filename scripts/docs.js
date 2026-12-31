(() => {
  const menuBtn = document.getElementById('book-menu-btn');
  const sidebar = document.getElementById('book-sidebar');
  if (menuBtn && sidebar) {
    const setOpen = (open) => {
      sidebar.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
    };
    menuBtn.addEventListener('click', () => setOpen(!sidebar.classList.contains('is-open')));
    sidebar.addEventListener('click', (e) => {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  const search = document.getElementById('docs-search');
  const groups = Array.from(document.querySelectorAll('.book-group'));
  const links = Array.from(document.querySelectorAll('.book-link'));
  if (search) {
    search.addEventListener('input', () => {
      const term = (search.value || '').trim().toLowerCase();
      for (const link of links) {
        const hay = ((link.getAttribute('data-doc-search') || '') + ' ' + (link.textContent || '')).toLowerCase();
        link.hidden = Boolean(term && !hay.includes(term));
      }
      for (const group of groups) {
        const visible = group.querySelectorAll('.book-link:not([hidden])').length;
        group.hidden = Boolean(term && visible === 0);
        if (term && visible > 0) group.open = true;
      }
    });
  }

  const body = document.getElementById('book-body');
  const tocNav = document.getElementById('book-toc-nav');
  const tocAside = document.getElementById('book-toc');
  if (body && tocNav && tocAside) {
    const headings = Array.from(body.querySelectorAll('h2, h3'));
    if (!headings.length) {
      tocAside.style.visibility = 'hidden';
    } else {
      const seen = new Set();
      const items = headings.map((heading, idx) => {
        if (!heading.id) {
          const base = (heading.textContent || 'section-' + idx)
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '') || 'section-' + idx;
          let id = base;
          let n = 2;
          while (seen.has(id)) id = base + '-' + n++;
          heading.id = id;
        }
        seen.add(heading.id);
        const anchor = document.createElement('a');
        anchor.href = '#' + heading.id;
        anchor.textContent = heading.textContent || '';
        if (heading.tagName === 'H3') anchor.className = 'toc-h3';
        tocNav.append(anchor);
        return { heading, anchor };
      });
      const updateActive = () => {
        let active = items[0];
        for (const item of items) {
          if (item.heading.getBoundingClientRect().top <= 110) active = item;
        }
        for (const item of items) {
          item.anchor.classList.toggle('is-active', item === active);
        }
      };
      window.addEventListener('scroll', updateActive, { passive: true });
      updateActive();
    }
  }
})();
