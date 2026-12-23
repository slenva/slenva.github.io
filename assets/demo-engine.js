(function () {
  'use strict';

  /* =========================================================================
     Bilingual Copy & Realistic Generic Engineering Content (Zero Internal Refs)
     ========================================================================= */
  var I18N = {
    zh: {
      all: '全部',
      images: '截图',
      notes: '便签',
      docs: '文档',
      workspaces: '工作区',
      settings: '设置',
      itemsUnit: '项',
      searchPlaceholder: '搜索...',
      captureBtn: '截图',
      newNoteTip: '新建便签',
      pinQuickTip: '置顶为图钉',
      mdBadge: 'Markdown',
      noteBadge: '便签',
      charsUnit: '字',
      pinsRunning: '个图钉运行中',
      restoreAll: '恢复',
      dockAll: '收纳',
      closeAll: '关闭',
      saveWorkspace: '+ 存为工作区',
      saveWsTitle: '保存当前图钉组合为工作区',
      saveWsDefaultName: '核心联调现场',
      saveWsConfirm: '保存',
      saveWsCancel: '取消',
      wsRestore: '恢复',
      wsActiveLabel: '收起',
      wsMetaPins: '个图钉',
      wsMetaDocs: '篇文档',
      wsMetaNotes: '条便签',
      wsJustNow: '刚刚',
      capRect: '矩形',
      capArrow: '箭头',
      capDone: '完成 ✓',
      capCancel: '取消',
      emptySearch: '未找到匹配的记录',
      toastPinned: '已钉在桌面最前',
      toastDockedAll: '已全部贴边收纳',
      toastRestoredAll: '已恢复全部图钉',
      toastClosedAll: '已清空当前图钉会话',
      toastSavedWs: '已保存工作区：',
      toastRestoredWs: '已恢复工作区图钉组合',
      toastClosedWs: '已收起该工作区图钉',
      toastSettings: '原生夜间主题 · 本地目录就绪',
      toastCaptured: '新截图已保存到工作台首位',
      toastSavedMd: '≥ 350 字 · 已存为 Markdown 文档',
      toastSavedNote: '已保存为纯文本便签',
      npTitlePlaceholder: '输入标题...',
      npSave: '保存',
      npClose: '关闭',
      npFooterLeft: 'UTF-8 · 本地实时保存',
      npBadgeMd: '≥ 350 字 · 已转为 Markdown',
      npBadgeShort: '纯文本便签',
      npDemoTyping: '\n- 透传 AbortSignal，客户端取消时立即中止重试链路',
      wsNpTitle: 'cache-invalidation.md',
      wsNpBase: '# 分布式缓存失效策略\n\n## 1. 一致性边界\n- 写库完成后异步广播版本号，避免热点 key 并发击穿\n- 本地 L1 缓存 TTL 设为 15s，兜底防脏读\n\n## 2. 降级与观测\n- 监控命中率低于 92% 时自动输出分片追踪快照',
      wsNpExtra: '\n- 接入指数退避与熔断阈值，保证高峰期 P99 < 120ms',
      aiHeader: 'AI 对话工作区',
      aiHeaderMeta: 'OLE 拖放就绪',
      aiWelcome: '拖入左侧工作台卡片：短文直接贴入纯文本，≥ 350 字自动挂载 .md 附件。',
      aiDropMd: '松开挂载 Markdown 附件 (.md)',
      aiDropText: '松开直接贴入干净纯文本',
      aiDropImg: '松开挂载高清原图 (.png)',
      aiInputPlaceholder: '输入消息，或从左侧拖入卡片...',
      aiDemoPrompt: '请结合这份规范给出带指数退避的重试实现',
      aiDemoIntro: '已读取 api-retry-spec.md（464 字），以下为带抖动与中止信号的 TypeScript 实现：',
      aiManualPlainReply: '已收到纯文本片段（无临时路径污染）。已为你整理为简洁执行方案：',
      aiManualMdReply: '已完整读取 Markdown 附件并保留全部标题层级，以下是对应实现建议：',
      aiManualImgReply: '已接收原图附件，定位到核心指标异常区间并给出排查步骤：',
      ocrWinTitle: '实况识文 · 离线 PP-OCRv5',
      ocrWinMeta: '112 ms · 零云端上传',
      ocrCopy: '复制',
      ocrCopied: '已复制 ✓',
      ocrTranslate: '贴面翻译',
      ocrOriginal: '查看原文',
      ocrSaveNote: '存为便签',
      ocrBarCopy: '复制',
      ocrBarToggleToZh: '译文',
      ocrBarToggleToEn: '原文',
      ocrFlySaved: '已存为便签 → 工作台',
      pinTitle: 'API 网关架构与延迟基准 · 截图 #1',
      wsPinFloatTitle: '标注截图_231508.png · 置顶图钉',
      pinOpacityPrefix: '透明度',
      wheelPrefix: '滚轮',
      popTitle: '截图 #1',
      ideProject: 'gateway-service'
    },
    en: {
      all: 'All',
      images: 'Captures',
      notes: 'Notes',
      docs: 'Docs',
      workspaces: 'Workspaces',
      settings: 'Settings',
      itemsUnit: 'items',
      searchPlaceholder: 'Search...',
      captureBtn: 'Capture',
      newNoteTip: 'New Note',
      pinQuickTip: 'Pin on desktop',
      mdBadge: 'Markdown',
      noteBadge: 'Note',
      charsUnit: 'chars',
      pinsRunning: 'active pins',
      restoreAll: 'Restore',
      dockAll: 'Dock',
      closeAll: 'Close',
      saveWorkspace: '+ Save Workspace',
      saveWsTitle: 'Save active pins as workspace',
      saveWsDefaultName: 'Core Debug Session',
      saveWsConfirm: 'Save',
      saveWsCancel: 'Cancel',
      wsRestore: 'Restore',
      wsActiveLabel: 'Close',
      wsMetaPins: 'pins',
      wsMetaDocs: 'doc',
      wsMetaNotes: 'note',
      wsJustNow: 'Just now',
      capRect: 'Rect',
      capArrow: 'Arrow',
      capDone: 'Done ✓',
      capCancel: 'Cancel',
      emptySearch: 'No matching items',
      toastPinned: 'Pinned always-on-top',
      toastDockedAll: 'Docked all pins to edge',
      toastRestoredAll: 'Restored all active pins',
      toastClosedAll: 'Closed active pin session',
      toastSavedWs: 'Workspace saved: ',
      toastRestoredWs: 'Workspace pin layout restored',
      toastClosedWs: 'Closed workspace pins',
      toastSettings: 'Native Dark theme · Local storage ready',
      toastCaptured: 'New capture saved to gallery',
      toastSavedMd: '≥ 350 chars · Saved as Markdown',
      toastSavedNote: 'Saved as plain-text note',
      npTitlePlaceholder: 'Note title...',
      npSave: 'Save',
      npClose: 'Close',
      npFooterLeft: 'UTF-8 · Local-first',
      npBadgeMd: '≥ 350 chars · Markdown (.md)',
      npBadgeShort: 'Plain-text note',
      npDemoTyping: '\n- Forward AbortSignal to cancel in-flight retries cleanly',
      wsNpTitle: 'cache-invalidation.md',
      wsNpBase: '# Distributed Cache Invalidation\n\n## 1. Consistency Boundary\n- Broadcast version ticks after DB commit to avoid hot-key stampedes\n- Cap local L1 TTL at 15s as a stale-read safeguard\n\n## 2. Observability\n- Emit shard trace snapshot automatically when hit ratio drops below 92%',
      wsNpExtra: '\n- Pair exponential backoff with circuit breaker to keep P99 < 120ms',
      aiHeader: 'AI Chat Workspace',
      aiHeaderMeta: 'OLE Drop Ready',
      aiWelcome: 'Drag any card from the left: short notes drop as plain text, ≥ 350 chars attach as .md.',
      aiDropMd: 'Release to attach Markdown (.md)',
      aiDropText: 'Release to insert clean plain text',
      aiDropImg: 'Release to attach crisp image (.png)',
      aiInputPlaceholder: 'Ask anything, or drag cards from the left...',
      aiDemoPrompt: 'Implement exponential backoff based on this spec',
      aiDemoIntro: 'Loaded api-retry-spec.md (464 chars). Here is a jittered TypeScript retry wrapper:',
      aiManualPlainReply: 'Received clean plain text (zero temp path noise). Here is a concise solution:',
      aiManualMdReply: 'Parsed full Markdown attachment with headings intact. Recommended implementation:',
      aiManualImgReply: 'Received lossless PNG attachment. Highlighted latency bottleneck and fix:',
      ocrWinTitle: 'Live Text · Offline PP-OCRv5',
      ocrWinMeta: '112 ms · 100% Local',
      ocrCopy: 'Copy',
      ocrCopied: 'Copied ✓',
      ocrTranslate: 'Translate',
      ocrOriginal: 'Original',
      ocrSaveNote: 'Save Note',
      ocrBarCopy: 'Copy',
      ocrBarToggleToZh: 'Translated',
      ocrBarToggleToEn: 'Original',
      ocrFlySaved: 'Saved Note → Workspace',
      pinTitle: 'API Gateway Latency Spec · Capture #1',
      wsPinFloatTitle: 'annotated-capture.png · Always-on-top',
      pinOpacityPrefix: 'Opacity',
      wheelPrefix: 'Wheel',
      popTitle: 'Capture #1',
      ideProject: 'gateway-service'
    }
  };

  var OCR_BLOCKS = [
    {
      id: 'b1',
      kicker: '01 · LOCAL-FIRST ARCHITECTURE',
      en: 'Every screenshot, desktop pin, and Markdown document stays strictly on your local disk in open .png and .md formats with zero cloud lock-in.',
      zh: '每一张截图、桌面图钉与 Markdown 文档均以开放的 .png 与 .md 格式保存在本机硬盘，零云端锁定。'
    },
    {
      id: 'b2',
      kicker: '02 · SMART CONTEXT ROUTING',
      en: 'Short snippets drop directly into AI chat inputs as clean plain text, while structured notes above 350 characters automatically route as Markdown attachments.',
      zh: '短文本片段拖入 AI 输入框时直接落为干净纯文本；超过 350 字的结构化长文自动转为 Markdown 附件挂载。'
    },
    {
      id: 'b3',
      kicker: '03 · OFFLINE LIVE TEXT',
      en: 'Select paragraphs directly on any pinned screenshot and translate in place without uploading images or burning vision tokens.',
      zh: '直接在任意置顶截图上划选段落并原位贴面翻译，无需上传原图，也不消耗额外视觉 Token。'
    }
  ];

  var AI_CODE_SNIPPET =
    'export async function fetchWithBackoff<T>(\n' +
    '  task: (signal: AbortSignal) => Promise<T>,\n' +
    '  signal: AbortSignal\n' +
    '): Promise<T> {\n' +
    '  for (let i = 0; i < 3; i++) {\n' +
    '    try { return await task(signal); }\n' +
    '    catch (err) {\n' +
    '      const base = 200 * Math.pow(2, i);\n' +
    '      const jitter = base * (Math.random() * 0.15);\n' +
    '      await delay(base + jitter, signal);\n' +
    '    }\n' +
    '  }\n' +
    '  return task(signal);\n' +
    '}';

  var NP_BASE_ZH =
    '# API 指数退避重试规范\n\n' +
    '## 1. 退避算法与抖动\n' +
    '- 初始延迟 200ms，逐次指数翻倍：200ms → 400ms → 800ms\n' +
    '- 叠加随机抖动 Jitter ≤ 15%，避免高峰期重试雪崩\n\n' +
    '## 2. 限流与熔断策略\n' +
    '- 针对 429 / 503 响应优先读取 Retry-After 秒数，上限 3 次';

  var NP_BASE_EN =
    '# API Exponential Backoff Spec\n\n' +
    '## 1. Backoff & Jitter\n' +
    '- Start at 200ms and double per retry: 200ms -> 400ms -> 800ms\n' +
    '- Add random jitter <= 15% to prevent thundering-herd spikes\n\n' +
    '## 2. Rate Limit & Circuit Policy\n' +
    '- Honor Retry-After headers on HTTP 429 / 503 with max 3 attempts';

  function initialItems() {
    return [
      {
        id: 'api-spec',
        kind: 'doc',
        titleZh: 'api-retry-spec.md',
        titleEn: 'api-retry-spec.md',
        textZh: '# API 指数退避重试规范\n- 初始延迟 200ms 逐次翻倍\n- 叠加 Jitter ≤ 15% 防并发雪崩\n- 优先读取 Retry-After 并透传中止信号',
        textEn: '# API Backoff Spec\n- Start 200ms, double per retry\n- Add Jitter <= 15% against spikes\n- Honor Retry-After & forward AbortSignal',
        chars: 464
      },
      {
        id: 'short-prompt',
        kind: 'note',
        titleZh: '精简 Prompt 片段',
        titleEn: 'Quick Prompt Snippet',
        textZh: '请把这段重试函数改成支持 AbortSignal，遇到 429 优先按 Retry-After 等待。',
        textEn: 'Refactor this retry helper to forward AbortSignal and honor HTTP 429 Retry-After.',
        chars: 82
      },
      {
        id: 'shot-metrics',
        kind: 'image',
        thumb: 'metrics',
        titleZh: '延迟分布_101420.png',
        titleEn: 'latency-chart.png'
      },
      {
        id: 'gateway-doc',
        kind: 'doc',
        titleZh: 'stream-protocol.md',
        titleEn: 'stream-protocol.md',
        textZh: 'SSE 流式响应分片规范：\n采用 UTF-8 行缓冲解析 data: 前缀，断线后按 Last-Event-ID 续传...',
        textEn: 'SSE Stream Framing:\nParse UTF-8 data: chunks incrementally and resume via Last-Event-ID...',
        chars: 628
      },
      {
        id: 'shot-ui',
        kind: 'image',
        thumb: 'ui',
        titleZh: '组件评审_094812.png',
        titleEn: 'ui-review.png'
      },
      {
        id: 'tokens-doc',
        kind: 'doc',
        titleZh: 'obsidian-tokens.md',
        titleEn: 'obsidian-tokens.md',
        textZh: '暗房视觉令牌：\n#121212 主窗、#181818 侧栏、#1E1E1E 卡片与 1px 极细描边...',
        textEn: 'Obsidian Tokens:\n#121212 window, #181818 rail, #1E1E1E cards with 1px hairline rims...',
        chars: 512
      },
      {
        id: 'shot-trace',
        kind: 'image',
        thumb: 'trace',
        titleZh: '调用链快照.png',
        titleEn: 'trace-snapshot.png'
      },
      {
        id: 'checklist-note',
        kind: 'note',
        titleZh: '发布核对便签',
        titleEn: 'Release Checklist',
        textZh: '- 验证 350 字自动转 .md 分流\n- 核对右缘磁吸收纳动画阻尼',
        textEn: '- Verify 350-char auto .md split\n- Check magnetic right-edge docking',
        chars: 64
      }
    ];
  }

  function initialWorkspaces() {
    return [
      {
        id: 'ws-api',
        nameZh: 'API 架构联调',
        nameEn: 'API Gateway Debug',
        pinCount: 3,
        docCount: 1,
        noteCount: 1,
        active: false,
        timeZh: '今天 14:20',
        timeEn: 'Today 14:20',
        tiles: [
          { kind: 'image', thumb: 'metrics' },
          { kind: 'doc', titleZh: 'api-retry-spec.md', titleEn: 'api-retry-spec.md', excerptZh: '200ms 指数退避 + 15% 抖动', excerptEn: '200ms backoff + 15% jitter' },
          { kind: 'note', titleZh: 'Prompt 片段', titleEn: 'Prompt Snippet', excerptZh: '透传 AbortSignal 中止链路', excerptEn: 'Forward AbortSignal cleanly' }
        ]
      },
      {
        id: 'ws-review',
        nameZh: '视觉走查与标注',
        nameEn: 'UI Review Pack',
        pinCount: 2,
        docCount: 0,
        noteCount: 1,
        active: false,
        timeZh: '昨天 19:05',
        timeEn: 'Yesterday 19:05',
        tiles: [
          { kind: 'image', thumb: 'ui' },
          { kind: 'note', titleZh: '发布核对', titleEn: 'Release Notes', excerptZh: '校验 16:9 视窗与暗黑令牌', excerptEn: 'Verify 16:9 stage & dark tokens' }
        ]
      }
    ];
  }

  /* =========================================================================
     Physics, Spring & Easing Helpers
     ========================================================================= */
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function clamp01(v) { return clamp(v, 0, 1); }
  function lerp(a, b, p) { return a + (b - a) * p; }
  function seg(t, s, e) { return clamp01((t - s) / (e - s)); }
  function easeOutCubic(x) { return 1 - Math.pow(1 - clamp01(x), 3); }
  function easeOutQuint(x) { return 1 - Math.pow(1 - clamp01(x), 5); }
  function easeInOutCubic(x) {
    x = clamp01(x);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }
  function springEase(x) {
    x = clamp01(x);
    if (x === 0 || x === 1) return x;
    return 1 - Math.exp(-7.2 * x) * Math.cos(4.6 * x);
  }
  function easeOutBack(x) {
    x = clamp01(x);
    var c1 = 1.35, c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  }
  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function highlightTs(str) {
    return escHtml(str)
      .replace(/\b(export|async|function|for|let|try|return|await|catch|const|if)\b/g, '<span class="tk-kw">$1</span>')
      .replace(/\b(Promise|AbortSignal|Math)\b/g, '<span class="tk-ty">$1</span>')
      .replace(/\b(fetchWithBackoff|pow|random|delay|task)\b/g, '<span class="tk-fn">$1</span>')
      .replace(/\b(0|3|200|2|0\.15)\b/g, '<span class="tk-num">$1</span>');
  }

  /* =========================================================================
     Unified Micro-Desktop Engine State
     ========================================================================= */
  var IDLE_RESUME_MS = 2500;
  var DURATIONS = { workspace: 30.0, md: 11.5, ocr: 10.5, pin: 11.5 };

  var state = {
    lang: 'zh',
    tab: 'workspace',
    manual: false,
    visible: true,
    items: initialItems(),
    workspaces: initialWorkspaces(),
    category: 'all',
    search: '',
    activePins: 2,
    ocrSelected: { b1: true, b2: true, b3: false },
    ocrTranslated: false,
    pinPos: { x: 176, y: 112 },
    pinOpacity: 1.0,
    pinDocked: false,
    pinHoverPop: false,
    aiAttachment: null,
    captureTool: 'rect',
    captureShapes: []
  };

  var root, scaler, camera;
  var scenes = {};
  var cursorEl, rippleEl, wheelPillEl, wheelTextEl;
  var rafId = null;
  var lastTs = null;
  var directorTime = 0;
  var cameraCurrent = { s: 1, x: 640, y: 360 };
  var cameraTarget = { s: 1, x: 640, y: 360, op: 1 };
  var cameraSmoothBlend = 0;
  var toastTimer = null;
  var aiStreamTimer = null;
  var idleResumeTimer = null;
  var isPointerPressed = false;
  var manualDrag = null;
  var manualPinDrag = null;
  var manualCaptureDrag = null;
  var ocrDragSelecting = false;
  var lastAiThreadHtml = '';
  var lastWsDemoPhase = '';
  var lastOcrDemoState = '';

  function T(key) {
    var dict = I18N[state.lang] || I18N.zh;
    return dict[key] !== undefined ? dict[key] : key;
  }

  function isInputFocused() {
    var active = document.activeElement;
    if (!active || !root || !root.contains(active)) return false;
    var tag = active.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || active.isContentEditable === true;
  }

  function isActiveDrag() {
    return Boolean(isPointerPressed || manualDrag || manualPinDrag || manualCaptureDrag || ocrDragSelecting);
  }

  function clearIdleTimer() {
    if (idleResumeTimer !== null) {
      clearTimeout(idleResumeTimer);
      idleResumeTimer = null;
    }
  }

  function scheduleIdleResume() {
    clearIdleTimer();
    if (!state.manual) return;
    idleResumeTimer = setTimeout(function () {
      idleResumeTimer = null;
      if (!state.manual) return;
      if (isActiveDrag() || isInputFocused()) return;
      softResumeDirector();
    }, IDLE_RESUME_MS);
  }

  /* =========================================================================
     Visual Component Builders (Pure Generic Frontend Markup)
     ========================================================================= */
  function buildThumbHtml(kind) {
    if (kind === 'metrics') {
      return '<div class="shot-thumb" style="background:linear-gradient(140deg,#121826,#1a2234);">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
        '<span style="font-family:var(--md-font-mono);font-size:9.5px;color:#93c5fd;">P95 · 112ms</span>' +
        '<span style="width:6px;height:6px;border-radius:50%;background:#4ade80;"></span></div>' +
        '<div style="display:flex;align-items:flex-end;gap:5px;height:58px;padding-top:6px;">' +
        '<div style="flex:1;height:42%;background:#334155;border-radius:3px;"></div>' +
        '<div style="flex:1;height:64%;background:#334155;border-radius:3px;"></div>' +
        '<div style="flex:1;height:88%;background:#3b82f6;border-radius:3px;"></div>' +
        '<div style="flex:1;height:56%;background:#334155;border-radius:3px;"></div>' +
        '<div style="flex:1;height:74%;background:#60a5fa;border-radius:3px;"></div></div></div>';
    }
    if (kind === 'ui') {
      return '<div class="shot-thumb" style="background:linear-gradient(145deg,#1d2029,#14171f);">' +
        '<div style="height:6px;width:44%;border-radius:3px;background:#e2e8f0;opacity:0.75;"></div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0;">' +
        '<div style="height:48px;border-radius:6px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);"></div>' +
        '<div style="height:48px;border-radius:6px;background:rgba(47,107,255,0.14);border:1px solid rgba(96,165,250,0.4);"></div></div>' +
        '<div style="height:5px;width:62%;border-radius:3px;background:rgba(255,255,255,0.2);"></div></div>';
    }
    if (kind === 'annotated') {
      return '<div class="shot-thumb" style="background:linear-gradient(140deg,#121722,#1b2436);">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
        '<span style="font-family:var(--md-font-mono);font-size:9.5px;color:#fca5a5;">P99 SPIKE</span>' +
        '<span style="font-family:var(--md-font-mono);font-size:9px;color:#94a3b8;">560×316</span></div>' +
        '<div style="position:relative;flex:1;margin-top:6px;border-radius:5px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);">' +
        '<div style="position:absolute;left:18%;top:20%;width:52%;height:50%;border:1.5px solid #f87171;border-radius:3px;"></div>' +
        '<svg viewBox="0 0 100 60" style="position:absolute;inset:0;width:100%;height:100%;"><line x1="86" y1="50" x2="66" y2="34" stroke="#f87171" stroke-width="2.5" stroke-linecap="round"/></svg>' +
        '</div></div>';
    }
    return '<div class="shot-thumb" style="background:linear-gradient(140deg,#14161e,#1e222e);">' +
      '<div style="display:flex;gap:5px;"><span style="width:24%;height:5px;border-radius:3px;background:#38bdf8;"></span>' +
      '<span style="width:36%;height:5px;border-radius:3px;background:#4ade80;"></span></div>' +
      '<div style="display:flex;flex-direction:column;gap:6px;margin:8px 0;">' +
      '<div style="height:5px;width:84%;border-radius:3px;background:rgba(255,255,255,0.22);"></div>' +
      '<div style="height:5px;width:68%;border-radius:3px;background:rgba(255,255,255,0.14);"></div>' +
      '<div style="height:5px;width:54%;border-radius:3px;background:rgba(47,107,255,0.5);"></div></div>' +
      '<div style="font-family:var(--md-font-mono);font-size:9px;color:#64748b;">200 OK · 14ms</div></div>';
  }

  function buildCardMarkup(item, allowQuickPin) {
    var title = state.lang === 'en' ? item.titleEn : item.titleZh;
    var body = '';
    if (item.kind === 'image') {
      body = buildThumbHtml(item.thumb || 'trace');
    } else {
      var isMd = item.kind === 'doc' || (item.chars && item.chars >= 350);
      var badgeLabel = isMd ? T('mdBadge') : T('noteBadge');
      var text = state.lang === 'en' ? item.textEn : item.textZh;
      body =
        '<div class="note-card-head">' +
          '<span class="note-type-badge' + (isMd ? ' is-md' : '') + '">' + escHtml(badgeLabel) + '</span>' +
          '<span class="note-chars">' + (item.chars || text.length) + ' ' + T('charsUnit') + '</span>' +
        '</div>' +
        '<div class="note-card-body">' + escHtml(text) + '</div>';
    }
    var pinBtn = allowQuickPin
      ? '<button type="button" class="card-pin-quick" data-action="pin-card" data-id="' + escHtml(item.id) + '" title="' + escHtml(T('pinQuickTip')) + '">' +
          '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>' +
        '</button>'
      : '';
    return '<div class="app-card" data-card-id="' + escHtml(item.id) + '" data-card-kind="' + escHtml(item.kind) + '">' +
      '<div class="app-card-box">' + body + pinBtn + '</div>' +
      '<div class="app-card-title">' + escHtml(title) + '</div>' +
    '</div>';
  }

  function buildWorkspaceTileMarkup(tile) {
    if (tile.kind === 'image') {
      return '<div class="ws-tile">' + buildThumbHtml(tile.thumb || 'metrics') + '</div>';
    }
    var isMd = tile.kind === 'doc';
    var h = state.lang === 'en' ? tile.titleEn : tile.titleZh;
    var p = state.lang === 'en' ? tile.excerptEn : tile.excerptZh;
    return '<div class="ws-tile">' +
      '<div class="ws-tile-note' + (isMd ? ' is-md' : '') + '">' +
        '<div class="ws-tile-h">' + escHtml(h) + '</div>' +
        '<div class="ws-tile-p">' + escHtml(p) + '</div>' +
      '</div>' +
    '</div>';
  }

  function buildWorkspaceCardMarkup(ws) {
    var name = state.lang === 'en' ? ws.nameEn : ws.nameZh;
    var timeLabel = state.lang === 'en' ? ws.timeEn : ws.timeZh;
    var tiles = (ws.tiles || []).slice(0, 4);
    var countClass = tiles.length >= 4 ? 'tiles-4' : (tiles.length === 3 ? 'tiles-3' : 'tiles-2');
    var collageHtml = tiles.map(buildWorkspaceTileMarkup).join('');
    var metaParts = [ws.pinCount + ' ' + T('wsMetaPins')];
    if (ws.docCount > 0) metaParts.push(ws.docCount + ' ' + T('wsMetaDocs'));
    else if (ws.noteCount > 0) metaParts.push(ws.noteCount + ' ' + T('wsMetaNotes'));
    metaParts.push(timeLabel);

    var btnText = ws.active ? T('wsActiveLabel') : T('wsRestore');
    return '<div class="ws-space-card' + (ws.active ? ' is-active-ws' : '') + '" data-ws-id="' + escHtml(ws.id) + '">' +
      '<div class="ws-collage-box ' + countClass + '" data-action="restore-ws" data-ws-id="' + escHtml(ws.id) + '">' + collageHtml + '</div>' +
      '<div class="ws-space-info">' +
        '<div class="ws-space-title-row">' +
          '<span class="ws-space-name">' + escHtml(name) + '</span>' +
          (ws.active ? '<span class="ws-active-dot"></span>' : '') +
        '</div>' +
        '<div class="ws-space-meta">' + escHtml(metaParts.join(' · ')) + '</div>' +
        '<div class="ws-space-actions">' +
          '<button type="button" class="ws-restore-pill' + (ws.active ? ' is-active' : '') + '" data-action="restore-ws" data-ws-id="' + escHtml(ws.id) + '">' + escHtml(btnText) + '</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function buildRailHtml(prefix) {
    var cats = [
      { id: 'all', tipKey: 'all', path: 'M3,3 H10 V10 H3 Z M14,3 H21 V10 H14 Z M3,14 H10 V21 H3 Z M14,14 H21 V21 H14 Z' },
      { id: 'image', tipKey: 'images', path: 'M6.5,3 V17.5 H21 M3,6.5 H17.5 V21' },
      { id: 'note', tipKey: 'notes', path: 'M3.5,3 H20.5 V15.5 L15.5,21 H3.5 Z M7.5,10.5 Q10.2,8.5 12,10.5 T16.5,10.5' },
      { id: 'doc', tipKey: 'docs', path: 'M4,3 H14.5 L20,8.5 V21 H4 Z M14.5,3 V8.5 H20 M7.5,13 H16.5 M7.5,16.8 H13.5 M7.5,8.5 H11' },
      { id: 'workspaces', tipKey: 'workspaces', path: 'M3,4.5 A1.5,1.5 0 0 1 4.5,3 H19.5 A1.5,1.5 0 0 1 21,4.5 V19.5 A1.5,1.5 0 0 1 19.5,21 H4.5 A1.5,1.5 0 0 1 3,19.5 Z M3,8.5 H21 M9.5,8.5 V21' }
    ];
    var nav = '';
    for (var i = 0; i < cats.length; i++) {
      nav += '<button type="button" class="app-rail-btn' + (cats[i].id === 'all' ? ' is-active' : '') + '" data-rail-cat="' + cats[i].id + '" data-rail-scope="' + prefix + '" data-tip-key="' + cats[i].tipKey + '" title="' + escHtml(T(cats[i].tipKey)) + '">' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="' + cats[i].path + '"/></svg>' +
      '</button>';
    }
    var settingsPath = 'M12,15 A3,3 0 1 0 12,9 A3,3 0 0 0 12,15 Z M19.4,13 A7.5,7.5 0 0 0 19.4,11 L21.5,9.4 L19.5,6 L17,7 A7.5,7.5 0 0 0 15.3,6 L15,3.2 H11 L10.7,6 A7.5,7.5 0 0 0 9,7 L6.5,6 L4.5,9.4 L6.6,11 A7.5,7.5 0 0 0 6.6,13 L4.5,14.6 L6.5,18 L9,17 A7.5,7.5 0 0 0 10.7,18 L11,20.8 H15 L15.3,18 A7.5,7.5 0 0 0 17,17 L19.5,18 L21.5,14.6 Z';
    return '<aside class="app-rail">' +
      '<div class="app-rail-brand">' +
        '<img src="assets/logo.png" alt="Slenva" width="36" height="36" draggable="false">' +
      '</div>' +
      '<div class="app-rail-nav">' + nav + '</div>' +
      '<div class="app-rail-bottom">' +
        '<button type="button" class="app-rail-btn" data-rail-action="settings" data-rail-scope="' + prefix + '" data-tip-key="settings" title="' + escHtml(T('settings')) + '">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="' + settingsPath + '"/></svg>' +
        '</button>' +
      '</div>' +
    '</aside>';
  }

  /* =========================================================================
     Build DOM Skeleton Inside #microDesktop
     ========================================================================= */
  function buildDom() {
    root.innerHTML =
      '<div class="md-scaler" id="mdScaler">' +
        '<div class="md-camera" id="mdCamera">' +
          '<div class="md-wallpaper"></div>' +

          /* SCENE 1: WORKSPACE PANORAMA (93.4% OCCUPANCY + CAPTURE + NOTEPAD + PIN + WORKSPACES) */
          '<div class="md-scene is-active" id="sceneWorkspace">' +
            '<div class="app-win ws-full">' +
              buildRailHtml('ws') +
              '<div class="app-body">' +
                '<div class="app-caption-strip"><span>—</span><span>□</span><span>×</span></div>' +
                '<div class="app-header">' +
                  '<div class="app-header-left">' +
                    '<span class="app-view-title" id="wsTitle"></span>' +
                    '<span class="app-view-count" id="wsCount"></span>' +
                    '<span class="app-vdiv"></span>' +
                    '<button type="button" class="app-tool-btn" id="wsNewNoteBtn">' +
                      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>' +
                    '</button>' +
                  '</div>' +
                  '<div class="app-header-right">' +
                    '<div class="app-search-box" id="wsSearchBox">' +
                      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#808080" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
                      '<input type="text" class="app-search-input" id="wsSearchInput" autocomplete="off" spellcheck="false">' +
                    '</div>' +
                    '<button type="button" class="app-capture-btn" id="wsCaptureBtn">' +
                      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>' +
                      '<span id="wsCaptureText"></span>' +
                      '<span class="app-capture-kbd">Ctrl + Alt + A</span>' +
                    '</button>' +
                  '</div>' +
                '</div>' +
                '<div class="app-grid-scroll"><div class="app-grid cols-4" id="wsGrid"></div></div>' +
                '<div class="pin-session-bar" id="wsPinBar">' +
                  '<div class="pin-session-left"><span class="pin-live-dot"></span><span id="wsPinStatus"></span></div>' +
                  '<div class="pin-session-actions">' +
                    '<button type="button" class="session-ghost-btn" data-pin-act="restore" id="wsBtnRestore"></button>' +
                    '<button type="button" class="session-ghost-btn" data-pin-act="dock" id="wsBtnDock"></button>' +
                    '<button type="button" class="session-ghost-btn" data-pin-act="close" id="wsBtnClose"></button>' +
                    '<span class="app-vdiv" style="height:10px;"></span>' +
                    '<button type="button" class="session-ghost-btn primary" data-pin-act="savews" id="wsBtnSaveWs"></button>' +
                  '</div>' +
                '</div>' +

                /* Inline Save-Workspace Naming Popover */
                '<div class="ws-save-popover" id="wsSavePopover">' +
                  '<div class="ws-save-pop-label">' +
                    '<span id="wsSavePopTitle"></span>' +
                    '<span class="ws-save-pop-meta" id="wsSavePopMeta"></span>' +
                  '</div>' +
                  '<input type="text" class="ws-save-pop-input" id="wsSaveNameInput" autocomplete="off" spellcheck="false">' +
                  '<div class="ws-save-pop-actions">' +
                    '<button type="button" class="ws-pop-btn" id="wsSaveCancelBtn"></button>' +
                    '<button type="button" class="ws-pop-btn is-primary" id="wsSaveConfirmBtn"></button>' +
                  '</div>' +
                '</div>' +

                '<div class="app-toast" id="wsToast"></div>' +
              '</div>' +
            '</div>' +

            /* Quick In-Workspace Dark Notepad Float */
            '<div class="ws-quick-notepad" id="wsQuickNotepad">' +
              '<div class="np-head">' +
                '<input type="text" class="np-title-input" id="wsNpTitleInput">' +
                '<div class="np-actions">' +
                  '<button type="button" class="np-save-btn" id="wsNpSaveBtn"></button>' +
                  '<button type="button" class="np-save-btn" id="wsNpCloseBtn"></button>' +
                '</div>' +
              '</div>' +
              '<textarea class="np-editor-area" id="wsNpTextarea" spellcheck="false"></textarea>' +
              '<div class="np-foot">' +
                '<span id="wsNpFooterLeft"></span>' +
                '<span class="np-threshold-pill" id="wsNpThresholdPill"></span>' +
              '</div>' +
            '</div>' +

            /* Scene 1 Floating Mini Pin & Edge Capsule */
            '<div class="ws-float-pin" id="wsFloatPin">' +
              '<div class="ws-float-pin-head">' +
                '<span style="display:flex;align-items:center;gap:6px;"><span style="width:6px;height:6px;border-radius:50%;background:#2f6bff;"></span><span id="wsFloatPinTitle"></span></span>' +
                '<span class="pin-hud-pill" id="wsFloatPinHud" style="opacity:1;">100%</span>' +
              '</div>' +
              '<div class="ws-float-pin-body">' +
                '<div style="height:106px;border-radius:7px;overflow:hidden;">' + buildThumbHtml('annotated') + '</div>' +
              '</div>' +
            '</div>' +

            '<div class="ws-dock-mini" id="wsDockMini">' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e5e7eb" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>' +
              '<div class="dock-grab-bar" style="height:22px;"></div>' +
            '</div>' +

            /* Capture Overlay & Vector Annotation */
            '<div class="snip-mask" id="snipMask">' +
              '<div class="capture-selection" id="captureSel" style="left:340px;top:162px;width:560px;height:316px;">' +
                '<span class="capture-dim-pill" id="captureDim">560 × 316</span>' +
                '<svg class="capture-svg" id="captureSvg" viewBox="0 0 560 316"></svg>' +
                '<div class="capture-toolbar" id="captureToolbar">' +
                  '<button type="button" class="cap-tool-btn is-active" data-cap-tool="rect" id="capRectBtn"></button>' +
                  '<button type="button" class="cap-tool-btn" data-cap-tool="arrow" id="capArrowBtn"></button>' +
                  '<button type="button" class="cap-tool-btn is-done" id="capDoneBtn"></button>' +
                  '<button type="button" class="cap-tool-btn" id="capCancelBtn"></button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          /* SCENE 2: INSTANT MD + DRAG TO AI CHAT */
          '<div class="md-scene" id="sceneMd">' +
            '<div class="app-win ws-split">' +
              buildRailHtml('md') +
              '<div class="app-body">' +
                '<div class="app-caption-strip"><span>—</span><span>□</span><span>×</span></div>' +
                '<div class="app-header">' +
                  '<div class="app-header-left">' +
                    '<span class="app-view-title" id="mdWsTitle"></span>' +
                    '<span class="app-view-count" id="mdWsCount"></span>' +
                    '<span class="app-vdiv"></span>' +
                    '<button type="button" class="app-tool-btn" id="mdToggleNotepadBtn">' +
                      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>' +
                    '</button>' +
                  '</div>' +
                  '<div class="app-header-right">' +
                    '<div class="app-search-box" style="width:144px;">' +
                      '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#808080" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
                      '<input type="text" class="app-search-input" id="mdSearchInput" autocomplete="off" spellcheck="false">' +
                    '</div>' +
                  '</div>' +
                '</div>' +
                '<div class="app-grid-scroll"><div class="app-grid cols-3" id="mdGrid"></div></div>' +
                '<div class="app-toast" id="mdToast"></div>' +
              '</div>' +
            '</div>' +

            '<div class="dark-notepad" id="darkNotepad">' +
              '<div class="np-head">' +
                '<input type="text" class="np-title-input" id="npTitleInput" value="api-retry-spec.md">' +
                '<div class="np-actions">' +
                  '<button type="button" class="np-save-btn" id="npSaveBtn"></button>' +
                '</div>' +
              '</div>' +
              '<textarea class="np-editor-area" id="npTextarea" spellcheck="false"></textarea>' +
              '<div class="np-foot">' +
                '<span id="npFooterLeft"></span>' +
                '<span class="np-threshold-pill" id="npThresholdPill"></span>' +
              '</div>' +
            '</div>' +

            '<div class="ai-win">' +
              '<div class="ai-head">' +
                '<div style="display:flex;align-items:center;gap:8px;font-weight:600;">' +
                  '<span style="width:7px;height:7px;border-radius:50%;background:#10b981;"></span>' +
                  '<span id="aiHeaderTitle"></span>' +
                '</div>' +
                '<span style="font-family:var(--md-font-mono);font-size:10px;color:#6b7280;" id="aiHeaderMeta"></span>' +
              '</div>' +
              '<div class="ai-thread" id="aiThread"></div>' +
              '<div class="ai-composer-shell">' +
                '<div class="ai-composer" id="aiComposer">' +
                  '<div class="ai-drop-mask" id="aiDropMask">' +
                    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>' +
                    '<span id="aiDropMaskText"></span>' +
                  '</div>' +
                  '<div class="ai-md-chip" id="aiAttachChip" style="display:none;width:fit-content;">' +
                    '<span id="aiAttachChipText"></span>' +
                  '</div>' +
                  '<div class="ai-composer-row">' +
                    '<textarea class="ai-input" id="aiInput" rows="2"></textarea>' +
                    '<button type="button" class="ai-send-btn is-muted" id="aiSendBtn">' +
                      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>' +
                    '</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<div class="md-drag-ghost" id="mdDragGhost"></div>' +
          '</div>' +

          /* SCENE 3: LIVE TEXT OCR & IN-PLACE TRANSLATION */
          '<div class="md-scene" id="sceneOcr">' +
            '<div class="ocr-stage-wrap">' +
              '<div class="ocr-pin-card" id="ocrPinCard">' +
                '<div class="ocr-pin-topbar">' +
                  '<div style="display:flex;align-items:center;gap:8px;font-weight:600;">' +
                    '<span style="width:7px;height:7px;border-radius:50%;background:#2f6bff;"></span>' +
                    '<span id="ocrWinTitle"></span>' +
                  '</div>' +
                  '<span style="font-family:var(--md-font-mono);font-size:10.5px;color:#808080;" id="ocrWinMeta"></span>' +
                '</div>' +
                '<div class="ocr-pin-paper" id="ocrPaper">' +
                  '<div class="ocr-scan-beam" id="ocrScanBeam"></div>' +
                  '<div id="ocrBlocksHost"></div>' +
                  '<div class="ocr-capsule is-shown" id="ocrCapsule">' +
                    '<button type="button" class="ocr-cap-btn" id="ocrCopyBtn"></button>' +
                    '<button type="button" class="ocr-cap-btn is-primary" id="ocrTranslateBtn"></button>' +
                    '<button type="button" class="ocr-cap-btn" id="ocrSaveNoteBtn"></button>' +
                  '</div>' +
                  '<div class="ocr-fly-chip" id="ocrFlyChip"></div>' +
                '</div>' +
                '<div class="ocr-bottom-bar">' +
                  '<button type="button" class="ocr-bar-btn" id="ocrBarCopyBtn"></button>' +
                  '<button type="button" class="ocr-bar-btn" id="ocrBarToggleBtn"></button>' +
                  '<button type="button" class="ocr-bar-btn" id="ocrBarClearBtn">✕</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          /* SCENE 4: DARK CODE IDE + HIGH-CONTRAST LIGHT ARCHITECTURAL PIN + MAGNETIC DOCK */
          '<div class="md-scene" id="scenePin">' +
            '<div class="ide-win">' +
              '<div class="ide-tabs">' +
                '<div class="ide-tab-list">' +
                  '<div class="ide-tab is-active"><span style="color:#38bdf8;font-weight:700;">TS</span> retry-client.ts</div>' +
                  '<div class="ide-tab">stream-router.ts</div>' +
                  '<div class="ide-tab">rate-limit.ts</div>' +
                '</div>' +
                '<div style="font-family:var(--md-font-mono);font-size:11px;color:#6b7280;" id="ideProject"></div>' +
              '</div>' +
              '<div class="ide-main">' +
                '<div class="ide-tree">' +
                  '<div class="ide-dir">src / transport</div>' +
                  '<div class="ide-file is-active">retry-client.ts</div>' +
                  '<div class="ide-file">stream-router.ts</div>' +
                  '<div class="ide-file">rate-limit.ts</div>' +
                  '<div class="ide-dir" style="margin-top:12px;">src / worker</div>' +
                  '<div class="ide-file">queue.ts</div>' +
                  '<div class="ide-file">metrics.ts</div>' +
                '</div>' +
                '<div class="ide-code">' +
                  '<div class="ide-ln">' +
                    '<span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>10</span><span>11</span><span>12</span><span>13</span><span>14</span><span>15</span><span>16</span><span>17</span><span>18</span><span>19</span><span>20</span>' +
                  '</div>' +
                  '<div class="ide-src">' +
                    '<span><span class="tk-kw">import</span> { <span class="tk-ty">BackoffConfig</span>, <span class="tk-ty">RouteResult</span> } <span class="tk-kw">from</span> <span class="tk-str">"./types"</span>;</span>' +
                    '<span></span>' +
                    '<span><span class="tk-kw">export const</span> DEFAULT_POLICY: <span class="tk-ty">BackoffConfig</span> = {</span>' +
                    '<span>  initialDelayMs: <span class="tk-num">200</span>,</span>' +
                    '<span>  maxAttempts: <span class="tk-num">3</span>,</span>' +
                    '<span>  jitterRatio: <span class="tk-num">0.15</span></span>' +
                    '<span>};</span>' +
                    '<span></span>' +
                    '<span><span class="tk-cm">// Dispatch upstream request with exponential backoff and AbortSignal</span></span>' +
                    '<span><span class="tk-kw">export async function</span> <span class="tk-fn">dispatchGateway</span>(</span>' +
                    '<span>  endpoint: <span class="tk-ty">string</span>,</span>' +
                    '<span>  signal: <span class="tk-ty">AbortSignal</span></span>' +
                    '<span>): <span class="tk-ty">Promise</span>&lt;<span class="tk-ty">RouteResult</span>&gt; {</span>' +
                    '<span>  <span class="tk-kw">for</span> (<span class="tk-kw">let</span> step = <span class="tk-num">0</span>; step &lt; DEFAULT_POLICY.maxAttempts; step++) {</span>' +
                    '<span>    <span class="tk-kw">const</span> res = <span class="tk-kw">await</span> <span class="tk-fn">fetch</span>(endpoint, { signal });</span>' +
                    '<span>    <span class="tk-kw">if</span> (res.ok) <span class="tk-kw">return</span> res.<span class="tk-fn">json</span>();</span>' +
                    '<span>    <span class="tk-kw">const</span> waitMs = DEFAULT_POLICY.initialDelayMs * <span class="tk-ty">Math</span>.<span class="tk-fn">pow</span>(<span class="tk-num">2</span>, step);</span>' +
                    '<span>    <span class="tk-kw">await</span> <span class="tk-fn">sleepWithJitter</span>(waitMs, DEFAULT_POLICY.jitterRatio, signal);</span>' +
                    '<span>  }</span>' +
                    '<span>  <span class="tk-kw">throw new</span> <span class="tk-ty">Error</span>(<span class="tk-str">"Gateway retries exhausted"</span>);</span>' +
                    '<span>}</span>' +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div class="ide-foot">' +
                '<span>main · gateway-service</span>' +
                '<span>Ln 14, Col 38 · UTF-8 · TypeScript</span>' +
              '</div>' +
            '</div>' +

            '<div class="pin-card" id="pinCard">' +
              '<div class="pin-card-head">' +
                '<div class="pin-card-name">' +
                  '<span style="width:7px;height:7px;border-radius:50%;background:#2f6bff;"></span>' +
                  '<span id="pinCardTitle"></span>' +
                '</div>' +
                '<div class="pin-head-right">' +
                  '<input type="range" class="pin-opacity-slider" id="pinOpacitySlider" min="25" max="100" value="100" aria-label="Opacity">' +
                  '<span class="pin-hud-pill" id="pinHudPill">100%</span>' +
                '</div>' +
              '</div>' +
              '<div class="pin-body">' +
                '<div class="diag-row">' +
                  '<div class="diag-node is-blue"><div class="diag-k">Edge Ingress</div><div class="diag-v">14 ms</div></div>' +
                  '<span style="color:#94a3b8;font-weight:700;">→</span>' +
                  '<div class="diag-node"><div class="diag-k">Rate Limit</div><div class="diag-v">429 Check</div></div>' +
                  '<span style="color:#94a3b8;font-weight:700;">→</span>' +
                  '<div class="diag-node"><div class="diag-k">Backoff</div><div class="diag-v">200ms × 2ⁿ</div></div>' +
                  '<span style="color:#94a3b8;font-weight:700;">→</span>' +
                  '<div class="diag-node is-green"><div class="diag-k">SSE Stream</div><div class="diag-v">200 OK</div></div>' +
                '</div>' +
                '<div class="diag-metrics">' +
                  '<div class="diag-metric"><span>INITIAL</span><span>200 ms</span></div>' +
                  '<div class="diag-metric"><span>JITTER</span><span>≤ 15%</span></div>' +
                  '<div class="diag-metric"><span>RESOLUTION</span><span>922 × 680</span></div>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<div class="dock-glow-bar" id="dockGlowBar"></div>' +

            '<div class="dock-capsule" id="dockCapsule">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e5e7eb" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
                '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>' +
              '</svg>' +
              '<div class="dock-grab-bar"></div>' +
            '</div>' +

            '<div class="dock-popover" id="dockPopover">' +
              '<div class="dock-pop-thumb">' +
                '<div style="font-size:10px;font-weight:700;color:#0f172a;display:flex;justify-content:space-between;">' +
                  '<span>API Gateway Spec</span>' +
                  '<span style="color:#2f6bff;font-family:var(--md-font-mono);">200 OK</span>' +
                '</div>' +
                '<div class="diag-row" style="transform:scale(0.94);transform-origin:left;">' +
                  '<div class="diag-node is-blue" style="padding:5px 3px;"><div class="diag-k" style="font-size:8.5px;">Ingress</div></div>' +
                  '<div class="diag-node" style="padding:5px 3px;"><div class="diag-k" style="font-size:8.5px;">Backoff</div></div>' +
                  '<div class="diag-node is-green" style="padding:5px 3px;"><div class="diag-k" style="font-size:8.5px;">Stream</div></div>' +
                '</div>' +
              '</div>' +
              '<div class="dock-pop-foot">' +
                '<span class="dock-pop-title" id="dockPopTitle"></span>' +
                '<span class="dock-pop-dim">922 × 680</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          /* VIRTUAL DIRECTOR CURSOR LAYER */
          '<div class="md-cursor-layer" id="mdCursorLayer">' +
            '<div class="md-ripple" id="mdRipple"></div>' +
            '<div class="md-wheel-pill" id="mdWheelPill">' +
              '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="2.2"><rect x="6" y="3" width="12" height="18" rx="6"/><line x1="12" y1="7" x2="12" y2="11"/></svg>' +
              '<span id="mdWheelText"></span>' +
            '</div>' +
            '<svg class="md-cursor" id="mdCursor" viewBox="0 0 24 24" fill="none">' +
              '<path d="M4 2.5L19.5 13.2L12.4 14.3L9.2 21L4 2.5Z" fill="#0b0c10" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round"/>' +
            '</svg>' +
          '</div>' +
        '</div>' +
      '</div>';

    scaler = document.getElementById('mdScaler');
    camera = document.getElementById('mdCamera');
    cursorEl = document.getElementById('mdCursor');
    rippleEl = document.getElementById('mdRipple');
    wheelPillEl = document.getElementById('mdWheelPill');
    wheelTextEl = document.getElementById('mdWheelText');

    scenes.workspace = document.getElementById('sceneWorkspace');
    scenes.md = document.getElementById('sceneMd');
    scenes.ocr = document.getElementById('sceneOcr');
    scenes.pin = document.getElementById('scenePin');
  }

  /* =========================================================================
     Reactive View Renderers (Gallery, Workspaces, OCR, AI Thread, Pins)
     ========================================================================= */
  function getFilteredItems(category, query) {
    var q = (query || '').trim().toLowerCase();
    return state.items.filter(function (it) {
      if (category !== 'all' && it.kind !== category) return false;
      if (!q) return true;
      var hay = (it.titleZh + ' ' + it.titleEn + ' ' + (it.textZh || '') + ' ' + (it.textEn || '') + ' ' + it.kind).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function syncRailActive(scope, cat) {
    if (!root) return;
    root.querySelectorAll('[data-rail-scope="' + scope + '"][data-rail-cat]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-rail-cat') === cat);
    });
  }

  function renderGalleries(highlightFirst) {
    var wsGrid = document.getElementById('wsGrid');
    var wsTitle = document.getElementById('wsTitle');
    var wsCount = document.getElementById('wsCount');
    var catNames = { all: T('all'), image: T('images'), note: T('notes'), doc: T('docs'), workspaces: T('workspaces') };
    if (wsTitle) wsTitle.textContent = catNames[state.category] || T('all');
    syncRailActive('ws', state.category);

    if (state.category === 'workspaces') {
      var q = (state.search || '').trim().toLowerCase();
      var list = state.workspaces.filter(function (w) {
        if (!q) return true;
        return (w.nameZh + ' ' + w.nameEn).toLowerCase().indexOf(q) !== -1;
      });
      if (wsCount) wsCount.textContent = list.length + ' ' + T('itemsUnit');
      if (wsGrid) {
        wsGrid.innerHTML = list.length
          ? list.map(buildWorkspaceCardMarkup).join('')
          : '<div class="app-empty" style="grid-column:1/-1;">' + escHtml(T('emptySearch')) + '</div>';
        if (highlightFirst && wsGrid.firstElementChild) {
          wsGrid.firstElementChild.classList.add('is-new-glow');
        }
      }
    } else {
      var wsItems = getFilteredItems(state.category, state.search);
      if (wsCount) wsCount.textContent = wsItems.length + ' ' + T('itemsUnit');
      if (wsGrid) {
        wsGrid.innerHTML = wsItems.length
          ? wsItems.map(function (it) { return buildCardMarkup(it, true); }).join('')
          : '<div class="app-empty" style="grid-column:1/-1;">' + escHtml(T('emptySearch')) + '</div>';
        if (highlightFirst && wsGrid.firstElementChild) {
          wsGrid.firstElementChild.classList.add('is-new-glow');
        }
      }
    }

    var mdSearchVal = (document.getElementById('mdSearchInput') || {}).value || '';
    var mdItems = getFilteredItems('all', mdSearchVal);
    var mdGrid = document.getElementById('mdGrid');
    var mdTitle = document.getElementById('mdWsTitle');
    var mdCount = document.getElementById('mdWsCount');
    if (mdTitle) mdTitle.textContent = T('all');
    if (mdCount) mdCount.textContent = mdItems.length + ' ' + T('itemsUnit');
    if (mdGrid) {
      mdGrid.innerHTML = mdItems.slice(0, 6).map(function (it) { return buildCardMarkup(it, false); }).join('');
    }

    var wsPinStatus = document.getElementById('wsPinStatus');
    if (wsPinStatus) wsPinStatus.textContent = state.activePins + ' ' + T('pinsRunning');
    var savePopMeta = document.getElementById('wsSavePopMeta');
    if (savePopMeta) savePopMeta.textContent = Math.max(1, state.activePins) + ' ' + T('wsMetaPins');
  }

  function createWorkspaceRecord(customName, isDemo) {
    var nameStr = (customName || '').trim() || T('saveWsDefaultName');
    var wsId = isDemo ? 'demo-ws-saved' : ('ws-' + Date.now());
    state.workspaces = state.workspaces.filter(function (w) { return w.id !== wsId; });
    var count = Math.max(2, state.activePins);
    state.workspaces.unshift({
      id: wsId,
      nameZh: isDemo ? I18N.zh.saveWsDefaultName : nameStr,
      nameEn: isDemo ? I18N.en.saveWsDefaultName : nameStr,
      pinCount: count,
      docCount: 1,
      noteCount: 1,
      active: false,
      timeZh: I18N.zh.wsJustNow,
      timeEn: I18N.en.wsJustNow,
      tiles: [
        { kind: 'image', thumb: 'annotated' },
        { kind: 'doc', titleZh: 'cache-invalidation.md', titleEn: 'cache-invalidation.md', excerptZh: '写库后广播版本号，L1 15s 兜底', excerptEn: 'Broadcast version ticks, 15s L1 cap' },
        { kind: 'image', thumb: 'metrics' },
        { kind: 'note', titleZh: 'Prompt 片段', titleEn: 'Prompt Snippet', excerptZh: '透传 AbortSignal 与退避阈值', excerptEn: 'Forward AbortSignal & backoff' }
      ]
    });
    return state.workspaces[0];
  }

  function renderOcrBlocks() {
    var host = document.getElementById('ocrBlocksHost');
    if (!host) return;
    host.innerHTML = OCR_BLOCKS.map(function (b) {
      var sel = !!state.ocrSelected[b.id];
      var tr = sel && state.ocrTranslated;
      var text = tr ? b.zh : b.en;
      return '<div class="ocr-block' + (sel ? ' is-selected' : '') + (tr ? ' is-translated' : '') + '" data-ocr-block="' + b.id + '">' +
        '<div class="ocr-block-kicker">' + escHtml(b.kicker) + '</div>' +
        '<div class="ocr-block-text">' + escHtml(text) + '</div>' +
      '</div>';
    }).join('');

    var hasAny = OCR_BLOCKS.some(function (b) { return !!state.ocrSelected[b.id]; });
    var cap = document.getElementById('ocrCapsule');
    if (cap) cap.classList.toggle('is-shown', hasAny);

    var trBtn = document.getElementById('ocrTranslateBtn');
    if (trBtn) trBtn.textContent = state.ocrTranslated ? T('ocrOriginal') : T('ocrTranslate');
    var barToggle = document.getElementById('ocrBarToggleBtn');
    if (barToggle) {
      barToggle.textContent = state.ocrTranslated ? T('ocrBarToggleToEn') : T('ocrBarToggleToZh');
      barToggle.classList.toggle('is-active', state.ocrTranslated);
    }
  }

  function renderAiWelcome() {
    var thread = document.getElementById('aiThread');
    if (!thread) return;
    thread.innerHTML =
      '<div class="ai-row">' +
        '<div class="ai-badge">AI</div>' +
        '<div style="font-size:12px;line-height:1.58;color:#9ba0ae;">' + escHtml(T('aiWelcome')) + '</div>' +
      '</div>';
  }

  function syncNotepadBadge(taId, pillId) {
    var ta = document.getElementById(taId || 'npTextarea');
    var pill = document.getElementById(pillId || 'npThresholdPill');
    if (!ta || !pill) return;
    var len = ta.value.trim().length;
    var isMd = len >= 350;
    pill.classList.toggle('is-md', isMd);
    pill.textContent = isMd ? T('npBadgeMd') : (len + ' ' + T('charsUnit') + ' · ' + T('npBadgeShort'));
  }

  function syncComposerState() {
    var input = document.getElementById('aiInput');
    var chip = document.getElementById('aiAttachChip');
    var sendBtn = document.getElementById('aiSendBtn');
    if (!input || !sendBtn) return;

    if (state.aiAttachment) {
      if (chip) chip.style.display = 'inline-flex';
      var chipText = document.getElementById('aiAttachChipText');
      if (chipText) chipText.textContent = state.aiAttachment.label;
    } else if (chip) {
      chip.style.display = 'none';
    }
    var ready = Boolean(input.value.trim() || state.aiAttachment);
    sendBtn.classList.toggle('is-muted', !ready);
  }

  function syncPinManualVisual() {
    var card = document.getElementById('pinCard');
    var cap = document.getElementById('dockCapsule');
    var pop = document.getElementById('dockPopover');
    var pill = document.getElementById('pinHudPill');
    var slider = document.getElementById('pinOpacitySlider');
    if (!card || !cap || !pop) return;

    if (state.pinDocked) {
      card.style.opacity = '0';
      card.style.pointerEvents = 'none';
      cap.style.opacity = '1';
      cap.style.transform = 'translate3d(0,0,0)';
      cap.classList.add('is-interactive');
      pop.style.opacity = state.pinHoverPop ? '1' : '0';
      pop.style.transform = state.pinHoverPop ? 'translate3d(0,0,0) scale(1)' : 'translate3d(14px,0,0) scale(0.92)';
    } else {
      card.style.pointerEvents = 'auto';
      card.style.left = state.pinPos.x.toFixed(1) + 'px';
      card.style.top = state.pinPos.y.toFixed(1) + 'px';
      card.style.opacity = String(state.pinOpacity);
      card.style.transform = 'scale(1) rotate(0deg)';
      cap.style.opacity = '0';
      cap.style.transform = 'translate3d(48px,0,0)';
      cap.classList.remove('is-interactive');
      pop.style.opacity = '0';
    }

    var pct = Math.round(state.pinOpacity * 100);
    if (pill) {
      pill.textContent = T('pinOpacityPrefix') + ' ' + pct + '%';
      pill.style.opacity = state.pinOpacity < 0.99 ? '1' : '0';
    }
    if (slider) slider.value = String(pct);
  }

  function showToast(scopeId, message) {
    var el = document.getElementById(scopeId);
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-shown'); }, 1800);
  }

  function syncStaticLabels() {
    var map = {
      wsCaptureText: 'captureBtn',
      wsBtnRestore: 'restoreAll',
      wsBtnDock: 'dockAll',
      wsBtnClose: 'closeAll',
      wsBtnSaveWs: 'saveWorkspace',
      wsSavePopTitle: 'saveWsTitle',
      wsSaveConfirmBtn: 'saveWsConfirm',
      wsSaveCancelBtn: 'saveWsCancel',
      wsNpSaveBtn: 'npSave',
      wsNpCloseBtn: 'npClose',
      wsNpFooterLeft: 'npFooterLeft',
      wsFloatPinTitle: 'wsPinFloatTitle',
      capRectBtn: 'capRect',
      capArrowBtn: 'capArrow',
      capDoneBtn: 'capDone',
      capCancelBtn: 'capCancel',
      npSaveBtn: 'npSave',
      npFooterLeft: 'npFooterLeft',
      aiHeaderTitle: 'aiHeader',
      aiHeaderMeta: 'aiHeaderMeta',
      ocrWinTitle: 'ocrWinTitle',
      ocrWinMeta: 'ocrWinMeta',
      ocrCopyBtn: 'ocrCopy',
      ocrSaveNoteBtn: 'ocrSaveNote',
      ocrBarCopyBtn: 'ocrBarCopy',
      pinCardTitle: 'pinTitle',
      dockPopTitle: 'popTitle',
      ideProject: 'ideProject'
    };
    for (var id in map) {
      var el = document.getElementById(id);
      if (el) el.textContent = T(map[id]);
    }
    if (root) {
      root.querySelectorAll('[data-tip-key]').forEach(function (btn) {
        btn.title = T(btn.getAttribute('data-tip-key'));
      });
    }
    var wsSearch = document.getElementById('wsSearchInput');
    if (wsSearch) wsSearch.placeholder = T('searchPlaceholder');
    var mdSearch = document.getElementById('mdSearchInput');
    if (mdSearch) mdSearch.placeholder = T('searchPlaceholder');
    var aiInput = document.getElementById('aiInput');
    if (aiInput) aiInput.placeholder = T('aiInputPlaceholder');
    var npTitle = document.getElementById('npTitleInput');
    if (npTitle) npTitle.placeholder = T('npTitlePlaceholder');
    var wsNpTitle = document.getElementById('wsNpTitleInput');
    if (wsNpTitle) {
      wsNpTitle.placeholder = T('npTitlePlaceholder');
      if (!state.manual) wsNpTitle.value = T('wsNpTitle');
    }
    var wsNew = document.getElementById('wsNewNoteBtn');
    if (wsNew) wsNew.title = T('newNoteTip');
    var mdNew = document.getElementById('mdToggleNotepadBtn');
    if (mdNew) mdNew.title = T('newNoteTip');

    renderGalleries(false);
    renderOcrBlocks();
    var thread = document.getElementById('aiThread');
    if (!state.manual || (thread && thread.children.length <= 1)) {
      renderAiWelcome();
    }
    syncNotepadBadge('npTextarea', 'npThresholdPill');
    syncNotepadBadge('wsNpTextarea', 'wsNpThresholdPill');
    syncPinManualVisual();
  }

  /* =========================================================================
     Viewport Scaler & Desktop Stage-Width Alignment + Smooth Camera Synthesis
     ========================================================================= */
  function syncScale() {
    if (!root || !scaler) return;
    var rect = root.getBoundingClientRect();
    if (rect.width > 0) {
      scaler.style.transform = 'scale(' + (rect.width / 1280) + ')';
    }
    var fold = document.getElementById('aboveFold');
    var heroStage = document.getElementById('heroStage');
    if (fold && heroStage) {
      if (window.innerWidth >= 900) {
        var sw = heroStage.getBoundingClientRect().width;
        if (sw >= 640) {
          fold.style.setProperty('--stage-sync-w', Math.round(sw) + 'px');
        }
      } else {
        fold.style.removeProperty('--stage-sync-w');
      }
    }
  }

  function commitCameraTransform(scale, fx, fy, opacity) {
    cameraCurrent.s = scale;
    cameraCurrent.x = fx;
    cameraCurrent.y = fy;
    var tx = 640 - fx * scale;
    var ty = 360 - fy * scale;
    tx = Math.min(0, Math.max(1280 - 1280 * scale, tx));
    ty = Math.min(0, Math.max(720 - 720 * scale, ty));
    camera.style.transform = 'translate3d(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,0) scale(' + scale.toFixed(4) + ')';
    camera.style.opacity = String(opacity);
  }

  function applyCamera(scale, fx, fy, opacity) {
    cameraTarget.s = scale;
    cameraTarget.x = fx;
    cameraTarget.y = fy;
    cameraTarget.op = opacity;
    if (cameraSmoothBlend > 0) {
      var k = 0.16;
      commitCameraTransform(
        lerp(cameraCurrent.s, scale, k),
        lerp(cameraCurrent.x, fx, k),
        lerp(cameraCurrent.y, fy, k),
        opacity
      );
    } else {
      commitCameraTransform(scale, fx, fy, opacity);
    }
  }

  function applyRipple(t, triggers) {
    for (var i = 0; i < triggers.length; i++) {
      var tr = triggers[i];
      var dt = t - tr[0];
      if (dt >= 0 && dt <= 0.42) {
        var p = easeOutQuint(dt / 0.42);
        rippleEl.style.transform = 'translate3d(' + tr[1] + 'px,' + tr[2] + 'px,0) scale(' + lerp(0.24, 1.44, p).toFixed(3) + ')';
        rippleEl.style.opacity = String(((1 - p) * 0.92).toFixed(3));
        return;
      }
    }
    rippleEl.style.opacity = '0';
  }

  /* =========================================================================
     SCENE 1 AUTO-DIRECTOR: 30.0s PANORAMIC WORKSPACE TOUR
     0.0-5.0s   Gallery browse & category filter
     5.0-11.5s  Capture & vector annotation
     11.5-17.0s Dark notepad typing & >=350 MD flip
     17.0-22.5s Quick-pin -> float drag -> wheel opacity -> edge dock
     22.5-28.2s + Save Workspace popover -> 5th rail Workspaces view -> Restore hover
     28.2-30.0s Return to All gallery & seamless loop
     ========================================================================= */
  function renderDirectorWorkspace(t) {
    var fade = Math.min(easeOutCubic(seg(t, 0.0, 0.35)), 1 - easeInOutCubic(seg(t, 29.45, 30.0)));
    var cScale = 1.0, cX = 640, cY = 360, p;

    if (t < 5.2) {
      cScale = 1.0; cX = 640; cY = 360;
    } else if (t < 10.7) {
      p = easeInOutCubic(seg(t, 5.85, 6.8));
      cScale = lerp(1.0, 1.15, p); cX = lerp(640, 620, p); cY = lerp(360, 322, p);
    } else if (t < 11.8) {
      p = easeInOutCubic(seg(t, 10.7, 11.45));
      cScale = lerp(1.15, 1.06, p); cX = lerp(620, 340, p); cY = lerp(322, 230, p);
    } else if (t < 16.5) {
      p = easeInOutCubic(seg(t, 12.25, 13.1));
      cScale = lerp(1.06, 1.12, p); cX = lerp(340, 620, p); cY = lerp(230, 316, p);
    } else if (t < 17.8) {
      p = easeInOutCubic(seg(t, 16.5, 17.4));
      cScale = lerp(1.12, 1.04, p); cX = lerp(620, 420, p); cY = lerp(316, 280, p);
    } else if (t < 22.4) {
      p = easeInOutCubic(seg(t, 18.2, 19.2));
      cScale = lerp(1.04, 1.1, p); cX = lerp(420, 910, p); cY = lerp(280, 340, p);
    } else if (t < 25.1) {
      p = easeInOutCubic(seg(t, 22.5, 23.4));
      cScale = lerp(1.1, 1.14, p); cX = lerp(910, 1060, p); cY = lerp(340, 610, p);
    } else if (t < 28.2) {
      p = easeInOutCubic(seg(t, 25.1, 26.2));
      cScale = lerp(1.14, 1.08, p); cX = lerp(1060, 360, p); cY = lerp(610, 290, p);
    } else {
      p = easeInOutCubic(seg(t, 28.2, 29.3));
      cScale = lerp(1.08, 1.0, p); cX = lerp(360, 640, p); cY = lerp(290, 360, p);
    }
    applyCamera(cScale, cX, cY, fade);

    var capBtn = document.getElementById('wsCaptureBtn');
    var capOverlay = document.getElementById('snipMask');
    var capSel = document.getElementById('captureSel');
    var capDim = document.getElementById('captureDim');
    var capSvg = document.getElementById('captureSvg');
    var capToolbar = document.getElementById('captureToolbar');
    var wsGrid = document.getElementById('wsGrid');
    var wsNp = document.getElementById('wsQuickNotepad');
    var wsNpTitle = document.getElementById('wsNpTitleInput');
    var wsNpTa = document.getElementById('wsNpTextarea');
    var wsNpPill = document.getElementById('wsNpThresholdPill');
    var wsNpSave = document.getElementById('wsNpSaveBtn');
    var wsFloatPin = document.getElementById('wsFloatPin');
    var wsFloatHud = document.getElementById('wsFloatPinHud');
    var wsDockMini = document.getElementById('wsDockMini');
    var wsSavePop = document.getElementById('wsSavePopover');
    var wsSaveInput = document.getElementById('wsSaveNameInput');
    var wsSaveConfirm = document.getElementById('wsSaveConfirmBtn');

    var phase = t < 2.45 ? 'all-init'
      : t < 4.15 ? 'cat-image'
      : t < 10.65 ? 'all-clean'
      : t < 16.1 ? 'captured'
      : t < 17.95 ? 'noted'
      : t < 24.65 ? 'pinned'
      : t < 25.85 ? 'ws-created'
      : t < 28.65 ? 'ws-view'
      : 'all-end';

    if (phase !== lastWsDemoPhase) {
      lastWsDemoPhase = phase;
      state.search = '';
      var searchEl = document.getElementById('wsSearchInput');
      if (searchEl) searchEl.value = '';

      if (phase === 'all-init' || phase === 'all-end') {
        state.category = 'all';
        state.activePins = 2;
        state.items = state.items.filter(function (it) { return it.id !== 'demo-cap-1' && it.id !== 'demo-note-1'; });
        state.workspaces = state.workspaces.filter(function (w) { return w.id !== 'demo-ws-saved'; });
        renderGalleries(false);
      } else if (phase === 'cat-image') {
        state.category = 'image';
        renderGalleries(false);
      } else if (phase === 'all-clean') {
        state.category = 'all';
        renderGalleries(false);
      } else if (phase === 'captured') {
        state.category = 'all';
        if (!state.items.some(function (it) { return it.id === 'demo-cap-1'; })) {
          state.items.unshift({
            id: 'demo-cap-1',
            kind: 'image',
            thumb: 'annotated',
            titleZh: '标注截图_231508.png',
            titleEn: 'annotated-capture.png'
          });
        }
        renderGalleries(true);
      } else if (phase === 'noted') {
        state.category = 'all';
        if (!state.items.some(function (it) { return it.id === 'demo-note-1'; })) {
          state.items.unshift({
            id: 'demo-note-1',
            kind: 'doc',
            titleZh: 'cache-invalidation.md',
            titleEn: 'cache-invalidation.md',
            textZh: T('wsNpBase') + T('wsNpExtra'),
            textEn: I18N.en.wsNpBase + I18N.en.wsNpExtra,
            chars: 386
          });
        }
        renderGalleries(true);
        showToast('wsToast', T('toastSavedMd'));
      } else if (phase === 'pinned') {
        state.activePins = 3;
        renderGalleries(false);
        showToast('wsToast', T('toastPinned'));
      } else if (phase === 'ws-created') {
        createWorkspaceRecord(T('saveWsDefaultName'), true);
        renderGalleries(false);
        showToast('wsToast', T('toastSavedWs') + T('saveWsDefaultName'));
      } else if (phase === 'ws-view') {
        state.category = 'workspaces';
        renderGalleries(true);
      }
    }

    /* Subtle hover highlight during 0.3-2.0s gallery browse & 17.2-18.0s quick-pin */
    if (wsGrid) {
      var cards = wsGrid.children;
      for (var ci = 0; ci < cards.length; ci++) {
        var shouldHover =
          (t >= 0.35 && t < 0.95 && ci === 0) ||
          (t >= 0.95 && t < 1.55 && ci === 1) ||
          (t >= 1.55 && t < 2.05 && ci === 2) ||
          (t >= 17.15 && t < 18.05 && ci === 1);
        cards[ci].classList.toggle('is-hovered', shouldHover);
      }
      if (state.category === 'workspaces' && cards.length > 0) {
        var restoreBtn = cards[0].querySelector('.ws-restore-pill');
        if (restoreBtn) restoreBtn.classList.toggle('is-hovered', t >= 26.8 && t < 28.05);
      }
    }

    /* Capture button & Overlay (5.0-10.65s) */
    if (capBtn) capBtn.classList.toggle('is-pressed', t >= 5.65 && t < 5.95);
    var capOpen = t >= 5.88 && t < 10.65;
    if (capOverlay) capOverlay.classList.toggle('is-open', capOpen);
    if (capOpen && capSel && capSvg) {
      var dragP = springEase(seg(t, 6.2, 7.35));
      var selW = Math.round(lerp(28, 560, clamp01(dragP)));
      var selH = Math.round(lerp(20, 316, clamp01(dragP)));
      capSel.style.left = '340px';
      capSel.style.top = '162px';
      capSel.style.width = selW + 'px';
      capSel.style.height = selH + 'px';
      if (capDim) capDim.textContent = selW + ' × ' + selH;
      if (capToolbar) capToolbar.style.opacity = t >= 7.3 ? '1' : '0';

      var rectP = easeOutCubic(seg(t, 7.65, 8.65));
      var arrowP = easeOutCubic(seg(t, 8.8, 9.7));
      var svgHtml = '';
      if (rectP > 0.01) {
        svgHtml += '<rect x="88" y="68" width="' + (236 * rectP).toFixed(1) + '" height="' + (130 * rectP).toFixed(1) + '" rx="6" fill="rgba(248,113,113,0.08)" stroke="#f87171" stroke-width="2.5"/>';
      }
      if (arrowP > 0.01) {
        var ax2 = lerp(452, 342, arrowP).toFixed(1);
        var ay2 = lerp(234, 146, arrowP).toFixed(1);
        svgHtml += '<line x1="452" y1="234" x2="' + ax2 + '" y2="' + ay2 + '" stroke="#f87171" stroke-width="2.8" stroke-linecap="round"/>';
        if (arrowP > 0.84) {
          svgHtml += '<polygon points="338,142 354,145 345,157" fill="#f87171"/>';
        }
      }
      capSvg.innerHTML = svgHtml;
    }

    /* Quick In-Workspace Dark Notepad (12.25-16.25s) */
    var npOpen = t >= 12.25 && t < 16.25;
    if (wsNp) wsNp.classList.toggle('is-open', npOpen);
    if (npOpen) {
      if (wsNpTitle) wsNpTitle.value = T('wsNpTitle');
      var baseN = T('wsNpBase');
      var extraN = T('wsNpExtra');
      var typP = seg(t, 12.6, 15.25);
      if (wsNpTa) wsNpTa.value = baseN + extraN.slice(0, Math.floor(typP * extraN.length));
      var curLen = Math.round(lerp(298, 386, typP));
      var isMd = curLen >= 350;
      if (wsNpPill) {
        wsNpPill.classList.toggle('is-md', isMd);
        wsNpPill.textContent = isMd ? T('npBadgeMd') : (curLen + ' ' + T('charsUnit'));
      }
      if (wsNpSave) wsNpSave.classList.toggle('is-pressed', t >= 15.95 && t < 16.22);
    }

    /* Floating Mini Pin + Wheel Opacity + Edge Dock (18.0-28.4s) */
    var fpOp = 0, fpX = 760, fpY = 160, fpScale = 1, fpTilt = 0, fpHudPct = 100;
    var dockOp = 0, dockTx = 44;
    if (t >= 18.0 && t < 18.85) {
      var inP = easeOutBack(seg(t, 18.0, 18.65));
      fpOp = easeOutCubic(seg(t, 18.0, 18.4));
      fpScale = lerp(0.84, 1.0, clamp01(inP));
      fpX = 740; fpY = 162;
    } else if (t >= 18.85 && t < 20.0) {
      p = easeInOutCubic(seg(t, 18.9, 19.9));
      fpOp = 1;
      fpX = lerp(740, 816, p);
      fpY = lerp(162, 224, p);
      fpTilt = 1.5 * Math.sin(p * Math.PI);
    } else if (t >= 20.0 && t < 21.35) {
      fpX = 816; fpY = 224;
      p = easeInOutCubic(seg(t, 20.05, 21.05));
      fpOp = lerp(1.0, 0.52, p);
      fpHudPct = Math.round(fpOp * 100);
    } else if (t >= 21.35 && t < 22.35) {
      var dp = easeInOutCubic(seg(t, 21.35, 22.05));
      fpX = lerp(816, 1236, dp);
      fpY = lerp(224, 312, dp);
      fpScale = lerp(1.0, 0.16, dp);
      fpOp = lerp(0.88, 0, dp);
      fpTilt = 1.6 * Math.sin(dp * Math.PI);
      var cp = easeOutBack(seg(t, 21.85, 22.3));
      dockOp = clamp01(cp);
      dockTx = lerp(44, 0, clamp01(cp));
    } else if (t >= 22.35 && t < 28.4) {
      dockOp = 1; dockTx = 0;
    } else if (t >= 28.4 && t < 29.1) {
      var outD = easeInOutCubic(seg(t, 28.4, 29.0));
      dockOp = 1 - outD; dockTx = lerp(0, 44, outD);
    }

    if (wsFloatPin) {
      wsFloatPin.style.opacity = String(fpOp.toFixed(3));
      wsFloatPin.style.left = fpX.toFixed(1) + 'px';
      wsFloatPin.style.top = fpY.toFixed(1) + 'px';
      wsFloatPin.style.transform = 'scale(' + fpScale.toFixed(3) + ') rotate(' + fpTilt.toFixed(2) + 'deg)';
    }
    if (wsFloatHud) wsFloatHud.textContent = fpHudPct + '%';
    if (wsDockMini) {
      wsDockMini.style.opacity = String(dockOp.toFixed(3));
      wsDockMini.style.transform = 'translate3d(' + dockTx.toFixed(1) + 'px,0,0)';
    }

    /* Inline Save-Workspace Popover (23.25-24.75s) */
    var savePopOpen = t >= 23.25 && t < 24.75;
    if (wsSavePop) wsSavePop.classList.toggle('is-open', savePopOpen);
    if (savePopOpen && wsSaveInput) {
      var targetName = T('saveWsDefaultName');
      var nameP = seg(t, 23.45, 24.25);
      wsSaveInput.value = targetName.slice(0, Math.max(1, Math.floor(nameP * targetName.length)));
    }
    if (wsSaveConfirm) wsSaveConfirm.classList.toggle('is-pressed', t >= 24.55 && t < 24.75);

    /* Virtual Cursor Path (Smooth Spring Glides Across All 30s) */
    var cx = 238, cy = 180;
    if (t < 0.95) {
      p = easeOutQuint(seg(t, 0.1, 0.85));
      cx = lerp(640, 238, p); cy = lerp(360, 180, p);
    } else if (t < 1.55) {
      p = easeInOutCubic(seg(t, 0.95, 1.45));
      cx = lerp(238, 526, p); cy = 180;
    } else if (t < 2.05) {
      p = easeInOutCubic(seg(t, 1.55, 1.98));
      cx = lerp(526, 814, p); cy = 180;
    } else if (t < 2.55) {
      p = easeInOutCubic(seg(t, 2.05, 2.42));
      cx = lerp(814, 49, p); cy = lerp(180, 153, p);
    } else if (t < 4.25) {
      p = easeInOutCubic(seg(t, 3.65, 4.12));
      cx = 49; cy = lerp(153, 105, p);
    } else if (t < 5.88) {
      p = easeInOutCubic(seg(t, 4.95, 5.7));
      cx = lerp(49, 1164, p); cy = lerp(105, 64, p);
    } else if (t < 6.2) {
      p = easeOutCubic(seg(t, 5.88, 6.2));
      cx = lerp(1164, 340, p); cy = lerp(64, 162, p);
    } else if (t < 7.35) {
      p = springEase(seg(t, 6.2, 7.35));
      cx = lerp(340, 900, clamp01(p)); cy = lerp(162, 478, clamp01(p));
    } else if (t < 8.65) {
      p = easeOutCubic(seg(t, 7.65, 8.65));
      cx = lerp(428, 664, p); cy = lerp(230, 360, p);
    } else if (t < 9.75) {
      p = easeOutCubic(seg(t, 8.8, 9.7));
      cx = lerp(792, 682, p); cy = lerp(396, 308, p);
    } else if (t < 10.65) {
      p = easeInOutCubic(seg(t, 9.85, 10.48));
      cx = lerp(682, 804, p); cy = lerp(308, 506, p);
    } else if (t < 12.35) {
      p = easeInOutCubic(seg(t, 11.45, 12.2));
      cx = lerp(804, 218, p); cy = lerp(506, 64, p);
    } else if (t < 16.2) {
      p = easeInOutCubic(seg(t, 15.25, 16.0));
      cx = lerp(620, 822, p); cy = lerp(300, 139, p);
    } else if (t < 18.0) {
      p = easeInOutCubic(seg(t, 17.0, 17.85));
      cx = lerp(822, 636, p); cy = lerp(139, 224, p);
    } else if (t < 18.9) {
      p = easeOutCubic(seg(t, 18.2, 18.85));
      cx = lerp(636, 910, p); cy = lerp(224, 178, p);
    } else if (t < 20.0) {
      p = easeInOutCubic(seg(t, 18.9, 19.9));
      cx = lerp(910, 986, p); cy = lerp(178, 240, p);
    } else if (t < 21.35) {
      cx = 986; cy = 266;
    } else if (t < 22.15) {
      p = easeInOutCubic(seg(t, 21.35, 22.05));
      cx = lerp(986, 1244, p); cy = lerp(266, 330, p);
    } else if (t < 23.35) {
      p = easeInOutCubic(seg(t, 22.45, 23.2));
      cx = lerp(1244, 1192, p); cy = lerp(330, 690, p);
    } else if (t < 24.75) {
      p = easeInOutCubic(seg(t, 24.1, 24.6));
      cx = lerp(1192, 1200, p); cy = lerp(690, 642, p);
    } else if (t < 25.95) {
      p = easeInOutCubic(seg(t, 24.95, 25.8));
      cx = lerp(1200, 49, p); cy = lerp(642, 297, p);
    } else if (t < 28.2) {
      p = easeInOutCubic(seg(t, 26.2, 26.95));
      cx = lerp(49, 138, p); cy = lerp(297, 304, p);
    } else {
      p = easeInOutCubic(seg(t, 28.2, 28.62));
      cx = lerp(138, 49, p); cy = lerp(304, 105, p);
    }

    cursorEl.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
    applyRipple(t, [
      [2.45, 49, 153],
      [4.15, 49, 105],
      [5.75, 1164, 64],
      [10.55, 804, 506],
      [12.25, 218, 64],
      [16.05, 822, 139],
      [17.9, 636, 224],
      [23.25, 1192, 690],
      [24.65, 1200, 642],
      [25.85, 49, 297],
      [28.65, 49, 105]
    ]);

    if (t >= 20.05 && t <= 21.25) {
      wheelPillEl.style.opacity = '1';
      wheelPillEl.style.transform = 'translate3d(' + (cx + 20).toFixed(1) + 'px,' + (cy - 6).toFixed(1) + 'px,0)';
      wheelTextEl.textContent = T('wheelPrefix') + ' · ' + fpHudPct + '%';
    } else {
      wheelPillEl.style.opacity = '0';
    }
  }

  /* =========================================================================
     SCENE 2 AUTO-DIRECTOR: 11.5s INSTANT MD -> DRAG TO AI CHAT
     ========================================================================= */
  function renderDirectorMd(t) {
    var fade = Math.min(easeOutCubic(seg(t, 0.0, 0.25)), 1 - easeInOutCubic(seg(t, 11.0, 11.5)));

    var cScale = 1.0, cX = 640, cY = 360, p;
    if (t < 2.2) {
      p = easeInOutCubic(seg(t, 0.1, 1.3));
      cScale = lerp(1.0, 1.1, p); cX = lerp(640, 400, p); cY = lerp(360, 340, p);
    } else if (t < 3.5) {
      p = easeInOutCubic(seg(t, 2.2, 3.2));
      cScale = lerp(1.1, 1.15, p); cX = lerp(400, 320, p); cY = lerp(340, 240, p);
    } else if (t < 6.4) {
      p = easeInOutCubic(seg(t, 3.6, 6.2));
      cScale = lerp(1.15, 1.12, p); cX = lerp(320, 960, p); cY = lerp(240, 520, p);
    } else if (t < 10.3) {
      p = easeInOutCubic(seg(t, 6.9, 7.9));
      cScale = lerp(1.12, 1.06, p); cX = lerp(960, 980, p); cY = lerp(520, 370, p);
    } else {
      p = easeInOutCubic(seg(t, 10.3, 11.2));
      cScale = lerp(1.06, 1.0, p); cX = lerp(980, 640, p); cY = lerp(370, 360, p);
    }
    applyCamera(cScale, cX, cY, fade);

    var notepad = document.getElementById('darkNotepad');
    var npTa = document.getElementById('npTextarea');
    var npPill = document.getElementById('npThresholdPill');
    var npSave = document.getElementById('npSaveBtn');
    var mdGrid = document.getElementById('mdGrid');
    var slot1 = mdGrid ? mdGrid.firstElementChild : null;
    var ghost = document.getElementById('mdDragGhost');
    var comp = document.getElementById('aiComposer');
    var dropText = document.getElementById('aiDropMaskText');
    var chip = document.getElementById('aiAttachChip');
    var chipText = document.getElementById('aiAttachChipText');
    var aiInput = document.getElementById('aiInput');
    var aiSend = document.getElementById('aiSendBtn');
    var aiThread = document.getElementById('aiThread');

    var baseTxt = state.lang === 'en' ? NP_BASE_EN : NP_BASE_ZH;
    var extraTxt = T('npDemoTyping');
    var typeP = seg(t, 0.15, 1.55);
    if (npTa) npTa.value = baseTxt + extraTxt.slice(0, Math.floor(typeP * extraTxt.length));
    var count = Math.round(lerp(334, 464, typeP));
    var saved = t >= 1.65;
    if (npSave) npSave.classList.toggle('is-pressed', t >= 1.6 && t < 1.92);
    if (npPill) {
      npPill.classList.toggle('is-md', saved);
      npPill.textContent = saved ? T('npBadgeMd') : (count + ' ' + T('charsUnit'));
    }

    if (notepad) {
      if (t < 2.38) {
        notepad.style.display = 'flex';
        var foldP = easeInOutCubic(seg(t, 1.85, 2.35));
        notepad.style.transform = 'translate3d(' + lerp(0, 26, foldP).toFixed(1) + 'px,' + lerp(0, 18, foldP).toFixed(1) + 'px,0) scale(' + lerp(1, 0.34, foldP).toFixed(3) + ')';
        notepad.style.opacity = String((1 - easeInOutCubic(seg(t, 2.1, 2.35))).toFixed(3));
      } else {
        notepad.style.display = 'none';
      }
    }

    var isDrag = t >= 3.55 && t < 6.15;
    if (slot1) {
      slot1.classList.toggle('is-dragging-src', isDrag);
      slot1.classList.toggle('is-new-glow', t >= 2.4 && t < 3.55);
    }

    var cx = 420, cy = 260, gOp = 0, gx = 0, gy = 0, gTilt = 0;
    if (t < 1.65) {
      p = easeOutQuint(seg(t, 0.35, 1.55));
      cx = lerp(420, 610, p); cy = lerp(260, 117, p);
    } else if (t < 3.55) {
      p = easeInOutCubic(seg(t, 2.45, 3.45));
      cx = lerp(610, 196, p); cy = lerp(117, 186, p);
    } else if (t < 6.15) {
      p = easeInOutCubic(seg(t, 3.55, 6.08));
      cx = lerp(196, 984, p);
      cy = lerp(186, 608, p) - Math.sin(p * Math.PI) * 62;
      gOp = 1; gx = cx - 90; gy = cy - 30; gTilt = -1.6 * Math.sin(p * Math.PI);
    } else if (t < 6.85) {
      p = easeInOutCubic(seg(t, 6.22, 6.75));
      cx = lerp(984, 1222, p); cy = lerp(608, 648, p);
    } else {
      p = easeOutQuint(seg(t, 6.95, 8.1));
      cx = lerp(1222, 1090, p); cy = lerp(648, 430, p);
    }

    cursorEl.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
    if (ghost) {
      ghost.style.opacity = String(gOp);
      if (gOp > 0) {
        ghost.innerHTML =
          '<div class="note-card-head" style="padding:0;background:transparent;border:0;">' +
            '<span class="note-type-badge is-md">Markdown</span>' +
            '<span class="note-chars">464 ' + T('charsUnit') + '</span>' +
          '</div>' +
          '<div style="font-size:11.5px;font-weight:600;">api-retry-spec.md</div>' +
          '<div style="font-family:var(--md-font-mono);font-size:10px;color:#82abff;">UTF-8 · 1.8 KB</div>';
        ghost.style.transform = 'translate3d(' + gx.toFixed(1) + 'px,' + gy.toFixed(1) + 'px,0) scale(1.03) rotate(' + gTilt.toFixed(2) + 'deg)';
      }
    }

    applyRipple(t, [
      [1.65, 610, 117],
      [3.55, 196, 186],
      [6.8, 1222, 648]
    ]);
    wheelPillEl.style.opacity = '0';

    var hoverDrop = t >= 5.35 && t < 6.15;
    if (comp) comp.classList.toggle('is-drop-hover', hoverDrop);
    if (dropText) dropText.textContent = T('aiDropMd');

    var attached = t >= 6.15 && t < 6.85;
    var sent = t >= 6.85;
    if (chip) chip.style.display = attached ? 'inline-flex' : 'none';
    if (chipText) chipText.textContent = 'api-retry-spec.md · 1.8 KB';
    if (aiInput) aiInput.value = attached ? T('aiDemoPrompt') : '';
    if (aiSend) aiSend.classList.toggle('is-muted', !attached);

    if (aiThread) {
      var html =
        '<div class="ai-row">' +
          '<div class="ai-badge">AI</div>' +
          '<div style="font-size:12px;line-height:1.58;color:#9ba0ae;">' + escHtml(T('aiWelcome')) + '</div>' +
        '</div>';
      if (sent) {
        var mp = easeOutCubic(seg(t, 6.85, 7.2));
        html +=
          '<div class="ai-user-col" style="opacity:' + mp.toFixed(3) + ';transform:translate3d(0,' + lerp(12, 0, mp).toFixed(1) + 'px,0);">' +
            '<div class="ai-md-chip">api-retry-spec.md · 1.8 KB</div>' +
            '<div class="ai-user-bubble">' + escHtml(T('aiDemoPrompt')) + '</div>' +
          '</div>';
      }
      if (t >= 7.18) {
        var intro = T('aiDemoIntro');
        var ip = seg(t, 7.18, 7.85);
        var introSlice = escHtml(intro.slice(0, Math.floor(ip * intro.length))) + (ip < 1 ? '<span class="ai-caret"></span>' : '');
        var codeHtml = '';
        if (t >= 7.9) {
          var cp = seg(t, 7.9, 10.35);
          codeHtml = '<div class="ai-code-box">' + highlightTs(AI_CODE_SNIPPET.slice(0, Math.floor(cp * AI_CODE_SNIPPET.length))) + (cp < 1 ? '<span class="ai-caret"></span>' : '') + '</div>';
        }
        html +=
          '<div class="ai-row">' +
            '<div class="ai-badge">AI</div>' +
            '<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:8px;">' +
              '<div style="font-size:12px;line-height:1.55;color:#e5e7eb;">' + introSlice + '</div>' +
              codeHtml +
            '</div>' +
          '</div>';
      }
      if (html !== lastAiThreadHtml) {
        lastAiThreadHtml = html;
        aiThread.innerHTML = html;
      }
    }
  }

  /* =========================================================================
     SCENE 3 AUTO-DIRECTOR: 10.5s LIVE TEXT OCR -> IN-PLACE TRANSLATE -> SAVE
     ========================================================================= */
  function renderDirectorOcr(t) {
    var fade = Math.min(easeOutCubic(seg(t, 0.0, 0.25)), 1 - easeInOutCubic(seg(t, 10.0, 10.5)));
    var cScale = 1.0, cX = 640, cY = 360, p;
    if (t >= 0.6 && t < 7.6) {
      p = easeInOutCubic(seg(t, 0.6, 1.7));
      cScale = lerp(1.0, 1.11, p); cX = 640; cY = lerp(360, 318, p);
    } else if (t >= 7.6) {
      p = easeInOutCubic(seg(t, 7.6, 8.7));
      cScale = lerp(1.11, 1.0, p); cX = 640; cY = lerp(318, 360, p);
    }
    applyCamera(cScale, cX, cY, fade);

    var ocrState = t < 1.55 ? 'b1'
      : t < 4.15 ? 'b1b2'
      : 'b1b2-zh';
    if (ocrState !== lastOcrDemoState) {
      lastOcrDemoState = ocrState;
      state.ocrSelected = {
        b1: true,
        b2: ocrState === 'b1b2' || ocrState === 'b1b2-zh',
        b3: false
      };
      state.ocrTranslated = ocrState === 'b1b2-zh';
      renderOcrBlocks();
    }

    var beam = document.getElementById('ocrScanBeam');
    if (beam) {
      if (t >= 4.15 && t <= 5.25) {
        var bp = easeInOutCubic(seg(t, 4.15, 5.25));
        beam.style.opacity = String(Math.sin(bp * Math.PI).toFixed(3));
        beam.style.transform = 'translate3d(0,' + lerp(16, 250, bp).toFixed(1) + 'px,0)';
      } else {
        beam.style.opacity = '0';
      }
    }

    var fly = document.getElementById('ocrFlyChip');
    if (fly) {
      if (t >= 7.45 && t <= 9.15) {
        var fp = easeOutQuint(seg(t, 7.45, 8.65));
        var fFade = t > 8.65 ? 1 - seg(t, 8.65, 9.15) : clamp01(fp * 2.6);
        fly.textContent = T('ocrFlySaved');
        fly.style.opacity = String(fFade.toFixed(3));
        fly.style.left = lerp(450, 44, fp).toFixed(1) + 'px';
        fly.style.top = lerp(248, 22, fp).toFixed(1) + 'px';
      } else {
        fly.style.opacity = '0';
      }
    }

    var cx = 290, cy = 210;
    if (t < 2.6) {
      p = easeInOutCubic(seg(t, 0.45, 2.45));
      cx = lerp(290, 880, p);
      cy = lerp(210, 326, p);
    } else if (t < 4.25) {
      p = easeInOutCubic(seg(t, 2.85, 4.02));
      cx = lerp(880, 640, p); cy = lerp(326, 404, p);
    } else if (t < 7.45) {
      p = easeInOutCubic(seg(t, 6.1, 7.25));
      cx = lerp(640, 728, p); cy = 404;
    } else {
      p = easeOutQuint(seg(t, 7.55, 8.6));
      cx = lerp(728, 790, p); cy = lerp(404, 466, p);
    }
    cursorEl.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
    applyRipple(t, [
      [4.12, 640, 404],
      [7.38, 728, 404]
    ]);
    wheelPillEl.style.opacity = '0';
  }

  /* =========================================================================
     SCENE 4 AUTO-DIRECTOR: 11.5s IDE + LIGHT PIN + OPACITY + MAGNETIC DOCK
     ========================================================================= */
  function renderDirectorPin(t) {
    var fade = Math.min(easeOutCubic(seg(t, 0.0, 0.25)), 1 - easeInOutCubic(seg(t, 11.0, 11.5)));

    var cScale = 1.0, cX = 640, cY = 360, p;
    if (t < 1.1) {
      cScale = 1.0;
    } else if (t < 4.4) {
      p = easeInOutCubic(seg(t, 1.35, 2.4));
      cScale = lerp(1.0, 1.15, p); cX = lerp(640, 636, p); cY = lerp(360, 326, p);
    } else if (t < 6.9) {
      p = easeInOutCubic(seg(t, 4.7, 6.1));
      cScale = lerp(1.15, 1.14, p); cX = lerp(636, 1020, p); cY = lerp(326, 334, p);
    } else if (t < 10.2) {
      cScale = 1.14; cX = 1020; cY = 334;
    } else {
      p = easeInOutCubic(seg(t, 10.2, 11.2));
      cScale = lerp(1.14, 1.0, p); cX = lerp(1020, 640, p); cY = lerp(334, 360, p);
    }
    applyCamera(cScale, cX, cY, fade);

    var pinCard = document.getElementById('pinCard');
    var hudPill = document.getElementById('pinHudPill');
    var glowBar = document.getElementById('dockGlowBar');
    var cap = document.getElementById('dockCapsule');
    var pop = document.getElementById('dockPopover');

    var px = 176, py = 112, pOp = 1.0, pScale = 1.0, pTilt = 0;
    var hudOp = 0, hudPct = 100, glowOp = 0, capOp = 0, capTx = 48, popOp = 0, popScale = 0.88, popTx = 16;

    if (t < 0.95) {
      px = 176; py = 112;
    } else if (t < 2.15) {
      p = easeInOutCubic(seg(t, 0.95, 2.1));
      px = lerp(176, 420, p); py = lerp(112, 206, p);
      pTilt = -1.5 * Math.sin(p * Math.PI);
    } else if (t < 4.45) {
      px = 420; py = 206;
      p = easeInOutCubic(seg(t, 2.25, 3.85));
      pOp = lerp(1.0, 0.4, p);
      hudPct = Math.round(pOp * 100);
      hudOp = 1;
    } else if (t < 6.05) {
      var opP = easeOutCubic(seg(t, 4.45, 4.9));
      pOp = lerp(0.4, 0.98, opP);
      hudPct = Math.round(pOp * 100);
      hudOp = t < 4.95 ? 1 : 0;
      var dp = easeInOutCubic(seg(t, 4.85, 6.0));
      px = lerp(420, 874, dp); py = lerp(206, 236, dp);
      pTilt = 1.6 * Math.sin(dp * Math.PI);
    } else if (t < 7.15) {
      glowOp = t < 6.45 ? easeOutCubic(seg(t, 5.95, 6.38)) : 1 - easeOutCubic(seg(t, 6.45, 6.85));
      var mp = easeInOutCubic(seg(t, 6.1, 6.72));
      px = lerp(874, 1244, mp); py = lerp(236, 306, mp);
      pScale = lerp(1.0, 0.14, mp); pOp = lerp(0.98, 0, mp);
      var cp = easeOutBack(seg(t, 6.52, 7.05));
      capOp = clamp01(cp); capTx = lerp(48, 0, clamp01(cp));
    } else if (t < 10.2) {
      pOp = 0; capOp = 1; capTx = 0;
      if (t >= 7.55) {
        var sp = easeOutBack(seg(t, 7.55, 8.05));
        popOp = easeOutCubic(seg(t, 7.55, 7.92));
        popScale = lerp(0.88, 1.0, clamp01(sp));
        popTx = lerp(16, 0, clamp01(sp));
      }
    } else {
      var tp = easeInOutCubic(seg(t, 10.2, 10.6));
      popOp = 1 - tp; popScale = lerp(1.0, 0.9, tp); popTx = lerp(0, 14, tp);
      var rp = easeInOutCubic(seg(t, 10.5, 11.35));
      capOp = 1 - rp; capTx = lerp(0, 48, rp);
      px = lerp(780, 176, rp); py = lerp(220, 112, rp);
      pOp = rp; pScale = lerp(0.88, 1.0, rp);
    }

    state.pinPos.x = px;
    state.pinPos.y = py;
    state.pinOpacity = pOp > 0.1 ? pOp : 1.0;
    state.pinDocked = capOp > 0.5;

    if (pinCard) {
      pinCard.style.pointerEvents = pOp > 0.1 ? 'auto' : 'none';
      pinCard.style.left = px.toFixed(1) + 'px';
      pinCard.style.top = py.toFixed(1) + 'px';
      pinCard.style.opacity = String(pOp.toFixed(3));
      pinCard.style.transform = 'scale(' + pScale.toFixed(3) + ') rotate(' + pTilt.toFixed(2) + 'deg)';
    }
    if (hudPill) {
      hudPill.style.opacity = String(hudOp);
      hudPill.textContent = T('pinOpacityPrefix') + ' ' + hudPct + '%';
    }
    if (glowBar) glowBar.style.opacity = String(glowOp.toFixed(3));
    if (cap) {
      cap.style.opacity = String(capOp.toFixed(3));
      cap.style.transform = 'translate3d(' + capTx.toFixed(1) + 'px,0,0)';
      cap.classList.toggle('is-interactive', capOp > 0.5);
    }
    if (pop) {
      pop.style.opacity = String(popOp.toFixed(3));
      pop.style.transform = 'translate3d(' + popTx.toFixed(1) + 'px,0,0) scale(' + popScale.toFixed(3) + ')';
    }

    var cx = 680, cy = 440;
    if (t < 0.95) {
      p = easeOutQuint(seg(t, 0.12, 0.9));
      cx = lerp(680, 326, p); cy = lerp(440, 130, p);
    } else if (t < 2.15) {
      p = easeInOutCubic(seg(t, 0.95, 2.1));
      cx = lerp(326, 574, p); cy = lerp(130, 226, p);
    } else if (t < 4.55) {
      p = easeOutCubic(seg(t, 2.15, 2.45));
      cx = lerp(574, 632, p); cy = lerp(226, 286, p);
    } else if (t < 6.05) {
      p = easeInOutCubic(seg(t, 4.85, 6.0));
      cx = lerp(632, 1086, p); cy = lerp(286, 256, p);
    } else if (t < 7.6) {
      p = easeInOutCubic(seg(t, 6.85, 7.5));
      cx = lerp(1086, 1256, p); cy = lerp(256, 332, p);
    } else if (t < 10.2) {
      cx = 1256; cy = 332;
    } else {
      p = easeOutQuint(seg(t, 10.2, 11.0));
      cx = lerp(1256, 980, p); cy = lerp(332, 420, p);
    }

    cursorEl.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
    applyRipple(t, [
      [0.95, 326, 130],
      [4.85, 632, 286]
    ]);

    if (t >= 2.25 && t <= 4.3) {
      wheelPillEl.style.opacity = '1';
      wheelPillEl.style.transform = 'translate3d(' + (cx + 22).toFixed(1) + 'px,' + (cy - 6).toFixed(1) + 'px,0)';
      wheelTextEl.textContent = T('wheelPrefix') + ' · ' + hudPct + '%';
    } else {
      wheelPillEl.style.opacity = '0';
    }
  }

  /* =========================================================================
     Manual Takeover + Silent 2.5s Idle Soft Auto-Resume
     ========================================================================= */
  function enterManualMode(target) {
    var wasManual = state.manual;
    state.manual = true;
    root.classList.add('is-manual');
    scheduleIdleResume();
    if (wasManual) return;

    rippleEl.style.opacity = '0';
    wheelPillEl.style.opacity = '0';

    var capOverlay = document.getElementById('snipMask');
    var clickedCap = target && target.closest && target.closest('#snipMask');
    if (capOverlay && state.tab === 'workspace' && !clickedCap) capOverlay.classList.remove('is-open');

    var wsNp = document.getElementById('wsQuickNotepad');
    var clickedWsNp = target && target.closest && target.closest('#wsQuickNotepad');
    if (wsNp && state.tab === 'workspace' && !clickedWsNp) wsNp.classList.remove('is-open');

    var wsSavePop = document.getElementById('wsSavePopover');
    var clickedSavePop = target && target.closest && (target.closest('#wsSavePopover') || target.closest('#wsBtnSaveWs'));
    if (wsSavePop && state.tab === 'workspace' && !clickedSavePop) wsSavePop.classList.remove('is-open');

    var wsFloatPin = document.getElementById('wsFloatPin');
    if (wsFloatPin) wsFloatPin.style.opacity = '0';
    var wsDockMini = document.getElementById('wsDockMini');
    if (wsDockMini) wsDockMini.style.opacity = '0';

    if (state.tab === 'workspace') {
      state.search = '';
      var wsSearch = document.getElementById('wsSearchInput');
      if (wsSearch) wsSearch.value = '';
    }

    var notepad = document.getElementById('darkNotepad');
    var clickedNotepad = target && target.closest && target.closest('#darkNotepad');
    if (notepad && state.tab === 'md') {
      notepad.style.display = clickedNotepad ? 'flex' : 'none';
      notepad.style.opacity = '1';
      notepad.style.transform = 'none';
    }
    var ghost = document.getElementById('mdDragGhost');
    if (ghost) ghost.style.opacity = '0';
    var comp = document.getElementById('aiComposer');
    if (comp) comp.classList.remove('is-drop-hover');
    var aiInput = document.getElementById('aiInput');
    if (aiInput && state.tab === 'md') {
      aiInput.value = '';
      state.aiAttachment = null;
      syncComposerState();
      renderAiWelcome();
    }

    if (state.tab === 'pin') {
      if (!state.pinDocked) {
        state.pinPos.x = clamp(state.pinPos.x, 40, 780);
        state.pinPos.y = clamp(state.pinPos.y, 40, 320);
      }
      var glowBar = document.getElementById('dockGlowBar');
      if (glowBar) glowBar.style.opacity = '0';
      syncPinManualVisual();
    }

    if (state.tab === 'ocr') {
      var beam = document.getElementById('ocrScanBeam');
      if (beam) beam.style.opacity = '0';
      var fly = document.getElementById('ocrFlyChip');
      if (fly) fly.style.opacity = '0';
      if (!OCR_BLOCKS.some(function (b) { return !!state.ocrSelected[b.id]; })) {
        state.ocrSelected = { b1: true, b2: true, b3: false };
      }
      renderOcrBlocks();
    }

    renderGalleries(false);
  }

  function softResumeDirector() {
    clearIdleTimer();
    state.manual = false;
    root.classList.remove('is-manual');

    /* Softly close any temporary manual overlays */
    var capOverlay = document.getElementById('snipMask');
    if (capOverlay) capOverlay.classList.remove('is-open');
    var wsNp = document.getElementById('wsQuickNotepad');
    if (wsNp) wsNp.classList.remove('is-open');
    var wsSavePop = document.getElementById('wsSavePopover');
    if (wsSavePop) wsSavePop.classList.remove('is-open');
    var wsFloatPin = document.getElementById('wsFloatPin');
    if (wsFloatPin) wsFloatPin.style.opacity = '0';
    var wsDockMini = document.getElementById('wsDockMini');
    if (wsDockMini) wsDockMini.style.opacity = '0';

    state.category = 'all';
    state.search = '';
    var wsSearch = document.getElementById('wsSearchInput');
    if (wsSearch) wsSearch.value = '';

    directorTime = 0;
    lastTs = null;
    cameraSmoothBlend = 0.55;
    lastWsDemoPhase = '';
    lastOcrDemoState = '';
    lastAiThreadHtml = '';
    clearInterval(aiStreamTimer);
    renderGalleries(false);
  }

  function clientToStage(clientX, clientY) {
    var rect = root.getBoundingClientRect();
    var scale = rect.width / 1280;
    return {
      x: (clientX - rect.left) / scale,
      y: (clientY - rect.top) / scale
    };
  }

  function triggerOcrScanBeam() {
    var beam = document.getElementById('ocrScanBeam');
    if (!beam) return;
    var start = performance.now();
    function step(now) {
      var p = clamp01((now - start) / 620);
      beam.style.opacity = String(Math.sin(p * Math.PI).toFixed(3));
      beam.style.transform = 'translate3d(0,' + lerp(12, 260, easeInOutCubic(p)).toFixed(1) + 'px,0)';
      if (p < 1) requestAnimationFrame(step);
      else beam.style.opacity = '0';
    }
    requestAnimationFrame(step);
  }

  function sendManualAiMessage() {
    var input = document.getElementById('aiInput');
    var thread = document.getElementById('aiThread');
    if (!input || !thread) return;
    var prompt = input.value.trim();
    var att = state.aiAttachment;
    if (!prompt && !att) return;

    var userRow = document.createElement('div');
    userRow.className = 'ai-user-col';
    userRow.innerHTML =
      (att ? '<div class="ai-md-chip">' + escHtml(att.label) + '</div>' : '') +
      '<div class="ai-user-bubble">' + escHtml(prompt || (att ? att.label : '')) + '</div>';
    thread.appendChild(userRow);

    input.value = '';
    var replyKind = att ? att.kind : 'plain';
    state.aiAttachment = null;
    syncComposerState();

    var replyRow = document.createElement('div');
    replyRow.className = 'ai-row';
    var introText = replyKind === 'doc' ? T('aiManualMdReply')
      : replyKind === 'image' ? T('aiManualImgReply')
      : T('aiManualPlainReply');
    replyRow.innerHTML =
      '<div class="ai-badge">AI</div>' +
      '<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:8px;">' +
        '<div style="font-size:12px;line-height:1.55;color:#e5e7eb;">' + escHtml(introText) + '</div>' +
        '<div class="ai-code-box"></div>' +
      '</div>';
    thread.appendChild(replyRow);
    thread.scrollTop = thread.scrollHeight;

    var codeBox = replyRow.querySelector('.ai-code-box');
    var idx = 0;
    clearInterval(aiStreamTimer);
    aiStreamTimer = setInterval(function () {
      idx += 10;
      if (idx >= AI_CODE_SNIPPET.length) {
        codeBox.innerHTML = highlightTs(AI_CODE_SNIPPET);
        clearInterval(aiStreamTimer);
      } else {
        codeBox.innerHTML = highlightTs(AI_CODE_SNIPPET.slice(0, idx)) + '<span class="ai-caret"></span>';
      }
      thread.scrollTop = thread.scrollHeight;
    }, 24);
  }

  /* =========================================================================
     Interactive Event Bindings
     ========================================================================= */
  function bindInteractiveEvents() {
    root.addEventListener('pointerdown', function (e) {
      isPointerPressed = true;
      enterManualMode(e.target);
    }, true);

    root.addEventListener('wheel', function (e) {
      enterManualMode(e.target);
    }, { capture: true, passive: true });

    root.addEventListener('keydown', function (e) {
      enterManualMode(e.target);
    }, true);

    root.addEventListener('input', function (e) {
      enterManualMode(e.target);
    }, true);

    root.addEventListener('focusout', function () {
      if (!state.manual) return;
      setTimeout(function () {
        if (state.manual && !isInputFocused() && !isActiveDrag()) {
          scheduleIdleResume();
        }
      }, 25);
    });

    window.addEventListener('pointercancel', function () {
      if (isPointerPressed) {
        isPointerPressed = false;
        if (state.manual) scheduleIdleResume();
      }
    });

    root.addEventListener('click', function (e) {
      var settingsBtn = e.target.closest('[data-rail-action="settings"]');
      if (settingsBtn) {
        var scope = settingsBtn.getAttribute('data-rail-scope') === 'md' ? 'mdToast' : 'wsToast';
        showToast(scope, T('toastSettings'));
        return;
      }

      var railBtn = e.target.closest('[data-rail-cat]');
      if (railBtn) {
        var cat = railBtn.getAttribute('data-rail-cat');
        var rScope = railBtn.getAttribute('data-rail-scope');
        if (rScope === 'ws') {
          state.category = cat;
          renderGalleries(false);
        } else {
          syncRailActive('md', cat);
          if (cat === 'workspaces') {
            showToast('mdToast', T('workspaces') + ' · ' + state.workspaces.length + ' ' + T('itemsUnit'));
          }
        }
        return;
      }

      var restoreWs = e.target.closest('[data-action="restore-ws"]');
      if (restoreWs) {
        e.stopPropagation();
        var wid = restoreWs.getAttribute('data-ws-id');
        var ws = state.workspaces.find(function (w) { return w.id === wid; });
        if (ws) {
          ws.active = !ws.active;
          if (ws.active) {
            state.activePins = ws.pinCount;
            showToast('wsToast', T('toastRestoredWs'));
          } else {
            state.activePins = 0;
            showToast('wsToast', T('toastClosedWs'));
          }
          renderGalleries(false);
        }
        return;
      }

      var pinQuick = e.target.closest('[data-action="pin-card"]');
      if (pinQuick) {
        e.stopPropagation();
        state.activePins += 1;
        renderGalleries(false);
        showToast('wsToast', T('toastPinned'));
        return;
      }

      var pinAct = e.target.closest('[data-pin-act]');
      if (pinAct) {
        var act = pinAct.getAttribute('data-pin-act');
        if (act === 'close') {
          state.activePins = 0;
          state.workspaces.forEach(function (w) { w.active = false; });
          showToast('wsToast', T('toastClosedAll'));
        } else if (act === 'dock') {
          showToast('wsToast', T('toastDockedAll'));
        } else if (act === 'restore') {
          if (state.activePins === 0) state.activePins = 2;
          showToast('wsToast', T('toastRestoredAll'));
        } else if (act === 'savews') {
          var pop = document.getElementById('wsSavePopover');
          var inp = document.getElementById('wsSaveNameInput');
          if (pop && inp) {
            inp.value = T('saveWsDefaultName');
            pop.classList.add('is-open');
            inp.focus();
            inp.select();
          }
          return;
        }
        renderGalleries(false);
        return;
      }

      var ocrBlock = e.target.closest('[data-ocr-block]');
      if (ocrBlock) {
        if (ocrDragSelecting) { ocrDragSelecting = false; return; }
        var bid = ocrBlock.getAttribute('data-ocr-block');
        state.ocrSelected[bid] = !state.ocrSelected[bid];
        renderOcrBlocks();
      }
    });

    /* Inline Save-Workspace Popover Confirm / Cancel */
    var wsSavePop = document.getElementById('wsSavePopover');
    var wsSaveInp = document.getElementById('wsSaveNameInput');
    function commitSaveWorkspace() {
      var name = (wsSaveInp.value || '').trim() || T('saveWsDefaultName');
      createWorkspaceRecord(name, false);
      wsSavePop.classList.remove('is-open');
      wsSaveInp.blur();
      renderGalleries(state.category === 'workspaces');
      showToast('wsToast', T('toastSavedWs') + name);
      scheduleIdleResume();
    }
    document.getElementById('wsSaveConfirmBtn').addEventListener('click', commitSaveWorkspace);
    document.getElementById('wsSaveCancelBtn').addEventListener('click', function () {
      wsSavePop.classList.remove('is-open');
      wsSaveInp.blur();
      scheduleIdleResume();
    });
    wsSaveInp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); commitSaveWorkspace(); }
      else if (e.key === 'Escape') { wsSavePop.classList.remove('is-open'); wsSaveInp.blur(); scheduleIdleResume(); }
    });

    /* Quick In-Workspace Notepad Float */
    var wsQuickNp = document.getElementById('wsQuickNotepad');
    var wsNpTa = document.getElementById('wsNpTextarea');
    var wsNpTitle = document.getElementById('wsNpTitleInput');
    document.getElementById('wsNewNoteBtn').addEventListener('click', function () {
      wsNpTitle.value = T('wsNpTitle');
      wsNpTa.value = T('wsNpBase');
      syncNotepadBadge('wsNpTextarea', 'wsNpThresholdPill');
      wsQuickNp.classList.add('is-open');
      wsNpTa.focus();
    });
    wsNpTa.addEventListener('input', function () {
      syncNotepadBadge('wsNpTextarea', 'wsNpThresholdPill');
    });
    document.getElementById('wsNpCloseBtn').addEventListener('click', function () {
      wsQuickNp.classList.remove('is-open');
      wsNpTa.blur();
      scheduleIdleResume();
    });
    document.getElementById('wsNpSaveBtn').addEventListener('click', function () {
      var text = wsNpTa.value.trim();
      if (!text) return;
      var isMd = text.length >= 350;
      var rawTitle = (wsNpTitle.value || '').trim() || (isMd ? 'note-spec.md' : T('noteBadge'));
      if (isMd && rawTitle.slice(-3).toLowerCase() !== '.md') rawTitle += '.md';
      state.items.unshift({
        id: 'wsnote-' + Date.now(),
        kind: isMd ? 'doc' : 'note',
        titleZh: rawTitle,
        titleEn: rawTitle,
        textZh: text,
        textEn: text,
        chars: text.length
      });
      wsQuickNp.classList.remove('is-open');
      wsNpTa.blur();
      if (state.category === 'workspaces') state.category = 'all';
      renderGalleries(true);
      showToast('wsToast', isMd ? T('toastSavedMd') : T('toastSavedNote'));
      scheduleIdleResume();
    });

    var ocrPaper = document.getElementById('ocrPaper');
    ocrPaper.addEventListener('pointerdown', function (e) {
      var blk = e.target.closest('[data-ocr-block]');
      if (!blk) return;
      ocrDragSelecting = false;
      var startId = blk.getAttribute('data-ocr-block');
      var onMove = function (ev) {
        var over = document.elementFromPoint(ev.clientX, ev.clientY);
        var b = over && over.closest ? over.closest('[data-ocr-block]') : null;
        if (!b) return;
        var curId = b.getAttribute('data-ocr-block');
        if (curId !== startId) {
          ocrDragSelecting = true;
          state.ocrSelected[startId] = true;
          state.ocrSelected[curId] = true;
          renderOcrBlocks();
        }
      };
      var onUp = function () {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    });

    var wsSearch = document.getElementById('wsSearchInput');
    wsSearch.addEventListener('input', function () {
      state.search = wsSearch.value;
      renderGalleries(false);
    });

    var mdSearch = document.getElementById('mdSearchInput');
    mdSearch.addEventListener('input', function () {
      renderGalleries(false);
    });

    var notepad = document.getElementById('darkNotepad');
    var npTa = document.getElementById('npTextarea');
    var npTitle = document.getElementById('npTitleInput');

    function openManualNotepad() {
      notepad.style.display = 'flex';
      notepad.style.opacity = '1';
      notepad.style.transform = 'none';
      if (!npTa.value.trim()) npTa.value = state.lang === 'en' ? NP_BASE_EN : NP_BASE_ZH;
      syncNotepadBadge('npTextarea', 'npThresholdPill');
      npTa.focus();
    }

    var capOverlay = document.getElementById('snipMask');
    var capSel = document.getElementById('captureSel');
    var capDim = document.getElementById('captureDim');
    var capSvg = document.getElementById('captureSvg');
    var capToolbar = document.getElementById('captureToolbar');

    function redrawManualCaptureSvg() {
      var html = '';
      for (var i = 0; i < state.captureShapes.length; i++) {
        var s = state.captureShapes[i];
        if (s.type === 'rect') {
          html += '<rect x="' + s.x + '" y="' + s.y + '" width="' + s.w + '" height="' + s.h + '" rx="5" fill="rgba(248,113,113,0.08)" stroke="#f87171" stroke-width="2.5"/>';
        } else {
          html += '<line x1="' + s.x1 + '" y1="' + s.y1 + '" x2="' + s.x2 + '" y2="' + s.y2 + '" stroke="#f87171" stroke-width="2.8" stroke-linecap="round"/>';
        }
      }
      capSvg.innerHTML = html;
    }

    document.getElementById('wsCaptureBtn').addEventListener('click', function () {
      state.captureShapes = [{ type: 'rect', x: 82, y: 68, w: 224, h: 120 }];
      capSel.style.left = '340px'; capSel.style.top = '162px'; capSel.style.width = '560px'; capSel.style.height = '316px';
      capDim.textContent = '560 × 316';
      capToolbar.style.opacity = '1';
      redrawManualCaptureSvg();
      capOverlay.classList.add('is-open');
    });

    capOverlay.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.capture-toolbar')) return;
      var pt = clientToStage(e.clientX, e.clientY);
      manualCaptureDrag = { startX: pt.x, startY: pt.y };
      capOverlay.setPointerCapture(e.pointerId);
    });
    capOverlay.addEventListener('pointermove', function (e) {
      if (!manualCaptureDrag) return;
      var pt = clientToStage(e.clientX, e.clientY);
      var x = clamp(Math.min(manualCaptureDrag.startX, pt.x), 40, 1200);
      var y = clamp(Math.min(manualCaptureDrag.startY, pt.y), 40, 640);
      var w = Math.max(80, Math.abs(pt.x - manualCaptureDrag.startX));
      var h = Math.max(60, Math.abs(pt.y - manualCaptureDrag.startY));
      capSel.style.left = x.toFixed(0) + 'px';
      capSel.style.top = y.toFixed(0) + 'px';
      capSel.style.width = w.toFixed(0) + 'px';
      capSel.style.height = h.toFixed(0) + 'px';
      capDim.textContent = Math.round(w) + ' × ' + Math.round(h);
      capSvg.setAttribute('viewBox', '0 0 ' + Math.round(w) + ' ' + Math.round(h));
    });
    capOverlay.addEventListener('pointerup', function () { manualCaptureDrag = null; });

    document.getElementById('capRectBtn').addEventListener('click', function () {
      state.captureTool = 'rect';
      this.classList.add('is-active');
      document.getElementById('capArrowBtn').classList.remove('is-active');
      state.captureShapes.push({ type: 'rect', x: 54 + state.captureShapes.length * 24, y: 58 + state.captureShapes.length * 16, w: 180, h: 96 });
      redrawManualCaptureSvg();
    });
    document.getElementById('capArrowBtn').addEventListener('click', function () {
      state.captureTool = 'arrow';
      this.classList.add('is-active');
      document.getElementById('capRectBtn').classList.remove('is-active');
      state.captureShapes.push({ type: 'arrow', x1: 420, y1: 230, x2: 300, y2: 145 });
      redrawManualCaptureSvg();
    });
    document.getElementById('capCancelBtn').addEventListener('click', function () {
      capOverlay.classList.remove('is-open');
    });
    document.getElementById('capDoneBtn').addEventListener('click', function () {
      capOverlay.classList.remove('is-open');
      if (state.category === 'workspaces') state.category = 'all';
      state.items.unshift({
        id: 'cap-' + Date.now(),
        kind: 'image',
        thumb: 'annotated',
        titleZh: '标注截图_' + String(state.items.length + 1) + '.png',
        titleEn: 'capture-' + String(state.items.length + 1) + '.png'
      });
      renderGalleries(true);
      showToast('wsToast', T('toastCaptured'));
    });

    document.getElementById('mdToggleNotepadBtn').addEventListener('click', function () {
      if (notepad.style.display === 'flex') notepad.style.display = 'none';
      else openManualNotepad();
    });

    npTa.addEventListener('input', function () {
      syncNotepadBadge('npTextarea', 'npThresholdPill');
    });

    document.getElementById('npSaveBtn').addEventListener('click', function () {
      var text = npTa.value.trim();
      if (!text) return;
      var isMd = text.length >= 350;
      var rawTitle = (npTitle.value || '').trim() || (isMd ? 'note-spec.md' : (state.lang === 'en' ? 'Quick Note' : '新便签'));
      if (isMd && rawTitle.slice(-3).toLowerCase() !== '.md') rawTitle += '.md';
      state.items.unshift({
        id: 'note-' + Date.now(),
        kind: isMd ? 'doc' : 'note',
        titleZh: rawTitle,
        titleEn: rawTitle,
        textZh: text,
        textEn: text,
        chars: text.length
      });
      notepad.style.display = 'none';
      npTa.blur();
      renderGalleries(true);
      showToast('mdToast', isMd ? T('toastSavedMd') : T('toastSavedNote'));
      scheduleIdleResume();
    });

    var mdGrid = document.getElementById('mdGrid');
    var ghost = document.getElementById('mdDragGhost');
    var comp = document.getElementById('aiComposer');
    var dropMaskText = document.getElementById('aiDropMaskText');
    var aiInput = document.getElementById('aiInput');

    mdGrid.addEventListener('pointerdown', function (e) {
      var cardEl = e.target.closest('.app-card');
      if (!cardEl) return;
      var cid = cardEl.getAttribute('data-card-id');
      var item = state.items.find(function (x) { return x.id === cid; });
      if (!item) return;
      var pt = clientToStage(e.clientX, e.clientY);
      manualDrag = { item: item, cardEl: cardEl, startX: pt.x, startY: pt.y, active: false };
    });

    window.addEventListener('pointermove', function (e) {
      if (manualDrag) {
        var pt = clientToStage(e.clientX, e.clientY);
        if (!manualDrag.active && Math.hypot(pt.x - manualDrag.startX, pt.y - manualDrag.startY) > 6) {
          manualDrag.active = true;
          manualDrag.cardEl.classList.add('is-dragging-src');
          var title = state.lang === 'en' ? manualDrag.item.titleEn : manualDrag.item.titleZh;
          var isMd = manualDrag.item.kind === 'doc' || (manualDrag.item.chars && manualDrag.item.chars >= 350);
          var badge = manualDrag.item.kind === 'image' ? 'PNG' : (isMd ? 'Markdown' : T('noteBadge'));
          ghost.innerHTML =
            '<div class="note-card-head" style="padding:0;background:transparent;border:0;">' +
              '<span class="note-type-badge' + (isMd ? ' is-md' : '') + '">' + escHtml(badge) + '</span>' +
              (manualDrag.item.chars ? '<span class="note-chars">' + manualDrag.item.chars + ' ' + T('charsUnit') + '</span>' : '') +
            '</div>' +
            '<div style="font-size:11.5px;font-weight:600;">' + escHtml(title) + '</div>';
          ghost.style.opacity = '1';
        }
        if (manualDrag.active) {
          ghost.style.transform = 'translate3d(' + (pt.x - 95).toFixed(1) + 'px,' + (pt.y - 30).toFixed(1) + 'px,0) scale(1.03) rotate(-1.5deg)';
          var overAi = pt.x >= 726 && pt.x <= 1262 && pt.y >= 440 && pt.y <= 704;
          comp.classList.toggle('is-drop-hover', overAi);
          if (overAi) {
            var k = manualDrag.item.kind;
            dropMaskText.textContent = k === 'image' ? T('aiDropImg') : (k === 'doc' ? T('aiDropMd') : T('aiDropText'));
          }
          scheduleIdleResume();
        }
      }

      if (manualPinDrag) {
        var pPt = clientToStage(e.clientX, e.clientY);
        state.pinPos.x = clamp(pPt.x - manualPinDrag.offX, 24, 1280 - 240);
        state.pinPos.y = clamp(pPt.y - manualPinDrag.offY, 24, 720 - 160);
        var nearRight = state.pinPos.x + 454 >= 1228;
        var glowBar = document.getElementById('dockGlowBar');
        if (glowBar) glowBar.style.opacity = nearRight ? '1' : '0';
        syncPinManualVisual();
        scheduleIdleResume();
      }
    });

    window.addEventListener('pointerup', function (e) {
      var wasPressed = isPointerPressed;
      isPointerPressed = false;

      if (manualDrag) {
        var d = manualDrag;
        manualDrag = null;
        d.cardEl.classList.remove('is-dragging-src');
        ghost.style.opacity = '0';
        comp.classList.remove('is-drop-hover');
        if (d.active) {
          var pt = clientToStage(e.clientX, e.clientY);
          if (pt.x >= 726 && pt.x <= 1262 && pt.y >= 440 && pt.y <= 704) {
            var it = d.item;
            var title = state.lang === 'en' ? it.titleEn : it.titleZh;
            if (it.kind === 'note') {
              var snippet = state.lang === 'en' ? it.textEn : it.textZh;
              aiInput.value = (aiInput.value ? aiInput.value + '\n' : '') + snippet;
              aiInput.focus();
            } else {
              state.aiAttachment = { kind: it.kind, label: title + (it.chars ? ' · ' + it.chars + ' ' + T('charsUnit') : '') };
            }
            syncComposerState();
          }
        }
      }

      if (manualPinDrag) {
        manualPinDrag = null;
        var glowBar = document.getElementById('dockGlowBar');
        if (glowBar) glowBar.style.opacity = '0';
        if (state.pinPos.x + 454 >= 1228) {
          state.pinDocked = true;
          state.pinHoverPop = false;
        }
        syncPinManualVisual();
      }

      if (wasPressed && state.manual) {
        scheduleIdleResume();
      }
    });

    aiInput.addEventListener('input', function () {
      syncComposerState();
    });
    aiInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendManualAiMessage();
      }
    });
    document.getElementById('aiSendBtn').addEventListener('click', sendManualAiMessage);

    function getSelectedOcrText() {
      var list = OCR_BLOCKS.filter(function (b) { return !!state.ocrSelected[b.id]; });
      if (!list.length) list = OCR_BLOCKS;
      return list.map(function (b) { return state.ocrTranslated ? b.zh : b.en; }).join('\n\n');
    }

    function copyOcrText(btn) {
      var text = getSelectedOcrText();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(function () {});
      }
      var orig = btn.textContent;
      btn.textContent = T('ocrCopied');
      setTimeout(function () { btn.textContent = orig; }, 1200);
    }

    document.getElementById('ocrCopyBtn').addEventListener('click', function () { copyOcrText(this); });
    document.getElementById('ocrBarCopyBtn').addEventListener('click', function () { copyOcrText(this); });

    function toggleOcrTranslate() {
      if (!OCR_BLOCKS.some(function (b) { return !!state.ocrSelected[b.id]; })) {
        state.ocrSelected.b1 = true;
        state.ocrSelected.b2 = true;
      }
      triggerOcrScanBeam();
      state.ocrTranslated = !state.ocrTranslated;
      renderOcrBlocks();
    }
    document.getElementById('ocrTranslateBtn').addEventListener('click', toggleOcrTranslate);
    document.getElementById('ocrBarToggleBtn').addEventListener('click', toggleOcrTranslate);

    document.getElementById('ocrSaveNoteBtn').addEventListener('click', function () {
      var text = getSelectedOcrText();
      state.items.unshift({
        id: 'ocr-' + Date.now(),
        kind: text.length >= 350 ? 'doc' : 'note',
        titleZh: state.ocrTranslated ? 'OCR 译文摘录' : 'OCR 识文摘录',
        titleEn: 'OCR Extract Note',
        textZh: text,
        textEn: text,
        chars: text.length
      });
      renderGalleries(true);
      var fly = document.getElementById('ocrFlyChip');
      if (fly) {
        fly.textContent = T('ocrFlySaved');
        fly.style.left = '240px';
        fly.style.top = '220px';
        fly.style.opacity = '1';
        setTimeout(function () { fly.style.opacity = '0'; }, 1300);
      }
    });

    document.getElementById('ocrBarClearBtn').addEventListener('click', function () {
      state.ocrSelected = { b1: false, b2: false, b3: false };
      state.ocrTranslated = false;
      renderOcrBlocks();
    });

    var pinCard = document.getElementById('pinCard');
    var pinSlider = document.getElementById('pinOpacitySlider');
    var dockCap = document.getElementById('dockCapsule');

    pinCard.addEventListener('pointerdown', function (e) {
      if (e.target === pinSlider) return;
      var pt = clientToStage(e.clientX, e.clientY);
      manualPinDrag = { offX: pt.x - state.pinPos.x, offY: pt.y - state.pinPos.y };
    });

    pinCard.addEventListener('wheel', function (e) {
      e.preventDefault();
      var delta = e.deltaY > 0 ? -0.08 : 0.08;
      state.pinOpacity = clamp(state.pinOpacity + delta, 0.25, 1.0);
      syncPinManualVisual();
    }, { passive: false });

    pinSlider.addEventListener('input', function () {
      state.pinOpacity = clamp(Number(pinSlider.value) / 100, 0.25, 1.0);
      syncPinManualVisual();
    });

    dockCap.addEventListener('pointerenter', function () {
      if (!state.manual || !state.pinDocked) return;
      state.pinHoverPop = true;
      syncPinManualVisual();
    });
    dockCap.addEventListener('pointerleave', function () {
      if (!state.manual || !state.pinDocked) return;
      state.pinHoverPop = false;
      syncPinManualVisual();
    });
    dockCap.addEventListener('click', function () {
      state.pinDocked = false;
      state.pinHoverPop = false;
      state.pinPos = { x: 420, y: 180 };
      syncPinManualVisual();
    });
  }

  /* =========================================================================
     Main 60/120fps Loop + Viewport Intersection Pausing
     ========================================================================= */
  function tick(ts) {
    if (!state.visible) {
      rafId = null;
      return;
    }
    if (lastTs === null) lastTs = ts;
    var dt = Math.min(0.35, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;

    if (cameraSmoothBlend > 0) {
      cameraSmoothBlend = Math.max(0, cameraSmoothBlend - dt);
    }

    if (state.manual) {
      var k = 1 - Math.exp(-9 * dt);
      var ns = lerp(cameraCurrent.s, 1.0, k);
      var nx = lerp(cameraCurrent.x, 640, k);
      var ny = lerp(cameraCurrent.y, 360, k);
      if (Math.abs(ns - 1.0) > 0.0005 || Math.abs(nx - 640) > 0.3 || Math.abs(ny - 360) > 0.3) {
        commitCameraTransform(ns, nx, ny, 1.0);
      } else if (cameraCurrent.s !== 1.0) {
        commitCameraTransform(1.0, 640, 360, 1.0);
      }
    } else {
      var dur = DURATIONS[state.tab] || 11.0;
      directorTime = (directorTime + dt) % dur;
      if (state.tab === 'workspace') renderDirectorWorkspace(directorTime);
      else if (state.tab === 'md') renderDirectorMd(directorTime);
      else if (state.tab === 'ocr') renderDirectorOcr(directorTime);
      else renderDirectorPin(directorTime);
    }

    rafId = requestAnimationFrame(tick);
  }

  function ensureRunning() {
    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      commitCameraTransform(1.0, 640, 360, 1.0);
      if (state.tab === 'workspace') renderDirectorWorkspace(11.0);
      else if (state.tab === 'md') renderDirectorMd(5.2);
      else if (state.tab === 'ocr') renderDirectorOcr(5.6);
      else renderDirectorPin(3.4);
      return;
    }
    if (state.visible && rafId === null) {
      lastTs = null;
      rafId = requestAnimationFrame(tick);
    }
  }

  function switchTab(nextTab) {
    if (!scenes[nextTab]) return;
    state.tab = nextTab;
    for (var key in scenes) {
      scenes[key].classList.toggle('is-active', key === nextTab);
    }
    softResumeDirector();
    ensureRunning();
  }

  function setLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'zh';
    if (root) syncStaticLabels();
  }

  function mount(lang, initialTab) {
    root = document.getElementById('microDesktop');
    if (!root) return;
    state.lang = lang === 'en' ? 'en' : 'zh';
    state.tab = initialTab || 'workspace';

    buildDom();
    syncStaticLabels();
    bindInteractiveEvents();
    syncScale();

    window.addEventListener('resize', syncScale);
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(syncScale).observe(root);
      var heroStage = document.getElementById('heroStage');
      if (heroStage) new ResizeObserver(syncScale).observe(heroStage);
    }
    if (typeof IntersectionObserver !== 'undefined') {
      new IntersectionObserver(function (entries) {
        state.visible = entries[0] && entries[0].isIntersecting;
        if (state.visible) ensureRunning();
      }, { threshold: 0.05 }).observe(root);
    }

    switchTab(state.tab);
  }

  window.SlenvaMicroDesktop = {
    mount: mount,
    switchTab: switchTab,
    setLanguage: setLanguage
  };
})();
