(function () {
  'use strict';

  var ICONS = {
    doc: 'M4,3 H14.5 L20,8.5 V21 H4 Z M14.5,3 V8.5 H20 M7.5,13 H16.5 M7.5,16.8 H13.5 M7.5,8.5 H11',
    note: 'M3.5,3 H20.5 V15.5 L15.5,21 H3.5 Z M7.5,10.5 Q10.2,8.5 12,10.5 T16.5,10.5',
    save: 'M3,3 H12 L15,6 V15 H3 Z M5,3 V6 H10 V3 M5,10 H13 V15 H5 Z',
    translate: 'M2.5,4.5 H10.5 M6.5,2.5 V4.5 M4,4.5 C4.5,8 6.8,10.5 10,12 M9.5,4.5 C8.8,7.8 6.5,10.2 3.2,12 M11,14.5 L13.5,8.5 L16,14.5 M11.8,12.8 H15.2',
    pin: 'M7,3 H13 V6.5 L15,9.5 H5 L7,6.5 Z M10,9.5 V16.5',
    rect: 'M3,3 H15 V15 H3 Z',
    ellipse: 'M9,3 A6,6 0 1 1 8.99,3 Z',
    arrow: 'M3,15 L15,3 M7,3 H15 V11',
    undo: 'M6,4 L2,8 L6,12 M2,8 H11 A5,5 0 0 1 16,13',
    download: 'M3,14 H15 M9,3 V11 M5,7 L9,11 L13,7',
    ocr: 'M2,6 V2 H6 M12,2 H16 V6 M16,12 V16 H12 M6,16 H2 V12 M5,6 H13 M9,6 V13',
    close: 'M4,4 L14,14 M14,4 L4,14',
    check: 'M3,9 L7,13 L15,5'
  };

  var I18N = {
    zh: {
      npTitle: 'api-retry-spec.md', npTime: '2026-12-24 14:20', charsUnit: '字',
      npTranslateTip: '翻译', npSaveTip: '保存', npPinTip: '置顶为图钉',
      mdBadge: 'Markdown', noteBadge: '便签', mdDragCue: '可拖入 AI 窗',
      aiHeader: 'AI 对话窗', aiMeta: 'OLE 拖放就绪',
      aiWelcome: '拖入上方 .md 卡片，长文自动挂载为附件。',
      aiDropMd: '松开挂载 Markdown 附件 (.md)', aiDropText: '松开直贴纯文本',
      aiPlaceholder: '输入消息，或拖入 .md 卡片...',
      aiDemoPrompt: '按这份规范给出带抖动的重试实现',
      aiDemoIntro: '已读取 api-retry-spec.md（464 字）：',
      aiManualReply: '已收到上下文，生成带 AbortSignal 的实现：',
      ocrHead: 'architecture-rfc.pdf · Page 4', ocrMeta: 'PP-OCRv5',
      ocrCopy: '复制', ocrCopied: '已复制', ocrTranslate: '翻译', ocrSaveNote: '存为便签', ocrSaved: '已存便签',
      ocrBarCopy: '复制', ocrBarTranslate: '翻译', ocrBarOriginal: '原文',
      ocrPopCopy: '复制译文', ocrPopOverlay: '贴面覆盖', ocrPopToNote: '存为便签',
      capRect: '矩形', capEllipse: '椭圆', capArrow: '箭头', capUndo: '撤销', capSave: '保存', capPin: '钉住', capOcr: '识文', capCancel: '取消', capDone: '完成',
      pinTitle: 'API Gateway Latency Spec', popTitle: '截图 #1',
      toastSavedMd: '已生成 .md 卡片并同步至工作台', toastSavedNote: '已保存便签并同步至工作台',
      toastPinned: '已置顶为桌面图钉', toastTranslated: '已切换中英译文',
      toastCaptured: '截图已落入下方工作台画廊', toastDocked: '已磁吸收纳至右缘'
    },
    en: {
      npTitle: 'api-retry-spec.md', npTime: '2026-12-24 14:20', charsUnit: 'chars',
      npTranslateTip: 'Translate', npSaveTip: 'Save', npPinTip: 'Pin to desktop',
      mdBadge: 'Markdown', noteBadge: 'Note', mdDragCue: 'Drag to AI',
      aiHeader: 'AI Chat', aiMeta: 'OLE Drop Ready',
      aiWelcome: 'Drop the .md card above to attach structured context.',
      aiDropMd: 'Release to attach Markdown (.md)', aiDropText: 'Release to insert plain text',
      aiPlaceholder: 'Ask anything, or drop a .md card...',
      aiDemoPrompt: 'Implement jittered exponential backoff from this spec',
      aiDemoIntro: 'Loaded api-retry-spec.md (464 chars):',
      aiManualReply: 'Context attached. AbortSignal-aware retry helper:',
      ocrHead: 'architecture-rfc.pdf · Page 4', ocrMeta: 'PP-OCRv5',
      ocrCopy: 'Copy', ocrCopied: 'Copied', ocrTranslate: 'Translate', ocrSaveNote: 'Save Note', ocrSaved: 'Saved',
      ocrBarCopy: 'Copy', ocrBarTranslate: 'Translate', ocrBarOriginal: 'Original',
      ocrPopCopy: 'Copy', ocrPopOverlay: 'Overlay', ocrPopToNote: 'Save Note',
      capRect: 'Rectangle', capEllipse: 'Ellipse', capArrow: 'Arrow', capUndo: 'Undo', capSave: 'Save', capPin: 'Pin', capOcr: 'Live Text', capCancel: 'Cancel', capDone: 'Done',
      pinTitle: 'API Gateway Latency Spec', popTitle: 'Capture #1',
      toastSavedMd: 'Saved .md card & synced to workbench', toastSavedNote: 'Saved note & synced to workbench',
      toastPinned: 'Pinned to desktop', toastTranslated: 'Toggled translation',
      toastCaptured: 'Saved capture to workbench', toastDocked: 'Docked to right edge'
    }
  };

  var NP_BASE = {
    zh: '# API 指数退避重试规范\n\n## 1. 退避算法与抖动\n- 初始延迟 200ms，逐次指数翻倍：200 → 400 → 800ms\n- 叠加随机抖动 Jitter ≤ 15%，避免高峰期雪崩\n\n## 2. 限流策略\n- 针对 429 / 503 优先遵循 Retry-After 秒数，上限 3 次',
    en: '# API Exponential Backoff Spec\n\n## 1. Backoff & Jitter\n- Start at 200ms, double per retry: 200 -> 400 -> 800ms\n- Add random jitter <= 15% against thundering-herd spikes\n\n## 2. Rate Limit Policy\n- Honor Retry-After on HTTP 429 / 503 with max 3 retries'
  };

  var NP_EXTRA = {
    zh: '\n- 透传 AbortSignal，客户端取消时立即中止重试链路',
    en: '\n- Forward AbortSignal to cancel in-flight retries cleanly'
  };

  var AI_CODE =
    'export async function retryFetch<T>(\n' +
    '  fn: (sig: AbortSignal) => Promise<T>,\n' +
    '  sig: AbortSignal\n' +
    '): Promise<T> {\n' +
    '  for (let i = 0; i < 3; i++) {\n' +
    '    try { return await fn(sig); }\n' +
    '    catch {\n' +
    '      const ms = 200 * 2 ** i;\n' +
    '      await delay(ms * (1 + Math.random() * 0.15), sig);\n' +
    '    }\n' +
    '  }\n' +
    '  return fn(sig);\n' +
    '}';

  var OCR_LANGS = [
    { code: 'en', label: 'English' },
    { code: 'zh', label: '简体中文' },
    { code: 'ja', label: '日本語' }
  ];

  var OCR_BLOCKS = [
    {
      id: 'b1', kicker: '01 · LOCAL-FIRST',
      en: 'Every capture, pin, and Markdown doc stays on local disk in open .png and .md formats.',
      zh: '每张截图、图钉与 Markdown 文档均以开放 .png / .md 格式保存在本机磁盘。',
      ja: 'すべてのキャプチャ、ピン、Markdown はローカルに .png / .md 形式で保存されます。'
    },
    {
      id: 'b2', kicker: '02 · SMART ROUTING',
      en: 'Short snippets paste inline; structured context over 350 chars attaches cleanly as .md.',
      zh: '短文本直贴输入框；超过 350 字的结构化上下文自动转为 .md 附件挂载。',
      ja: '短い断片は直接貼り付け、350 文字以上の文脈は自動的に .md 添付へ変換します。'
    },
    {
      id: 'b3', kicker: '03 · OFFLINE LIVE TEXT',
      en: 'Select paragraphs directly on any capture and translate in place without uploading images.',
      zh: '直接在任意截图上划选段落并原位贴面翻译，无需上传原图。',
      ja: '画像上の段落を直接選択し、画像をアップロードせずにその場で翻訳できます。'
    }
  ];

  /* =========================================================================
     SHARED LIVE STORE (Syncs First Screen Open Space <-> Second Screen Workbench)
     ========================================================================= */
  function createInitialItems() {
    return [
      { id: 'api-spec', kind: 'doc', titleZh: 'api-retry-spec.md', titleEn: 'api-retry-spec.md', textZh: '# API 指数退避重试规范\n- 初始延迟 200ms 逐次翻倍\n- 叠加 Jitter ≤ 15% 防并发雪崩', textEn: '# API Backoff Spec\n- Start 200ms, double per retry\n- Add Jitter <= 15% against spikes', chars: 464 },
      { id: 'shot-code', kind: 'image', src: 'assets/thumb-code.webp', titleZh: 'retry-client-diff.png', titleEn: 'retry-client-diff.png' },
      { id: 'short-prompt', kind: 'note', titleZh: '精简 Prompt 片段', titleEn: 'Quick Prompt', textZh: '把重试函数改成支持 AbortSignal，遇到 429 优先按 Retry-After 等待。', textEn: 'Refactor retry helper for AbortSignal and honor HTTP 429 Retry-After.', chars: 82 },
      { id: 'shot-term', kind: 'image', src: 'assets/thumb-term.webp', titleZh: 'benchmark-log.png', titleEn: 'benchmark-log.png' },
      { id: 'gateway-doc', kind: 'doc', titleZh: 'stream-protocol.md', titleEn: 'stream-protocol.md', textZh: 'SSE 流式响应分片规范：\n按 UTF-8 行缓冲解析 data: 前缀，断线按 Last-Event-ID 续传。', textEn: 'SSE Stream Framing:\nParse UTF-8 data: chunks incrementally and resume via Last-Event-ID.', chars: 628 },
      { id: 'shot-arch', kind: 'image', src: 'assets/thumb-arch.webp', titleZh: 'gateway-routing.png', titleEn: 'gateway-routing.png' },
      { id: 'tokens-doc', kind: 'doc', titleZh: 'cache-policy.md', titleEn: 'cache-policy.md', textZh: '二级缓存策略：\n本地 L1 TTL 15s 兜底，写库后异步广播版本号避免击穿。', textEn: 'L1/L2 Cache Policy:\nCap local L1 TTL at 15s and broadcast commit version ticks.', chars: 512 },
      { id: 'shot-chart', kind: 'image', src: 'assets/thumb-chart.webp', titleZh: 'latency-p95.png', titleEn: 'latency-p95.png' },
      { id: 'checklist-note', kind: 'note', titleZh: '联调核对便签', titleEn: 'Debug Checklist', textZh: '- 验证 429 Retry-After 退避\n- 确认客户端取消后立刻释放连接', textEn: '- Verify 429 Retry-After backoff\n- Ensure socket closes on AbortSignal', chars: 64 },
      { id: 'shot-pr', kind: 'image', src: 'assets/thumb-pr.webp', titleZh: 'pr-418-review.png', titleEn: 'pr-418-review.png' },
      { id: 'ole-doc', kind: 'doc', titleZh: 'context-routing.md', titleEn: 'context-routing.md', textZh: '上下文分流规则：\n短片段直贴纯文本进对话窗，长文档自动挂载 .md 附件。', textEn: 'Context Routing:\nDrop short snippets as plain text; attach longer specs as .md files.', chars: 418 },
      { id: 'shot-json', kind: 'image', src: 'assets/thumb-json.webp', titleZh: 'trace-response.png', titleEn: 'trace-response.png' }
    ];
  }

  function createInitialWorkspaces() {
    return [
      {
        id: 'ws-api', nameZh: 'API 架构联调', nameEn: 'API Gateway Debug',
        pinCount: 3, docCount: 1, noteCount: 1, active: false, timeZh: '今天 14:20', timeEn: 'Today 14:20',
        tiles: [
          { kind: 'image', src: 'assets/thumb-arch.webp' },
          { kind: 'doc', titleZh: 'api-retry-spec.md', titleEn: 'api-retry-spec.md', excerptZh: '200ms 指数退避 + 15% 抖动', excerptEn: '200ms backoff + 15% jitter' },
          { kind: 'note', titleZh: 'Prompt 片段', titleEn: 'Prompt Snippet', excerptZh: '透传 AbortSignal 中止链路', excerptEn: 'Forward AbortSignal cleanly' }
        ]
      },
      {
        id: 'ws-perf', nameZh: '延迟基准排查', nameEn: 'Latency Investigation',
        pinCount: 2, docCount: 0, noteCount: 1, active: false, timeZh: '昨天 19:05', timeEn: 'Yesterday 19:05',
        tiles: [
          { kind: 'image', src: 'assets/thumb-chart.webp' },
          { kind: 'image', src: 'assets/thumb-json.webp' }
        ]
      }
    ];
  }

  var listeners = [];
  var store = {
    items: createInitialItems(),
    workspaces: createInitialWorkspaces(),
    activePins: 2,
    subscribe: function (fn) { listeners.push(fn); },
    notify: function (highlightFirst) {
      listeners.forEach(function (fn) { fn(Boolean(highlightFirst)); });
    },
    addItem: function (item) {
      store.items.unshift(item);
      store.notify(true);
    },
    removeItem: function (id) {
      store.items = store.items.filter(function (x) { return x.id !== id; });
      store.notify(false);
    },
    setActivePins: function (n) {
      store.activePins = Math.max(0, n);
      store.notify(false);
    }
  };
  window.SlenvaStore = store;

  var IDLE_RESET_MS = 15000;
  var LOOP_DURATION = 24.0;

  var state = {
    lang: 'zh',
    manual: false,
    visible: true,
    topZ: 30,
    npTranslated: false,
    mdCardReady: true,
    mdCardData: { title: 'api-retry-spec.md', chars: 464, kind: 'doc' },
    aiAttachment: null,
    ocrMode: 'capture', /* 'capture' | 'ocr' */
    ocrSelected: { b1: true, b2: true, b3: false },
    ocrTranslated: false,
    ocrPopOpen: false,
    ocrSrcLang: 'en',
    ocrTgtLang: 'zh',
    ocrPopPos: { x: 24, y: 112 },
    ocrOverrides: {},
    capTool: 'rect',
    capShapes: [{ type: 'rect', x: 38, y: 24, w: 162, h: 72 }],
    pinOpen: false,
    pinHoverPreview: false,
    pinPos: { x: 1000, y: 660 },
    pinScale: 1.0,
    pinOpacity: 1.0
  };

  var spatialEl, winHost, pinHost, $;
  var rafId = null, lastTs = null, directorTime = 0;
  var idleTimer = null, toastTimer = null, aiStreamTimer = null;
  var activeWinDrag = null, activeCardDrag = null, activePinDrag = null, activePopDrag = null;
  var isPointerDown = false, lastAiHtml = '', lastOcrBeat = '';

  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function seg(t, s, e) { return clamp((t - s) / (e - s), 0, 1); }
  function lerp(a, b, p) { return a + (b - a) * p; }
  function easeOutCubic(x) { return 1 - Math.pow(1 - x, 3); }
  function easeOutQuint(x) { return 1 - Math.pow(1 - x, 5); }
  function T(k) { return I18N[state.lang][k]; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function svgIcon(d, size, vb) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + (vb || '24 24') + '" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>';
  }
  function langLabel(code) {
    var hit = OCR_LANGS.find(function (l) { return l.code === code; });
    return hit ? hit.label : 'English';
  }
  function highlightTs(str) {
    return esc(str)
      .replace(/\b(export|async|function|for|let|try|return|await|catch|const)\b/g, '<span class="tk-kw">$1</span>')
      .replace(/\b(Promise|AbortSignal|Math)\b/g, '<span class="tk-ty">$1</span>')
      .replace(/\b(retryFetch|delay|random|fn)\b/g, '<span class="tk-fn">$1</span>')
      .replace(/\b(0|3|200|2|1|0\.15)\b/g, '<span class="tk-num">$1</span>');
  }

  function showToast(msg) {
    $.spToast.textContent = msg;
    $.spToast.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { $.spToast.classList.remove('is-shown'); }, 1800);
  }

  function isInputFocused() {
    var a = document.activeElement;
    return Boolean(a && (winHost.contains(a) || pinHost.contains(a)) && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA'));
  }

  function isAnyDragActive() {
    return Boolean(isPointerDown || activeWinDrag || activeCardDrag || activePinDrag || activePopDrag);
  }

  function bringToFront(el) {
    state.topZ += 1;
    el.style.zIndex = String(state.topZ);
  }

  /* Compute Clean Center-Surround 4-Corner Geometry (Zero Overlap on 1440x900, 1920x940, 1920x1080) */
  function computeDefaultLayout() {
    var W = spatialEl.clientWidth || window.innerWidth;
    var H = spatialEl.clientHeight || window.innerHeight;
    var padX = clamp(Math.round(W * 0.028), 24, 68);
    var topY = clamp(Math.round(H * 0.08), 68, 92);
    var botPad = clamp(Math.round(H * 0.032), 24, 44);
    var leftMaxW = Math.max(300, Math.min(410, Math.floor((W - 492) / 2 - padX - 24)));
    var npW = Math.min(392, leftMaxW);
    var npH = clamp(Math.round(H * 0.292), 244, 294);
    var aiW = Math.min(404, leftMaxW);
    var aiH = clamp(Math.round(H * 0.302), 252, 304);
    var aiY = H - botPad - aiH;
    var cardY = Math.round(topY + npH + Math.max(12, (aiY - (topY + npH) - 108) / 2));

    var rightPad = Math.max(48, padX + 12);
    var rightMaxW = Math.max(340, Math.min(454, Math.floor((W - 492) / 2 - rightPad - 24)));
    var ocrW = rightMaxW;
    var ocrH = clamp(Math.round(H * 0.332), 284, 330);
    var ocrX = W - rightPad - ocrW;

    var pinW = 344;
    var pinX = W - rightPad - pinW;
    var pinY = Math.max(Math.round(H * 0.62), H - botPad - 188);

    return {
      notepad: { x: padX, y: topY, w: npW, h: npH },
      mdCard: { x: padX + 16, y: cardY },
      ai: { x: padX, y: aiY, w: aiW, h: aiH },
      ocr: { x: ocrX, y: topY, w: ocrW, h: ocrH },
      pin: { x: pinX, y: pinY }
    };
  }

  function applyDefaultLayout(animated) {
    var L = computeDefaultLayout();
    var els = [$.spNotepad, $.spMdCard, $.spAiWin, $.spOcrWin, $.floatingPin];
    if (animated) els.forEach(function (el) { el.classList.add('is-resetting'); });

    $.spNotepad.style.left = L.notepad.x + 'px';
    $.spNotepad.style.top = L.notepad.y + 'px';
    $.spNotepad.style.width = L.notepad.w + 'px';
    $.spNotepad.style.height = L.notepad.h + 'px';

    $.spMdCard.style.left = L.mdCard.x + 'px';
    $.spMdCard.style.top = L.mdCard.y + 'px';

    $.spAiWin.style.left = L.ai.x + 'px';
    $.spAiWin.style.top = L.ai.y + 'px';
    $.spAiWin.style.width = L.ai.w + 'px';
    $.spAiWin.style.height = L.ai.h + 'px';

    $.spOcrWin.style.left = L.ocr.x + 'px';
    $.spOcrWin.style.top = L.ocr.y + 'px';
    $.spOcrWin.style.width = L.ocr.w + 'px';
    $.spOcrWin.style.height = L.ocr.h + 'px';

    state.pinPos.x = L.pin.x;
    state.pinPos.y = L.pin.y;
    $.floatingPin.style.left = L.pin.x + 'px';
    $.floatingPin.style.top = L.pin.y + 'px';

    if (animated) {
      setTimeout(function () {
        els.forEach(function (el) { el.classList.remove('is-resetting'); });
      }, 450);
    }
  }

  function buildDom() {
    winHost.innerHTML =
      /* TOP-LEFT: PURE AUTHENTIC 4-ROW DARK NOTEPAD */
      '<div class="sp-win sp-notepad" id="spNotepad">' +
        '<div class="sp-np-titlebar sp-drag-handle" data-win-drag="spNotepad">' +
          '<div class="sp-np-title-left"><span class="sp-np-dot"></span><input type="text" class="sp-np-title-input" id="spNpTitle"></div>' +
          '<div class="sp-win-caps"><span>—</span><span>□</span><span>×</span></div>' +
        '</div>' +
        '<div class="sp-np-actions">' +
          '<button type="button" class="sp-icon-btn" id="spNpTransBtn" data-tip-key="npTranslateTip">' + svgIcon(ICONS.translate, 12, '18 18') + '</button>' +
          '<button type="button" class="sp-icon-btn" id="spNpSaveBtn" data-tip-key="npSaveTip">' + svgIcon(ICONS.save, 12, '18 18') + '</button>' +
          '<button type="button" class="sp-icon-btn" id="spNpPinBtn" data-tip-key="npPinTip">' + svgIcon(ICONS.pin, 12, '20 20') + '</button>' +
        '</div>' +
        '<textarea class="sp-np-editor" id="spNpEditor" spellcheck="false"></textarea>' +
        '<div class="sp-np-status"><span id="spNpTime"></span><span id="spNpChars"></span></div>' +
      '</div>' +

      /* MID-LEFT: REAL SAVED .MD CARD (GENERATED FROM NOTEPAD >= 350 CHARS, DRAGGABLE TO AI CHAT) */
      '<div class="sp-md-card is-ready" id="spMdCard">' +
        '<div class="sp-md-card-box">' +
          '<div class="sp-md-card-head">' +
            '<span class="sp-md-badge" id="spMdBadge">' + svgIcon(ICONS.doc, 9) + '<span id="spMdBadgeText"></span></span>' +
            '<span class="sp-md-chars" id="spMdCardChars"></span>' +
          '</div>' +
          '<div class="sp-md-card-body" id="spMdCardBody"></div>' +
        '</div>' +
        '<div class="sp-md-card-title"><span id="spMdCardTitle">api-retry-spec.md</span><span id="spMdDragCue"></span></div>' +
      '</div>' +

      /* BOTTOM-LEFT: PURE OBSIDIAN AI CHAT WINDOW */
      '<div class="sp-win sp-ai-win" id="spAiWin">' +
        '<div class="sp-ai-head sp-drag-handle" data-win-drag="spAiWin">' +
          '<div class="sp-ai-head-left"><span class="sp-ai-dot"></span><span id="spAiHeader"></span></div>' +
          '<span class="sp-ai-meta" id="spAiMeta"></span>' +
        '</div>' +
        '<div class="sp-ai-thread" id="spAiThread"></div>' +
        '<div class="sp-ai-composer-wrap">' +
          '<div class="sp-ai-composer" id="spAiComposer">' +
            '<div class="sp-ai-drop-mask"><span id="spAiDropText"></span></div>' +
            '<div class="sp-ai-chip" id="spAiChip" style="display:none;width:fit-content;"><span id="spAiChipText"></span></div>' +
            '<div class="sp-ai-row-input">' +
              '<input type="text" class="sp-ai-input" id="spAiInput" autocomplete="off" spellcheck="false">' +
              '<button type="button" class="sp-ai-send is-muted" id="spAiSendBtn"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg></button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      /* TOP-RIGHT: AUTHENTIC CAPTURE -> LIVE TEXT -> DRAGGABLE TRANSLATION POPOVER */
      '<div class="sp-win sp-ocr-win is-capturing" id="spOcrWin">' +
        '<div class="sp-ocr-head sp-drag-handle" data-win-drag="spOcrWin">' +
          '<span id="spOcrHead"></span><span id="spOcrMeta"></span>' +
        '</div>' +
        '<div class="sp-ocr-stage" id="spOcrStage">' +
          '<div id="spOcrBlocks"></div>' +

          /* REAL CAPTURE OVERLAY + 3-GROUP FLOATING ICON TOOLBAR */
          '<div class="sp-cap-overlay" id="spCapOverlay">' +
            '<div class="sp-cap-rect">' +
              '<span class="sp-cap-dim">428 × 198 px</span>' +
              '<svg class="sp-cap-svg" id="spCapSvg" viewBox="0 0 400 200"></svg>' +
              '<div class="sp-cap-toolbar">' +
                '<button type="button" class="sp-cap-btn is-active" data-sp-cap-tool="rect" data-tip-key="capRect">' + svgIcon(ICONS.rect, 11, '18 18') + '</button>' +
                '<button type="button" class="sp-cap-btn" data-sp-cap-tool="ellipse" data-tip-key="capEllipse">' + svgIcon(ICONS.ellipse, 11, '18 18') + '</button>' +
                '<button type="button" class="sp-cap-btn" data-sp-cap-tool="arrow" data-tip-key="capArrow">' + svgIcon(ICONS.arrow, 11, '18 18') + '</button>' +
                '<span class="sp-cap-sep"></span>' +
                '<button type="button" class="sp-cap-btn" data-sp-cap-act="undo" data-tip-key="capUndo">' + svgIcon(ICONS.undo, 11, '18 18') + '</button>' +
                '<button type="button" class="sp-cap-btn" data-sp-cap-act="save" data-tip-key="capSave">' + svgIcon(ICONS.download, 11, '18 18') + '</button>' +
                '<button type="button" class="sp-cap-btn" data-sp-cap-act="pin" data-tip-key="capPin">' + svgIcon(ICONS.pin, 11, '20 20') + '</button>' +
                '<button type="button" class="sp-cap-btn is-highlight" id="spCapOcrBtn" data-sp-cap-act="ocr" data-tip-key="capOcr">' + svgIcon(ICONS.ocr, 11, '18 18') + '</button>' +
                '<span class="sp-cap-sep"></span>' +
                '<button type="button" class="sp-cap-btn is-cancel" data-sp-cap-act="cancel" data-tip-key="capCancel">' + svgIcon(ICONS.close, 11, '18 18') + '</button>' +
                '<button type="button" class="sp-cap-btn is-done" data-sp-cap-act="done" data-tip-key="capDone">' + svgIcon(ICONS.check, 12, '18 18') + '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +

          /* AUTHENTIC 3-BUTTON SELECTION MICRO-PILL */
          '<div class="sp-ocr-pill" id="spOcrPill">' +
            '<button type="button" class="sp-pill-btn" id="spOcrCopyBtn"></button>' +
            '<button type="button" class="sp-pill-btn is-primary" id="spOcrTransBtn"></button>' +
            '<button type="button" class="sp-pill-btn" id="spOcrSaveBtn"></button>' +
          '</div>' +

          /* AUTHENTIC DRAGGABLE TRANSLATION POPOVER */
          '<div class="sp-ocr-popover" id="spOcrPopover">' +
            '<div class="sp-pop-head" id="spPopDrag">' +
              '<div class="sp-pop-langs">' +
                '<svg width="6" height="11" viewBox="0 0 7 12" fill="#808080"><circle cx="1.5" cy="2" r="1.1"/><circle cx="5.5" cy="2" r="1.1"/><circle cx="1.5" cy="6" r="1.1"/><circle cx="5.5" cy="6" r="1.1"/><circle cx="1.5" cy="10" r="1.1"/><circle cx="5.5" cy="10" r="1.1"/></svg>' +
                '<button type="button" class="sp-lang-pill" id="spPopSrcBtn">English ▾</button>' +
                '<button type="button" class="sp-pop-mini-btn" id="spPopSwapBtn">⇄</button>' +
                '<button type="button" class="sp-lang-pill is-target" id="spPopTgtBtn">简体中文 ▾</button>' +
              '</div>' +
              '<button type="button" class="sp-pop-mini-btn" id="spPopCloseBtn">×</button>' +
            '</div>' +
            '<textarea class="sp-pop-editor" id="spPopEditor" spellcheck="false"></textarea>' +
            '<div class="sp-pop-foot">' +
              '<button type="button" class="sp-pop-act is-primary" id="spPopCopyBtn"></button>' +
              '<button type="button" class="sp-pop-act" id="spPopOverlayBtn"></button>' +
              '<button type="button" class="sp-pop-act" id="spPopToNoteBtn"></button>' +
            '</div>' +
          '</div>' +

          /* AUTHENTIC BOTTOM-RIGHT 3-ITEM LIVE TEXT BAR */
          '<div class="sp-ocr-bottom">' +
            '<button type="button" class="sp-pill-btn is-primary" id="spOcrBarCopyBtn"></button>' +
            '<button type="button" class="sp-pill-btn" id="spOcrBarToggleBtn"></button>' +
            '<button type="button" class="sp-pill-btn" id="spOcrBarExitBtn">✕</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    /* BROWSER ACTUAL RIGHT EDGE PIN LAYER */
    pinHost.innerHTML =
      '<div class="edge-dock-glow" id="edgeDockGlow"></div>' +
      '<div class="edge-dock-capsule" id="edgeDockCapsule" role="button" tabindex="0" aria-label="Desktop Pin">' +
        '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>' +
        '<div class="edge-dock-stripe"></div>' +
      '</div>' +
      '<div class="edge-dock-preview" id="edgeDockPreview">' +
        '<div class="edge-preview-thumb">' +
          '<div style="font-size:10px;font-weight:700;color:#181818;display:flex;justify-content:space-between;"><span>API Gateway Spec</span><span style="color:#525252;font-family:var(--font-mono);">200 OK</span></div>' +
          '<div class="diag-row">' +
            '<div class="diag-node is-accent" style="padding:5px 2px;"><div class="diag-k" style="font-size:8px;">Ingress</div></div>' +
            '<div class="diag-node" style="padding:5px 2px;"><div class="diag-k" style="font-size:8px;">Backoff</div></div>' +
            '<div class="diag-node is-green" style="padding:5px 2px;"><div class="diag-k" style="font-size:8px;">Stream</div></div>' +
          '</div>' +
        '</div>' +
        '<div class="edge-preview-foot"><span class="edge-preview-title" id="edgePreviewTitle"></span><span class="edge-preview-dim">922 × 680</span></div>' +
      '</div>' +
      '<div class="floating-pin" id="floatingPin">' +
        '<div class="pin-body">' +
          '<div class="pin-doc-title"><span id="floatingPinTitle"></span><span style="font-family:var(--font-mono);font-size:9.5px;color:#525252;">200 OK · 14 ms</span></div>' +
          '<div class="diag-row">' +
            '<div class="diag-node is-accent"><div class="diag-k">Ingress</div><div class="diag-v">14 ms</div></div>' +
            '<span style="color:#8c8c8c;font-weight:700;">→</span>' +
            '<div class="diag-node"><div class="diag-k">429 Check</div><div class="diag-v">Limit</div></div>' +
            '<span style="color:#8c8c8c;font-weight:700;">→</span>' +
            '<div class="diag-node"><div class="diag-k">Backoff</div><div class="diag-v">200ms×2ⁿ</div></div>' +
            '<span style="color:#8c8c8c;font-weight:700;">→</span>' +
            '<div class="diag-node is-green"><div class="diag-k">Stream</div><div class="diag-v">200 OK</div></div>' +
          '</div>' +
          '<div class="diag-metrics">' +
            '<div class="diag-metric"><span>INITIAL</span><span>200 ms</span></div>' +
            '<div class="diag-metric"><span>JITTER</span><span>≤ 15%</span></div>' +
            '<div class="diag-metric"><span>SIZE</span><span>922 × 680</span></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="sp-drag-ghost" id="spDragGhost"></div>' +
      '<div class="sp-toast" id="spToast"></div>';

    var ids = [
      'spNotepad', 'spNpTitle', 'spNpTransBtn', 'spNpSaveBtn', 'spNpPinBtn', 'spNpEditor', 'spNpTime', 'spNpChars',
      'spMdCard', 'spMdBadgeText', 'spMdCardChars', 'spMdCardBody', 'spMdCardTitle', 'spMdDragCue',
      'spAiWin', 'spAiHeader', 'spAiMeta', 'spAiThread', 'spAiComposer', 'spAiDropText', 'spAiChip', 'spAiChipText', 'spAiInput', 'spAiSendBtn',
      'spOcrWin', 'spOcrHead', 'spOcrMeta', 'spOcrStage', 'spOcrBlocks', 'spCapOverlay', 'spCapSvg', 'spCapOcrBtn',
      'spOcrPill', 'spOcrCopyBtn', 'spOcrTransBtn', 'spOcrSaveBtn',
      'spOcrPopover', 'spPopDrag', 'spPopSrcBtn', 'spPopSwapBtn', 'spPopTgtBtn', 'spPopCloseBtn', 'spPopEditor', 'spPopCopyBtn', 'spPopOverlayBtn', 'spPopToNoteBtn',
      'spOcrBarCopyBtn', 'spOcrBarToggleBtn', 'spOcrBarExitBtn',
      'edgeDockGlow', 'edgeDockCapsule', 'edgeDockPreview', 'edgePreviewTitle', 'floatingPin', 'floatingPinTitle',
      'spDragGhost', 'spToast'
    ];
    $ = {};
    ids.forEach(function (id) { $[id] = document.getElementById(id); });
  }

  function renderCapShapes() {
    $.spCapSvg.innerHTML = state.capShapes.map(function (s) {
      if (s.type === 'rect') return '<rect x="' + s.x + '" y="' + s.y + '" width="' + s.w + '" height="' + s.h + '" rx="4" fill="rgba(248,113,113,0.06)" stroke="#f87171" stroke-width="2.2"/>';
      if (s.type === 'ellipse') return '<ellipse cx="' + s.cx + '" cy="' + s.cy + '" rx="' + s.rx + '" ry="' + s.ry + '" fill="rgba(248,113,113,0.06)" stroke="#f87171" stroke-width="2.2"/>';
      if (s.type === 'arrow') return '<line x1="' + s.x1 + '" y1="' + s.y1 + '" x2="' + s.x2 + '" y2="' + s.y2 + '" stroke="#f87171" stroke-width="2.3" stroke-linecap="round"/><polygon points="' + s.x2 + ',' + s.y2 + ' ' + (s.x2 + 11) + ',' + (s.y2 + 3) + ' ' + (s.x2 + 5) + ',' + (s.y2 + 11) + '" fill="#f87171"/>';
      return '';
    }).join('');
  }

  function syncNotepadCardUi() {
    var txt = $.spNpEditor.value.trim();
    var len = txt.length;
    var isMd = len >= 350;
    $.spNpChars.textContent = len + ' ' + T('charsUnit');
    state.mdCardData = {
      title: $.spNpTitle.value.trim() || T('npTitle'),
      chars: len,
      kind: isMd ? 'doc' : 'note',
      text: txt
    };
    $.spMdBadgeText.textContent = isMd ? T('mdBadge') : T('noteBadge');
    $.spMdCardChars.textContent = len + ' ' + T('charsUnit');
    $.spMdCardBody.textContent = txt;
    $.spMdCardTitle.textContent = state.mdCardData.title;
    $.spMdCard.classList.toggle('is-ready', state.mdCardReady);
  }

  function syncAiComposer() {
    $.spAiChip.style.display = state.aiAttachment ? 'inline-flex' : 'none';
    if (state.aiAttachment) $.spAiChipText.textContent = state.aiAttachment.label;
    $.spAiSendBtn.classList.toggle('is-muted', !(Boolean($.spAiInput.value.trim() || state.aiAttachment)));
  }

  function renderAiWelcome() {
    var html = '<div class="sp-ai-row"><div class="sp-ai-badge">AI</div><div style="font-size:11.5px;line-height:1.5;color:#999999;">' + esc(T('aiWelcome')) + '</div></div>';
    lastAiHtml = html;
    $.spAiThread.innerHTML = html;
  }

  function getSelectedOcrBlocks() {
    var list = OCR_BLOCKS.filter(function (b) { return state.ocrSelected[b.id]; });
    return list.length ? list : [OCR_BLOCKS[0], OCR_BLOCKS[1]];
  }

  function renderOcrUi() {
    var isOcr = state.ocrMode === 'ocr';
    $.spOcrWin.classList.toggle('is-capturing', !isOcr);
    $.spOcrWin.classList.toggle('is-ocr', isOcr);

    $.spOcrBlocks.innerHTML = OCR_BLOCKS.map(function (b) {
      var sel = isOcr && Boolean(state.ocrSelected[b.id]);
      var ov = state.ocrOverrides[b.id];
      var tr = isOcr && (state.ocrTranslated || Boolean(ov));
      var text = tr ? (ov || b[state.ocrTgtLang] || b.zh) : b.en;
      return '<div class="sp-ocr-block' + (sel ? ' is-selected' : '') + (tr ? ' is-translated' : '') + '" data-sp-ocr-block="' + b.id + '">' +
        '<div class="sp-ocr-kicker">' + b.kicker + '</div>' +
        '<div class="sp-ocr-text">' + esc(text) + '</div>' +
      '</div>';
    }).join('');

    var hasSel = isOcr && OCR_BLOCKS.some(function (b) { return state.ocrSelected[b.id]; });
    $.spOcrPill.classList.toggle('is-shown', hasSel && !state.ocrPopOpen);
    $.spOcrPopover.classList.toggle('is-open', isOcr && state.ocrPopOpen);
    $.spOcrPopover.style.left = state.ocrPopPos.x.toFixed(1) + 'px';
    $.spOcrPopover.style.top = state.ocrPopPos.y.toFixed(1) + 'px';
    $.spPopSrcBtn.textContent = langLabel(state.ocrSrcLang) + ' ▾';
    $.spPopTgtBtn.textContent = langLabel(state.ocrTgtLang) + ' ▾';
    $.spOcrBarToggleBtn.textContent = state.ocrTranslated ? T('ocrBarOriginal') : T('ocrBarTranslate');
  }

  function syncPinUi() {
    $.floatingPin.classList.toggle('is-open', state.pinOpen);
    $.floatingPin.style.opacity = state.pinOpen ? String(state.pinOpacity.toFixed(3)) : '0';
    $.floatingPin.style.left = state.pinPos.x.toFixed(1) + 'px';
    $.floatingPin.style.top = state.pinPos.y.toFixed(1) + 'px';
    $.floatingPin.style.transform = 'scale(' + state.pinScale.toFixed(3) + ')';
    $.edgeDockCapsule.classList.toggle('is-hidden', state.pinOpen);
    $.edgeDockPreview.classList.toggle('is-open', !state.pinOpen && state.pinHoverPreview);
  }

  function syncLabels() {
    var map = {
      spNpTime: 'npTime', spMdDragCue: 'mdDragCue',
      spAiHeader: 'aiHeader', spAiMeta: 'aiMeta',
      spOcrHead: 'ocrHead', spOcrMeta: 'ocrMeta',
      spOcrCopyBtn: 'ocrCopy', spOcrTransBtn: 'ocrTranslate', spOcrSaveBtn: 'ocrSaveNote',
      spPopCopyBtn: 'ocrPopCopy', spPopOverlayBtn: 'ocrPopOverlay', spPopToNoteBtn: 'ocrPopToNote',
      spOcrBarCopyBtn: 'ocrBarCopy',
      edgePreviewTitle: 'popTitle', floatingPinTitle: 'pinTitle'
    };
    for (var id in map) $[id].textContent = T(map[id]);
    winHost.querySelectorAll('[data-tip-key]').forEach(function (b) { b.title = T(b.getAttribute('data-tip-key')); });
    $.spAiInput.placeholder = T('aiPlaceholder');
    if (!state.manual) {
      $.spNpTitle.value = T('npTitle');
      $.spNpEditor.value = NP_BASE[state.lang] + NP_EXTRA[state.lang];
    }
    syncNotepadCardUi();
    renderOcrUi();
    if (!state.manual) renderAiWelcome();
    syncPinUi();
  }

  /* =========================================================================
     15-SECOND SILENT AUTO-RESET & DIRECTOR RESUME (ZERO MANUAL RESET BUTTONS)
     ========================================================================= */
  function scheduleIdleReset() {
    clearTimeout(idleTimer);
    if (!state.manual) return;
    idleTimer = setTimeout(function () {
      if (state.manual && !isAnyDragActive() && !isInputFocused()) {
        resetAndResumeDirector();
      }
    }, IDLE_RESET_MS);
  }

  function enterManualMode() {
    state.manual = true;
    scheduleIdleReset();
  }

  function resetAndResumeDirector() {
    clearTimeout(idleTimer);
    clearInterval(aiStreamTimer);
    state.manual = false;
    state.npTranslated = false;
    state.aiAttachment = null;
    state.ocrMode = 'capture';
    state.ocrSelected = { b1: true, b2: true, b3: false };
    state.ocrTranslated = false;
    state.ocrPopOpen = false;
    state.ocrOverrides = {};
    state.ocrPopPos = { x: 24, y: 112 };
    state.pinOpen = false;
    state.pinHoverPreview = false;
    state.pinScale = 1.0;
    state.pinOpacity = 1.0;
    $.spDragGhost.style.opacity = '0';
    $.spAiComposer.classList.remove('is-drop-hover');
    $.spAiInput.value = '';
    $.spNpTitle.value = T('npTitle');
    $.spNpEditor.value = NP_BASE[state.lang] + NP_EXTRA[state.lang];
    $.edgeDockGlow.classList.remove('is-shown');
    applyDefaultLayout(true);
    syncNotepadCardUi();
    syncAiComposer();
    renderAiWelcome();
    renderOcrUi();
    syncPinUi();
    directorTime = 0;
    lastTs = null;
    lastOcrBeat = '';
  }

  /* =========================================================================
     RESTRAINED REAL-APP AUTO-DIRECTOR (24s LOOP, ZERO CAMERA/TILT EFFECTS)
     ========================================================================= */
  function renderDirector(t) {
    var L = computeDefaultLayout();

    /* 0.0s - 7.4s: LEFT FLANK (Notepad >=350 chars -> .md Card -> Drag into AI Chat -> Stream Reply) */
    var typeP = seg(t, 0.2, 1.8);
    var fullExtra = NP_EXTRA[state.lang];
    $.spNpEditor.value = NP_BASE[state.lang] + fullExtra.slice(0, Math.floor(typeP * fullExtra.length));
    var simChars = Math.round(lerp(334, 464, typeP));
    $.spNpChars.textContent = simChars + ' ' + T('charsUnit');
    $.spNpSaveBtn.classList.toggle('is-pressed', t >= 1.85 && t < 2.1);

    state.mdCardReady = t >= 2.05;
    $.spMdCard.classList.toggle('is-ready', state.mdCardReady);
    $.spMdBadgeText.textContent = T('mdBadge');
    $.spMdCardChars.textContent = '464 ' + T('charsUnit');
    $.spMdCardBody.textContent = NP_BASE[state.lang];

    var draggingMd = t >= 2.55 && t < 3.95;
    $.spMdCard.classList.toggle('is-dragging-src', draggingMd);
    if (draggingMd) {
      var dp = easeOutQuint(seg(t, 2.55, 3.95));
      var sx = L.mdCard.x + 86, sy = L.mdCard.y + 42;
      var ex = L.ai.x + L.ai.w * 0.5, ey = L.ai.y + L.ai.h - 40;
      var gx = lerp(sx, ex, dp), gy = lerp(sy, ey, dp);
      $.spDragGhost.innerHTML = '<div style="font-size:9.5px;color:#b0b0b0;font-family:var(--font-mono);">Markdown · 464 ' + T('charsUnit') + '</div><div style="font-size:11px;font-weight:560;">api-retry-spec.md</div>';
      $.spDragGhost.style.opacity = '1';
      $.spDragGhost.style.transform = 'translate3d(' + (gx - 84).toFixed(1) + 'px,' + (gy - 22).toFixed(1) + 'px,0)';
    } else {
      $.spDragGhost.style.opacity = '0';
    }
    $.spAiComposer.classList.toggle('is-drop-hover', t >= 3.45 && t < 3.95);
    $.spAiDropText.textContent = T('aiDropMd');

    var attached = t >= 3.95 && t < 4.55;
    var sent = t >= 4.55;
    $.spAiChip.style.display = attached ? 'inline-flex' : 'none';
    $.spAiChipText.textContent = 'api-retry-spec.md · 1.8 KB';
    $.spAiInput.value = attached ? T('aiDemoPrompt') : '';
    $.spAiSendBtn.classList.toggle('is-muted', !attached);

    var aiHtml = '<div class="sp-ai-row"><div class="sp-ai-badge">AI</div><div style="font-size:11.5px;line-height:1.5;color:#999999;">' + esc(T('aiWelcome')) + '</div></div>';
    if (sent) {
      aiHtml += '<div class="sp-ai-user-col"><div class="sp-ai-chip">api-retry-spec.md · 1.8 KB</div><div class="sp-ai-bubble">' + esc(T('aiDemoPrompt')) + '</div></div>';
    }
    if (t >= 4.85) {
      var ip = seg(t, 4.85, 5.4);
      var codeP = seg(t, 5.4, 7.15);
      var intro = T('aiDemoIntro');
      var codeBlock = t >= 5.4
        ? '<div class="sp-ai-code">' + highlightTs(AI_CODE.slice(0, Math.floor(codeP * AI_CODE.length))) + (codeP < 1 ? '<span class="sp-ai-caret"></span>' : '') + '</div>'
        : '';
      aiHtml += '<div class="sp-ai-row"><div class="sp-ai-badge">AI</div><div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:5px;"><div style="font-size:11px;color:#e5e5e5;">' + esc(intro.slice(0, Math.floor(ip * intro.length))) + '</div>' + codeBlock + '</div></div>';
    }
    if (aiHtml !== lastAiHtml) {
      lastAiHtml = aiHtml;
      $.spAiThread.innerHTML = aiHtml;
      $.spAiThread.scrollTop = $.spAiThread.scrollHeight;
    }

    /* 7.6s - 15.6s: TOP-RIGHT (Real Capture Toolbar OCR -> 3-Btn Selection Pill -> Draggable Translation Popover -> Overlay) */
    var ocrBeat = t < 8.6 ? 'capture'
      : t < 10.6 ? 'ocr-select'
      : t < 13.4 ? 'ocr-popover'
      : t < 16.0 ? 'ocr-overlaid'
      : 'capture';

    if (ocrBeat !== lastOcrBeat) {
      lastOcrBeat = ocrBeat;
      state.ocrSrcLang = 'en';
      state.ocrTgtLang = 'zh';
      state.ocrOverrides = {};
      state.ocrPopPos = { x: 24, y: 112 };
      if (ocrBeat === 'capture') {
        state.ocrMode = 'capture';
        state.ocrPopOpen = false;
        state.ocrTranslated = false;
      } else if (ocrBeat === 'ocr-select') {
        state.ocrMode = 'ocr';
        state.ocrSelected = { b1: true, b2: true, b3: false };
        state.ocrPopOpen = false;
        state.ocrTranslated = false;
      } else if (ocrBeat === 'ocr-popover') {
        state.ocrMode = 'ocr';
        state.ocrSelected = { b1: true, b2: true, b3: false };
        state.ocrPopOpen = true;
        state.ocrTranslated = false;
        $.spPopEditor.value = OCR_BLOCKS[0].zh + '\n\n' + OCR_BLOCKS[1].zh;
      } else if (ocrBeat === 'ocr-overlaid') {
        state.ocrMode = 'ocr';
        state.ocrSelected = { b1: true, b2: true, b3: false };
        state.ocrPopOpen = false;
        state.ocrTranslated = true;
      }
      renderOcrUi();
    }

    /* 15.6s - 23.2s: BROWSER RIGHT EDGE (Hover Preview -> Unfold Pin -> Wheel Zoom -> Shift+Wheel See-Through -> Magnetic Dock) */
    var glowOn = false;
    if (t < 15.6 || t >= 23.1) {
      state.pinOpen = false;
      state.pinHoverPreview = false;
      state.pinScale = 1.0;
      state.pinOpacity = 1.0;
      state.pinPos.x = L.pin.x;
      state.pinPos.y = L.pin.y;
    } else if (t < 17.0) {
      state.pinOpen = false;
      state.pinHoverPreview = true;
    } else if (t < 18.0) {
      var up = easeOutQuint(seg(t, 17.0, 17.75));
      state.pinOpen = true;
      state.pinHoverPreview = false;
      state.pinPos.x = lerp(window.innerWidth - 34, L.pin.x, up);
      state.pinPos.y = lerp(window.innerHeight * 0.52 - 80, L.pin.y, up);
      state.pinScale = lerp(0.92, 1.0, up);
      state.pinOpacity = up;
    } else if (t < 19.6) {
      state.pinOpen = true;
      state.pinPos.x = L.pin.x;
      state.pinPos.y = L.pin.y;
      state.pinOpacity = 1.0;
      state.pinScale = t < 18.8 ? lerp(1.0, 1.12, easeOutCubic(seg(t, 18.0, 18.75))) : lerp(1.12, 1.0, easeOutCubic(seg(t, 18.8, 19.55)));
    } else if (t < 21.4) {
      state.pinOpen = true;
      state.pinPos.x = L.pin.x;
      state.pinPos.y = L.pin.y;
      state.pinScale = 1.0;
      state.pinOpacity = t < 20.6 ? lerp(1.0, 0.44, easeOutCubic(seg(t, 19.6, 20.45))) : lerp(0.44, 1.0, easeOutCubic(seg(t, 20.65, 21.35)));
    } else {
      var dp2 = easeOutQuint(seg(t, 21.45, 22.8));
      state.pinOpen = dp2 < 0.94;
      state.pinPos.x = lerp(L.pin.x, window.innerWidth - 26, dp2);
      state.pinPos.y = lerp(L.pin.y, window.innerHeight * 0.52 - 80, dp2);
      state.pinOpacity = lerp(1.0, 0.0, dp2);
      glowOn = dp2 > 0.3 && dp2 < 0.96;
    }
    $.edgeDockGlow.classList.toggle('is-shown', glowOn);
    syncPinUi();
  }

  function sendManualAi() {
    var prompt = $.spAiInput.value.trim();
    var att = state.aiAttachment;
    if (!prompt && !att) return;

    var userRow = document.createElement('div');
    userRow.className = 'sp-ai-user-col';
    userRow.innerHTML = (att ? '<div class="sp-ai-chip">' + esc(att.label) + '</div>' : '') + '<div class="sp-ai-bubble">' + esc(prompt || att.label) + '</div>';
    $.spAiThread.appendChild(userRow);

    $.spAiInput.value = '';
    state.aiAttachment = null;
    syncAiComposer();

    var reply = document.createElement('div');
    reply.className = 'sp-ai-row';
    reply.innerHTML = '<div class="sp-ai-badge">AI</div><div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:5px;"><div style="font-size:11px;color:#e5e5e5;">' + esc(T('aiManualReply')) + '</div><div class="sp-ai-code"></div></div>';
    $.spAiThread.appendChild(reply);

    var box = reply.querySelector('.sp-ai-code'), idx = 0;
    clearInterval(aiStreamTimer);
    aiStreamTimer = setInterval(function () {
      idx += 10;
      if (idx >= AI_CODE.length) {
        box.innerHTML = highlightTs(AI_CODE);
        clearInterval(aiStreamTimer);
      } else {
        box.innerHTML = highlightTs(AI_CODE.slice(0, idx)) + '<span class="sp-ai-caret"></span>';
      }
      $.spAiThread.scrollTop = $.spAiThread.scrollHeight;
    }, 24);
  }

  function openPinManually() {
    enterManualMode();
    var L = computeDefaultLayout();
    state.pinOpen = true;
    state.pinHoverPreview = false;
    state.pinScale = 1.0;
    state.pinOpacity = 1.0;
    state.pinPos.x = L.pin.x;
    state.pinPos.y = L.pin.y;
    bringToFront($.floatingPin);
    syncPinUi();
  }

  function dockPinManually() {
    state.pinOpen = false;
    state.pinHoverPreview = false;
    state.pinScale = 1.0;
    state.pinOpacity = 1.0;
    $.edgeDockGlow.classList.remove('is-shown');
    syncPinUi();
    showToast(T('toastDocked'));
  }

  function bindEvents() {
    /* Seamless Takeover on Any Spatial Interaction */
    [winHost, pinHost].forEach(function (el) {
      el.addEventListener('pointerdown', function () { isPointerDown = true; enterManualMode(); }, true);
      el.addEventListener('wheel', function () { enterManualMode(); }, { capture: true, passive: true });
      el.addEventListener('keydown', function () { enterManualMode(); }, true);
      el.addEventListener('input', function () { enterManualMode(); }, true);
      el.addEventListener('focusout', function () {
        setTimeout(function () { if (state.manual && !isInputFocused() && !isAnyDragActive()) scheduleIdleReset(); }, 30);
      });
    });

    /* Click-to-Front + Free Titlebar Window Dragging */
    winHost.addEventListener('pointerdown', function (e) {
      var win = e.target.closest('.sp-win');
      if (win) bringToFront(win);

      var handle = e.target.closest('[data-win-drag]');
      if (handle && !e.target.closest('input, button')) {
        var targetWin = document.getElementById(handle.getAttribute('data-win-drag'));
        var rect = targetWin.getBoundingClientRect();
        var hostRect = spatialEl.getBoundingClientRect();
        targetWin.classList.add('is-dragging');
        activeWinDrag = {
          el: targetWin,
          offX: e.clientX - rect.left,
          offY: e.clientY - rect.top,
          hostLeft: hostRect.left,
          hostTop: hostRect.top
        };
        e.preventDefault();
      }
    });

    /* Double-click Notepad Titlebar to Rename; Single-click Drag Always Moves Window */
    $.spNotepad.querySelector('.sp-np-titlebar').addEventListener('dblclick', function () {
      $.spNpTitle.classList.add('is-editing');
      $.spNpTitle.focus();
      $.spNpTitle.select();
    });
    $.spNpTitle.addEventListener('blur', function () { $.spNpTitle.classList.remove('is-editing'); });

    /* Notepad Actions (Live Typing, Translate, Save -> Syncs Workbench, Pin -> Unfolds Edge Pin) */
    $.spNpEditor.addEventListener('input', syncNotepadCardUi);
    $.spNpTitle.addEventListener('input', syncNotepadCardUi);

    $.spNpTransBtn.addEventListener('click', function () {
      state.npTranslated = !state.npTranslated;
      var target = state.npTranslated ? (state.lang === 'zh' ? 'en' : 'zh') : state.lang;
      $.spNpEditor.value = NP_BASE[target] + NP_EXTRA[target];
      syncNotepadCardUi();
      showToast(T('toastTranslated'));
    });

    $.spNpSaveBtn.addEventListener('click', function () {
      syncNotepadCardUi();
      var d = state.mdCardData;
      if (!d.text) return;
      state.mdCardReady = true;
      $.spMdCard.classList.add('is-ready');
      store.addItem({
        id: 'sp-note-' + Date.now(),
        kind: d.kind,
        titleZh: d.title,
        titleEn: d.title,
        textZh: d.text,
        textEn: d.text,
        chars: d.chars
      });
      showToast(d.kind === 'doc' ? T('toastSavedMd') : T('toastSavedNote'));
    });

    $.spNpPinBtn.addEventListener('click', function () {
      store.setActivePins(store.activePins + 1);
      openPinManually();
      showToast(T('toastPinned'));
    });

    /* Drag Saved .md Card Directly Into AI Chat Composer */
    $.spMdCard.addEventListener('pointerdown', function (e) {
      bringToFront($.spMdCard);
      activeCardDrag = { startX: e.clientX, startY: e.clientY, active: false };
      e.preventDefault();
    });

    $.spAiInput.addEventListener('input', syncAiComposer);
    $.spAiInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); sendManualAi(); }
    });
    $.spAiSendBtn.addEventListener('click', sendManualAi);

    /* Top-Right Authentic Capture Toolbar & Live Text OCR Controls */
    $.spOcrWin.addEventListener('click', function (e) {
      var capTool = e.target.closest('[data-sp-cap-tool]');
      if (capTool) {
        state.capTool = capTool.getAttribute('data-sp-cap-tool');
        $.spOcrWin.querySelectorAll('[data-sp-cap-tool]').forEach(function (b) {
          b.classList.toggle('is-active', b.getAttribute('data-sp-cap-tool') === state.capTool);
        });
        var n = state.capShapes.length;
        if (state.capTool === 'rect') state.capShapes.push({ type: 'rect', x: 38 + n * 18, y: 24 + (n % 2) * 20, w: 138, h: 66 });
        else if (state.capTool === 'ellipse') state.capShapes.push({ type: 'ellipse', cx: 230, cy: 96, rx: 58, ry: 34 });
        else if (state.capTool === 'arrow') state.capShapes.push({ type: 'arrow', x1: 318, y1: 152, x2: 224, y2: 88 });
        renderCapShapes();
        return;
      }

      var capAct = e.target.closest('[data-sp-cap-act]');
      if (capAct) {
        var act = capAct.getAttribute('data-sp-cap-act');
        if (act === 'undo' && state.capShapes.length) {
          state.capShapes.pop();
          renderCapShapes();
        } else if (act === 'ocr') {
          state.ocrMode = 'ocr';
          state.ocrSelected = { b1: true, b2: true, b3: false };
          state.ocrPopOpen = false;
          renderOcrUi();
        } else if (act === 'pin') {
          store.setActivePins(store.activePins + 1);
          openPinManually();
          showToast(T('toastPinned'));
        } else if (act === 'save' || act === 'done') {
          store.addItem({ id: 'sp-cap-' + Date.now(), kind: 'image', src: 'assets/thumb-arch.webp', titleZh: 'rfc-capture-' + (store.items.length + 1) + '.png', titleEn: 'rfc-capture-' + (store.items.length + 1) + '.png' });
          showToast(T('toastCaptured'));
        } else if (act === 'cancel') {
          state.capShapes = [];
          renderCapShapes();
        }
        return;
      }

      var blk = e.target.closest('[data-sp-ocr-block]');
      if (blk && state.ocrMode === 'ocr') {
        var bid = blk.getAttribute('data-sp-ocr-block');
        state.ocrSelected[bid] = !state.ocrSelected[bid];
        if (!OCR_BLOCKS.some(function (b) { return state.ocrSelected[b.id]; })) state.ocrPopOpen = false;
        renderOcrUi();
      }
    });

    function getSelectedOcrText() {
      return getSelectedOcrBlocks().map(function (b) {
        return state.ocrOverrides[b.id] || (state.ocrTranslated ? b[state.ocrTgtLang] || b.zh : b.en);
      }).join('\n\n');
    }

    $.spOcrCopyBtn.addEventListener('click', function () {
      if (navigator.clipboard) navigator.clipboard.writeText(getSelectedOcrText()).catch(function () {});
      $.spOcrCopyBtn.textContent = T('ocrCopied');
      setTimeout(function () { $.spOcrCopyBtn.textContent = T('ocrCopy'); }, 1200);
    });

    $.spOcrTransBtn.addEventListener('click', function () {
      state.ocrPopOpen = true;
      $.spPopEditor.value = getSelectedOcrBlocks().map(function (b) { return b[state.ocrTgtLang] || b.zh; }).join('\n\n');
      renderOcrUi();
    });

    $.spOcrSaveBtn.addEventListener('click', function () {
      var text = getSelectedOcrText();
      store.addItem({ id: 'sp-ocr-' + Date.now(), kind: text.length >= 350 ? 'doc' : 'note', titleZh: 'OCR 识文摘录', titleEn: 'OCR Extract', textZh: text, textEn: text, chars: text.length });
      $.spOcrSaveBtn.textContent = T('ocrSaved');
      showToast(T('toastSavedNote'));
      setTimeout(function () { $.spOcrSaveBtn.textContent = T('ocrSaveNote'); }, 1200);
    });

    $.spOcrBarCopyBtn.addEventListener('click', function () {
      var all = OCR_BLOCKS.map(function (b) { return state.ocrOverrides[b.id] || (state.ocrTranslated ? b.zh : b.en); }).join('\n\n');
      if (navigator.clipboard) navigator.clipboard.writeText(all).catch(function () {});
      $.spOcrBarCopyBtn.textContent = T('ocrCopied');
      setTimeout(function () { $.spOcrBarCopyBtn.textContent = T('ocrBarCopy'); }, 1200);
    });

    $.spOcrBarToggleBtn.addEventListener('click', function () {
      state.ocrPopOpen = false;
      state.ocrOverrides = {};
      state.ocrTranslated = !state.ocrTranslated;
      renderOcrUi();
    });

    $.spOcrBarExitBtn.addEventListener('click', function () {
      state.ocrMode = 'capture';
      state.ocrPopOpen = false;
      state.ocrTranslated = false;
      state.ocrOverrides = {};
      renderOcrUi();
    });

    /* Draggable Translation Popover */
    $.spPopDrag.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button')) return;
      activePopDrag = { startX: e.clientX, startY: e.clientY, origX: state.ocrPopPos.x, origY: state.ocrPopPos.y };
      e.preventDefault();
    });

    function cycleLang(cur, other) {
      var i = OCR_LANGS.findIndex(function (l) { return l.code === cur; });
      for (var step = 1; step <= OCR_LANGS.length; step++) {
        var c = OCR_LANGS[(i + step) % OCR_LANGS.length].code;
        if (c !== other) return c;
      }
      return cur;
    }

    $.spPopSrcBtn.addEventListener('click', function () {
      state.ocrSrcLang = cycleLang(state.ocrSrcLang, state.ocrTgtLang);
      $.spPopEditor.value = getSelectedOcrBlocks().map(function (b) { return b[state.ocrTgtLang] || b.zh; }).join('\n\n');
      renderOcrUi();
    });
    $.spPopTgtBtn.addEventListener('click', function () {
      state.ocrTgtLang = cycleLang(state.ocrTgtLang, state.ocrSrcLang);
      $.spPopEditor.value = getSelectedOcrBlocks().map(function (b) { return b[state.ocrTgtLang] || b.zh; }).join('\n\n');
      renderOcrUi();
    });
    $.spPopSwapBtn.addEventListener('click', function () {
      var tmp = state.ocrSrcLang; state.ocrSrcLang = state.ocrTgtLang; state.ocrTgtLang = tmp;
      $.spPopEditor.value = getSelectedOcrBlocks().map(function (b) { return b[state.ocrTgtLang] || b.zh; }).join('\n\n');
      renderOcrUi();
    });
    $.spPopCloseBtn.addEventListener('click', function () { state.ocrPopOpen = false; renderOcrUi(); });
    $.spPopCopyBtn.addEventListener('click', function () {
      if (navigator.clipboard) navigator.clipboard.writeText($.spPopEditor.value).catch(function () {});
      $.spPopCopyBtn.textContent = T('ocrPopCopy') + ' ✓';
      setTimeout(function () { $.spPopCopyBtn.textContent = T('ocrPopCopy'); }, 1200);
    });
    $.spPopOverlayBtn.addEventListener('click', function () {
      var blocks = getSelectedOcrBlocks();
      var parts = $.spPopEditor.value.split(/\n{2,}/);
      blocks.forEach(function (b, idx) {
        state.ocrOverrides[b.id] = parts[idx] || (idx === 0 ? $.spPopEditor.value : b[state.ocrTgtLang] || b.zh);
      });
      state.ocrPopOpen = false;
      renderOcrUi();
    });
    $.spPopToNoteBtn.addEventListener('click', function () {
      var text = $.spPopEditor.value.trim();
      if (!text) return;
      store.addItem({ id: 'sp-tr-' + Date.now(), kind: text.length >= 350 ? 'doc' : 'note', titleZh: 'OCR 译文摘录', titleEn: 'OCR Translation', textZh: text, textEn: text, chars: text.length });
      $.spPopToNoteBtn.textContent = T('ocrSaved');
      showToast(T('toastSavedNote'));
      setTimeout(function () { $.spPopToNoteBtn.textContent = T('ocrPopToNote'); }, 1200);
    });

    /* Browser Actual Right Edge Dock Capsule, Preview Popover & Floating Pin */
    var hidePreviewTimer = null;
    function showEdgePreview() {
      clearTimeout(hidePreviewTimer);
      if (!state.pinOpen) { state.pinHoverPreview = true; syncPinUi(); }
    }
    function scheduleHideEdgePreview() {
      clearTimeout(hidePreviewTimer);
      hidePreviewTimer = setTimeout(function () {
        if (!state.pinOpen) { state.pinHoverPreview = false; syncPinUi(); }
      }, 160);
    }

    $.edgeDockCapsule.addEventListener('pointerenter', showEdgePreview);
    $.edgeDockCapsule.addEventListener('pointerleave', scheduleHideEdgePreview);
    $.edgeDockPreview.addEventListener('pointerenter', showEdgePreview);
    $.edgeDockPreview.addEventListener('pointerleave', scheduleHideEdgePreview);
    $.edgeDockCapsule.addEventListener('click', openPinManually);
    $.edgeDockPreview.addEventListener('click', openPinManually);

    $.floatingPin.addEventListener('pointerdown', function (e) {
      bringToFront($.floatingPin);
      var rect = $.floatingPin.getBoundingClientRect();
      activePinDrag = { offX: e.clientX - rect.left, offY: e.clientY - rect.top };
      e.preventDefault();
    });

    $.floatingPin.addEventListener('wheel', function (e) {
      if (!state.pinOpen) return;
      e.preventDefault();
      if (e.shiftKey) {
        state.pinOpacity = clamp(Math.round((state.pinOpacity + (e.deltaY > 0 ? -0.05 : 0.05)) * 20) / 20, 0.15, 1.0);
      } else {
        state.pinScale = clamp(state.pinScale * (e.deltaY > 0 ? (1 / 1.1) : 1.1), 0.65, 1.55);
      }
      syncPinUi();
    }, { passive: false });

    /* Global Pointer Move & Up */
    window.addEventListener('pointermove', function (e) {
      if (activeWinDrag) {
        var W = spatialEl.clientWidth, H = spatialEl.clientHeight;
        var w = activeWinDrag.el.offsetWidth, h = activeWinDrag.el.offsetHeight;
        var nx = clamp(e.clientX - activeWinDrag.hostLeft - activeWinDrag.offX, 12, W - w - 12);
        var ny = clamp(e.clientY - activeWinDrag.hostTop - activeWinDrag.offY, 58, H - h - 12);
        activeWinDrag.el.style.left = nx.toFixed(0) + 'px';
        activeWinDrag.el.style.top = ny.toFixed(0) + 'px';
        scheduleIdleReset();
      }
      if (activeCardDrag) {
        if (!activeCardDrag.active && Math.hypot(e.clientX - activeCardDrag.startX, e.clientY - activeCardDrag.startY) > 6) {
          activeCardDrag.active = true;
          $.spMdCard.classList.add('is-dragging-src');
          var d = state.mdCardData;
          $.spDragGhost.innerHTML = '<div style="font-size:9.5px;color:#b0b0b0;font-family:var(--font-mono);">' + (d.kind === 'doc' ? 'Markdown' : T('noteBadge')) + ' · ' + d.chars + ' ' + T('charsUnit') + '</div><div style="font-size:11px;font-weight:560;">' + esc(d.title) + '</div>';
          $.spDragGhost.style.opacity = '1';
        }
        if (activeCardDrag.active) {
          $.spDragGhost.style.transform = 'translate3d(' + (e.clientX - 88).toFixed(1) + 'px,' + (e.clientY - 22).toFixed(1) + 'px,0)';
          var ar = $.spAiComposer.getBoundingClientRect();
          var over = e.clientX >= ar.left - 18 && e.clientX <= ar.right + 18 && e.clientY >= ar.top - 32 && e.clientY <= ar.bottom + 18;
          $.spAiComposer.classList.toggle('is-drop-hover', over);
          $.spAiDropText.textContent = state.mdCardData.kind === 'doc' ? T('aiDropMd') : T('aiDropText');
          scheduleIdleReset();
        }
      }
      if (activePopDrag) {
        state.ocrPopPos.x = clamp(activePopDrag.origX + (e.clientX - activePopDrag.startX), 8, Math.max(8, $.spOcrWin.offsetWidth - 350));
        state.ocrPopPos.y = clamp(activePopDrag.origY + (e.clientY - activePopDrag.startY), 8, Math.max(8, $.spOcrWin.offsetHeight - 140));
        renderOcrUi();
        scheduleIdleReset();
      }
      if (activePinDrag) {
        var pw = 344 * state.pinScale, ph = 180 * state.pinScale;
        state.pinPos.x = clamp(e.clientX - activePinDrag.offX, 12, window.innerWidth - 28);
        state.pinPos.y = clamp(e.clientY - activePinDrag.offY, 56, window.innerHeight - Math.min(ph, 120));
        var nearRight = state.pinPos.x + pw >= window.innerWidth - 44;
        $.edgeDockGlow.classList.toggle('is-shown', nearRight);
        syncPinUi();
        scheduleIdleReset();
      }
    });

    window.addEventListener('pointerup', function (e) {
      var wasDown = isPointerDown;
      isPointerDown = false;
      if (activeWinDrag) {
        activeWinDrag.el.classList.remove('is-dragging');
        activeWinDrag = null;
      }
      if (activeCardDrag) {
        var cd = activeCardDrag;
        activeCardDrag = null;
        $.spMdCard.classList.remove('is-dragging-src');
        $.spDragGhost.style.opacity = '0';
        $.spAiComposer.classList.remove('is-drop-hover');
        if (cd.active) {
          var ar = $.spAiComposer.getBoundingClientRect();
          if (e.clientX >= ar.left - 18 && e.clientX <= ar.right + 18 && e.clientY >= ar.top - 32 && e.clientY <= ar.bottom + 18) {
            var d = state.mdCardData;
            if (d.kind === 'doc') {
              state.aiAttachment = { label: d.title + ' · ' + d.chars + ' ' + T('charsUnit') };
            } else {
              $.spAiInput.value = d.text;
              $.spAiInput.focus();
            }
            syncAiComposer();
          }
        }
      }
      if (activePopDrag) activePopDrag = null;
      if (activePinDrag) {
        activePinDrag = null;
        $.edgeDockGlow.classList.remove('is-shown');
        if (state.pinPos.x + 344 * state.pinScale >= window.innerWidth - 44) {
          dockPinManually();
        }
      }
      if (wasDown && state.manual) scheduleIdleReset();
    });

    window.addEventListener('pointercancel', function () {
      isPointerDown = false;
      activeWinDrag = activeCardDrag = activePinDrag = activePopDrag = null;
      if (state.manual) scheduleIdleReset();
    });

    window.addEventListener('resize', function () {
      if (!activeWinDrag) applyDefaultLayout(false);
    });
  }

  function tick(ts) {
    if (!state.visible) { rafId = null; return; }
    if (lastTs === null) lastTs = ts;
    var dt = Math.min(0.35, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;
    if (!state.manual) {
      directorTime = (directorTime + dt) % LOOP_DURATION;
      renderDirector(directorTime);
    }
    rafId = requestAnimationFrame(tick);
  }

  function ensureRunning() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      renderDirector(6.2);
      return;
    }
    if (state.visible && rafId === null) { lastTs = null; rafId = requestAnimationFrame(tick); }
  }

  function mount(lang) {
    spatialEl = document.getElementById('spatialDesktop');
    winHost = document.getElementById('spatialWindows');
    pinHost = document.getElementById('edgePinLayer');
    if (!spatialEl || !winHost || !pinHost) return;
    state.lang = lang === 'en' ? 'en' : 'zh';
    buildDom();
    renderCapShapes();
    applyDefaultLayout(false);
    syncLabels();
    bindEvents();
    new IntersectionObserver(function (entries) {
      state.visible = entries[0].isIntersecting;
      if (state.visible) ensureRunning();
    }, { threshold: 0.05 }).observe(spatialEl);
    ensureRunning();
  }

  function setLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'zh';
    if (winHost) syncLabels();
  }

  window.SlenvaSpatial = {
    mount: mount,
    setLanguage: setLanguage,
    openPin: openPinManually,
    dockPin: dockPinManually
  };
})();
