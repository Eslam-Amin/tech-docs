/* ==========================================================================
   Progressive Engineering Glossary — Shared Client Application
   Pure vanilla JS, zero backend dependencies, works over file:// and HTTP
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEYS = {
    theme: 'glossary:theme',
    understood: 'glossary:understood'
  };

  const TRACK_ORDER = [
    { id: 'golang', label: 'Golang', href: 'golang.html' },
    { id: 'nodejs-patterns', label: 'Node.js Patterns', href: 'nodejs-patterns.html' },
    { id: 'system-design', label: 'System Design', href: 'system-design.html' },
    { id: 'docker', label: 'Docker', href: 'docker.html' },
    { id: 'git', label: 'Git', href: 'git.html' }
  ];

  // --------------------------------------------------------------------------
  // State Helpers
  // --------------------------------------------------------------------------
  function loadUnderstoodSet() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.understood);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch (_) {
      return new Set();
    }
  }

  function saveUnderstoodSet(set) {
    try {
      localStorage.setItem(STORAGE_KEYS.understood, JSON.stringify(Array.from(set)));
    } catch (_) {
      // Ignore storage quota or private-mode errors
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function padIndex(num) {
    return '#' + String(num).padStart(3, '0');
  }

  // --------------------------------------------------------------------------
  // Theme Toggle
  // --------------------------------------------------------------------------
  function initThemeToggle() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;

    function syncLabel() {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      btn.textContent = current === 'dark' ? 'Light Theme' : 'Dark Theme';
      btn.setAttribute('aria-pressed', String(current === 'dark'));
    }

    syncLabel();

    btn.addEventListener('click', function () {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem(STORAGE_KEYS.theme, next);
      } catch (_) {}
      syncLabel();
    });
  }

  // --------------------------------------------------------------------------
  // Overview Page Renderer (index.html)
  // --------------------------------------------------------------------------
  function initOverviewPage() {
    const grid = document.getElementById('tracks-grid');
    if (!grid) return;

    const tracksMap = window.GLOSSARY_TRACKS || {};
    const understood = loadUnderstoodSet();

    function renderOverview() {
      let totalTerms = 0;
      let totalDone = 0;

      const cardsHtml = TRACK_ORDER.map(function (meta) {
        const track = tracksMap[meta.id];
        if (!track) return '';

        const count = track.terms.length;
        let done = 0;
        for (let i = 0; i < track.terms.length; i++) {
          if (understood.has(track.terms[i].id)) done++;
        }

        totalTerms += count;
        totalDone += done;
        const pct = count > 0 ? Math.round((done / count) * 100) : 0;

        const tiersHtml = track.tiers
          .map(function (t) {
            return '<li>T' + t.number + ': ' + escapeHtml(t.level) + '</li>';
          })
          .join('');

        return (
          '<article class="track-card">' +
            '<div class="track-card-header">' +
              '<h2 class="track-card-title">' + escapeHtml(track.title) + '</h2>' +
              '<span class="track-card-count">' + count + ' terms</span>' +
            '</div>' +
            '<p class="track-card-tagline">' + escapeHtml(track.tagline) + '</p>' +
            '<ul class="track-tier-list">' + tiersHtml + '</ul>' +
            '<div class="progress-meta">' +
              '<div class="progress-labels">' +
                '<span class="progress-count">' + done + ' / ' + count + ' understood</span>' +
                '<span class="progress-pct">' + pct + '%</span>' +
              '</div>' +
              '<div class="progress-bar">' +
                '<div class="progress-bar-fill' + (pct === 100 ? ' is-complete' : '') + '" style="width:' + pct + '%"></div>' +
              '</div>' +
            '</div>' +
            '<div class="track-card-footer">' +
              '<span class="term-index">' + track.tiers.length + ' progressive tiers</span>' +
              '<a class="btn btn-primary" href="' + escapeHtml(track.href) + '">Open Track</a>' +
            '</div>' +
          '</article>'
        );
      }).join('');

      grid.innerHTML = cardsHtml;

      const globalPct = totalTerms > 0 ? Math.round((totalDone / totalTerms) * 100) : 0;
      const countEl = document.getElementById('global-progress-count');
      const pctEl = document.getElementById('global-progress-pct');
      const fillEl = document.getElementById('global-progress-fill');
      const navPill = document.getElementById('nav-progress-pill');

      if (countEl) countEl.textContent = totalDone + ' / ' + totalTerms + ' terms understood';
      if (pctEl) pctEl.textContent = globalPct + '%';
      if (fillEl) {
        fillEl.style.width = globalPct + '%';
        fillEl.classList.toggle('is-complete', globalPct === 100 && totalTerms > 0);
      }
      if (navPill) navPill.textContent = totalDone + ' / ' + totalTerms;
    }

    const resetBtn = document.getElementById('reset-all-progress');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (understood.size === 0) return;
        if (!window.confirm('Reset understood progress across all 5 tracks?')) return;
        understood.clear();
        saveUnderstoodSet(understood);
        renderOverview();
      });
    }

    const exportBtn = document.getElementById('export-progress');
    if (exportBtn) {
      exportBtn.addEventListener('click', function () {
        const payload = {
          exportedAt: new Date().toISOString(),
          understoodCount: understood.size,
          understoodIds: Array.from(understood).sort()
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'glossary-progress.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      });
    }

    renderOverview();
  }

  // --------------------------------------------------------------------------
  // Track Page Renderer (golang.html, docker.html, etc.)
  // --------------------------------------------------------------------------
  function initTrackPage(trackId) {
    const track = (window.GLOSSARY_TRACKS || {})[trackId];
    const root = document.getElementById('glossary-root');
    if (!track || !root) return;

    const understood = loadUnderstoodSet();
    let activeTier = 'all';
    let searchQuery = '';
    let hideUnderstood = false;

    const titleEl = document.getElementById('track-title');
    const taglineEl = document.getElementById('track-tagline');
    const tierFiltersEl = document.getElementById('tier-filters');
    const jumpBarEl = document.getElementById('jump-bar');
    const searchInput = document.getElementById('search-input');
    const hideToggle = document.getElementById('hide-understood-toggle');
    const resetTrackBtn = document.getElementById('reset-track-progress');
    const resultsCountEl = document.getElementById('results-count');

    if (titleEl) titleEl.textContent = track.title;
    if (taglineEl) taglineEl.textContent = track.tagline;

    // Build Tier Filter Buttons
    if (tierFiltersEl) {
      const allBtn =
        '<button type="button" class="tier-filter-btn is-active" data-tier="all">All (' +
        track.terms.length +
        ')</button>';
      const tierBtns = track.tiers
        .map(function (t) {
          return (
            '<button type="button" class="tier-filter-btn" data-tier="' +
            t.number +
            '">' +
            t.number +
            '. ' +
            escapeHtml(t.level) +
            '</button>'
          );
        })
        .join('');
      tierFiltersEl.innerHTML = allBtn + tierBtns;

      tierFiltersEl.addEventListener('click', function (e) {
        const btn = e.target.closest('.tier-filter-btn');
        if (!btn) return;
        activeTier = btn.getAttribute('data-tier') || 'all';
        const buttons = tierFiltersEl.querySelectorAll('.tier-filter-btn');
        for (let i = 0; i < buttons.length; i++) {
          buttons[i].classList.toggle('is-active', buttons[i] === btn);
        }
        renderTrack();
      });
    }

    // Build Jump-to-Tier Anchor Bar
    if (jumpBarEl) {
      const links = track.tiers
        .map(function (t) {
          return (
            '<a href="#' +
            escapeHtml(t.id) +
            '">T' +
            t.number +
            ': ' +
            escapeHtml(t.level) +
            ' (' +
            escapeHtml(t.range) +
            ')</a>'
          );
        })
        .join('');
      jumpBarEl.innerHTML = '<span class="jump-label">Jump to tier:</span>' + links;
    }

    function updateProgressUI() {
      const total = track.terms.length;
      let done = 0;
      for (let i = 0; i < total; i++) {
        if (understood.has(track.terms[i].id)) done++;
      }
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;

      const countEl = document.getElementById('track-progress-count');
      const pctEl = document.getElementById('track-progress-pct');
      const fillEl = document.getElementById('track-progress-fill');
      const navPill = document.getElementById('nav-progress-pill');

      if (countEl) countEl.textContent = done + ' / ' + total + ' understood';
      if (pctEl) pctEl.textContent = pct + '%';
      if (fillEl) {
        fillEl.style.width = pct + '%';
        fillEl.classList.toggle('is-complete', pct === 100 && total > 0);
      }
      if (navPill) navPill.textContent = done + ' / ' + total;

      // Update per-tier badges if rendered
      for (let t = 0; t < track.tiers.length; t++) {
        const tierNum = track.tiers[t].number;
        const badge = document.getElementById('tier-progress-' + tierNum);
        if (!badge) continue;
        let tierTotal = 0;
        let tierDone = 0;
        for (let k = 0; k < track.terms.length; k++) {
          if (track.terms[k].tier === tierNum) {
            tierTotal++;
            if (understood.has(track.terms[k].id)) tierDone++;
          }
        }
        badge.textContent = tierDone + ' / ' + tierTotal + ' understood';
      }
    }

    function matchesFilters(item) {
      if (activeTier !== 'all' && String(item.tier) !== String(activeTier)) {
        return false;
      }
      if (hideUnderstood && understood.has(item.id)) {
        return false;
      }
      if (searchQuery) {
        const q = searchQuery;
        const idxStr = padIndex(item.index).toLowerCase();
        const pitfallsText = Array.isArray(item.pitfalls)
          ? item.pitfalls.join(' ')
          : (item.pitfall || '');
        const relatedText = Array.isArray(item.relatedTerms)
          ? item.relatedTerms.map(function (r) { return r.label || ''; }).join(' ')
          : '';
        const haystack = (
          idxStr + ' ' +
          (item.term || '') + ' ' +
          (item.difficulty || '') + ' ' +
          (item.definition || '') + ' ' +
          (item.mentalModel || '') + ' ' +
          (item.underTheHood || '') + ' ' +
          (item.example || '') + ' ' +
          (item.productionUseCase || '') + ' ' +
          pitfallsText + ' ' +
          (item.whenToUse || '') + ' ' +
          (item.whenNotToUse || '') + ' ' +
          relatedText
        ).toLowerCase();
        if (haystack.indexOf(q) === -1) return false;
      }
      return true;
    }

    function renderTermCard(item) {
      const isDone = understood.has(item.id);
      const checkedAttr = isDone ? ' checked' : '';
      const doneClass = isDone ? ' is-understood' : '';
      const checkId = 'chk-' + item.id;

      const mentalModel = item.mentalModel || item.definition || '';
      const underTheHood = item.underTheHood || '';
      const productionUseCase = item.productionUseCase || '';
      const pitfallsList = Array.isArray(item.pitfalls)
        ? item.pitfalls
        : (item.pitfall ? [item.pitfall] : []);
      const whenToUse = item.whenToUse || '';
      const whenNotToUse = item.whenNotToUse || '';
      const relatedTerms = Array.isArray(item.relatedTerms) ? item.relatedTerms : [];

      const conceptsHtml = underTheHood
        ? (
          '<div class="term-concepts-grid">' +
            '<div class="term-section-box box-mental">' +
              '<span class="term-section-heading">01 &middot; Plain-English Mental Model</span>' +
              '<p class="term-section-body">' + escapeHtml(mentalModel) + '</p>' +
            '</div>' +
            '<div class="term-section-box box-hood">' +
              '<span class="term-section-heading">02 &middot; How It Works Under the Hood</span>' +
              '<p class="term-section-body">' + escapeHtml(underTheHood) + '</p>' +
            '</div>' +
          '</div>'
        )
        : '<p class="term-definition">' + escapeHtml(mentalModel) + '</p>';

      const productionHtml = productionUseCase
        ? (
          '<div class="term-section-box box-production">' +
            '<span class="term-section-heading">04 &middot; Real-World Production Use Case</span>' +
            '<p class="term-section-body">' + escapeHtml(productionUseCase) + '</p>' +
          '</div>'
        )
        : '';

      const pitfallsHtml = pitfallsList.length > 0
        ? (
          '<div class="term-pitfall">' +
            '<span class="term-pitfall-label">05 &middot; Common Pitfalls, Anti-Patterns &amp; Edge Cases</span>' +
            '<ul class="term-pitfall-list">' +
              pitfallsList.map(function (p) { return '<li>' + escapeHtml(p) + '</li>'; }).join('') +
            '</ul>' +
          '</div>'
        )
        : '';

      const decisionsHtml = (whenToUse || whenNotToUse)
        ? (
          '<div class="term-decisions-grid">' +
            '<div class="decision-box decision-use">' +
              '<span class="term-section-heading">06a &middot; When to Use</span>' +
              '<p class="term-section-body">' + escapeHtml(whenToUse) + '</p>' +
            '</div>' +
            '<div class="decision-box decision-avoid">' +
              '<span class="term-section-heading">06b &middot; When NOT to Use</span>' +
              '<p class="term-section-body">' + escapeHtml(whenNotToUse) + '</p>' +
            '</div>' +
          '</div>'
        )
        : '';

      const relatedHtml = relatedTerms.length > 0
        ? (
          '<div class="term-related">' +
            '<span class="term-section-heading">07 &middot; Prerequisites &amp; Related Terms</span>' +
            '<div class="related-chips">' +
              relatedTerms.map(function (rel) {
                const relTag = rel.relation
                  ? '<span class="related-relation">' + escapeHtml(rel.relation) + '</span>'
                  : '';
                return (
                  '<a class="related-chip" href="' + escapeHtml(rel.href) + '">' +
                    relTag +
                    '<span>' + escapeHtml(rel.label) + '</span>' +
                  '</a>'
                );
              }).join('') +
            '</div>' +
          '</div>'
        )
        : '';

      return (
        '<article class="term-card' + doneClass + '" id="' + escapeHtml(item.id) + '" data-term-id="' + escapeHtml(item.id) + '">' +
          '<div class="term-card-header">' +
            '<div class="term-title-group">' +
              '<div class="term-meta-row">' +
                '<span class="term-index">' + padIndex(item.index) + '</span>' +
                '<span class="difficulty-badge difficulty-tier-' + item.tier + '">' +
                  escapeHtml(item.difficulty) +
                '</span>' +
                '<a class="term-permalink" href="#' + escapeHtml(item.id) + '" aria-label="Direct link to ' + escapeHtml(item.term) + '">#</a>' +
              '</div>' +
              '<h3 class="term-name">' + escapeHtml(item.term) + '</h3>' +
            '</div>' +
            '<label class="understood-control" for="' + escapeHtml(checkId) + '">' +
              '<input class="understood-checkbox" type="checkbox" id="' + escapeHtml(checkId) + '" data-term-id="' + escapeHtml(item.id) + '"' + checkedAttr + '>' +
              '<span>Understood</span>' +
            '</label>' +
          '</div>' +
          conceptsHtml +
          '<div class="term-example">' +
            '<div class="term-example-label">' +
              '<span>03 &middot; ' + escapeHtml(item.exampleLabel || 'Example') + '</span>' +
              '<button type="button" class="copy-code-btn" aria-label="Copy example code">Copy</button>' +
            '</div>' +
            '<pre><code>' + escapeHtml(item.example) + '</code></pre>' +
          '</div>' +
          productionHtml +
          pitfallsHtml +
          decisionsHtml +
          relatedHtml +
        '</article>'
      );
    }

    function renderTrack() {
      const filtered = track.terms.filter(matchesFilters);

      if (resultsCountEl) {
        resultsCountEl.textContent = 'Showing ' + filtered.length + ' of ' + track.terms.length + ' terms';
      }

      if (filtered.length === 0) {
        root.innerHTML =
          '<div class="empty-state">' +
            '<h3>No matching terms</h3>' +
            '<p>Try clearing your search filter or switching back to all difficulty tiers.</p>' +
          '</div>';
        updateProgressUI();
        return;
      }

      const sectionsHtml = track.tiers
        .map(function (tier) {
          const tierTerms = filtered.filter(function (item) {
            return item.tier === tier.number;
          });
          if (tierTerms.length === 0) return '';

          const cards = tierTerms.map(renderTermCard).join('');

          return (
            '<section class="tier-section" id="' + escapeHtml(tier.id) + '" aria-labelledby="heading-' + escapeHtml(tier.id) + '">' +
              '<div class="tier-header-card">' +
                '<div class="tier-header-top">' +
                  '<span class="tier-eyebrow">Tier 0' + tier.number + ' &middot; ' + escapeHtml(tier.level) + ' &middot; ' + escapeHtml(tier.range) + '</span>' +
                  '<span class="tier-progress-badge" id="tier-progress-' + tier.number + '">0 / 20 understood</span>' +
                '</div>' +
                '<h2 class="tier-title" id="heading-' + escapeHtml(tier.id) + '">' + escapeHtml(tier.title) + '</h2>' +
                '<p class="tier-summary">' + escapeHtml(tier.summary) + '</p>' +
                '<div class="tier-bridge-grid">' +
                  '<div class="bridge-box">' +
                    '<span class="bridge-label">Prerequisites</span>' +
                    '<p class="bridge-text">' + escapeHtml(tier.prerequisites) + '</p>' +
                  '</div>' +
                  '<div class="bridge-box">' +
                    '<span class="bridge-label">Next Step</span>' +
                    '<p class="bridge-text">' + escapeHtml(tier.nextStep) + '</p>' +
                  '</div>' +
                  '<div class="bridge-box">' +
                    '<span class="bridge-label">Cross-Track Connection</span>' +
                    '<p class="bridge-text">' + escapeHtml(tier.crossTrack) + '</p>' +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div class="terms-grid">' + cards + '</div>' +
            '</section>'
          );
        })
        .join('');

      root.innerHTML = sectionsHtml;
      updateProgressUI();
    }

    // Event Delegation for Understood Checkboxes
    root.addEventListener('change', function (e) {
      const cb = e.target;
      if (!cb.classList || !cb.classList.contains('understood-checkbox')) return;
      const termId = cb.getAttribute('data-term-id');
      if (!termId) return;

      if (cb.checked) {
        understood.add(termId);
      } else {
        understood.delete(termId);
      }
      saveUnderstoodSet(understood);

      if (hideUnderstood) {
        renderTrack();
      } else {
        const card = cb.closest('.term-card');
        if (card) card.classList.toggle('is-understood', cb.checked);
        updateProgressUI();
      }
    });

    // Search Input
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        searchQuery = searchInput.value.trim().toLowerCase();
        renderTrack();
      });
    }

    // Hide Understood Toggle
    if (hideToggle) {
      hideToggle.addEventListener('change', function () {
        hideUnderstood = Boolean(hideToggle.checked);
        renderTrack();
      });
    }

    // Reset Track Progress
    if (resetTrackBtn) {
      resetTrackBtn.addEventListener('click', function () {
        let hasAny = false;
        for (let i = 0; i < track.terms.length; i++) {
          if (understood.has(track.terms[i].id)) {
            hasAny = true;
            break;
          }
        }
        if (!hasAny) return;
        if (!window.confirm('Reset understood progress for ' + track.title + '?')) return;
        for (let i = 0; i < track.terms.length; i++) {
          understood.delete(track.terms[i].id);
        }
        saveUnderstoodSet(understood);
        renderTrack();
      });
    }

    // Keyboard Shortcuts: "/" focuses search, "Escape" clears search
    document.addEventListener('keydown', function (e) {
      if (!searchInput) return;
      const tag = (e.target && e.target.tagName) || '';
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (e.key === '/' && !isTyping && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      } else if (e.key === 'Escape' && document.activeElement === searchInput) {
        if (searchInput.value) {
          searchInput.value = '';
          searchQuery = '';
          renderTrack();
        } else {
          searchInput.blur();
        }
      }
    });

    // Copy-code button & intra-page related-term hash navigation
    root.addEventListener('click', function (e) {
      const copyBtn = e.target.closest('.copy-code-btn');
      if (copyBtn) {
        const exampleBox = copyBtn.closest('.term-example');
        const codeEl = exampleBox && exampleBox.querySelector('code');
        if (codeEl && navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(codeEl.textContent || '').then(function () {
            copyBtn.textContent = 'Copied';
            copyBtn.classList.add('is-copied');
            setTimeout(function () {
              copyBtn.textContent = 'Copy';
              copyBtn.classList.remove('is-copied');
            }, 1500);
          }).catch(function () {});
        }
        return;
      }

      const anchor = e.target.closest('a[href^="#"]');
      if (anchor) {
        const hash = anchor.getAttribute('href') || '';
        if (hash.length > 1) {
          revealHashTarget(hash.slice(1), true);
        }
      }
    });

    function revealHashTarget(targetId, shouldScroll) {
      if (!targetId) return;
      // Check if targetId belongs to a term in this track that is currently filtered out
      let targetTerm = null;
      for (let i = 0; i < track.terms.length; i++) {
        if (track.terms[i].id === targetId) {
          targetTerm = track.terms[i];
          break;
        }
      }
      if (targetTerm && !document.getElementById(targetId)) {
        activeTier = 'all';
        searchQuery = '';
        hideUnderstood = false;
        if (searchInput) searchInput.value = '';
        if (hideToggle) hideToggle.checked = false;
        if (tierFiltersEl) {
          const buttons = tierFiltersEl.querySelectorAll('.tier-filter-btn');
          for (let i = 0; i < buttons.length; i++) {
            buttons[i].classList.toggle('is-active', buttons[i].getAttribute('data-tier') === 'all');
          }
        }
        renderTrack();
      }

      const el = document.getElementById(targetId);
      if (!el) return;

      const prev = root.querySelectorAll('.term-card.is-targeted');
      for (let i = 0; i < prev.length; i++) prev[i].classList.remove('is-targeted');
      if (el.classList.contains('term-card')) {
        el.classList.add('is-targeted');
      }
      if (shouldScroll) {
        requestAnimationFrame(function () {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    }

    window.addEventListener('hashchange', function () {
      if (window.location.hash && window.location.hash.length > 1) {
        revealHashTarget(decodeURIComponent(window.location.hash.slice(1)), true);
      }
    });

    renderTrack();
    if (window.location.hash && window.location.hash.length > 1) {
      revealHashTarget(decodeURIComponent(window.location.hash.slice(1)), true);
    }
  }

  // --------------------------------------------------------------------------
  // Mobile Navigation Drawer
  // --------------------------------------------------------------------------
  function initMobileDrawer() {
    const toggleBtn = document.getElementById('nav-menu-toggle');
    const drawer = document.getElementById('nav-drawer');
    const backdrop = document.getElementById('nav-drawer-backdrop');
    const closeBtn = document.getElementById('nav-drawer-close');
    if (!toggleBtn || !drawer || !backdrop) return;

    let isOpen = false;
    let hideTimer = null;

    function openDrawer() {
      if (isOpen) return;
      isOpen = true;
      if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
      }
      backdrop.hidden = false;
      // Trigger transition on next frame
      requestAnimationFrame(function () {
        backdrop.classList.add('is-open');
        drawer.classList.add('is-open');
      });
      toggleBtn.setAttribute('aria-expanded', 'true');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.classList.add('drawer-open');
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer(restoreFocus) {
      if (!isOpen) return;
      isOpen = false;
      backdrop.classList.remove('is-open');
      drawer.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('drawer-open');
      hideTimer = setTimeout(function () {
        if (!isOpen) backdrop.hidden = true;
      }, 240);
      if (restoreFocus) toggleBtn.focus();
    }

    toggleBtn.addEventListener('click', function () {
      if (isOpen) {
        closeDrawer(true);
      } else {
        openDrawer();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        closeDrawer(true);
      });
    }

    backdrop.addEventListener('click', function () {
      closeDrawer(true);
    });

    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        closeDrawer(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        closeDrawer(true);
      }
    });

    if (window.matchMedia) {
      const desktopMq = window.matchMedia('(min-width: 769px)');
      const onMediaChange = function (ev) {
        if (ev.matches && isOpen) closeDrawer(false);
      };
      if (desktopMq.addEventListener) {
        desktopMq.addEventListener('change', onMediaChange);
      } else if (desktopMq.addListener) {
        desktopMq.addListener(onMediaChange);
      }
    }
  }

  // --------------------------------------------------------------------------
  // Bootstrap
  // --------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', function () {
    initThemeToggle();
    initMobileDrawer();
    const pageType = document.body.getAttribute('data-page');
    if (pageType === 'overview') {
      initOverviewPage();
    } else if (pageType === 'track') {
      const trackId = document.body.getAttribute('data-track');
      if (trackId) initTrackPage(trackId);
    }
  });
})();
