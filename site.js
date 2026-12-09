(() => {
  const zh = document.documentElement.lang.startsWith('zh');

  // ---------------------------------------------------------------------------
  // 1. Publications: Selected vs. All Papers + Multi-token Search + Lightbox
  // ---------------------------------------------------------------------------
  const section = document.querySelector('#publications');
  if (section) {
    const tools = section.querySelector('.publication-tools');
    const list = section.querySelector('.pub-list');
    const input = section.querySelector('#publication-search');
    const clearBtn = section.querySelector('.search-clear');
    const viewButtons = [...section.querySelectorAll('[data-view]')];
    const filterButtons = [...section.querySelectorAll('[data-filter]')];
    const cards = [...section.querySelectorAll('.pub-card')];
    const groups = [...section.querySelectorAll('.pub-group')];
    const resultCount = section.querySelector('.result-count');
    const emptyState = section.querySelector('.empty-state');
    const archiveCta = section.querySelector('.pub-archive-cta');
    const archiveCtaBtn = section.querySelector('[data-open-archive]');

    let viewMode = 'selected'; // 'selected' | 'all'
    let filter = 'all';        // 'all' | 'first' | 'preference' | 'reasoning' | 'physics' | 'optical'

    // Read initial URL params (?q=...&topic=...&view=all) for shareable search links
    const params = new URLSearchParams(window.location.search);
    if (params.get('view') === 'all') viewMode = 'all';
    const initialTopic = params.get('topic');
    if (initialTopic && filterButtons.some(b => b.dataset.filter === initialTopic)) {
      filter = initialTopic;
      viewMode = 'all';
    }
    if (params.get('q') && input) {
      input.value = params.get('q');
      viewMode = 'all';
    }

    const getSearchableText = (card) => {
      if (!card._searchCache) {
        const extra = [
          card.dataset.category || '',
          card.dataset.year || '',
          card.dataset.tags || '',
          card.dataset.first === 'true' ? 'first author 1st co-first 一作 共一' : '',
          card.dataset.selected === 'true' ? 'selected representative 精选 代表作' : ''
        ].join(' ');
        card._searchCache = `${card.textContent} ${extra}`.toLocaleLowerCase();
      }
      return card._searchCache;
    };

    const matchesQuery = (card, tokens) => {
      if (tokens.length === 0) return true;
      const haystack = getSearchableText(card);
      return tokens.every(token => haystack.includes(token));
    };

    const matchesFilter = (card) => {
      if (filter === 'all') return true;
      if (filter === 'first') return card.dataset.first === 'true';
      return card.dataset.category === filter;
    };

    const update = () => {
      const rawQuery = input ? input.value.trim() : '';
      const tokens = rawQuery ? rawQuery.toLocaleLowerCase().split(/\s+/).filter(Boolean) : [];
      const isFiltering = tokens.length > 0 || filter !== 'all';

      // When user searches or applies a topic/author filter, show results across ALL papers
      // in compact archive layout so nothing is accidentally hidden.
      const effectiveMode = isFiltering ? 'all' : viewMode;

      list.classList.toggle('is-selected', effectiveMode === 'selected');
      list.classList.toggle('is-compact', effectiveMode === 'all');

      let visibleCount = 0;
      cards.forEach(card => {
        const inMode = effectiveMode === 'all' || card.dataset.selected === 'true';
        const show = inMode && matchesFilter(card) && matchesQuery(card, tokens);
        card.hidden = !show;
        if (show) visibleCount++;
      });

      groups.forEach(group => {
        if (effectiveMode === 'selected') {
          group.hidden = true;
          return;
        }
        let sibling = group.nextElementSibling;
        let hasVisible = false;
        while (sibling && !sibling.classList.contains('pub-group')) {
          if (sibling.classList.contains('pub-card') && !sibling.hidden) {
            hasVisible = true;
            break;
          }
          sibling = sibling.nextElementSibling;
        }
        group.hidden = !hasVisible;
      });

      viewButtons.forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.dataset.view === effectiveMode));
      });
      filterButtons.forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.dataset.filter === filter));
      });

      if (clearBtn) {
        clearBtn.hidden = rawQuery.length === 0;
      }

      if (archiveCta) {
        archiveCta.hidden = effectiveMode !== 'selected';
      }

      if (resultCount) {
        if (effectiveMode === 'selected') {
          resultCount.textContent = zh
            ? `当前展示 ${visibleCount} 篇精选代表作（共收录 ${cards.length} 篇论文）`
            : `Showing ${visibleCount} selected works (${cards.length} total papers)`;
        } else {
          resultCount.textContent = zh
            ? `显示 ${visibleCount} / ${cards.length} 篇论文`
            : `Showing ${visibleCount} of ${cards.length} publications`;
        }
      }

      if (emptyState) {
        emptyState.hidden = visibleCount !== 0;
      }
    };

    viewButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        viewMode = btn.dataset.view;
        if (viewMode === 'selected') {
          filter = 'all';
          if (input) input.value = '';
        }
        update();
      });
    });

    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.filter;
        filter = next;
        if (next !== 'all') {
          viewMode = 'all';
        }
        update();
      });
    });

    if (archiveCtaBtn) {
      archiveCtaBtn.addEventListener('click', () => {
        viewMode = 'all';
        filter = 'all';
        update();
      });
    }

    document.querySelectorAll('[data-topic]').forEach(link => {
      link.addEventListener('click', () => {
        filter = link.dataset.topic;
        viewMode = 'all';
        if (input) input.value = '';
        update();
      });
    });

    if (input) {
      input.addEventListener('input', update);
    }

    if (clearBtn && input) {
      clearBtn.addEventListener('click', () => {
        input.value = '';
        input.focus();
        update();
      });
    }

    // Keyboard shortcut: '/' focuses publication search, 'Escape' clears it
    document.addEventListener('keydown', (e) => {
      if (!input) return;
      const tag = document.activeElement && document.activeElement.tagName;
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        input.focus();
        input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if (e.key === 'Escape' && document.activeElement === input && input.value) {
        input.value = '';
        update();
      }
    });

    // Sync aria-expanded on Abstract <details>
    section.querySelectorAll('details.abstract').forEach(details => {
      const summary = details.querySelector('summary');
      if (!summary) return;
      summary.setAttribute('aria-expanded', String(details.open));
      details.addEventListener('toggle', () => {
        summary.setAttribute('aria-expanded', String(details.open));
      });
    });

    // Figure lightbox modal (click thumbnail in Selected view or "Figure" button in Compact view)
    const lightbox = document.querySelector('#figure-lightbox');
    if (lightbox && typeof lightbox.showModal === 'function') {
      const lbImg = lightbox.querySelector('.lightbox-img');
      const lbTitle = lightbox.querySelector('.lightbox-title');
      const lbClose = lightbox.querySelector('.lightbox-close');

      const openFigure = (src, title) => {
        if (!src) return;
        lbImg.src = src;
        lbImg.alt = title || '';
        lbTitle.textContent = title || '';
        lightbox.showModal();
      };

      section.querySelectorAll('.pub-media, .pub-fig-btn').forEach(trigger => {
        trigger.addEventListener('click', () => {
          const card = trigger.closest('.pub-card');
          const img = card && card.querySelector('.pub-media img');
          const titleEl = card && card.querySelector('.pub-title');
          const src = trigger.dataset.figSrc || (img && img.getAttribute('src'));
          const title = trigger.dataset.figTitle || (titleEl && titleEl.textContent.trim());
          openFigure(src, title);
        });
      });

      if (lbClose) lbClose.addEventListener('click', () => lightbox.close());
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) lightbox.close();
      });
    }

    if (tools) tools.hidden = false;
    update();
  }

  // ---------------------------------------------------------------------------
  // 2. Standard-Practice Visitor Map & Privacy-Friendly Analytics Loader
  // ---------------------------------------------------------------------------
  const cfg = window.SITE_ANALYTICS || {};

  // Public Visitor Map (MapMyVisitors or ClustrMaps)
  const mapPanel = document.querySelector('#visitor-panel');
  const mapMount = document.querySelector('#visitor-map-mount');
  const mapSrc = (cfg.mapmyvisitorsSrc || cfg.clustrmapsSrc || '').trim();
  if (mapPanel && mapMount && mapSrc) {
    const s = document.createElement('script');
    s.type = 'text/javascript';
    s.id = cfg.mapmyvisitorsSrc ? 'mapmyvisitors' : 'clustrmaps';
    s.src = mapSrc;
    s.async = true;
    mapMount.appendChild(s);
    mapPanel.hidden = false;
  }

  // Umami Cloud (privacy-friendly, no cookie banner)
  if (cfg.umamiWebsiteId && cfg.umamiWebsiteId.trim()) {
    const s = document.createElement('script');
    s.defer = true;
    s.src = cfg.umamiScriptSrc || 'https://cloud.umami.is/script.js';
    s.setAttribute('data-website-id', cfg.umamiWebsiteId.trim());
    document.head.appendChild(s);
  }

  // GoatCounter (privacy-friendly, open-source)
  if (cfg.goatcounterEndpoint && cfg.goatcounterEndpoint.trim()) {
    const s = document.createElement('script');
    s.async = true;
    s.src = '//gc.zgo.at/count.js';
    s.setAttribute('data-goatcounter', cfg.goatcounterEndpoint.trim());
    document.head.appendChild(s);
  }

  // Optional Google Analytics 4
  if (cfg.gaMeasurementId && cfg.gaMeasurementId.trim()) {
    const id = cfg.gaMeasurementId.trim();
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id);
  }
})();
