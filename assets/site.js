(function () {
  'use strict';

  var LANG_KEY = 'slenva-lang';

  var VIEW_META = {
    workspace: {
      panel: 'image',
      src: 'assets/05-dashboard-dark.webp',
      zh: '原生夜间工作台 · 点击放大原图',
      en: 'Native dark workspace · Click to zoom'
    },
    md: {
      panel: 'demo-md',
      videoId: 'videoMd',
      zh: '≥ 350 字一键存 .md · 拖入 AI 对话窗即挂附件',
      en: '≥ 350 chars saves as .md · Drag straight into AI chat'
    },
    ocr: {
      panel: 'image',
      src: 'assets/03-pin-ocr-livetext.webp',
      zh: '112 ms 本地离线 PP-OCRv5 · 原位划词与翻译',
      en: '112 ms offline PP-OCRv5 · Live Text & translation'
    },
    pin: {
      panel: 'demo-pin',
      videoId: 'videoPin',
      zh: '始终置顶 · 滚轮透底对照 · 贴边自动收纳',
      en: 'Always on top · Scroll opacity · Edge-docking preview'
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
    var meta = VIEW_META[currentView];
    if (!meta) return;

    var caption = document.getElementById('stageCaption');
    if (caption) {
      caption.textContent = meta[currentLang];
    }

    var panels = document.querySelectorAll('[data-stage-panel]');
    for (var i = 0; i < panels.length; i++) {
      var match = panels[i].getAttribute('data-stage-panel') === meta.panel;
      panels[i].classList.toggle('is-active', match);
      panels[i].setAttribute('aria-hidden', match ? 'false' : 'true');
    }

    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var videos = document.querySelectorAll('.stage-video');
    for (var v = 0; v < videos.length; v++) {
      var isTarget = meta.videoId && videos[v].id === meta.videoId;
      if (isTarget) {
        if (!prefersReduced) {
          try {
            videos[v].currentTime = 0;
            var p = videos[v].play();
            if (p && typeof p.catch === 'function') p.catch(function () {});
          } catch (_) {}
        }
      } else {
        try { videos[v].pause(); } catch (_) {}
      }
    }

    if (meta.panel === 'image') {
      var img = document.getElementById('stageImg');
      if (!img || img.getAttribute('src') === meta.src) return;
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
      var meta = VIEW_META[currentView];
      if (!modal || !lbImg || !meta || meta.panel !== 'image') return;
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
