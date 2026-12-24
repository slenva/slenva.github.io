(function () {
  'use strict';

  var LANG_KEY = 'slenva-lang';

  function detectLang() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (_) {}
    var nav = (navigator.language || 'zh-CN').toLowerCase();
    return nav.indexOf('zh') === 0 ? 'zh' : 'en';
  }

  var currentLang = detectLang();

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    try {
      localStorage.setItem(LANG_KEY, currentLang);
    } catch (_) {}

    document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-CN';

    var title = document.documentElement.getAttribute('data-title-' + currentLang);
    if (title) document.title = title;

    var nodes = document.querySelectorAll('[data-zh][data-en]');
    for (var i = 0; i < nodes.length; i++) {
      var val = nodes[i].getAttribute('data-' + currentLang);
      if (val !== null) nodes[i].textContent = val;
    }

    var ariaNodes = document.querySelectorAll('[data-aria-zh][data-aria-en]');
    for (var j = 0; j < ariaNodes.length; j++) {
      var aVal = ariaNodes[j].getAttribute('data-aria-' + currentLang);
      if (aVal !== null) ariaNodes[j].setAttribute('aria-label', aVal);
    }

    var tipNodes = document.querySelectorAll('[data-tip-zh][data-tip-en]');
    for (var t = 0; t < tipNodes.length; t++) {
      var tVal = tipNodes[t].getAttribute('data-tip-' + currentLang);
      if (tVal !== null) tipNodes[t].setAttribute('data-tip', tVal);
    }

    var blocks = document.querySelectorAll('[data-lang-block]');
    for (var k = 0; k < blocks.length; k++) {
      blocks[k].classList.toggle('is-visible', blocks[k].getAttribute('data-lang-block') === currentLang);
    }

    var langBtn = document.getElementById('langToggleBtn');
    if (langBtn) {
      langBtn.textContent = currentLang === 'en' ? '中文' : 'EN';
    }

    if (window.SlenvaSpatial && typeof window.SlenvaSpatial.setLanguage === 'function') {
      window.SlenvaSpatial.setLanguage(currentLang);
    }
    if (window.SlenvaWorkbench && typeof window.SlenvaWorkbench.setLanguage === 'function') {
      window.SlenvaWorkbench.setLanguage(currentLang);
    }
    if (window.SlenvaMobile && typeof window.SlenvaMobile.setLanguage === 'function') {
      window.SlenvaMobile.setLanguage(currentLang);
    }
  }

  function initHeader() {
    var header = document.querySelector('.site-header');
    if (header) {
      var syncScroll = function () {
        header.classList.toggle('is-scrolled', window.scrollY > 14);
      };
      syncScroll();
      window.addEventListener('scroll', syncScroll, { passive: true });
    }

    var langBtn = document.getElementById('langToggleBtn');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        applyLanguage(currentLang === 'zh' ? 'en' : 'zh');
      });
    }
  }

  function initFaq() {
    var triggers = document.querySelectorAll('.faq-trigger');
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener('click', function () {
        var item = this.closest('.faq-item');
        if (!item) return;
        var isOpen = item.classList.toggle('is-open');
        this.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeader();
    initFaq();
    if (window.SlenvaSpatial && typeof window.SlenvaSpatial.mount === 'function') {
      window.SlenvaSpatial.mount(currentLang);
    }
    if (window.SlenvaWorkbench && typeof window.SlenvaWorkbench.mount === 'function') {
      window.SlenvaWorkbench.mount(currentLang);
    }
    if (window.SlenvaMobile && typeof window.SlenvaMobile.mount === 'function') {
      window.SlenvaMobile.mount(currentLang);
    }
    applyLanguage(currentLang);
  });
})();
