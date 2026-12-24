(function () {
  'use strict';

  var ICONS = {
    doc: 'M4,3 H14.5 L20,8.5 V21 H4 Z M14.5,3 V8.5 H20 M7.5,13 H16.5 M7.5,16.8 H13.5 M7.5,8.5 H11',
    note: 'M3.5,3 H20.5 V15.5 L15.5,21 H3.5 Z M7.5,10.5 Q10.2,8.5 12,10.5 T16.5,10.5',
    settings: 'M12,15 A3,3 0 1 0 12,9 A3,3 0 0 0 12,15 Z M19.4,13 A7.5,7.5 0 0 0 19.4,11 L21.5,9.4 L19.5,6 L17,7 A7.5,7.5 0 0 0 15.3,6 L15,3.2 H11 L10.7,6 A7.5,7.5 0 0 0 9,7 L6.5,6 L4.5,9.4 L6.6,11 A7.5,7.5 0 0 0 6.6,13 L4.5,14.6 L6.5,18 L9,17 A7.5,7.5 0 0 0 10.7,18 L11,20.8 H15 L15.3,18 A7.5,7.5 0 0 0 17,17 L19.5,18 L21.5,14.6 Z'
  };

  var I18N = {
    zh: {
      tabWb: '工作台', tabMd: '一键 MD', tabOcr: '识文翻译', tabPin: '桌面图钉',
      all: '全部', image: '截图', note: '便签', doc: '文档', workspaces: '工作区',
      itemsUnit: '项', charsUnit: '字', captureBtn: '截图', pinsRunning: '个图钉运行中',
      mdBadge: 'Markdown', noteBadge: '便签',
      themeHead: '外观主题', themeDefault: '默认浅色玻璃', themePureLight: '纯白', themeDark: '夜间',
      npTitle: 'api-retry-spec.md', npTime: '2026-12-24 14:20',
      mdRouteBtn: '越过 350 字 → 挂载 .md 到下方 AI 窗',
      aiHeader: 'AI 对话窗', aiMeta: 'OLE 就绪',
      aiWelcome: '轻点上方按钮，将 464 字长文以 .md 附件送入 AI 对话窗。',
      aiPrompt: '按这份规范给出带抖动的重试实现',
      aiReplyIntro: '已读取 api-retry-spec.md（464 字）：',
      aiPlaceholder: '输入消息...',
      ocrTranslateAll: '贴面翻译', ocrOriginal: '回切原文', ocrCardBtn: '翻译浮卡', ocrSaveBtn: '存为便签', ocrSaved: '已存便签',
      ocrPopCopy: '复制译文', ocrPopOverlay: '贴面覆盖', ocrPopToNote: '存为便签', ocrCopied: '已复制',
      pinSeeThrough: '透底对照', pinZoom: '缩放预览', pinDock: '贴边收纳', pinUnfold: '展开图钉'
    },
    en: {
      tabWb: 'Workspace', tabMd: 'Instant MD', tabOcr: 'OCR & Translate', tabPin: 'Desktop Pins',
      all: 'All', image: 'Captures', note: 'Notes', doc: 'Docs', workspaces: 'Workspaces',
      itemsUnit: 'items', charsUnit: 'chars', captureBtn: 'Capture', pinsRunning: 'active pins',
      mdBadge: 'Markdown', noteBadge: 'Note',
      themeHead: 'Appearance', themeDefault: 'Default Glass', themePureLight: 'Pure White', themeDark: 'Dark',
      npTitle: 'api-retry-spec.md', npTime: '2026-12-24 14:20',
      mdRouteBtn: 'Over 350 chars → Attach .md to AI Chat',
      aiHeader: 'AI Chat', aiMeta: 'OLE Ready',
      aiWelcome: 'Tap above to attach the 464-char spec cleanly as a .md file.',
      aiPrompt: 'Implement jittered exponential backoff from this spec',
      aiReplyIntro: 'Loaded api-retry-spec.md (464 chars):',
      aiPlaceholder: 'Ask anything...',
      ocrTranslateAll: 'Overlay Translate', ocrOriginal: 'Show Original', ocrCardBtn: 'Translate Card', ocrSaveBtn: 'Save Note', ocrSaved: 'Saved',
      ocrPopCopy: 'Copy', ocrPopOverlay: 'Overlay', ocrPopToNote: 'Save Note', ocrCopied: 'Copied',
      pinSeeThrough: 'See-Through', pinZoom: 'Zoom', pinDock: 'Dock Edge', pinUnfold: 'Unfold Pin'
    }
  };

  var IDLE_RESET_MS = 15000;

  var state = {
    lang: 'zh',
    tab: 'workbench',
    theme: 'dark',
    cat: 'all',
    manual: false,
    ocrSelected: { b1: true, b2: true, b3: false },
    ocrTranslated: false,
    ocrPopOpen: false,
    ocrOverrides: {},
    pinTranslucent: false,
    pinZoomed: false,
    pinDocked: false
  };

  var root, $, store;
  var idleTimer = null, demoTimer = null, demoStep = 0;

  function T(k) { return I18N[state.lang][k]; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function svgIcon(d, size) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>';
  }
  function isMobile() { return window.innerWidth < 900; }

  function isInputFocused() {
    var a = document.activeElement;
    return Boolean(a && root && root.contains(a) && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA'));
  }

  function scheduleIdleReset() {
    clearTimeout(idleTimer);
    if (!state.manual) return;
    idleTimer = setTimeout(function () {
      if (state.manual && !isInputFocused()) {
        state.manual = false;
        state.ocrPopOpen = false;
        state.ocrTranslated = false;
        state.ocrOverrides = {};
        state.pinTranslucent = false;
        state.pinZoomed = false;
        state.pinDocked = false;
        renderAll();
      }
    }, IDLE_RESET_MS);
  }

  function takeControl() {
    state.manual = true;
    scheduleIdleReset();
  }

  function buildDom() {
    root.innerHTML =
      '<div class="mob-tabs" role="tablist">' +
        '<button type="button" class="mob-tab" role="tab" data-mob-tab="workbench" aria-selected="true"></button>' +
        '<button type="button" class="mob-tab" role="tab" data-mob-tab="md" aria-selected="false"></button>' +
        '<button type="button" class="mob-tab" role="tab" data-mob-tab="ocr" aria-selected="false"></button>' +
        '<button type="button" class="mob-tab" role="tab" data-mob-tab="pin" aria-selected="false"></button>' +
      '</div>' +

      /* PANEL 1: NATIVE 2-COLUMN WORKBENCH + 3 THEMES */
      '<div class="mob-panel is-active" data-mob-panel="workbench">' +
        '<div class="mob-wb-shell" id="mobWbShell" data-app-theme="dark">' +
          '<div class="mob-wb-top">' +
            '<div class="mob-wb-title-wrap"><span class="mob-wb-title" id="mobWbTitle"></span><span class="mob-wb-count" id="mobWbCount"></span></div>' +
            '<div class="mob-wb-actions">' +
              '<button type="button" class="mob-wb-cap-btn" id="mobWbCapBtn">' +
                '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>' +
                '<span id="mobWbCapText"></span>' +
              '</button>' +
            '</div>' +
          '</div>' +
          '<div class="mob-wb-bar"><div class="mob-wb-pills" id="mobWbPills"></div></div>' +
          '<div class="mob-wb-grid" id="mobWbGrid"></div>' +
          '<div class="mob-wb-foot">' +
            '<button type="button" class="mob-wb-gear" id="mobThemeBtn" aria-label="Theme">' + svgIcon(ICONS.settings, 15) + '</button>' +
            '<div style="display:inline-flex;align-items:center;gap:6px;"><span class="wb-live-dot"></span><span id="mobWbPins"></span></div>' +
          '</div>' +
          '<div class="mob-theme-pop" id="mobThemePop">' +
            '<div class="wb-theme-head" id="mobThemeHead"></div>' +
            '<button type="button" class="wb-theme-opt" data-mob-theme="default"><span class="wb-swatch is-default"></span><span id="mobThDef"></span><span class="wb-theme-check">✓</span></button>' +
            '<button type="button" class="wb-theme-opt" data-mob-theme="pure-light"><span class="wb-swatch is-pure-light"></span><span id="mobThPure"></span><span class="wb-theme-check">✓</span></button>' +
            '<button type="button" class="wb-theme-opt is-active" data-mob-theme="dark"><span class="wb-swatch is-dark"></span><span id="mobThDark"></span><span class="wb-theme-check">✓</span></button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      /* PANEL 2: STACKED INSTANT MD + AI CHAT */
      '<div class="mob-panel" data-mob-panel="md">' +
        '<div class="mob-md-stack">' +
          '<div class="mob-card-win">' +
            '<div class="sp-np-titlebar">' +
              '<div class="sp-np-title-left"><span class="sp-np-dot"></span><span id="mobNpTitle" style="font-size:0.8rem;font-weight:540;"></span></div>' +
              '<span style="font-family:var(--font-mono);font-size:0.7rem;color:#7a7a7a;">Markdown</span>' +
            '</div>' +
            '<textarea class="mob-np-editor" id="mobNpEditor" spellcheck="false"></textarea>' +
            '<div class="sp-np-status"><span id="mobNpTime"></span><span id="mobNpChars"></span></div>' +
          '</div>' +
          '<button type="button" class="mob-md-route-btn" id="mobMdRouteBtn"></button>' +
          '<div class="mob-card-win">' +
            '<div class="sp-ai-head"><div class="sp-ai-head-left"><span class="sp-ai-dot"></span><span id="mobAiHead"></span></div><span class="sp-ai-meta" id="mobAiMeta"></span></div>' +
            '<div class="sp-ai-thread" id="mobAiThread" style="max-height:200px;"></div>' +
            '<div class="sp-ai-composer-wrap">' +
              '<div class="sp-ai-composer">' +
                '<div class="sp-ai-row-input">' +
                  '<input type="text" class="sp-ai-input" id="mobAiInput" autocomplete="off">' +
                  '<button type="button" class="sp-ai-send" id="mobAiSend"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg></button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      /* PANEL 3: SINGLE-COLUMN BRIGHT POSTER OCR & TRANSLATE */
      '<div class="mob-panel" data-mob-panel="ocr">' +
        '<div class="mob-ocr-poster">' +
          '<img class="sp-ocr-poster-img" src="assets/vis-ocr-poster.webp" alt="" draggable="false">' +
          '<div class="sp-ocr-poster-scrim"></div>' +
          '<div class="sp-ocr-blocks" id="mobOcrBlocks"></div>' +
          '<div class="mob-ocr-bar">' +
            '<button type="button" class="mob-ocr-act is-primary" id="mobOcrTransBtn"></button>' +
            '<button type="button" class="mob-ocr-act" id="mobOcrPopBtn"></button>' +
            '<button type="button" class="mob-ocr-act" id="mobOcrSaveBtn"></button>' +
          '</div>' +
        '</div>' +
        '<div class="mob-ocr-pop" id="mobOcrPop">' +
          '<div class="sp-pop-head"><span style="font-size:0.78rem;color:#cfcfcf;font-weight:560;">English ⇄ 简体中文</span><button type="button" class="sp-pop-mini-btn" id="mobOcrPopClose">×</button></div>' +
          '<textarea class="sp-pop-editor" id="mobOcrPopEditor" spellcheck="false"></textarea>' +
          '<div class="sp-pop-foot">' +
            '<button type="button" class="sp-pop-act is-primary" id="mobOcrPopCopy"></button>' +
            '<button type="button" class="sp-pop-act" id="mobOcrPopOverlay"></button>' +
            '<button type="button" class="sp-pop-act" id="mobOcrPopNote"></button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      /* PANEL 4: LUMINOUS DESKTOP PIN + SEE-THROUGH + EDGE DOCK */
      '<div class="mob-panel" data-mob-panel="pin">' +
        '<div class="mob-pin-stage">' +
          '<div class="mob-pin-underlay">' +
            'export const BACKOFF_POLICY = {<br>' +
            '&nbsp;&nbsp;initialDelayMs: 200,<br>' +
            '&nbsp;&nbsp;maxAttempts: 3,<br>' +
            '&nbsp;&nbsp;jitterRatio: 0.15<br>' +
            '};<br><br>' +
            '// Always-on-top architectural reference<br>' +
            'await dispatchGateway(endpoint, signal);' +
          '</div>' +
          '<div class="mob-pin-card" id="mobPinCard"><img src="assets/vis-pin-hero.webp" alt="" draggable="false"></div>' +
          '<div class="mob-pin-capsule" id="mobPinCapsule">' +
            '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>' +
            '<div class="edge-dock-stripe"></div>' +
          '</div>' +
        '</div>' +
        '<div class="mob-pin-controls">' +
          '<button type="button" class="mob-pin-btn" id="mobPinAlphaBtn"></button>' +
          '<button type="button" class="mob-pin-btn" id="mobPinZoomBtn"></button>' +
          '<button type="button" class="mob-pin-btn" id="mobPinDockBtn"></button>' +
        '</div>' +
      '</div>';

    var ids = [
      'mobWbShell', 'mobWbTitle', 'mobWbCount', 'mobWbCapBtn', 'mobWbCapText', 'mobWbPills', 'mobWbGrid', 'mobWbPins',
      'mobThemeBtn', 'mobThemePop', 'mobThemeHead', 'mobThDef', 'mobThPure', 'mobThDark',
      'mobNpTitle', 'mobNpEditor', 'mobNpTime', 'mobNpChars', 'mobMdRouteBtn', 'mobAiHead', 'mobAiMeta', 'mobAiThread', 'mobAiInput', 'mobAiSend',
      'mobOcrBlocks', 'mobOcrTransBtn', 'mobOcrPopBtn', 'mobOcrSaveBtn', 'mobOcrPop', 'mobOcrPopClose', 'mobOcrPopEditor', 'mobOcrPopCopy', 'mobOcrPopOverlay', 'mobOcrPopNote',
      'mobPinCard', 'mobPinCapsule', 'mobPinAlphaBtn', 'mobPinZoomBtn', 'mobPinDockBtn'
    ];
    $ = {};
    ids.forEach(function (id) { $[id] = document.getElementById(id); });
  }

  function renderWorkbench() {
    var cats = ['all', 'image', 'note', 'doc', 'workspaces'];
    $.mobWbPills.innerHTML = cats.map(function (c) {
      return '<button type="button" class="mob-cat-pill' + (state.cat === c ? ' is-active' : '') + '" data-mob-cat="' + c + '">' + esc(T(c)) + '</button>';
    }).join('');

    $.mobWbTitle.textContent = T(state.cat);
    $.mobWbPins.textContent = store.activePins + ' ' + T('pinsRunning');

    if (state.cat === 'workspaces') {
      $.mobWbCount.textContent = store.workspaces.length + ' ' + T('itemsUnit');
      $.mobWbGrid.innerHTML = store.workspaces.map(function (ws) {
        var imgTile = ws.tiles.find(function (t) { return t.kind === 'image'; });
        return '<div class="mob-wb-card">' +
          '<div class="mob-wb-thumb">' + (imgTile ? '<img class="wb-thumb-img" src="' + imgTile.src + '" alt="" draggable="false">' : '') + '</div>' +
          '<div class="mob-wb-card-title">' + esc(state.lang === 'en' ? ws.nameEn : ws.nameZh) + '</div>' +
        '</div>';
      }).join('');
    } else {
      var list = store.items.filter(function (it) { return state.cat === 'all' || it.kind === state.cat; });
      $.mobWbCount.textContent = list.length + ' ' + T('itemsUnit');
      $.mobWbGrid.innerHTML = list.slice(0, 6).map(function (it) {
        var body = it.kind === 'image'
          ? '<img class="wb-thumb-img" src="' + it.src + '" alt="" draggable="false">'
          : '<div class="wb-note-head"><span class="wb-note-badge">' + svgIcon(it.kind === 'doc' ? ICONS.doc : ICONS.note, 9) + esc(it.kind === 'doc' ? T('mdBadge') : T('noteBadge')) + '</span><span class="wb-note-chars">' + it.chars + '</span></div>' +
            '<div class="wb-note-body">' + esc(state.lang === 'en' ? it.textEn : it.textZh) + '</div>';
        return '<div class="mob-wb-card"><div class="mob-wb-thumb">' + body + '</div><div class="mob-wb-card-title">' + esc(state.lang === 'en' ? it.titleEn : it.titleZh) + '</div></div>';
      }).join('');
    }
  }

  function renderMdPanel() {
    if (!state.manual) {
      $.mobNpEditor.value = store.npBase[state.lang] + store.npExtra[state.lang];
    }
    $.mobNpChars.textContent = $.mobNpEditor.value.trim().length + ' ' + T('charsUnit');
    if (!$.mobAiThread.children.length) {
      $.mobAiThread.innerHTML = '<div class="sp-ai-row"><div class="sp-ai-badge">AI</div><div style="font-size:0.78rem;line-height:1.5;color:#999999;">' + esc(T('aiWelcome')) + '</div></div>';
    }
  }

  function sendMobileMd(promptText, attachMd) {
    var html = '<div class="sp-ai-row"><div class="sp-ai-badge">AI</div><div style="font-size:0.78rem;line-height:1.5;color:#999999;">' + esc(T('aiWelcome')) + '</div></div>' +
      '<div class="sp-ai-user-col">' +
        (attachMd ? '<div class="sp-ai-chip">api-retry-spec.md · 1.8 KB</div>' : '') +
        '<div class="sp-ai-bubble">' + esc(promptText) + '</div>' +
      '</div>' +
      '<div class="sp-ai-row"><div class="sp-ai-badge">AI</div><div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:5px;"><div style="font-size:0.76rem;color:#e5e5e5;">' + esc(T('aiReplyIntro')) + '</div><div class="sp-ai-code">' + esc(store.aiCode) + '</div></div></div>';
    $.mobAiThread.innerHTML = html;
    $.mobAiThread.scrollTop = $.mobAiThread.scrollHeight;
  }

  function renderOcrPanel() {
    $.mobOcrBlocks.innerHTML = store.ocrBlocks.map(function (b) {
      var sel = Boolean(state.ocrSelected[b.id]);
      var ov = state.ocrOverrides[b.id];
      var tr = state.ocrTranslated || Boolean(ov);
      var txt = tr ? (ov || b.zh) : b.en;
      return '<div class="sp-ocr-block' + (sel ? ' is-selected' : '') + (tr ? ' is-translated' : '') + '" data-mob-ocr="' + b.id + '">' +
        '<div class="sp-ocr-kicker">' + b.kicker + '</div>' +
        '<div class="sp-ocr-text">' + esc(txt) + '</div>' +
      '</div>';
    }).join('');
    $.mobOcrTransBtn.textContent = state.ocrTranslated ? T('ocrOriginal') : T('ocrTranslateAll');
    $.mobOcrPop.classList.toggle('is-open', state.ocrPopOpen);
  }

  function renderPinPanel() {
    if (state.pinDocked) {
      $.mobPinCard.style.left = '112%';
      $.mobPinCard.style.opacity = '0';
      $.mobPinCapsule.classList.add('is-shown');
    } else {
      $.mobPinCard.style.left = '50%';
      $.mobPinCard.style.opacity = state.pinTranslucent ? '0.45' : '1';
      $.mobPinCard.style.transform = 'translate(-50%, -50%) scale(' + (state.pinZoomed ? '1.10' : '1') + ')';
      $.mobPinCapsule.classList.remove('is-shown');
    }
    $.mobPinAlphaBtn.classList.toggle('is-active', state.pinTranslucent && !state.pinDocked);
    $.mobPinZoomBtn.classList.toggle('is-active', state.pinZoomed && !state.pinDocked);
    $.mobPinDockBtn.classList.toggle('is-active', state.pinDocked);
    $.mobPinDockBtn.textContent = state.pinDocked ? T('pinUnfold') : T('pinDock');
  }

  function renderAll() {
    var tabKeys = { workbench: 'tabWb', md: 'tabMd', ocr: 'tabOcr', pin: 'tabPin' };
    root.querySelectorAll('[data-mob-tab]').forEach(function (b) {
      var k = b.getAttribute('data-mob-tab');
      b.textContent = T(tabKeys[k]);
      b.setAttribute('aria-selected', k === state.tab ? 'true' : 'false');
    });
    root.querySelectorAll('[data-mob-panel]').forEach(function (p) {
      p.classList.toggle('is-active', p.getAttribute('data-mob-panel') === state.tab);
    });

    $.mobWbCapText.textContent = T('captureBtn');
    $.mobThemeHead.textContent = T('themeHead');
    $.mobThDef.textContent = T('themeDefault');
    $.mobThPure.textContent = T('themePureLight');
    $.mobThDark.textContent = T('themeDark');

    $.mobNpTitle.textContent = T('npTitle');
    $.mobNpTime.textContent = T('npTime');
    $.mobMdRouteBtn.textContent = T('mdRouteBtn');
    $.mobAiHead.textContent = T('aiHeader');
    $.mobAiMeta.textContent = T('aiMeta');
    $.mobAiInput.placeholder = T('aiPlaceholder');

    $.mobOcrPopBtn.textContent = T('ocrCardBtn');
    $.mobOcrSaveBtn.textContent = T('ocrSaveBtn');
    $.mobOcrPopCopy.textContent = T('ocrPopCopy');
    $.mobOcrPopOverlay.textContent = T('ocrPopOverlay');
    $.mobOcrPopNote.textContent = T('ocrPopToNote');

    $.mobPinAlphaBtn.textContent = T('pinSeeThrough');
    $.mobPinZoomBtn.textContent = T('pinZoom');

    renderWorkbench();
    renderMdPanel();
    renderOcrPanel();
    renderPinPanel();
  }

  function bindEvents() {
    root.addEventListener('pointerdown', takeControl, true);
    root.addEventListener('input', takeControl, true);
    root.addEventListener('focusout', function () {
      setTimeout(function () { if (state.manual && !isInputFocused()) scheduleIdleReset(); }, 30);
    });

    root.addEventListener('click', function (e) {
      var tabBtn = e.target.closest('[data-mob-tab]');
      if (tabBtn) {
        state.tab = tabBtn.getAttribute('data-mob-tab');
        $.mobThemePop.classList.remove('is-open');
        renderAll();
        return;
      }

      var catBtn = e.target.closest('[data-mob-cat]');
      if (catBtn) {
        state.cat = catBtn.getAttribute('data-mob-cat');
        renderWorkbench();
        return;
      }

      var thBtn = e.target.closest('[data-mob-theme]');
      if (thBtn) {
        state.theme = thBtn.getAttribute('data-mob-theme');
        $.mobWbShell.setAttribute('data-app-theme', state.theme);
        root.querySelectorAll('[data-mob-theme]').forEach(function (b) {
          b.classList.toggle('is-active', b.getAttribute('data-mob-theme') === state.theme);
        });
        $.mobThemePop.classList.remove('is-open');
        return;
      }

      if (e.target.closest('#mobThemeBtn')) {
        $.mobThemePop.classList.toggle('is-open');
        return;
      }

      if (!e.target.closest('#mobThemePop')) $.mobThemePop.classList.remove('is-open');

      var ocrBlk = e.target.closest('[data-mob-ocr]');
      if (ocrBlk) {
        var id = ocrBlk.getAttribute('data-mob-ocr');
        state.ocrSelected[id] = !state.ocrSelected[id];
        renderOcrPanel();
      }
    });

    $.mobWbCapBtn.addEventListener('click', function () {
      store.addItem({ id: 'mob-cap-' + Date.now(), kind: 'image', src: 'assets/vis-optics.webp', titleZh: 'capture-' + (store.items.length + 1) + '.png', titleEn: 'capture-' + (store.items.length + 1) + '.png' });
      state.cat = 'all';
      renderWorkbench();
    });

    $.mobNpEditor.addEventListener('input', function () {
      $.mobNpChars.textContent = $.mobNpEditor.value.trim().length + ' ' + T('charsUnit');
    });

    $.mobMdRouteBtn.addEventListener('click', function () {
      sendMobileMd(T('aiPrompt'), true);
    });

    $.mobAiSend.addEventListener('click', function () {
      var val = $.mobAiInput.value.trim();
      if (!val) return;
      $.mobAiInput.value = '';
      sendMobileMd(val, false);
    });

    $.mobOcrTransBtn.addEventListener('click', function () {
      state.ocrPopOpen = false;
      state.ocrOverrides = {};
      state.ocrTranslated = !state.ocrTranslated;
      renderOcrPanel();
    });

    $.mobOcrPopBtn.addEventListener('click', function () {
      state.ocrPopOpen = !state.ocrPopOpen;
      if (state.ocrPopOpen) {
        $.mobOcrPopEditor.value = store.ocrBlocks[0].zh + '\n\n' + store.ocrBlocks[1].zh;
      }
      renderOcrPanel();
    });

    $.mobOcrPopClose.addEventListener('click', function () { state.ocrPopOpen = false; renderOcrPanel(); });
    $.mobOcrPopCopy.addEventListener('click', function () {
      if (navigator.clipboard) navigator.clipboard.writeText($.mobOcrPopEditor.value).catch(function () {});
      $.mobOcrPopCopy.textContent = T('ocrCopied');
      setTimeout(function () { $.mobOcrPopCopy.textContent = T('ocrPopCopy'); }, 1200);
    });
    $.mobOcrPopOverlay.addEventListener('click', function () {
      var parts = $.mobOcrPopEditor.value.split(/\n{2,}/);
      state.ocrOverrides.b1 = parts[0] || $.mobOcrPopEditor.value;
      if (parts[1]) state.ocrOverrides.b2 = parts[1];
      state.ocrPopOpen = false;
      renderOcrPanel();
    });
    $.mobOcrPopNote.addEventListener('click', function () {
      var txt = $.mobOcrPopEditor.value.trim();
      if (!txt) return;
      store.addItem({ id: 'mob-tr-' + Date.now(), kind: 'note', titleZh: '海报译文摘录', titleEn: 'Poster Translation', textZh: txt, textEn: txt, chars: txt.length });
      $.mobOcrPopNote.textContent = T('ocrSaved');
      setTimeout(function () { $.mobOcrPopNote.textContent = T('ocrPopToNote'); }, 1200);
    });
    $.mobOcrSaveBtn.addEventListener('click', function () {
      var txt = store.ocrBlocks.map(function (b) { return state.ocrTranslated ? b.zh : b.en; }).join('\n');
      store.addItem({ id: 'mob-ocr-' + Date.now(), kind: 'note', titleZh: '海报识文摘录', titleEn: 'Poster OCR', textZh: txt, textEn: txt, chars: txt.length });
      $.mobOcrSaveBtn.textContent = T('ocrSaved');
      setTimeout(function () { $.mobOcrSaveBtn.textContent = T('ocrSaveBtn'); }, 1200);
    });

    $.mobPinAlphaBtn.addEventListener('click', function () {
      state.pinDocked = false;
      state.pinTranslucent = !state.pinTranslucent;
      renderPinPanel();
    });
    $.mobPinZoomBtn.addEventListener('click', function () {
      state.pinDocked = false;
      state.pinZoomed = !state.pinZoomed;
      renderPinPanel();
    });
    $.mobPinDockBtn.addEventListener('click', function () {
      state.pinDocked = !state.pinDocked;
      renderPinPanel();
    });
    $.mobPinCapsule.addEventListener('click', function () {
      state.pinDocked = false;
      renderPinPanel();
    });
  }

  function startMobileAutoDemo() {
    clearInterval(demoTimer);
    demoTimer = setInterval(function () {
      if (state.manual || !isMobile()) return;
      demoStep = (demoStep + 1) % 3;
      if (state.tab === 'ocr') {
        state.ocrTranslated = demoStep === 1;
        state.ocrPopOpen = demoStep === 2;
        if (state.ocrPopOpen) $.mobOcrPopEditor.value = store.ocrBlocks[0].zh + '\n\n' + store.ocrBlocks[1].zh;
        renderOcrPanel();
      } else if (state.tab === 'pin') {
        state.pinTranslucent = demoStep === 1;
        state.pinDocked = demoStep === 2;
        renderPinPanel();
      } else if (state.tab === 'md') {
        if (demoStep === 1) sendMobileMd(T('aiPrompt'), true);
      }
    }, 3600);
  }

  function mount(lang) {
    root = document.getElementById('mobileStageMount');
    store = window.SlenvaStore;
    if (!root || !store) return;
    state.lang = lang === 'en' ? 'en' : 'zh';
    buildDom();
    renderAll();
    bindEvents();
    store.subscribe(function () { renderWorkbench(); });
    startMobileAutoDemo();
  }

  function setLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'zh';
    if (root) renderAll();
  }

  window.SlenvaMobile = { mount: mount, setLanguage: setLanguage };
})();
