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

})();
