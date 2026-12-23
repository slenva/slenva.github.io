(function () {
  'use strict';

  var LANG_KEY = 'slenva-lang';

  var VIEW_META = {
    workspace: {
      src: 'assets/05-dashboard-dark.webp',
      zh: '原生夜间工作台 · 点击放大原图',
      en: 'Native dark workspace · Click to zoom'
    },
    annotate: {
      src: 'assets/02-capture-annotation.webp',
      zh: '14 ms 唤醒 · 窗口吸附与纯矢量标注',
      en: '14 ms launch · Window snap & vector markup'
    },
    ocr: {
      src: 'assets/03-pin-ocr-livetext.webp',
      zh: '112 ms 离线 PP-OCRv5 · 图钉原位识文',
      en: '112 ms offline PP-OCRv5 · Live Text on pins'
    },
    notes: {
      src: 'assets/04-fluent-notepad-markdown.webp',
      zh: '对照图钉写笔记 · 本地 .png / .md 同步',
      en: 'Markdown beside pins · Open local .png & .md'
    }
  };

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

  function syncStageVisual(animate) {
    var img = document.getElementById('stageImg');
    var caption = document.getElementById('stageCaption');
    var meta = VIEW_META[currentView];
    if (!meta) return;

    if (caption) {
      caption.textContent = meta[currentLang];
    }
    if (!img) return;
    if (img.getAttribute('src') === meta.src) return;

    if (!animate) {
      img.setAttribute('src', meta.src);
      return;
    }
    img.classList.add('is-fading');
    setTimeout(function () {
      img.setAttribute('src', meta.src);
      img.classList.remove('is-fading');
    }, 105);
  }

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

    var blocks = document.querySelectorAll('[data-lang-block]');
    for (var k = 0; k < blocks.length; k++) {
      blocks[k].classList.toggle('is-visible', blocks[k].getAttribute('data-lang-block') === currentLang);
    }

    var langBtn = document.getElementById('langToggleBtn');
    if (langBtn) {
      langBtn.textContent = currentLang === 'en' ? '中文' : 'EN';
    }

    syncStageVisual(false);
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

  function initStage() {
    var tabs = document.querySelectorAll('[data-stage-view]');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () {
        var nextView = this.getAttribute('data-stage-view');
        if (!VIEW_META[nextView]) return;
        currentView = nextView;
        for (var j = 0; j < tabs.length; j++) {
          tabs[j].setAttribute('aria-selected', tabs[j].getAttribute('data-stage-view') === currentView ? 'true' : 'false');
        }
        syncStageVisual(true);
      });
    }

    var stage = document.getElementById('heroStage');
    var keycap = document.getElementById('keycapSnap');
    var toast = document.getElementById('stageSnapToast');
    var snapTimer = null;
    var toastTimer = null;

    function fireSnap() {
      if (!stage) return;
      stage.classList.remove('is-snapping');
      void stage.offsetWidth;
      stage.classList.add('is-snapping');
      if (toast) {
        toast.textContent = currentLang === 'en'
          ? '1920 × 1080 · Captured'
          : '1920 × 1080 · 已定格';
        toast.classList.add('is-shown');
      }
      clearTimeout(snapTimer);
      clearTimeout(toastTimer);
      snapTimer = setTimeout(function () { stage.classList.remove('is-snapping'); }, 420);
      toastTimer = setTimeout(function () { if (toast) toast.classList.remove('is-shown'); }, 1500);
    }

    if (keycap) keycap.addEventListener('click', fireSnap);
    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey && e.altKey && (e.key === 'a' || e.key === 'A')) {
        e.preventDefault();
        fireSnap();
      }
    });

    var zoomBtn = document.getElementById('stageZoomBtn');
    var modal = document.getElementById('lightbox');
    var lbImg = document.getElementById('lightboxImg');
    var lbCap = document.getElementById('lightboxCaption');
    var lbClose = document.getElementById('lightboxClose');

    function openLightbox() {
      if (!modal || !lbImg) return;
      var meta = VIEW_META[currentView];
      lbImg.src = meta.src;
      lbImg.alt = meta[currentLang];
      if (lbCap) lbCap.textContent = meta[currentLang];
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
      if (!modal) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    if (zoomBtn) zoomBtn.addEventListener('click', openLightbox);
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeLightbox();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
        closeLightbox();
      }
    });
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
    initStage();
    initFaq();
    applyLanguage(currentLang);
  });
})();
