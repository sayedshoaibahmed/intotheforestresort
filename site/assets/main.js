// Header, mobile menu and FAQ accordion.
(function () {
  'use strict';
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

  /* ---------- Gallery: filter buttons and photo viewer ---------- */
  var gallery = document.querySelector('[data-gallery]');
  if (!gallery) return;
  var chips = Array.prototype.slice.call(gallery.querySelectorAll('[data-filter]'));
  var shots = Array.prototype.slice.call(gallery.querySelectorAll('[data-cat]'));
  var status = gallery.querySelector('[data-gallery-status]');

  function shown() { return shots.filter(function (shot) { return !shot.hidden; }); }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var filter = chip.getAttribute('data-filter');
      chips.forEach(function (other) { other.setAttribute('aria-pressed', String(other === chip)); });
      shots.forEach(function (shot) { shot.hidden = filter !== 'all' && shot.getAttribute('data-cat') !== filter; });
      status.textContent = 'Showing ' + shown().length + ' photos: ' + chip.textContent;
    });
  });

  var box = document.querySelector('[data-lightbox]');
  if (!box || !box.showModal) return;
  var boxImage = box.querySelector('img');
  var boxCaption = box.querySelector('figcaption');
  var current = 0;

  function show(index) {
    var list = shown();
    current = (index + list.length) % list.length;
    var link = list[current].querySelector('a');
    boxImage.src = link.href;
    boxImage.alt = link.querySelector('img').alt;
    boxCaption.textContent = link.getAttribute('data-caption') + ' (' + (current + 1) + ' of ' + list.length + ')';
  }
  gallery.addEventListener('click', function (event) {
    var link = event.target.closest('a.shot');
    if (!link) return;
    event.preventDefault();
    show(shown().indexOf(link.parentNode));
    box.showModal();
  });
  box.addEventListener('click', function (event) {
    var step = event.target.closest('[data-step]');
    if (step) show(current + Number(step.getAttribute('data-step')));
    else if (event.target === box || event.target.closest('[data-close]')) box.close();
  });
  box.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowRight') show(current + 1);
    else if (event.key === 'ArrowLeft') show(current - 1);
  });
})();
