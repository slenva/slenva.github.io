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
  var currentView = 'workspace';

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

    if (window.SlenvaMicroDesktop && typeof window.SlenvaMicroDesktop.setLanguage === 'function') {
      window.SlenvaMicroDesktop.setLanguage(currentLang);
    }
  }

  function initHeader() {
    var header = document.querySelector('.site-header');
    if (header) {
      var syncScroll = function () {
        header.classList.toggle('is-scrolled', window.scrollY > 10);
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

  function initStageTabs() {
    var tabs = document.querySelectorAll('[data-stage-view]');
    if (!tabs.length) return;

    function syncTabUi(nextView) {
      currentView = nextView;
      for (var i = 0; i < tabs.length; i++) {
        tabs[i].setAttribute('aria-selected', tabs[i].getAttribute('data-stage-view') === currentView ? 'true' : 'false');
      }
    }

    function selectView(nextView) {
      syncTabUi(nextView);
      if (window.SlenvaMicroDesktop && typeof window.SlenvaMicroDesktop.switchTab === 'function') {
        window.SlenvaMicroDesktop.switchTab(currentView);
      }
    }

    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () {
        selectView(this.getAttribute('data-stage-view'));
      });
    }

    if (window.SlenvaMicroDesktop && typeof window.SlenvaMicroDesktop.mount === 'function') {
      window.SlenvaMicroDesktop.mount(currentLang, currentView, syncTabUi);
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
    initStageTabs();
    initFaq();
    applyLanguage(currentLang);
  });
})();
