(function () {
  'use strict';

  var LANG_KEY = 'slenva-lang';
  var THEME_KEY = 'slenva-site-theme';

  var WORKSPACE_BY_THEME = {
    'default': 'assets/01-dashboard-light.webp',
    'pure-light': 'assets/07-dashboard-pure-light.webp',
    'dark': 'assets/05-dashboard-dark.webp'
  };

  var VIEW_META = {
    workspace: {
      zh: '三套原生 Mica(2) 主题随顶栏实时同步 · 点击放大原图',
      en: 'Synced live with the header theme switch · Click to zoom'
    },
    annotate: {
      src: 'assets/02-capture-annotation.webp',
      zh: '14 ms 启动 · 窗口智能吸附 · 纯矢量二次微调',
      en: '14 ms launch · Smart window snap · Editable vector markup'
    },
    ocr: {
      src: 'assets/03-pin-ocr-livetext.webp',
      zh: '112 ms 离线 PP-OCRv5 · 置顶图钉原位划词与翻译',
      en: '112 ms offline PP-OCRv5 · In-place Live Text on desktop pins'
    },
    notes: {
      src: 'assets/04-fluent-notepad-markdown.webp',
      zh: '对照图钉记笔记 · 标准本地 .png / .md 双向同步',
      en: 'Write Markdown beside pins · Open local .png & .md files'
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

  function detectTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      if (saved === 'default' || saved === 'pure-light' || saved === 'dark') return saved;
    } catch (_) {}
    return 'default'; // Default: Museum Cool Gray-White (#F5F6F8)
  }

  var currentLang = detectLang();
  var currentTheme = detectTheme();
  var currentView = 'workspace';

  function getActiveStageSrc() {
    if (currentView === 'workspace') {
      return WORKSPACE_BY_THEME[currentTheme] || WORKSPACE_BY_THEME['default'];
    }
    return VIEW_META[currentView].src;
  }

  function syncStageVisual(animate) {
    var img = document.getElementById('stageImg');
    var caption = document.getElementById('stageCaption');
    if (caption && VIEW_META[currentView]) {
      caption.textContent = VIEW_META[currentView][currentLang];
    }
    if (!img) return;
    var targetSrc = getActiveStageSrc();
    if (img.getAttribute('src') === targetSrc) return;

    if (!animate) {
      img.setAttribute('src', targetSrc);
      return;
    }
    img.classList.add('is-fading');
    setTimeout(function () {
      img.setAttribute('src', targetSrc);
      img.classList.remove('is-fading');
    }, 110);
  }

  function applyTheme(theme, animateStage) {
    if (theme !== 'default' && theme !== 'pure-light' && theme !== 'dark') {
      theme = 'default';
    }
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', currentTheme);
    try {
      localStorage.setItem(THEME_KEY, currentTheme);
    } catch (_) {}

    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', currentTheme === 'dark' ? '#08080a' : (currentTheme === 'pure-light' ? '#ffffff' : '#f5f6f8'));
    }

    var btns = document.querySelectorAll('[data-set-theme]');
    for (var i = 0; i < btns.length; i++) {
      var active = btns[i].getAttribute('data-set-theme') === currentTheme;
      btns[i].setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    if (currentView === 'workspace') {
      syncStageVisual(!!animateStage);
    }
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

    var themeBtns = document.querySelectorAll('[data-set-theme]');
    for (var i = 0; i < themeBtns.length; i++) {
      themeBtns[i].addEventListener('click', function () {
        applyTheme(this.getAttribute('data-set-theme'), true);
      });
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

    // Subtle Optical Shutter Trigger (Ctrl+Alt+A or Keycap click)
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

    // Lightbox for active stage image
    var zoomBtn = document.getElementById('stageZoomBtn');
    var modal = document.getElementById('lightbox');
    var lbImg = document.getElementById('lightboxImg');
    var lbCap = document.getElementById('lightboxCaption');
    var lbClose = document.getElementById('lightboxClose');

    function openLightbox() {
      if (!modal || !lbImg) return;
      lbImg.src = getActiveStageSrc();
      lbImg.alt = VIEW_META[currentView][currentLang];
      if (lbCap) lbCap.textContent = VIEW_META[currentView][currentLang];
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

  // Apply theme immediately to minimize first-paint flash
  document.documentElement.setAttribute('data-theme', currentTheme);

  document.addEventListener('DOMContentLoaded', function () {
    initHeader();
    initStage();
    initFaq();
    applyTheme(currentTheme, false);
    applyLanguage(currentLang);
  });
})();
