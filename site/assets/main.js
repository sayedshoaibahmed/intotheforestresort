// Theme toggle, header, mobile menu and FAQ accordion.
(function () {
  'use strict';
  var root = document.documentElement;
  var systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  /* ---------- Light / dark ---------- */
  var toggle = document.querySelector('[data-theme-toggle]');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function saved() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }
  function apply(theme) {
    root.dataset.theme = theme;
    toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    themeMeta.setAttribute('content', theme === 'dark' ? '#14201A' : '#F7F4EC');
  }
  apply(root.dataset.theme || 'light');
  toggle.addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem('theme', next); } catch (e) { /* private mode: keep for this visit */ }
  });
  systemDark.addEventListener('change', function (event) {
    if (!saved()) apply(event.matches ? 'dark' : 'light');
  });

  /* ---------- Header and mobile menu ---------- */
  var header = document.querySelector('[data-header]');
  var menuButton = document.querySelector('[data-menu]');
  var nav = document.getElementById('site-nav');
  var menuOpen = false;

  function paintHeader() {
    header.classList.toggle('is-solid', menuOpen || window.scrollY > 8);
  }
  function setMenu(open) {
    menuOpen = open;
    nav.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    paintHeader();
  }
  window.addEventListener('scroll', paintHeader, { passive: true });
  menuButton.addEventListener('click', function () { setMenu(!menuOpen); });
  nav.addEventListener('click', function (event) { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menuOpen) { setMenu(false); menuButton.focus(); }
  });
  document.addEventListener('click', function (event) {
    if (menuOpen && !header.contains(event.target)) setMenu(false);
  });
  header.addEventListener('focusout', function (event) {
    if (menuOpen && event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
  });
  window.matchMedia('(min-width: 64rem)').addEventListener('change', function () { setMenu(false); });
  paintHeader();

  /* ---------- FAQ accordion: one answer open at a time ---------- */
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-accordion] button'));

  function setItem(button, open) {
    button.setAttribute('aria-expanded', String(open));
    document.getElementById(button.getAttribute('aria-controls')).classList.toggle('is-open', open);
  }
  buttons.forEach(function (button, index) {
    button.addEventListener('click', function () {
      var open = button.getAttribute('aria-expanded') !== 'true';
      buttons.forEach(function (other) { setItem(other, false); });
      setItem(button, open);
    });
    button.addEventListener('keydown', function (event) {
      var target = null;
      if (event.key === 'ArrowDown') target = (index + 1) % buttons.length;
      else if (event.key === 'ArrowUp') target = (index - 1 + buttons.length) % buttons.length;
      else if (event.key === 'Home') target = 0;
      else if (event.key === 'End') target = buttons.length - 1;
      if (target !== null) { event.preventDefault(); buttons[target].focus(); }
    });
  });
})();
