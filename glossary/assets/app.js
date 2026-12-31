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

})();
