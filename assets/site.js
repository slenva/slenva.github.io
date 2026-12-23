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
  var sandboxTranslated = false;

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

    syncSandboxTranslationLabels();
  }

  function syncSandboxTranslationLabels() {
    var transBtn = document.getElementById('sandboxTransBtn');
    if (!transBtn) return;
    if (sandboxTranslated) {
      transBtn.textContent = currentLang === 'en' ? 'Original' : '查看原文';
    } else {
      transBtn.textContent = currentLang === 'en' ? 'Translate' : '贴面翻译';
    }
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
      header.classList.toggle('is-scrolled', window.scrollY > 10);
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

  function initSmartScreenPopover() {
    var wrap = document.getElementById('smartscreenWrap');
    var btn = document.getElementById('smartscreenBtn');
    if (!wrap || !btn) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = wrap.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) {
        wrap.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function initScrollReveal() {
    if (!('IntersectionObserver' in window)) return;
    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    var els = document.querySelectorAll('.reveal-up');
    var obs = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.remove('is-pending');
          obs.unobserve(entries[i].target);
        }
      }
    }, { threshold: 0.08 });

    for (var j = 0; j < els.length; j++) {
      var rect = els[j].getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.96) {
        els[j].classList.add('is-pending');
        obs.observe(els[j]);
      }
    }
  }

  function initSpotlightSurfaces() {
    var surfaces = document.querySelectorAll('.spotlight-surface');
    for (var i = 0; i < surfaces.length; i++) {
      (function (el) {
        el.addEventListener('pointermove', function (e) {
          var rect = el.getBoundingClientRect();
          el.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
          el.style.setProperty('--my', (e.clientY - rect.top) + 'px');
        }, { passive: true });
      })(surfaces[i]);
    }
  }

  function initCaptureHotkeyEasterEgg() {
    var stage = document.getElementById('heroStage');
    var triggerBtn = document.getElementById('hotkeyTrigger');
    var toast = document.getElementById('vfCaptureToast');
    if (!stage) return;
    var flashTimer = null;
    var toastTimer = null;

    function fireShutter() {
      stage.classList.remove('is-capturing');
      void stage.offsetWidth;
      stage.classList.add('is-capturing');

      if (toast) {
        toast.textContent = currentLang === 'en'
          ? '✓ Captured · 1920 × 1080'
          : '✓ 已定格 · 1920 × 1080';
        toast.classList.add('is-shown');
      }

      clearTimeout(flashTimer);
      clearTimeout(toastTimer);
      flashTimer = setTimeout(function () {
        stage.classList.remove('is-capturing');
      }, 540);
      toastTimer = setTimeout(function () {
        if (toast) toast.classList.remove('is-shown');
      }, 1900);
    }

    if (triggerBtn) {
      triggerBtn.addEventListener('click', fireShutter);
    }

    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey && e.altKey && (e.key === 'a' || e.key === 'A')) {
        e.preventDefault();
        fireShutter();
      }
    });
  }

  function initThemeShowcase() {
    var seg = document.getElementById('themeSegmented');
    var stage = document.getElementById('themeStage');
    if (!seg) return;
    var tabs = seg.querySelectorAll('[data-theme-choice]');
    var slides = document.querySelectorAll('[data-theme-slide]');

    function selectTheme(choice) {
      if (choice !== 'default' && choice !== 'pure-light' && choice !== 'dark') {
        choice = 'default';
      }
      currentTheme = choice;
      seg.setAttribute('data-active', currentTheme);
      if (stage) stage.setAttribute('data-aura', currentTheme);
      for (var i = 0; i < tabs.length; i++) {
        var isSel = tabs[i].getAttribute('data-theme-choice') === currentTheme;
        tabs[i].setAttribute('aria-selected', isSel ? 'true' : 'false');
      }
      for (var j = 0; j < slides.length; j++) {
        slides[j].classList.toggle('is-visible', slides[j].getAttribute('data-theme-slide') === currentTheme);
      }
    }

    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () {
        selectTheme(this.getAttribute('data-theme-choice'));
      });
    }

    selectTheme('default');
  }

  function initPinSandbox() {
    var canvas = document.getElementById('sandboxCanvas');
    var pin = document.getElementById('sandboxPin');
    var header = document.getElementById('sandboxPinHeader');
    var opacitySlider = document.getElementById('sandboxOpacitySlider');
    var opacityVal = document.getElementById('sandboxOpacityVal');
    var dockZone = document.getElementById('sandboxDockZone');
    var dockPill = document.getElementById('sandboxDockPill');
    var resetBtn = document.getElementById('sandboxResetBtn');
    var ocrText = document.getElementById('sandboxOcrText');
    var demoSelectBtn = document.getElementById('sandboxDemoSelectBtn');
    var capsule = document.getElementById('sandboxCapsule');
    var copyBtn = document.getElementById('sandboxCopyBtn');
    var transBtn = document.getElementById('sandboxTransBtn');
    var noteBtn = document.getElementById('sandboxNoteBtn');
    var noteToast = document.getElementById('sandboxNoteToast');

    if (!canvas || !pin || !header || !ocrText) return;

    var EN_TEXT = 'Capture everything on screen, keep your fleeting thoughts. Built-in PP-OCRv5 runs 100% locally offline — select text directly on any pinned image and translate in place.';
    var ZH_TEXT = '捕捉屏幕上的一切，留住碎片化的思考。内置 PP-OCRv5 纯本地离线运行——直接在任意桌面图钉上划选文字并原位贴面翻译。';

    var posX = 0;
    var posY = 64;
    var dragging = false;
    var dragStartX = 0;
    var dragStartY = 0;
    var originX = 0;
    var originY = 0;
    var noteToastTimer = null;
    var copyResetTimer = null;

    function centerPin() {
      var cw = canvas.clientWidth;
      var pw = pin.offsetWidth || Math.min(540, cw - 32);
      posX = Math.max(16, Math.round((cw - pw) / 2));
      posY = 82;
      pin.classList.remove('is-docked');
      if (dockPill) dockPill.classList.remove('is-visible');
      if (dockZone) dockZone.classList.remove('is-active');
      applyTransform();
    }

    function applyTransform() {
      pin.style.transform = 'translate3d(' + posX + 'px, ' + posY + 'px, 0)';
    }

    function clampPos(x, y) {
      var cw = canvas.clientWidth;
      var ch = canvas.clientHeight;
      var pw = pin.offsetWidth;
      var ph = pin.offsetHeight;
      var maxX = Math.max(12, cw - pw - 12);
      var maxY = Math.max(12, ch - ph - 12);
      return {
        x: Math.max(12, Math.min(x, maxX)),
        y: Math.max(48, Math.min(y, maxY)),
        nearRightEdge: x >= maxX - 24 && cw > pw + 60
      };
    }

    function setOpacity(pct) {
      var clamped = Math.max(40, Math.min(100, Math.round(pct)));
      pin.style.opacity = String(clamped / 100);
      if (opacitySlider) opacitySlider.value = String(clamped);
      if (opacityVal) opacityVal.textContent = clamped + '%';
    }

    header.addEventListener('pointerdown', function (e) {
      if (e.target && e.target.closest && e.target.closest('input, button')) return;
      dragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      originX = posX;
      originY = posY;
      pin.classList.add('is-dragging');
      if (header.setPointerCapture) header.setPointerCapture(e.pointerId);
    });

    header.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var next = clampPos(originX + (e.clientX - dragStartX), originY + (e.clientY - dragStartY));
      posX = next.x;
      posY = next.y;
      applyTransform();
      if (dockZone) dockZone.classList.toggle('is-active', next.nearRightEdge);
    });

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      pin.classList.remove('is-dragging');
      if (dockZone && dockZone.classList.contains('is-active')) {
        dockZone.classList.remove('is-active');
        pin.classList.add('is-docked');
        if (dockPill) dockPill.classList.add('is-visible');
      }
    }

    header.addEventListener('pointerup', endDrag);
    header.addEventListener('pointercancel', endDrag);

    if (dockPill) {
      dockPill.addEventListener('click', function () {
        pin.classList.remove('is-docked');
        dockPill.classList.remove('is-visible');
        centerPin();
      });
    }

    if (opacitySlider) {
      opacitySlider.addEventListener('input', function () {
        setOpacity(Number(opacitySlider.value));
      });
    }

    header.addEventListener('wheel', function (e) {
      e.preventDefault();
      var cur = opacitySlider ? Number(opacitySlider.value) : 100;
      var delta = e.deltaY < 0 ? 5 : -5;
      setOpacity(cur + delta);
    }, { passive: false });

    function showCapsule() {
      ocrText.classList.add('is-selected');
      if (capsule) capsule.classList.add('is-visible');
    }

    function hideCapsule() {
      ocrText.classList.remove('is-selected');
      if (capsule) capsule.classList.remove('is-visible');
    }

    ocrText.addEventListener('mouseup', function () {
      var sel = window.getSelection ? String(window.getSelection()).trim() : '';
      if (sel.length > 0) showCapsule();
    });

    ocrText.addEventListener('click', function () {
      var sel = window.getSelection ? String(window.getSelection()).trim() : '';
      if (sel.length === 0 && capsule && !capsule.classList.contains('is-visible')) {
        showCapsule();
      }
    });

    if (demoSelectBtn) {
      demoSelectBtn.addEventListener('click', showCapsule);
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var sel = window.getSelection ? String(window.getSelection()).trim() : '';
        var textToCopy = sel.length > 0 ? sel : ocrText.textContent;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(textToCopy);
          }
        } catch (_) {}
        copyBtn.classList.add('is-done');
        copyBtn.textContent = currentLang === 'en' ? '✓ Copied' : '✓ 已复制';
        clearTimeout(copyResetTimer);
        copyResetTimer = setTimeout(function () {
          copyBtn.classList.remove('is-done');
          copyBtn.textContent = currentLang === 'en' ? 'Copy' : '复制';
        }, 1600);
      });
    }

    if (transBtn) {
      transBtn.addEventListener('click', function () {
        sandboxTranslated = !sandboxTranslated;
        ocrText.textContent = sandboxTranslated ? ZH_TEXT : EN_TEXT;
        ocrText.classList.toggle('is-translated', sandboxTranslated);
        syncSandboxTranslationLabels();
      });
    }

    if (noteBtn) {
      noteBtn.addEventListener('click', function () {
        if (!noteToast) return;
        noteToast.textContent = currentLang === 'en'
          ? '✓ Saved to notes/live-text.md'
          : '✓ 已存为本地便签 · notes/live-text.md';
        noteToast.classList.add('is-visible');
        clearTimeout(noteToastTimer);
        noteToastTimer = setTimeout(function () {
          noteToast.classList.remove('is-visible');
        }, 2600);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        sandboxTranslated = false;
        ocrText.textContent = EN_TEXT;
        ocrText.classList.remove('is-translated');
        syncSandboxTranslationLabels();
        hideCapsule();
        setOpacity(92);
        centerPin();
      });
    }

    window.addEventListener('resize', function () {
      if (!pin.classList.contains('is-docked')) {
        var clamped = clampPos(posX, posY);
        posX = clamped.x;
        posY = clamped.y;
        applyTransform();
      }
    });

    ocrText.textContent = EN_TEXT;
    setOpacity(92);
    centerPin();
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
    initSmartScreenPopover();
    initScrollReveal();
    initSpotlightSurfaces();
    initCaptureHotkeyEasterEgg();
    initThemeShowcase();
    initPinSandbox();
    initLightbox();
    initLanguageToggle();
  });
})();
