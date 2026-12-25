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
      npTranslateTip: '翻译', npSaveTip: '保存并发送至 AI 窗', npPinTip: '置顶为图钉',
      mdBadge: 'Markdown', noteBadge: '便签',
      aiHeader: 'AI 对话窗', aiMeta: 'OLE 拖放就绪',
      aiWelcome: '便签越过 350 字保存，自动以 .md 附件落入对话窗。',
      aiDropMd: '松开挂载 Markdown 附件 (.md)', aiDropText: '松开直贴纯文本',
      aiPlaceholder: '输入消息，或保存上方长便签挂载 .md...',
      aiDemoPrompt: '按这份规范给出带抖动的重试实现',
      aiDemoIntroPrefix: '已读取 api-retry-spec.md（', aiDemoIntroSuffix: ' 字）：',
      aiManualReply: '已收到上下文，生成带 AbortSignal 的实现：',
      ocrHead: 'optics-poster-04.png', ocrMeta: 'PP-OCRv5',
      ocrCopy: '复制', ocrCopied: '已复制', ocrTranslate: '翻译', ocrSaveNote: '存为便签', ocrSaved: '已存便签',
      ocrBarCopy: '复制', ocrBarTranslate: '翻译', ocrBarOriginal: '原文',
      ocrPopCopy: '复制译文', ocrPopOverlay: '贴面覆盖', ocrPopToNote: '存为便签',
      capRect: '矩形', capEllipse: '椭圆', capArrow: '箭头', capUndo: '撤销', capSave: '保存', capPin: '钉住', capOcr: '识文', capCancel: '取消', capDone: '完成',
      popTitle: 'pavilion-sunlight.png',
      toastSavedMd: '已生成 .md 附件并同步至工作台', toastSavedNote: '已保存便签并同步至工作台',
      toastPinned: '已置顶为桌面图钉', toastTranslated: '已切换中英译文',
      toastCaptured: '截图已落入下方工作台画廊', toastDocked: '已磁吸收纳至右缘'
    },
    en: {
      npTitle: 'api-retry-spec.md', npTime: '2026-12-24 14:20', charsUnit: 'chars',
      npTranslateTip: 'Translate', npSaveTip: 'Save & route to AI chat', npPinTip: 'Pin to desktop',
      mdBadge: 'Markdown', noteBadge: 'Note',
      aiHeader: 'AI Chat', aiMeta: 'OLE Drop Ready',
      aiWelcome: 'Notes over 350 chars attach cleanly as .md files.',
      aiDropMd: 'Release to attach Markdown (.md)', aiDropText: 'Release to insert plain text',
      aiPlaceholder: 'Ask anything, or save the note above...',
      aiDemoPrompt: 'Implement jittered exponential backoff from this spec',
      aiDemoIntroPrefix: 'Loaded api-retry-spec.md (', aiDemoIntroSuffix: ' chars):',
      aiManualReply: 'Context attached. AbortSignal-aware retry helper:',
      ocrHead: 'optics-poster-04.png', ocrMeta: 'PP-OCRv5',
      ocrCopy: 'Copy', ocrCopied: 'Copied', ocrTranslate: 'Translate', ocrSaveNote: 'Save Note', ocrSaved: 'Saved',
      ocrBarCopy: 'Copy', ocrBarTranslate: 'Translate', ocrBarOriginal: 'Original',
      ocrPopCopy: 'Copy', ocrPopOverlay: 'Overlay', ocrPopToNote: 'Save Note',
      capRect: 'Rectangle', capEllipse: 'Ellipse', capArrow: 'Arrow', capUndo: 'Undo', capSave: 'Save', capPin: 'Pin', capOcr: 'Live Text', capCancel: 'Cancel', capDone: 'Done',
      popTitle: 'pavilion-sunlight.png',
      toastSavedMd: 'Attached .md & synced to workbench', toastSavedNote: 'Saved note & synced to workbench',
      toastPinned: 'Pinned to desktop', toastTranslated: 'Toggled translation',
      toastCaptured: 'Saved capture to workbench', toastDocked: 'Docked to right edge'
    }
  };

  /* Authentic >=350-char specs so live .length matches displayed char counts 1:1 */
  var NP_BASE = {
    zh: '# API 指数退避重试规范（网关核心链路）\n\n## 1. 退避算法与抖动窗口\n- 初始延迟设定为 200ms，失败后按 2 的幂次逐次翻倍：200ms → 400ms → 800ms，单次请求上限 3 次重试。\n- 每次等待叠加随机全抖动（Full Jitter ≤ 15%），打散上游故障恢复瞬间的同步重试风暴，避免热点接口雪崩。\n\n## 2. 限流响应与熔断保护\n- 捕获 HTTP 429 Too Many Requests 与 503 Service Unavailable 时，优先解析服务端返回的 Retry-After 秒数。\n- 连续 5 次触发上游超时后自动开启半开熔断窗口，输出分片延迟指标并快速降级返回缓存快照。',
    en: '# API Backoff & Retry Spec\n\n## 1. Backoff & Full Jitter\n- Start at 200ms and double per retry: 200ms -> 400ms -> 800ms, capped at 3 attempts.\n- Apply <= 15% jitter per wait to prevent retry storms during recovery.\n\n## 2. Rate Limits\n- Honor server Retry-After headers on HTTP 429 / 503 before scheduling.'
  };

  var NP_EXTRA = {
    zh: '\n- 全链路透传 AbortSignal，客户端主动取消或页面关闭时立即中止挂起重试并释放底层连接。',
    en: '\n- Forward AbortSignal across every attempt so canceled requests close sockets immediately.'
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

  /* Luminous Editorial Poster Copy (Stays Crisp Over Warm Alabaster Lens Studio Poster) */
  var OCR_BLOCKS = [
    {
      id: 'b1', kicker: 'EXHIBITION · NO. 04',
      en: 'Precision Optics & Daylight Form',
      zh: '精密光学与日光形态',
      ja: '精密光学と自然光の造形'
    },
    {
      id: 'b2', kicker: 'CURATORIAL NOTE',
      en: 'Select any paragraph directly on the poster and translate in place without altering the image.',
      zh: '直接在海报画面上划选任意段落并原位贴面翻译，画面本身纹丝不动。',
      ja: 'ポスター上の段落をそのまま選択し、画像を崩さずその場で翻訳できます。'
    },
    {
      id: 'b3', kicker: 'ZURICH · 2026',
      en: 'Offline PP-OCRv5 · Zero cloud uploads.',
      zh: '离线 PP-OCRv5 · 原图绝不离机。',
      ja: 'オフライン PP-OCRv5 · 画像は端末内で完結。'
    }
  ];

  /* =========================================================================
     SHARED LIVE STORE (7 High-Aesthetic Luminous Visuals + 5 Restrained Notes/MD)
     ========================================================================= */
  function createInitialItems() {
    return [
      { id: 'vis-pavilion', kind: 'image', src: 'assets/vis-pin-hero.webp', titleZh: 'pavilion-sunlight.png', titleEn: 'pavilion-sunlight.png' },
      { id: 'api-spec', kind: 'doc', titleZh: 'api-retry-spec.md', titleEn: 'api-retry-spec.md', textZh: '# API 指数退避重试规范\n- 初始延迟 200ms，失败后按 2 的幂次逐次翻倍，单次请求上限 3 次重试。\n- 每次等待叠加随机全抖动（Full Jitter ≤ 15%），打散上游故障恢复瞬间的同步重试风暴，避免热点接口雪崩。\n- 捕获 HTTP 429 与 503 时优先解析 Retry-After 秒数，连续 5 次超时后开启半开熔断并返回缓存快照。\n- 全链路透传 AbortSignal，客户端取消时立即中止挂起重试并释放底层连接。\n- 重试仅适用于幂等请求，非幂等写操作必须携带幂等键并在服务端去重后才允许自动重试。每次尝试记录延迟、状态码与抖动值，汇入链路追踪以便复盘雪崩成因；熔断开启期间快速失败并返回降级文案，半开探测成功后逐步放量恢复，避免恢复瞬间再次冲垮上游。', textEn: '# API Backoff and Retry Spec\n- Start at 200ms and double the delay after each failure, capped at three attempts per request.\n- Add full jitter of up to fifteen percent to every wait, spreading synchronized retry storms when an upstream recovers and preventing hot endpoints from collapsing.\n- Honor Retry-After on HTTP 429 and 503, open a half-open circuit after five timeouts, and forward AbortSignal so canceled requests close sockets immediately.', chars: 368 },
      { id: 'vis-industrial', kind: 'image', src: 'assets/vis-industrial.webp', titleZh: 'field-recorder.png', titleEn: 'field-recorder.png' },
      { id: 'vis-poster', kind: 'image', src: 'assets/vis-ocr-poster.webp', titleZh: 'optics-poster-04.png', titleEn: 'optics-poster-04.png' },
      { id: 'short-prompt', kind: 'note', titleZh: '精简 Prompt 片段', titleEn: 'Quick Prompt', textZh: '把重试函数改成支持 AbortSignal，遇到 429 优先按 Retry-After 等待。', textEn: 'Refactor retry helper for AbortSignal and honor HTTP 429 Retry-After.', chars: 82 },
      { id: 'vis-scifi', kind: 'image', src: 'assets/vis-scifi.webp', titleZh: 'alpine-observatory.png', titleEn: 'alpine-observatory.png' },
      { id: 'vis-optics', kind: 'image', src: 'assets/vis-optics.webp', titleZh: 'prism-dispersion.png', titleEn: 'prism-dispersion.png' },
      { id: 'gateway-doc', kind: 'doc', titleZh: 'stream-protocol.md', titleEn: 'stream-protocol.md', textZh: 'SSE 流式响应分片规范：\n按 UTF-8 行缓冲解析 data: 前缀，事件以空行分隔，心跳注释行直接丢弃。断线后携带 Last-Event-ID 续传，服务端按序号补发缺失事件，客户端去重后按序交付。单帧上限 64KB，超限截断并记录告警；解析失败的帧进入隔离队列，不阻塞后续事件。连接空闲 30 秒发送心跳，连续两次无响应判定半开并主动重连，重连退避与网关重试规范保持一致。事件序号单调递增且与业务主键绑定，客户端落盘保存最后确认序号，页面刷新后从断点继续。服务端保留最近一小时事件日志供补发，超出窗口则下发全量快照并标记重置。帧内禁止裸换行，JSON 载荷统一单行编码，压缩仅在长连接协商成功后启用，协商失败自动回退明文分片。所有分片行为以契约测试锁定，协议变更必须同步更新客户端解析器与服务端编码器，灰度期间双版本并行并以事件序号校验完整性。', textEn: 'SSE stream framing spec:\nParse data lines with a UTF-8 line buffer, split events on blank lines, and drop heartbeat comments. On reconnect, send Last-Event-ID so the server replays missing events in order while the client deduplicates them. Cap each frame at 64KB, quarantine malformed frames without blocking the stream, heartbeat every thirty seconds, and treat two missed beats as a half-open connection that must reconnect with the same backoff policy as the gateway.', chars: 628 },
      { id: 'vis-botanical', kind: 'image', src: 'assets/vis-botanical.webp', titleZh: 'morning-still-life.png', titleEn: 'morning-still-life.png' },
      { id: 'checklist-note', kind: 'note', titleZh: '设计走查清单', titleEn: 'Design Checklist', textZh: '- 核对 1px 顶边微高光与投影层次\n- 验证 350 字自动分流 .md', textEn: '- Verify 1px top specular rim & depth\n- Confirm 350-char .md auto-routing', chars: 64 },
      { id: 'vis-bauhaus', kind: 'image', src: 'assets/vis-bauhaus.webp', titleZh: 'bauhaus-grid.png', titleEn: 'bauhaus-grid.png' },
      { id: 'tokens-doc', kind: 'doc', titleZh: 'cache-policy.md', titleEn: 'cache-policy.md', textZh: '二级缓存策略：\n本地 L1 TTL 15s 兜底热点读，分布式 L2 承接跨实例共享。写库后异步广播版本号，各节点收到后失效对应键，避免旧值回填击穿。缓存击穿时单飞合并回源请求，其余请求等待同一结果；雪崩防护靠 TTL 随机抖动与分批预热。命中率低于 92% 触发告警并输出分片追踪快照，P99 延迟目标控制在 120ms 以内，降级时优先返回稍旧但完整的缓存值。键名统一带业务域与版本号前缀，禁止跨域复用；大对象只进 L2 并设置体积上限，热点键提前续期避免集中过期。失效广播丢失时靠版本号比对兜底，读路径发现版本落后立即回源刷新。预热任务按访问热度排序分批执行，失败自动跳过不阻塞启动，全部策略变更需经压测验证命中率与回源峰值后才允许上线。缓存层不承载强一致业务，余额与库存类数据只读穿透并以数据库为准，任何降级返回都必须在响应头标记数据年龄供调用方决策。', textEn: 'Two-level cache policy:\nLocal L1 with a fifteen-second TTL absorbs hot reads while distributed L2 shares state across instances. After each write, broadcast a version tick so every node invalidates the key and stale values cannot refill. Collapse stampedes with single-flight origin requests, spread TTLs with jitter, warm shards in batches, alert when hit rate drops below ninety-two percent, and prefer a slightly stale complete value over an error during degradation.', chars: 512 }
    ];
  }

  function createInitialWorkspaces() {
    return [
      {
        id: 'ws-visual', nameZh: '视觉与海报评审', nameEn: 'Editorial & Visual Review',
        pinCount: 3, docCount: 1, noteCount: 1, active: false, timeZh: '今天 14:20', timeEn: 'Today 14:20',
        tiles: [
          { kind: 'image', src: 'assets/vis-pin-hero.webp' },
          { kind: 'image', src: 'assets/vis-industrial.webp' },
          { kind: 'doc', titleZh: 'api-retry-spec.md', titleEn: 'api-retry-spec.md', excerptZh: '200ms 指数退避 + 15% 抖动', excerptEn: '200ms backoff + 15% jitter' }
        ]
      },
      {
        id: 'ws-optics', nameZh: '光学与色板参考', nameEn: 'Optics & Palette Study',
        pinCount: 2, docCount: 0, noteCount: 1, active: false, timeZh: '昨天 19:05', timeEn: 'Yesterday 19:05',
        tiles: [
          { kind: 'image', src: 'assets/vis-optics.webp' },
          { kind: 'image', src: 'assets/vis-bauhaus.webp' }
        ]
      }
    ];
  }

  var listeners = [];
  var store = {
    items: createInitialItems(),
    workspaces: createInitialWorkspaces(),
    activePins: 2,
    ocrBlocks: OCR_BLOCKS,
    ocrLangs: OCR_LANGS,
    npBase: NP_BASE,
    npExtra: NP_EXTRA,
    aiCode: AI_CODE,
    subscribe: function (fn) { listeners.push(fn); },
    notify: function (highlightFirst) { listeners.forEach(function (fn) { fn(Boolean(highlightFirst)); }); },
    addItem: function (item) { store.items.unshift(item); store.notify(true); },
    removeItem: function (id) { store.items = store.items.filter(function (x) { return x.id !== id; }); store.notify(false); },
    setActivePins: function (n) { store.activePins = Math.max(0, n); store.notify(false); }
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
    aiAttachment: null,
    ocrMode: 'capture',
    ocrSelected: { b1: true, b2: true, b3: false },
    ocrTranslated: false,
    ocrPopOpen: false,
    ocrSrcLang: 'en',
    ocrTgtLang: 'zh',
    ocrPopPos: { x: 36, y: 108 },
    ocrOverrides: {},
    capTool: 'rect',
    capShapes: [{ type: 'rect', x: 158, y: 34, w: 196, h: 96 }],
    /* Bottom-Right Luminous Desktop Pin is DEFAULT OPEN on load! */
    pinOpen: true,
    pinHoverPreview: false,
    pinPos: { x: 1020, y: 612 },
    pinScale: 1.0,
    pinOpacity: 1.0
  };

  var spatialEl, winHost, pinHost, $;
  var rafId = null, lastTs = null, directorTime = 0;
  var idleTimer = null, toastTimer = null, aiStreamTimer = null;
  var activeWinDrag = null, activePinDrag = null, activePopDrag = null;
  var isPointerDown = false, isHoveringEdge = false, lastAiHtml = '', lastOcrBeat = '';

  function isDesktop() { return window.innerWidth >= 900; }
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
    return Boolean(isPointerDown || activeWinDrag || activePinDrag || activePopDrag);
  }

  function bringToFront(el) {
    state.topZ += 1;
    el.style.zIndex = String(state.topZ);
    [$.spNotepad, $.spAiWin, $.spOcrWin].forEach(function (w) {
      w.classList.toggle('is-front', w === el);
    });
  }

  /* Centripetal 4-Quadrant Layout (Pulls Inward Around Hero, Eliminates Corner-Wall Scatter, Zero Hero Overlap) */
  function computeDefaultLayout() {
    var W = spatialEl.clientWidth || window.innerWidth;
    var H = spatialEl.clientHeight || window.innerHeight;
    var stageW = Math.min(W - 76, 1460);
    var stageLeft = Math.round((W - stageW) / 2);
    var stageRight = Math.round((W + stageW) / 2) - 16;

    var heroHalfW = 236;
    var heroLeft = Math.round(W / 2 - heroHalfW);
    var heroRight = Math.round(W / 2 + heroHalfW);

    var leftAvail = heroLeft - stageLeft - 36;
    var npW = clamp(leftAvail - 12, 264, 404);
    var aiW = clamp(leftAvail, 264, 412);
    var leftAnchor = Math.max(stageLeft, heroLeft - aiW - clamp(Math.round(W * 0.036), 34, 68));

    var rightAvail = stageRight - heroRight - 36;
    var ocrW = clamp(rightAvail, 280, 468);
    var rightAnchor = Math.min(stageRight - ocrW, heroRight + clamp(Math.round(W * 0.036), 34, 68));

    var topPad = clamp(Math.round(H * 0.086), 72, 106);
    var botPad = clamp(Math.round(H * 0.052), 34, 66);

    var npH = clamp(Math.round(H * 0.305), 258, 304);
    var aiH = clamp(Math.round(H * 0.315), 266, 316);
    var ocrH = clamp(Math.round(H * 0.335), 282, 334);

    var pinW = clamp(Math.round(ocrW * 0.84), 240, 368);
    var pinH = Math.round(pinW * 0.625);
    var pinX = Math.min(W - 46 - pinW, rightAnchor + Math.round((ocrW - pinW) * 0.45));
    var pinY = H - clamp(Math.round(H * 0.072), 46, 86) - pinH;

    return {
      notepad: { x: leftAnchor + 14, y: topPad + 4, w: npW, h: npH },
      ai: { x: leftAnchor, y: H - botPad - aiH, w: aiW, h: aiH },
      ocr: { x: rightAnchor, y: topPad, w: ocrW, h: ocrH },
      pin: { x: pinX, y: pinY, w: pinW, h: pinH }
    };
  }

  function applyDefaultLayout(animated) {
    if (!isDesktop()) return;
    var L = computeDefaultLayout();
    var els = [$.spNotepad, $.spAiWin, $.spOcrWin, $.floatingPin];
    if (animated) els.forEach(function (el) { el.classList.add('is-resetting'); });

    $.spNotepad.style.left = L.notepad.x + 'px';
    $.spNotepad.style.top = L.notepad.y + 'px';
    $.spNotepad.style.width = L.notepad.w + 'px';
    $.spNotepad.style.height = L.notepad.h + 'px';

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
    $.floatingPin.style.width = L.pin.w + 'px';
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
      /* TOP-LEFT: PURE AUTHENTIC 4-ROW DARK NOTEPAD (NO ORPHAN CARD) */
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
        '<div class="sp-md-threshold" id="spMdThreshold">≥350 → .md</div>' +
        '<div class="sp-np-status"><span id="spNpTime"></span><span id="spNpChars"></span></div>' +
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

      /* TOP-RIGHT: LUMINOUS EDITORIAL POSTER CAPTURE -> LIVE TEXT -> TRANSLATE */
      '<div class="sp-win sp-ocr-win is-capturing is-front" id="spOcrWin">' +
        '<div class="sp-ocr-head sp-drag-handle" data-win-drag="spOcrWin">' +
          '<span id="spOcrHead"></span><span id="spOcrMeta"></span>' +
        '</div>' +
        '<div class="sp-ocr-stage" id="spOcrStage">' +
          '<img class="sp-ocr-poster-img" src="assets/vis-ocr-poster.webp" alt="" draggable="false">' +
          '<div class="sp-ocr-poster-scrim"></div>' +
          '<div class="sp-ocr-blocks" id="spOcrBlocks"></div>' +
          '<div class="sp-scanline" id="spScanline"></div><div class="sp-cap-cursor" id="spCapCursor"></div>' +

          '<div class="sp-cap-overlay" id="spCapOverlay">' +
            '<div class="sp-cap-rect">' +
              '<span class="sp-cap-dim">428 × 214 px</span>' +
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

          '<div class="sp-ocr-pill" id="spOcrPill">' +
            '<button type="button" class="sp-pill-btn" id="spOcrCopyBtn"></button>' +
            '<button type="button" class="sp-pill-btn is-primary" id="spOcrTransBtn"></button>' +
            '<button type="button" class="sp-pill-btn" id="spOcrSaveBtn"></button>' +
          '</div>' +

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

          '<div class="sp-ocr-bottom">' +
            '<button type="button" class="sp-pill-btn is-primary" id="spOcrBarCopyBtn"></button>' +
            '<button type="button" class="sp-pill-btn" id="spOcrBarToggleBtn"></button>' +
            '<button type="button" class="sp-pill-btn" id="spOcrBarExitBtn">✕</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    /* BROWSER ACTUAL RIGHT EDGE DOCK + DEFAULT-VISIBLE BOTTOM-RIGHT LUMINOUS PIN */
    pinHost.innerHTML =
      '<div class="edge-dock-glow" id="edgeDockGlow"></div>' +
      '<div class="edge-dock-capsule" id="edgeDockCapsule" role="button" tabindex="0" aria-label="Desktop Pin">' +
        '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>' +
        '<div class="edge-dock-stripe"></div>' +
      '</div>' +
      '<div class="edge-dock-preview" id="edgeDockPreview">' +
        '<div class="edge-preview-thumb"><img src="assets/vis-pin-hero.webp" alt="" draggable="false"></div>' +
        '<div class="edge-preview-foot"><span class="edge-preview-title" id="edgePreviewTitle"></span><span class="edge-preview-dim">922 × 680</span></div>' +
      '</div>' +
      '<div class="floating-pin is-open" id="floatingPin">' +
        '<img class="floating-pin-img" src="assets/vis-pin-hero.webp" alt="" draggable="false"><div class="sp-pin-hint" id="spPinHint"></div>' +
      '</div>' +
      '<div class="sp-drag-ghost" id="spDragGhost"></div>' +
      '<div class="sp-toast" id="spToast"></div>';

    var ids = [
      'spNotepad', 'spNpTitle', 'spNpTransBtn', 'spNpSaveBtn', 'spNpPinBtn', 'spNpEditor', 'spNpTime', 'spNpChars',
      'spAiWin', 'spAiHeader', 'spAiMeta', 'spAiThread', 'spAiComposer', 'spAiDropText', 'spAiChip', 'spAiChipText', 'spAiInput', 'spAiSendBtn',
      'spOcrWin', 'spOcrHead', 'spOcrMeta', 'spOcrStage', 'spOcrBlocks', 'spCapOverlay', 'spCapSvg', 'spCapOcrBtn',
      'spOcrPill', 'spOcrCopyBtn', 'spOcrTransBtn', 'spOcrSaveBtn',
      'spOcrPopover', 'spPopDrag', 'spPopSrcBtn', 'spPopSwapBtn', 'spPopTgtBtn', 'spPopCloseBtn', 'spPopEditor', 'spPopCopyBtn', 'spPopOverlayBtn', 'spPopToNoteBtn',
      'spOcrBarCopyBtn', 'spOcrBarToggleBtn', 'spOcrBarExitBtn',
      'edgeDockGlow', 'edgeDockCapsule', 'edgeDockPreview', 'edgePreviewTitle', 'floatingPin',
      'spDragGhost', 'spToast', 'spScanline', 'spCapCursor', 'spPinHint', 'spMdThreshold'
    ];
    $ = {};
    ids.forEach(function (id) { $[id] = document.getElementById(id); });
  }

  function renderCapShapes() {
    $.spCapSvg.innerHTML = state.capShapes.map(function (s) {
      if (s.type === 'rect') return '<rect x="' + s.x + '" y="' + s.y + '" width="' + s.w + '" height="' + s.h + '" rx="4" fill="rgba(248,113,113,0.06)" stroke="#ef4444" stroke-width="2.2"/>';
      if (s.type === 'ellipse') return '<ellipse cx="' + s.cx + '" cy="' + s.cy + '" rx="' + s.rx + '" ry="' + s.ry + '" fill="rgba(248,113,113,0.06)" stroke="#ef4444" stroke-width="2.2"/>';
      if (s.type === 'arrow') return '<line x1="' + s.x1 + '" y1="' + s.y1 + '" x2="' + s.x2 + '" y2="' + s.y2 + '" stroke="#ef4444" stroke-width="2.3" stroke-linecap="round"/><polygon points="' + s.x2 + ',' + s.y2 + ' ' + (s.x2 + 11) + ',' + (s.y2 + 3) + ' ' + (s.x2 + 5) + ',' + (s.y2 + 11) + '" fill="#ef4444"/>';
      return '';
    }).join('');
  }

  function syncNotepadChars() {
    $.spNpChars.textContent = $.spNpEditor.value.trim().length + ' ' + T('charsUnit');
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
    var showPin = state.pinOpen && (state.visible || state.manual);
    $.floatingPin.classList.toggle('is-open', showPin);
    $.floatingPin.style.opacity = showPin ? String(state.pinOpacity.toFixed(3)) : '0';
    $.floatingPin.style.left = state.pinPos.x.toFixed(1) + 'px';
    $.floatingPin.style.top = state.pinPos.y.toFixed(1) + 'px';
    $.floatingPin.style.transform = 'scale(' + state.pinScale.toFixed(3) + ')';
    $.edgeDockPreview.classList.toggle('is-open', isHoveringEdge || state.pinHoverPreview);
  }

  function syncLabels() {
    var map = {
      spNpTime: 'npTime', spAiHeader: 'aiHeader', spAiMeta: 'aiMeta',
      spOcrHead: 'ocrHead', spOcrMeta: 'ocrMeta',
      spOcrCopyBtn: 'ocrCopy', spOcrTransBtn: 'ocrTranslate', spOcrSaveBtn: 'ocrSaveNote',
      spPopCopyBtn: 'ocrPopCopy', spPopOverlayBtn: 'ocrPopOverlay', spPopToNoteBtn: 'ocrPopToNote',
      spOcrBarCopyBtn: 'ocrBarCopy', edgePreviewTitle: 'popTitle'
    };
    for (var id in map) $[id].textContent = T(map[id]);
    winHost.querySelectorAll('[data-tip-key]').forEach(function (b) { b.title = T(b.getAttribute('data-tip-key')); });
    $.spAiInput.placeholder = T('aiPlaceholder');
    if (!state.manual) {
      $.spNpTitle.value = T('npTitle');
      $.spNpEditor.value = NP_BASE[state.lang] + NP_EXTRA[state.lang];
    }
    syncNotepadChars();
    renderOcrUi();
    if (!state.manual) renderAiWelcome();
    syncPinUi();
  }

  /* =========================================================================
     15-SECOND SILENT AUTO-RESET & DIRECTOR RESUME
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
    state.ocrPopPos = { x: 36, y: 108 };
    state.pinOpen = true;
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
    syncNotepadChars();
    syncAiComposer();
    renderAiWelcome();
    renderOcrUi();
    syncPinUi();
    directorTime = 0;
    lastTs = null;
    lastOcrBeat = '';
  }

  /* =========================================================================
     RESTRAINED REAL-APP AUTO-DIRECTOR (24s LOOP, BALANCED 4-QUADRANT)
     ========================================================================= */
  function syncEdgeLayerDomain() {
    var layer = document.getElementById('edgePinLayer');
    if (!layer) return;
    layer.classList.toggle('is-beyond-hero', window.scrollY > window.innerHeight * 0.72);
  }
  window.addEventListener('scroll', syncEdgeLayerDomain, { passive: true });

  function renderDirector(t) {
    if (!isDesktop()) return;
    var L = computeDefaultLayout();

    /* 0.0s - 7.4s: LEFT FLANK (Notepad saves >=350 chars -> transient .md card glides straight into AI Chat -> streams code) */
    var typeP = seg(t, 0.25, 1.85);
    var fullExtra = NP_EXTRA[state.lang];
    var typedText = NP_BASE[state.lang] + fullExtra.slice(0, Math.floor(typeP * fullExtra.length));
    var fullLen = (NP_BASE[state.lang] + fullExtra).trim().length;
    $.spNpEditor.value = typedText;
    $.spNpChars.textContent = typedText.trim().length + ' ' + T('charsUnit');
    if ($.spMdThreshold) $.spMdThreshold.classList.toggle('is-on', typedText.trim().length >= 350 && t < 3.9);
    if ($.spScanline) { var scanP = seg(t, 8.6, 10.4); $.spScanline.style.opacity = (t >= 8.6 && t < 10.6) ? '1' : '0'; $.spScanline.style.top = (12 + scanP * 72) + '%'; }
    if ($.spCapCursor) { var curP = easeOutQuint(seg(t, 7.6, 8.35)); $.spCapCursor.style.opacity = (t >= 7.6 && t < 8.6) ? '1' : '0'; $.spCapCursor.style.left = (8 + curP * 78) + '%'; $.spCapCursor.style.top = (10 + curP * 62) + '%'; }
    if ($.spPinHint) { var hint = t >= 16.0 && t < 17.6 ? '滚轮 · 缩放' : (t >= 17.6 && t < 19.2 ? 'Shift + 滚轮 · 透明度' : ''); $.spPinHint.textContent = hint; $.spPinHint.classList.toggle('is-on', Boolean(hint)); }
    $.spNpSaveBtn.classList.toggle('is-pressed', t >= 1.9 && t < 2.2);

    var flyingMd = t >= 2.2 && t < 3.85;
    if (flyingMd) {
      var dp = easeOutQuint(seg(t, 2.2, 3.85));
      var sx = L.notepad.x + L.notepad.w * 0.52, sy = L.notepad.y + L.notepad.h - 22;
      var ex = L.ai.x + L.ai.w * 0.5, ey = L.ai.y + L.ai.h - 42;
      $.spDragGhost.innerHTML = '<div style="font-size:9.5px;color:#b0b0b0;font-family:var(--font-mono);">Markdown · ' + fullLen + ' ' + T('charsUnit') + '</div><div style="font-size:11px;font-weight:560;">api-retry-spec.md</div>';
      $.spDragGhost.style.opacity = String(dp < 0.12 ? dp / 0.12 : (dp > 0.9 ? (1 - dp) / 0.1 : 1));
      $.spDragGhost.style.transform = 'translate3d(' + (lerp(sx, ex, dp) - 96).toFixed(1) + 'px,' + (lerp(sy, ey, dp) - 22).toFixed(1) + 'px,0)';
    } else {
      $.spDragGhost.style.opacity = '0';
    }
    $.spAiComposer.classList.toggle('is-drop-hover', t >= 3.35 && t < 3.85);
    $.spAiDropText.textContent = T('aiDropMd');

    var attached = t >= 3.85 && t < 4.5;
    var sent = t >= 4.5;
    $.spAiChip.style.display = attached ? 'inline-flex' : 'none';
    $.spAiChipText.textContent = 'api-retry-spec.md · 1.8 KB';
    $.spAiInput.value = attached ? T('aiDemoPrompt') : '';
    $.spAiSendBtn.classList.toggle('is-muted', !attached);

    var aiHtml = '<div class="sp-ai-row"><div class="sp-ai-badge">AI</div><div style="font-size:11.5px;line-height:1.5;color:#999999;">' + esc(T('aiWelcome')) + '</div></div>';
    if (sent) {
      aiHtml += '<div class="sp-ai-user-col"><div class="sp-ai-chip">api-retry-spec.md · 1.8 KB</div><div class="sp-ai-bubble">' + esc(T('aiDemoPrompt')) + '</div></div>';
    }
    if (t >= 4.8) {
      var ip = seg(t, 4.8, 5.35);
      var codeP = seg(t, 5.35, 7.15);
      var intro = T('aiDemoIntroPrefix') + fullLen + T('aiDemoIntroSuffix');
      var codeBlock = t >= 5.35
        ? '<div class="sp-ai-code">' + highlightTs(AI_CODE.slice(0, Math.floor(codeP * AI_CODE.length))) + (codeP < 1 ? '<span class="sp-ai-caret"></span>' : '') + '</div>'
        : '';
      aiHtml += '<div class="sp-ai-row"><div class="sp-ai-badge">AI</div><div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:5px;"><div style="font-size:11px;color:#e5e5e5;">' + esc(intro.slice(0, Math.floor(ip * intro.length))) + '</div>' + codeBlock + '</div></div>';
    }
    if (aiHtml !== lastAiHtml) {
      lastAiHtml = aiHtml;
      $.spAiThread.innerHTML = aiHtml;
      $.spAiThread.scrollTop = $.spAiThread.scrollHeight;
    }

    /* 7.5s - 15.8s: TOP-RIGHT POSTER (Capture Toolbar OCR -> 3-Btn Pill -> Draggable Translation Popover -> In-place Overlay) */
    var ocrBeat = t < 8.4 ? 'capture'
      : t < 10.6 ? 'ocr-select'
      : t < 13.4 ? 'ocr-popover'
      : t < 16.2 ? 'ocr-overlaid'
      : 'capture';

    if (ocrBeat !== lastOcrBeat) {
      lastOcrBeat = ocrBeat;
      state.ocrSrcLang = 'en';
      state.ocrTgtLang = 'zh';
      state.ocrOverrides = {};
      state.ocrPopPos = { x: 36, y: 108 };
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

    /* 16.0s - 23.2s: BOTTOM-RIGHT LUMINOUS PIN (Visible at rest -> Wheel Zoom -> See-Through -> Magnetic Dock -> Preview -> Restore) */
    var glowOn = false;
    if (t < 16.0 || t >= 23.2) {
      state.pinOpen = true;
      state.pinHoverPreview = false;
      state.pinScale = 1.0;
      state.pinOpacity = 1.0;
      state.pinPos.x = L.pin.x;
      state.pinPos.y = L.pin.y;
    } else if (t < 17.6) {
      state.pinOpen = true;
      state.pinHoverPreview = false;
      state.pinPos.x = L.pin.x;
      state.pinPos.y = L.pin.y;
      state.pinOpacity = 1.0;
      state.pinScale = t < 16.8 ? lerp(1.0, 1.08, easeOutCubic(seg(t, 16.0, 16.75))) : lerp(1.08, 1.0, easeOutCubic(seg(t, 16.8, 17.55)));
    } else if (t < 19.2) {
      state.pinOpen = true;
      state.pinPos.x = L.pin.x;
      state.pinPos.y = L.pin.y;
      state.pinScale = 1.0;
      state.pinOpacity = t < 18.45 ? lerp(1.0, 0.45, easeOutCubic(seg(t, 17.65, 18.4))) : lerp(0.45, 1.0, easeOutCubic(seg(t, 18.5, 19.15)));
    } else if (t < 20.4) {
      var dockP = easeOutQuint(seg(t, 19.25, 20.3));
      state.pinOpen = dockP < 0.94;
      state.pinPos.x = lerp(L.pin.x, window.innerWidth - 26, dockP);
      state.pinPos.y = lerp(L.pin.y, window.innerHeight * 0.52 - L.pin.h * 0.5, dockP);
      state.pinOpacity = lerp(1.0, 0.0, dockP);
      glowOn = dockP > 0.25 && dockP < 0.96;
    } else if (t < 22.0) {
      state.pinOpen = false;
      state.pinHoverPreview = t >= 20.65 && t < 21.85;
    } else {
      var restP = easeOutQuint(seg(t, 22.0, 23.1));
      state.pinOpen = true;
      state.pinHoverPreview = false;
      state.pinPos.x = lerp(window.innerWidth - 28, L.pin.x, restP);
      state.pinPos.y = lerp(window.innerHeight * 0.52 - L.pin.h * 0.5, L.pin.y, restP);
      state.pinScale = lerp(0.94, 1.0, restP);
      state.pinOpacity = restP;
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
    [winHost, pinHost].forEach(function (el) {
      el.addEventListener('pointerdown', function () { isPointerDown = true; enterManualMode(); }, true);
      el.addEventListener('wheel', function () { enterManualMode(); }, { capture: true, passive: true });
      el.addEventListener('keydown', function () { enterManualMode(); }, true);
      el.addEventListener('input', function () { enterManualMode(); }, true);
      el.addEventListener('focusout', function () {
        setTimeout(function () { if (state.manual && !isInputFocused() && !isAnyDragActive()) scheduleIdleReset(); }, 30);
      });
    });

    winHost.addEventListener('pointerdown', function (e) {
      var win = e.target.closest('.sp-win');
      if (win) bringToFront(win);

      var handle = e.target.closest('[data-win-drag]');
      if (handle && !e.target.closest('button, input.is-editing')) {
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

    $.spNotepad.querySelector('.sp-np-titlebar').addEventListener('dblclick', function () {
      $.spNpTitle.classList.add('is-editing');
      $.spNpTitle.focus();
      $.spNpTitle.select();
    });
    $.spNpTitle.addEventListener('blur', function () { $.spNpTitle.classList.remove('is-editing'); });

    $.spNpEditor.addEventListener('input', syncNotepadChars);

    $.spNpTransBtn.addEventListener('click', function () {
      state.npTranslated = !state.npTranslated;
      var target = state.npTranslated ? (state.lang === 'zh' ? 'en' : 'zh') : state.lang;
      $.spNpEditor.value = NP_BASE[target] + NP_EXTRA[target];
      syncNotepadChars();
      showToast(T('toastTranslated'));
    });

    /* Saving Notepad generates real item in SlenvaStore AND naturally routes >=350 chars as .md chip into AI Chat */
    $.spNpSaveBtn.addEventListener('click', function () {
      var text = $.spNpEditor.value.trim();
      if (!text) return;
      var len = text.length;
      var isMd = len >= 350;
      var title = $.spNpTitle.value.trim() || (isMd ? T('npTitle') : T('noteBadge'));
      if (isMd && title.slice(-3).toLowerCase() !== '.md') title += '.md';
      store.addItem({ id: 'sp-note-' + Date.now(), kind: isMd ? 'doc' : 'note', titleZh: title, titleEn: title, textZh: text, textEn: text, chars: len });
      if (isMd) {
        state.aiAttachment = { label: title + ' · ' + len + ' ' + T('charsUnit') };
        syncAiComposer();
        showToast(T('toastSavedMd'));
      } else {
        $.spAiInput.value = text;
        syncAiComposer();
        showToast(T('toastSavedNote'));
      }
    });

    $.spNpPinBtn.addEventListener('click', function () {
      store.setActivePins(store.activePins + 1);
      openPinManually();
      showToast(T('toastPinned'));
    });

    $.spAiInput.addEventListener('input', syncAiComposer);
    $.spAiInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); sendManualAi(); }
    });
    $.spAiSendBtn.addEventListener('click', sendManualAi);

    /* Top-Right Authentic Capture Toolbar & Live Text Controls */
    $.spOcrWin.addEventListener('click', function (e) {
      var capTool = e.target.closest('[data-sp-cap-tool]');
      if (capTool) {
        state.capTool = capTool.getAttribute('data-sp-cap-tool');
        $.spOcrWin.querySelectorAll('[data-sp-cap-tool]').forEach(function (b) {
          b.classList.toggle('is-active', b.getAttribute('data-sp-cap-tool') === state.capTool);
        });
        var n = state.capShapes.length;
        if (state.capTool === 'rect') state.capShapes.push({ type: 'rect', x: 158 + (n % 2) * 18, y: 34 + (n % 2) * 18, w: 170, h: 78 });
        else if (state.capTool === 'ellipse') state.capShapes.push({ type: 'ellipse', cx: 245, cy: 96, rx: 62, ry: 34 });
        else if (state.capTool === 'arrow') state.capShapes.push({ type: 'arrow', x1: 326, y1: 154, x2: 234, y2: 88 });
        renderCapShapes();
        return;
      }

      var capAct = e.target.closest('[data-sp-cap-act]');
      if (capAct) {
        var act = capAct.getAttribute('data-sp-cap-act');
        if (act === 'undo' && state.capShapes.length) { state.capShapes.pop(); renderCapShapes(); }
        else if (act === 'ocr') {
          state.ocrMode = 'ocr';
          state.ocrSelected = { b1: true, b2: true, b3: false };
          state.ocrPopOpen = false;
          renderOcrUi();
        } else if (act === 'pin') {
          store.setActivePins(store.activePins + 1);
          openPinManually();
          showToast(T('toastPinned'));
        } else if (act === 'save' || act === 'done') {
          store.addItem({ id: 'sp-cap-' + Date.now(), kind: 'image', src: 'assets/vis-ocr-poster.webp', titleZh: 'poster-capture-' + (store.items.length + 1) + '.png', titleEn: 'poster-capture-' + (store.items.length + 1) + '.png' });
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
      store.addItem({ id: 'sp-ocr-' + Date.now(), kind: text.length >= 350 ? 'doc' : 'note', titleZh: '海报识文摘录', titleEn: 'Poster OCR Extract', textZh: text, textEn: text, chars: text.length });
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
      store.addItem({ id: 'sp-tr-' + Date.now(), kind: text.length >= 350 ? 'doc' : 'note', titleZh: '海报译文摘录', titleEn: 'Poster Translation', textZh: text, textEn: text, chars: text.length });
      $.spPopToNoteBtn.textContent = T('ocrSaved');
      showToast(T('toastSavedNote'));
      setTimeout(function () { $.spPopToNoteBtn.textContent = T('ocrPopToNote'); }, 1200);
    });

    /* Browser Right-Edge Capsule + Hover Preview + Bottom-Right Luminous Pin Linkage */
    var hidePreviewTimer = null;
    function showEdgePreview() {
      clearTimeout(hidePreviewTimer);
      isHoveringEdge = true;
      state.pinHoverPreview = true;
      syncPinUi();
    }
    function scheduleHideEdgePreview() {
      clearTimeout(hidePreviewTimer);
      hidePreviewTimer = setTimeout(function () {
        isHoveringEdge = false;
        state.pinHoverPreview = false;
        syncPinUi();
      }, 160);
    }

    $.edgeDockCapsule.addEventListener('pointerenter', showEdgePreview);
    $.edgeDockCapsule.addEventListener('pointerleave', scheduleHideEdgePreview);
    $.edgeDockPreview.addEventListener('pointerenter', showEdgePreview);
    $.edgeDockPreview.addEventListener('pointerleave', scheduleHideEdgePreview);
    $.edgeDockCapsule.addEventListener('click', function () {
      if (state.pinOpen) dockPinManually();
      else openPinManually();
    });
    $.edgeDockPreview.addEventListener('click', openPinManually);

    $.floatingPin.addEventListener('pointerdown', function (e) {
      bringToFront($.floatingPin);
      $.floatingPin.classList.add('is-dragging');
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
      if (activePopDrag) {
        state.ocrPopPos.x = clamp(activePopDrag.origX + (e.clientX - activePopDrag.startX), 8, Math.max(8, $.spOcrWin.offsetWidth - 350));
        state.ocrPopPos.y = clamp(activePopDrag.origY + (e.clientY - activePopDrag.startY), 8, Math.max(8, $.spOcrWin.offsetHeight - 140));
        renderOcrUi();
        scheduleIdleReset();
      }
      if (activePinDrag) {
        var pw = $.floatingPin.offsetWidth * state.pinScale;
        var ph = $.floatingPin.offsetHeight * state.pinScale;
        state.pinPos.x = clamp(e.clientX - activePinDrag.offX, 12, window.innerWidth - 28);
        state.pinPos.y = clamp(e.clientY - activePinDrag.offY, 56, window.innerHeight - Math.min(ph, 120));
        $.edgeDockGlow.classList.toggle('is-shown', state.pinPos.x + pw >= window.innerWidth - 44);
        syncPinUi();
        scheduleIdleReset();
      }
    });

    window.addEventListener('pointerup', function () {
      var wasDown = isPointerDown;
      isPointerDown = false;
      if (activeWinDrag) {
        activeWinDrag.el.classList.remove('is-dragging');
        activeWinDrag = null;
      }
      if (activePopDrag) activePopDrag = null;
      if (activePinDrag) {
        var pw = $.floatingPin.offsetWidth * state.pinScale;
        $.floatingPin.classList.remove('is-dragging');
        activePinDrag = null;
        $.edgeDockGlow.classList.remove('is-shown');
        if (state.pinPos.x + pw >= window.innerWidth - 44) dockPinManually();
      }
      if (wasDown && state.manual) scheduleIdleReset();
    });

    window.addEventListener('pointercancel', function () {
      isPointerDown = false;
      if (activeWinDrag) activeWinDrag.el.classList.remove('is-dragging');
      $.floatingPin.classList.remove('is-dragging');
      activeWinDrag = activePinDrag = activePopDrag = null;
      if (state.manual) scheduleIdleReset();
    });

    window.addEventListener('resize', function () {
      if (!activeWinDrag && isDesktop()) applyDefaultLayout(false);
    });
  }

  function tick(ts) {
    if (!state.visible) { rafId = null; return; }
    if (lastTs === null) lastTs = ts;
    var dt = Math.min(0.35, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;
    if (!state.manual && isDesktop()) {
      directorTime = (directorTime + dt) % LOOP_DURATION;
      renderDirector(directorTime);
    }
    rafId = requestAnimationFrame(tick);
  }

  function ensureRunning() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (isDesktop()) renderDirector(6.2);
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
      syncPinUi();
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
