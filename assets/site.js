(function () {
  'use strict';

  var STORAGE_KEY = 'slenva-lang';

  function detectInitialLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (_) {}
    var nav = (navigator.language || 'zh-CN').toLowerCase();
    return nav.indexOf('zh') === 0 ? 'zh' : 'en';
  }

  var currentLang = detectInitialLang();
  var currentTheme = 'default';

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (_) {}

    document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-CN';

    var pageTitle = document.documentElement.getAttribute('data-title-' + currentLang);
    if (pageTitle) document.title = pageTitle;

    var nodes = document.querySelectorAll('[data-zh][data-en]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var text = el.getAttribute('data-' + currentLang);
      if (text !== null) el.textContent = text;
    }

    var ariaNodes = document.querySelectorAll('[data-aria-zh][data-aria-en]');
    for (var j = 0; j < ariaNodes.length; j++) {
      var aEl = ariaNodes[j];
      var aText = aEl.getAttribute('data-aria-' + currentLang);
      if (aText !== null) aEl.setAttribute('aria-label', aText);
    }

    var blocks = document.querySelectorAll('[data-lang-block]');
    for (var k = 0; k < blocks.length; k++) {
      var blk = blocks[k];
      blk.classList.toggle('is-visible', blk.getAttribute('data-lang-block') === currentLang);
    }

    var langBtns = document.querySelectorAll('[data-set-lang]');
    for (var m = 0; m < langBtns.length; m++) {
      var btn = langBtns[m];
      var active = btn.getAttribute('data-set-lang') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    updateThemeCaption();
  }

  function updateThemeCaption() {
    var caption = document.getElementById('themeCaptionText');
    if (!caption) return;
    var key = 'data-' + currentTheme + '-' + currentLang;
    var val = caption.getAttribute(key);
    if (val) caption.textContent = val;
  }

  function initLanguageToggle() {
    var langBtns = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener('click', function () {
        applyLanguage(this.getAttribute('data-set-lang'));
      });
    }
    applyLanguage(currentLang);
  }

  function initHeaderScroll() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    function sync() {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    }
    sync();
    window.addEventListener('scroll', sync, { passive: true });
  }

  function initMobileMenu() {
    var btn = document.getElementById('mobileMenuBtn');
    var drawer = document.getElementById('mobileDrawer');
    if (!btn || !drawer) return;
    btn.addEventListener('click', function () {
      var open = drawer.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    var links = drawer.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () {
        drawer.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      });
    }
  }

  function initThemeShowcase() {
    var seg = document.getElementById('themeSegmented');
    if (!seg) return;
    var tabs = seg.querySelectorAll('[data-theme-choice]');
    var slides = document.querySelectorAll('[data-theme-slide]');

    function selectTheme(choice) {
      if (choice !== 'default' && choice !== 'pure-light' && choice !== 'dark') {
        choice = 'default';
      }
      currentTheme = choice;
      seg.setAttribute('data-active', currentTheme);
      for (var i = 0; i < tabs.length; i++) {
        var isSel = tabs[i].getAttribute('data-theme-choice') === currentTheme;
        tabs[i].setAttribute('aria-selected', isSel ? 'true' : 'false');
      }
      for (var j = 0; j < slides.length; j++) {
        slides[j].classList.toggle('is-visible', slides[j].getAttribute('data-theme-slide') === currentTheme);
      }
      updateThemeCaption();
    }

    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () {
        selectTheme(this.getAttribute('data-theme-choice'));
      });
    }

    selectTheme('default');
  }

  function initLightbox() {
    var modal = document.getElementById('lightbox');
    if (!modal) return;
    var imgEl = document.getElementById('lightboxImg');
    var capEl = document.getElementById('lightboxCaption');
    var closeBtn = document.getElementById('lightboxClose');
    var prevBtn = document.getElementById('lightboxPrev');
    var nextBtn = document.getElementById('lightboxNext');
    var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox-src]'));
    var activeIndex = -1;

    function renderAt(index) {
      if (!triggers.length) return;
      activeIndex = (index + triggers.length) % triggers.length;
      var item = triggers[activeIndex];
      var src = item.getAttribute('data-lightbox-src');
      var cap = item.getAttribute('data-lightbox-' + currentLang) || '';
      imgEl.src = src;
      imgEl.alt = cap;
      capEl.textContent = cap;
    }

    function openAt(index) {
      renderAt(index);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    triggers.forEach(function (trigger, idx) {
      trigger.addEventListener('click', function () {
        openAt(idx);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', function () { renderAt(activeIndex - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { renderAt(activeIndex + 1); });

    modal.addEventListener('click', function (e) {
      if (e.target === modal) close();
    });

    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') renderAt(activeIndex - 1);
      else if (e.key === 'ArrowRight') renderAt(activeIndex + 1);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeaderScroll();
    initMobileMenu();
    initThemeShowcase();
    initLightbox();
    initLanguageToggle();
  });
})();
