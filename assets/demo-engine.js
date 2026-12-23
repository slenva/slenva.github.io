(function () {
  'use strict';

  var I18N = {
    zh: {
      all: '全部', images: '截图', notes: '便签', docs: '文档', workspaces: '工作区', settings: '设置',
      itemsUnit: '项', searchPlaceholder: '搜索...', captureBtn: '截图',
      newNoteTip: '创建', importTip: '导入', pasteTip: '粘贴',
      copyTip: '复制', pinTip: '置顶为图钉', deleteTip: '删除',
      mdBadge: 'Markdown', noteBadge: '便签', charsUnit: '字',
      pinsRunning: '个图钉运行中', restoreAll: '恢复', dockAll: '收纳', closeAll: '关闭',
      saveWorkspace: '+ 存为工作区', saveWsTitle: '保存当前图钉为工作区',
      saveWsDefaultName: '核心联调现场', saveWsConfirm: '保存', saveWsCancel: '取消',
      wsRestore: '恢复', wsActiveLabel: '收起', wsMetaPins: '个图钉', wsMetaDocs: '篇文档', wsMetaNotes: '条便签', wsJustNow: '刚刚',
      themeMenuTitle: '外观主题', themeDefault: '默认浅色玻璃', themePureLight: '纯白', themeDark: '夜间',
      capRect: '矩形', capEllipse: '椭圆', capPen: '画笔', capArrow: '箭头', capText: '文字', capMosaic: '马赛克',
      capUndo: '撤销', capRedo: '重做', capSave: '保存', capPin: '钉住', capOcr: '识文', capCancel: '取消', capDone: '完成',
      emptySearch: '未找到匹配的记录',
      toastCopied: '已复制到剪贴板', toastPinned: '已置顶到桌面', toastDeleted: '已移除记录',
      toastImported: '支持拖入图片或 Markdown 文件', toastPasted: '已从剪贴板创建记录',
      toastDockedAll: '已收纳全部图钉', toastRestoredAll: '已恢复全部图钉', toastClosedAll: '已清空图钉会话',
      toastSavedWs: '已保存工作区：', toastRestoredWs: '已恢复工作区布局', toastClosedWs: '已收起工作区图钉',
      toastCaptured: '新截图已保存到工作台', toastSavedMd: '已存为 Markdown 文档', toastSavedNote: '已保存便签',
      toastTranslated: '已切换中英译文',
      npTitlePlaceholder: '无标题', npTranslateTip: '翻译', npSaveTip: '保存', npPinTip: '置顶为图钉',
      npTime: '2026-12-24 14:20',
      npDemoTyping: '\n- 透传 AbortSignal，客户端取消时立即中止重试链路',
      wsNpTitle: 'cache-invalidation.md',
      wsNpBase: '# 分布式缓存失效策略\n\n## 1. 一致性边界\n- 写库完成后异步广播版本号，避免热点 key 并发击穿\n- 本地 L1 缓存 TTL 设为 15s，兜底防脏读\n\n## 2. 降级与观测\n- 监控命中率低于 92% 时自动输出分片追踪快照',
      wsNpExtra: '\n- 接入指数退避与熔断阈值，保证高峰期 P99 < 120ms',
      aiHeader: 'AI 对话工作区', aiHeaderMeta: 'OLE 拖放就绪',
      aiWelcome: '拖入左侧工作台卡片：短文直接贴入纯文本，≥ 350 字自动挂载 .md 附件。',
      aiDropMd: '松开挂载 Markdown 附件 (.md)', aiDropText: '松开直接贴入纯文本', aiDropImg: '松开挂载图片 (.png)',
      aiInputPlaceholder: '输入消息，或从左侧拖入卡片...',
      aiDemoPrompt: '请结合这份规范给出带指数退避的重试实现',
      aiDemoIntro: '已读取 api-retry-spec.md（464 字），以下为带抖动与中止信号的 TypeScript 实现：',
      aiManualPlainReply: '已收到纯文本片段（无临时路径污染），整理实现如下：',
      aiManualMdReply: '已读取 Markdown 附件并保留完整标题层级，建议实现如下：',
      aiManualImgReply: '已接收原图附件，给出核心排查步骤：',
      ocrDocLabel: 'architecture-rfc.pdf · Page 4', ocrDocMeta: 'PP-OCRv5 · 112 ms',
      ocrCopy: '复制', ocrCopied: '已复制', ocrSaved: '已存便签', ocrTranslate: '翻译', ocrSaveNote: '存为便签',
      ocrBarCopy: '复制', ocrBarTranslate: '翻译', ocrBarOriginal: '原文',
      ocrPopCopy: '复制译文', ocrPopOverlay: '贴面覆盖', ocrPopToNote: '存为便签',
      pinTitle: 'API Gateway Latency Spec', popTitle: '截图 #1', ideProject: 'gateway-service'
    },
    en: {
      all: 'All', images: 'Captures', notes: 'Notes', docs: 'Docs', workspaces: 'Workspaces', settings: 'Settings',
      itemsUnit: 'items', searchPlaceholder: 'Search...', captureBtn: 'Capture',
      newNoteTip: 'New Note', importTip: 'Import', pasteTip: 'Paste',
      copyTip: 'Copy', pinTip: 'Pin on desktop', deleteTip: 'Delete',
      mdBadge: 'Markdown', noteBadge: 'Note', charsUnit: 'chars',
      pinsRunning: 'active pins', restoreAll: 'Restore', dockAll: 'Dock', closeAll: 'Close',
      saveWorkspace: '+ Save Workspace', saveWsTitle: 'Save active pins as workspace',
      saveWsDefaultName: 'Core Debug Session', saveWsConfirm: 'Save', saveWsCancel: 'Cancel',
      wsRestore: 'Restore', wsActiveLabel: 'Close', wsMetaPins: 'pins', wsMetaDocs: 'doc', wsMetaNotes: 'note', wsJustNow: 'Just now',
      themeMenuTitle: 'Appearance', themeDefault: 'Default Glass', themePureLight: 'Pure White', themeDark: 'Dark',
      capRect: 'Rectangle', capEllipse: 'Ellipse', capPen: 'Pen', capArrow: 'Arrow', capText: 'Text', capMosaic: 'Mosaic',
      capUndo: 'Undo', capRedo: 'Redo', capSave: 'Save', capPin: 'Pin', capOcr: 'Live Text', capCancel: 'Cancel', capDone: 'Done',
      emptySearch: 'No matching items',
      toastCopied: 'Copied to clipboard', toastPinned: 'Pinned always-on-top', toastDeleted: 'Item removed',
      toastImported: 'Drop images or Markdown files to import', toastPasted: 'Created from clipboard',
      toastDockedAll: 'Docked all pins', toastRestoredAll: 'Restored all pins', toastClosedAll: 'Closed active pins',
      toastSavedWs: 'Workspace saved: ', toastRestoredWs: 'Workspace restored', toastClosedWs: 'Workspace pins closed',
      toastCaptured: 'Capture saved to gallery', toastSavedMd: 'Saved as Markdown', toastSavedNote: 'Note saved',
      toastTranslated: 'Toggled bilingual translation',
      npTitlePlaceholder: 'Untitled', npTranslateTip: 'Translate', npSaveTip: 'Save', npPinTip: 'Pin to desktop',
      npTime: '2026-12-24 14:20',
      npDemoTyping: '\n- Forward AbortSignal to cancel in-flight retries cleanly',
      wsNpTitle: 'cache-invalidation.md',
      wsNpBase: '# Distributed Cache Invalidation\n\n## 1. Consistency Boundary\n- Broadcast version ticks after DB commit to avoid hot-key stampedes\n- Cap local L1 TTL at 15s as a stale-read safeguard\n\n## 2. Observability\n- Emit shard trace snapshot automatically when hit ratio drops below 92%',
      wsNpExtra: '\n- Pair exponential backoff with circuit breaker to keep P99 < 120ms',
      aiHeader: 'AI Chat Workspace', aiHeaderMeta: 'OLE Drop Ready',
      aiWelcome: 'Drag any card from the left: short notes drop as plain text, ≥ 350 chars attach as .md.',
      aiDropMd: 'Release to attach Markdown (.md)', aiDropText: 'Release to insert plain text', aiDropImg: 'Release to attach PNG',
      aiInputPlaceholder: 'Ask anything, or drag cards from the left...',
      aiDemoPrompt: 'Implement exponential backoff based on this spec',
      aiDemoIntro: 'Loaded api-retry-spec.md (464 chars). Here is a jittered TypeScript retry wrapper:',
      aiManualPlainReply: 'Received clean plain text (zero temp path noise). Suggested solution:',
      aiManualMdReply: 'Parsed full Markdown attachment with headings intact. Implementation:',
      aiManualImgReply: 'Received lossless PNG attachment. Key findings and next steps:',
      ocrDocLabel: 'architecture-rfc.pdf · Page 4', ocrDocMeta: 'PP-OCRv5 · 112 ms',
      ocrCopy: 'Copy', ocrCopied: 'Copied', ocrSaved: 'Saved', ocrTranslate: 'Translate', ocrSaveNote: 'Save Note',
      ocrBarCopy: 'Copy', ocrBarTranslate: 'Translate', ocrBarOriginal: 'Original',
      ocrPopCopy: 'Copy', ocrPopOverlay: 'Overlay', ocrPopToNote: 'Save Note',
      pinTitle: 'API Gateway Latency Spec', popTitle: 'Capture #1', ideProject: 'gateway-service'
    }
  };

  var ICONS = {
    all: 'M3,3 H10 V10 H3 Z M14,3 H21 V10 H14 Z M3,14 H10 V21 H3 Z M14,14 H21 V21 H14 Z',
    image: 'M6.5,3 V17.5 H21 M3,6.5 H17.5 V21',
    note: 'M3.5,3 H20.5 V15.5 L15.5,21 H3.5 Z M7.5,10.5 Q10.2,8.5 12,10.5 T16.5,10.5',
    doc: 'M4,3 H14.5 L20,8.5 V21 H4 Z M14.5,3 V8.5 H20 M7.5,13 H16.5 M7.5,16.8 H13.5 M7.5,8.5 H11',
    workspaces: 'M3,4.5 A1.5,1.5 0 0 1 4.5,3 H19.5 A1.5,1.5 0 0 1 21,4.5 V19.5 A1.5,1.5 0 0 1 19.5,21 H4.5 A1.5,1.5 0 0 1 3,19.5 Z M3,8.5 H21 M9.5,8.5 V21',
    settings: 'M12,15 A3,3 0 1 0 12,9 A3,3 0 0 0 12,15 Z M19.4,13 A7.5,7.5 0 0 0 19.4,11 L21.5,9.4 L19.5,6 L17,7 A7.5,7.5 0 0 0 15.3,6 L15,3.2 H11 L10.7,6 A7.5,7.5 0 0 0 9,7 L6.5,6 L4.5,9.4 L6.6,11 A7.5,7.5 0 0 0 6.6,13 L4.5,14.6 L6.5,18 L9,17 A7.5,7.5 0 0 0 10.7,18 L11,20.8 H15 L15.3,18 A7.5,7.5 0 0 0 17,17 L19.5,18 L21.5,14.6 Z',
    newNote: 'M3,3 H17 V17 H3 Z M6.5,10 H13.5 M10,6.5 V13.5',
    importBtn: 'M3.5,14 V16 H16.5 V14 M10,3.5 V12.5 M6.2,7.2 L10,3.4 L13.8,7.2',
    pasteBtn: 'M7,2 H13 V4.5 H7 Z M7,3.5 H4.5 A1.5,1.5 0 0 0 3,5 V16.5 A1.5,1.5 0 0 0 4.5,18 H15.5 A1.5,1.5 0 0 0 17,16.5 V5 A1.5,1.5 0 0 0 15.5,3.5 H13 M6.5,9 H13.5 M6.5,12.5 H11.5',
    copy: 'M4,4 H12 V12 H4 Z M6,2 H14 V10',
    pin: 'M7,3 H13 V6.5 L15,9.5 H5 L7,6.5 Z M10,9.5 V16.5',
    del: 'M5,7 H19 M9,4 H15 M7,7 V19 H17 V7 M10,11 V16 M14,11 V16',
    save: 'M3,3 H12 L15,6 V15 H3 Z M5,3 V6 H10 V3 M5,10 H13 V15 H5 Z',
    translate: 'M2.5,4.5 H10.5 M6.5,2.5 V4.5 M4,4.5 C4.5,8 6.8,10.5 10,12 M9.5,4.5 C8.8,7.8 6.5,10.2 3.2,12 M11,14.5 L13.5,8.5 L16,14.5 M11.8,12.8 H15.2',
    rect: 'M3,3 H15 V15 H3 Z',
    ellipse: 'M9,3 A6,6 0 1 1 8.99,3 Z',
    pen: 'M3,15 L5,11 L12,4 L14,6 L7,13 Z',
    arrow: 'M3,15 L15,3 M7,3 H15 V11',
    text: 'M3,4 H15 M9,4 V15 M6,15 H12',
    mosaic: 'M4,4 H8 V8 H4 Z M10,10 H14 V14 H10 Z M10,4 H14 V8 H10 Z M4,10 H8 V14 H4 Z',
    undo: 'M6,4 L2,8 L6,12 M2,8 H11 A5,5 0 0 1 16,13',
    redo: 'M12,4 L16,8 L12,12 M16,8 H7 A5,5 0 0 0 2,13',
    download: 'M3,14 H15 M9,3 V11 M5,7 L9,11 L13,7',
    ocr: 'M2,6 V2 H6 M12,2 H16 V6 M16,12 V16 H12 M6,16 H2 V12 M5,6 H13 M9,6 V13',
    close: 'M4,4 L14,14 M14,4 L4,14',
    check: 'M3,9 L7,13 L15,5'
  };

  var OCR_LANGS = [
    { code: 'en', label: 'English' },
    { code: 'zh', label: '简体中文' },
    { code: 'ja', label: '日本語' }
  ];

  var OCR_BLOCKS = [
    {
      id: 'b1', kicker: '01 · LOCAL-FIRST ARCHITECTURE',
      en: 'Every screenshot, desktop pin, and Markdown document stays strictly on your local disk in open .png and .md formats with zero cloud lock-in.',
      zh: '每一张截图、桌面图钉与 Markdown 文档均以开放的 .png 与 .md 格式保存在本机硬盘，零云端锁定。',
      ja: 'すべてのスクリーンショット、ピン、Markdown 文書はオープンな .png / .md 形式でローカルディスクに保存されます。'
    },
    {
      id: 'b2', kicker: '02 · SMART CONTEXT ROUTING',
      en: 'Short snippets drop directly into AI chat inputs as clean plain text, while structured notes above 350 characters automatically route as Markdown attachments.',
      zh: '短文本片段拖入 AI 输入框时直接落为干净纯文本；超过 350 字的结构化长文自动转为 Markdown 附件挂载。',
      ja: '短いメモはプレーンテキストとして直接貼り付け、350 文字以上の文書は自動的に Markdown 添付へ振り分けます。'
    },
    {
      id: 'b3', kicker: '03 · OFFLINE LIVE TEXT',
      en: 'Select paragraphs directly on any pinned screenshot and translate in place without uploading images or burning vision tokens.',
      zh: '直接在任意置顶截图上划选段落并原位贴面翻译，无需上传原图，也不消耗额外视觉 Token。',
      ja: 'ピン留めした画像上で段落を選択し、画像をアップロードせずにその場で翻訳できます。'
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

  var NP_BASE = {
    zh: '# API 指数退避重试规范\n\n## 1. 退避算法与抖动\n- 初始延迟 200ms，逐次指数翻倍：200ms → 400ms → 800ms\n- 叠加随机抖动 Jitter ≤ 15%，避免高峰期重试雪崩\n\n## 2. 限流与熔断策略\n- 针对 429 / 503 响应优先读取 Retry-After 秒数，上限 3 次',
    en: '# API Exponential Backoff Spec\n\n## 1. Backoff & Jitter\n- Start at 200ms and double per retry: 200ms -> 400ms -> 800ms\n- Add random jitter <= 15% to prevent thundering-herd spikes\n\n## 2. Rate Limit & Circuit Policy\n- Honor Retry-After headers on HTTP 429 / 503 with max 3 attempts'
  };

  function initialItems() {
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

  function initialWorkspaces() {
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

  var IDLE_RESUME_MS = 2500;
  var DURATIONS = { workspace: 30.0, md: 11.5, ocr: 11.0, pin: 12.0 };

  var state = {
    lang: 'zh', theme: 'dark', tab: 'workspace', manual: false, visible: true,
    items: initialItems(), workspaces: initialWorkspaces(),
    category: 'all', mdCategory: 'all', search: '', activePins: 2,
    ocrSelected: { b1: true, b2: true, b3: false }, ocrTranslated: false,
    ocrPopOpen: false, ocrSrcLang: 'en', ocrTgtLang: 'zh', ocrPopPos: { x: 206, y: 232 }, ocrOverrides: {},
    pinPos: { x: 180, y: 124 }, pinScale: 1.0, pinOpacity: 1.0, pinDocked: false, pinHoverPop: false,
    aiAttachment: null, captureTool: 'rect', captureShapes: [], captureRedo: [],
    wsNpTranslated: false, mdNpTranslated: false
  };

  var root, $, scenes, onTabSyncCb = null;
  var rafId = null, lastTs = null, directorTime = 0;
  var toastTimer = null, aiStreamTimer = null, idleTimer = null;
  var isPointerPressed = false, manualDrag = null, manualPinDrag = null, manualCaptureDrag = null, manualOcrPopDrag = null, ocrDragSelecting = false;
  var lastAiThreadHtml = '', lastWsPhase = '', lastOcrPhase = '';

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
      .replace(/\b(export|async|function|for|let|try|return|await|catch|const|if)\b/g, '<span class="tk-kw">$1</span>')
      .replace(/\b(Promise|AbortSignal|Math)\b/g, '<span class="tk-ty">$1</span>')
      .replace(/\b(fetchWithBackoff|pow|random|delay|task)\b/g, '<span class="tk-fn">$1</span>')
      .replace(/\b(0|3|200|2|0\.15)\b/g, '<span class="tk-num">$1</span>');
  }

  function isInputFocused() {
    var a = document.activeElement;
    return Boolean(a && root.contains(a) && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA'));
  }

  function isActiveDrag() {
    return Boolean(isPointerPressed || manualDrag || manualPinDrag || manualCaptureDrag || manualOcrPopDrag || ocrDragSelecting);
  }

  function scheduleIdleResume() {
    clearTimeout(idleTimer);
    if (!state.manual) return;
    idleTimer = setTimeout(function () {
      if (state.manual && !isActiveDrag() && !isInputFocused()) resumeDirector();
    }, IDLE_RESUME_MS);
  }

  function applyAppTheme(nextTheme) {
    state.theme = nextTheme;
    root.setAttribute('data-app-theme', state.theme);
    root.querySelectorAll('[data-theme-pick]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-theme-pick') === state.theme);
    });
  }

  function closeThemePopovers() {
    $.wsThemePopover.classList.remove('is-open');
    $.mdThemePopover.classList.remove('is-open');
  }

  function buildCardMarkup(item, withHoverBar) {
    var title = state.lang === 'en' ? item.titleEn : item.titleZh;
    var body;
    if (item.kind === 'image') {
      body = '<img class="shot-thumb-img" src="' + item.src + '" alt="" draggable="false">';
    } else {
      var isMd = item.kind === 'doc' || item.chars >= 350;
      var text = state.lang === 'en' ? item.textEn : item.textZh;
      body =
        '<div class="note-card-head">' +
          '<span class="note-type-badge">' + svgIcon(isMd ? ICONS.doc : ICONS.note, 10) + esc(isMd ? T('mdBadge') : T('noteBadge')) + '</span>' +
          '<span class="note-chars">' + item.chars + ' ' + T('charsUnit') + '</span>' +
        '</div>' +
        '<div class="note-card-body">' + esc(text) + '</div>';
    }
    var hoverBar = withHoverBar
      ? '<div class="card-hover-bar">' +
          '<button type="button" class="card-act-btn" data-card-act="copy" data-id="' + item.id + '" title="' + esc(T('copyTip')) + '">' + svgIcon(ICONS.copy, 12, '16 16') + '</button>' +
          '<button type="button" class="card-act-btn" data-card-act="pin" data-id="' + item.id + '" title="' + esc(T('pinTip')) + '">' + svgIcon(ICONS.pin, 12, '20 20') + '</button>' +
          '<button type="button" class="card-act-btn is-danger" data-card-act="delete" data-id="' + item.id + '" title="' + esc(T('deleteTip')) + '">' + svgIcon(ICONS.del, 12) + '</button>' +
        '</div>'
      : '';
    return '<div class="app-card" data-card-id="' + item.id + '">' +
      '<div class="app-card-box">' + body + hoverBar + '</div>' +
      '<div class="app-card-title">' + esc(title) + '</div>' +
    '</div>';
  }

  function buildWorkspaceCardMarkup(ws) {
    var name = state.lang === 'en' ? ws.nameEn : ws.nameZh;
    var tiles = ws.tiles.slice(0, 4);
    var cls = tiles.length >= 4 ? 'tiles-4' : (tiles.length === 3 ? 'tiles-3' : 'tiles-2');
    var collage = tiles.map(function (t) {
      if (t.kind === 'image') return '<div class="ws-tile"><img class="shot-thumb-img" src="' + t.src + '" alt="" draggable="false"></div>';
      return '<div class="ws-tile"><div class="ws-tile-note"><div class="ws-tile-h">' + esc(state.lang === 'en' ? t.titleEn : t.titleZh) + '</div><div class="ws-tile-p">' + esc(state.lang === 'en' ? t.excerptEn : t.excerptZh) + '</div></div></div>';
    }).join('');
    var meta = [ws.pinCount + ' ' + T('wsMetaPins'), ws.docCount ? ws.docCount + ' ' + T('wsMetaDocs') : ws.noteCount + ' ' + T('wsMetaNotes'), state.lang === 'en' ? ws.timeEn : ws.timeZh].join(' · ');
    return '<div class="ws-space-card' + (ws.active ? ' is-active-ws' : '') + '" data-ws-id="' + ws.id + '">' +
      '<div class="ws-collage-box ' + cls + '" data-action="restore-ws" data-ws-id="' + ws.id + '">' + collage + '</div>' +
      '<div class="ws-space-info">' +
        '<div class="ws-space-title-row"><span class="ws-space-name">' + esc(name) + '</span>' + (ws.active ? '<span class="ws-active-dot"></span>' : '') + '</div>' +
        '<div class="ws-space-meta">' + esc(meta) + '</div>' +
        '<div><button type="button" class="ws-restore-pill' + (ws.active ? ' is-active' : '') + '" data-action="restore-ws" data-ws-id="' + ws.id + '">' + esc(ws.active ? T('wsActiveLabel') : T('wsRestore')) + '</button></div>' +
      '</div>' +
    '</div>';
  }

  function buildRailHtml(scope) {
    var cats = [['all', 'all'], ['image', 'images'], ['note', 'notes'], ['doc', 'docs'], ['workspaces', 'workspaces']];
    var nav = cats.map(function (c) {
      return '<button type="button" class="app-rail-btn' + (c[0] === 'all' ? ' is-active' : '') + '" data-rail-cat="' + c[0] + '" data-rail-scope="' + scope + '" data-tip-key="' + c[1] + '" title="' + esc(T(c[1])) + '">' + svgIcon(ICONS[c[0]], 17) + '</button>';
    }).join('');
    return '<aside class="app-rail">' +
      '<div class="app-rail-brand"><img src="assets/logo.png" alt="Slenva" width="34" height="34" draggable="false"></div>' +
      '<div class="app-rail-nav">' + nav + '</div>' +
      '<div class="app-rail-bottom"><button type="button" class="app-rail-btn" data-rail-action="settings" data-rail-scope="' + scope + '" data-tip-key="settings" title="' + esc(T('settings')) + '">' + svgIcon(ICONS.settings, 17) + '</button></div>' +
    '</aside>';
  }

  function buildThemePopoverHtml(id) {
    return '<div class="theme-popover" id="' + id + '">' +
      '<div class="theme-pop-head" data-i18n="themeMenuTitle"></div>' +
      '<button type="button" class="theme-opt-btn" data-theme-pick="default"><span class="theme-swatch is-default"></span><span data-i18n="themeDefault"></span><span class="theme-opt-check">✓</span></button>' +
      '<button type="button" class="theme-opt-btn" data-theme-pick="pure-light"><span class="theme-swatch is-pure-light"></span><span data-i18n="themePureLight"></span><span class="theme-opt-check">✓</span></button>' +
      '<button type="button" class="theme-opt-btn is-active" data-theme-pick="dark"><span class="theme-swatch is-dark"></span><span data-i18n="themeDark"></span><span class="theme-opt-check">✓</span></button>' +
    '</div>';
  }

  function buildQuickActionBtns(prefix) {
    return '<div class="app-quick-actions">' +
      '<button type="button" class="app-tool-btn" id="' + prefix + 'NewNoteBtn" data-tip-key="newNoteTip" title="' + esc(T('newNoteTip')) + '">' + svgIcon(ICONS.newNote, 13, '20 20') + '</button>' +
      '<button type="button" class="app-tool-btn" data-hdr-act="import" data-scope="' + prefix + '" data-tip-key="importTip" title="' + esc(T('importTip')) + '">' + svgIcon(ICONS.importBtn, 13, '20 20') + '</button>' +
      '<button type="button" class="app-tool-btn" data-hdr-act="paste" data-scope="' + prefix + '" data-tip-key="pasteTip" title="' + esc(T('pasteTip')) + '">' + svgIcon(ICONS.pasteBtn, 13, '20 20') + '</button>' +
    '</div>';
  }

  function buildNotepadHtml(id, cls, scope, titleId, taId, saveId, closeId, statusId, timeId) {
    return '<div class="np-win ' + cls + '" id="' + id + '">' +
      '<div class="np-titlebar">' +
        '<div class="np-title-left">' + svgIcon(ICONS.doc, 13) + '<input type="text" class="np-title-input" id="' + titleId + '"></div>' +
        '<div class="np-win-caps"><span>—</span><span>□</span><span id="' + closeId + '" style="cursor:pointer;">×</span></div>' +
      '</div>' +
      '<div class="np-action-strip">' +
        '<button type="button" class="np-icon-btn" data-np-act="translate" data-np-scope="' + scope + '" data-tip-key="npTranslateTip">' + svgIcon(ICONS.translate, 13, '18 18') + '</button>' +
        '<button type="button" class="np-icon-btn" id="' + saveId + '" data-tip-key="npSaveTip">' + svgIcon(ICONS.save, 13, '18 18') + '</button>' +
        '<button type="button" class="np-icon-btn" data-np-act="pin" data-np-scope="' + scope + '" data-tip-key="npPinTip">' + svgIcon(ICONS.pin, 13, '20 20') + '</button>' +
      '</div>' +
      '<textarea class="np-editor-area" id="' + taId + '" spellcheck="false"></textarea>' +
      '<div class="np-status-bar"><span id="' + timeId + '"></span><span id="' + statusId + '"></span></div>' +
    '</div>';
  }

  function buildCaptureToolbarHtml() {
    return '<div class="capture-toolbar" id="captureToolbar">' +
      '<button type="button" class="cap-ico-btn is-active" id="capRectBtn" data-cap-tool="rect" data-tip-key="capRect">' + svgIcon(ICONS.rect, 13, '18 18') + '</button>' +
      '<button type="button" class="cap-ico-btn" data-cap-tool="ellipse" data-tip-key="capEllipse">' + svgIcon(ICONS.ellipse, 13, '18 18') + '</button>' +
      '<button type="button" class="cap-ico-btn" data-cap-tool="pen" data-tip-key="capPen">' + svgIcon(ICONS.pen, 13, '18 18') + '</button>' +
      '<button type="button" class="cap-ico-btn" id="capArrowBtn" data-cap-tool="arrow" data-tip-key="capArrow">' + svgIcon(ICONS.arrow, 13, '18 18') + '</button>' +
      '<button type="button" class="cap-ico-btn" data-cap-tool="text" data-tip-key="capText">' + svgIcon(ICONS.text, 13, '18 18') + '</button>' +
      '<button type="button" class="cap-ico-btn" data-cap-tool="mosaic" data-tip-key="capMosaic">' + svgIcon(ICONS.mosaic, 13, '18 18') + '</button>' +
      '<span class="cap-sep"></span>' +
      '<button type="button" class="cap-ico-btn" data-cap-act="undo" data-tip-key="capUndo">' + svgIcon(ICONS.undo, 13, '18 18') + '</button>' +
      '<button type="button" class="cap-ico-btn" data-cap-act="redo" data-tip-key="capRedo">' + svgIcon(ICONS.redo, 13, '18 18') + '</button>' +
      '<button type="button" class="cap-ico-btn" data-cap-act="save" data-tip-key="capSave">' + svgIcon(ICONS.download, 13, '18 18') + '</button>' +
      '<button type="button" class="cap-ico-btn" data-cap-act="pin" data-tip-key="capPin">' + svgIcon(ICONS.pin, 13, '20 20') + '</button>' +
      '<button type="button" class="cap-ico-btn" data-cap-act="ocr" data-tip-key="capOcr">' + svgIcon(ICONS.ocr, 13, '18 18') + '</button>' +
      '<span class="cap-sep"></span>' +
      '<button type="button" class="cap-ico-btn is-cancel" id="capCancelBtn" data-cap-act="cancel" data-tip-key="capCancel">' + svgIcon(ICONS.close, 13, '18 18') + '</button>' +
      '<button type="button" class="cap-ico-btn is-done" id="capDoneBtn" data-cap-act="done" data-tip-key="capDone">' + svgIcon(ICONS.check, 14, '18 18') + '</button>' +
    '</div>';
  }

  function buildDom() {
    root.setAttribute('data-app-theme', state.theme);
    root.innerHTML =
      '<div class="md-scaler" id="mdScaler">' +
        '<div class="md-wallpaper"></div>' +

        /* SCENE 1: WORKSPACE */
        '<div class="md-scene is-active" id="sceneWorkspace">' +
          '<div class="app-win ws-full">' +
            buildRailHtml('ws') +
            buildThemePopoverHtml('wsThemePopover') +
            '<div class="app-body">' +
              '<div class="app-caption-strip"><span>—</span><span>□</span><span>×</span></div>' +
              '<div class="app-header">' +
                '<div class="app-header-left">' +
                  '<span class="app-view-title" id="wsTitle"></span>' +
                  '<span class="app-view-count" id="wsCount"></span>' +
                  '<span class="app-vdiv"></span>' +
                  buildQuickActionBtns('ws') +
                '</div>' +
                '<div class="app-header-right">' +
                  '<div class="app-search-box">' +
                    '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--md-muted)"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
                    '<input type="text" class="app-search-input" id="wsSearchInput" autocomplete="off" spellcheck="false">' +
                  '</div>' +
                  '<button type="button" class="app-capture-btn" id="wsCaptureBtn">' +
                    '<svg width="12.5" height="12.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>' +
                    '<span id="wsCaptureText"></span>' +
                    '<span class="app-capture-kbd">Ctrl + Alt + A</span>' +
                  '</button>' +
                '</div>' +
              '</div>' +
              '<div class="app-grid-scroll"><div class="app-grid cols-4" id="wsGrid"></div></div>' +
              '<div class="pin-session-bar">' +
                '<div class="pin-session-left"><span class="pin-live-dot"></span><span id="wsPinStatus"></span></div>' +
                '<div class="pin-session-actions">' +
                  '<button type="button" class="session-ghost-btn" data-pin-act="restore" id="wsBtnRestore"></button>' +
                  '<button type="button" class="session-ghost-btn" data-pin-act="dock" id="wsBtnDock"></button>' +
                  '<button type="button" class="session-ghost-btn" data-pin-act="close" id="wsBtnClose"></button>' +
                  '<span class="app-vdiv" style="height:10px;"></span>' +
                  '<button type="button" class="session-ghost-btn primary" data-pin-act="savews" id="wsBtnSaveWs"></button>' +
                '</div>' +
              '</div>' +
              '<div class="ws-save-popover" id="wsSavePopover">' +
                '<div class="ws-save-pop-label"><span id="wsSavePopTitle"></span><span class="ws-save-pop-meta" id="wsSavePopMeta"></span></div>' +
                '<input type="text" class="ws-save-pop-input" id="wsSaveNameInput" autocomplete="off" spellcheck="false">' +
                '<div class="ws-save-pop-actions">' +
                  '<button type="button" class="ws-pop-btn" id="wsSaveCancelBtn"></button>' +
                  '<button type="button" class="ws-pop-btn is-primary" id="wsSaveConfirmBtn"></button>' +
                '</div>' +
              '</div>' +
              '<div class="app-toast" id="wsToast"></div>' +
            '</div>' +
          '</div>' +

          buildNotepadHtml('wsQuickNotepad', 'ws-quick-notepad', 'ws', 'wsNpTitleInput', 'wsNpTextarea', 'wsNpSaveBtn', 'wsNpCloseBtn', 'wsNpStatus', 'wsNpTime') +

          '<div class="ws-float-pin" id="wsFloatPin">' +
            '<img class="ws-float-pin-img" src="assets/thumb-chart.webp" alt="" draggable="false">' +
          '</div>' +

          '<div class="dock-capsule ws-dock-mini" id="wsDockMini">' +
            '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>' +
            '<div class="dock-stripe"></div>' +
          '</div>' +

          '<div class="snip-mask" id="snipMask">' +
            '<div class="capture-selection" id="captureSel" style="left:360px;top:174px;width:520px;height:296px;">' +
              '<span class="capture-dim-pill" id="captureDim">520 × 296 px</span>' +
              '<svg class="capture-svg" id="captureSvg" viewBox="0 0 520 296"></svg>' +
              buildCaptureToolbarHtml() +
            '</div>' +
          '</div>' +
        '</div>' +

        /* SCENE 2: INSTANT MD + DRAG TO AI CHAT */
        '<div class="md-scene" id="sceneMd">' +
          '<div class="app-win ws-split">' +
            buildRailHtml('md') +
            buildThemePopoverHtml('mdThemePopover') +
            '<div class="app-body">' +
              '<div class="app-caption-strip"><span>—</span><span>□</span><span>×</span></div>' +
              '<div class="app-header">' +
                '<div class="app-header-left">' +
                  '<span class="app-view-title" id="mdWsTitle"></span>' +
                  '<span class="app-view-count" id="mdWsCount"></span>' +
                  '<span class="app-vdiv"></span>' +
                  buildQuickActionBtns('md') +
                '</div>' +
                '<div class="app-header-right">' +
                  '<div class="app-search-box" style="width:130px;">' +
                    '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--md-muted)"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
                    '<input type="text" class="app-search-input" id="mdSearchInput" autocomplete="off" spellcheck="false">' +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div class="app-grid-scroll"><div class="app-grid cols-3" id="mdGrid"></div></div>' +
              '<div class="app-toast" id="mdToast"></div>' +
            '</div>' +
          '</div>' +

          buildNotepadHtml('darkNotepad', 'dark-notepad', 'md', 'npTitleInput', 'npTextarea', 'npSaveBtn', 'npCloseBtn', 'npStatus', 'npTime') +

          '<div class="ai-win">' +
            '<div class="ai-head">' +
              '<div style="display:flex;align-items:center;gap:8px;font-weight:600;"><span style="width:6px;height:6px;border-radius:50%;background:#6ee7b7;"></span><span id="aiHeaderTitle"></span></div>' +
              '<span style="font-family:var(--md-font-mono);font-size:10px;color:#7a7a7a;" id="aiHeaderMeta"></span>' +
            '</div>' +
            '<div class="ai-thread" id="aiThread"></div>' +
            '<div class="ai-composer-shell">' +
              '<div class="ai-composer" id="aiComposer">' +
                '<div class="ai-drop-mask"><span id="aiDropMaskText"></span></div>' +
                '<div class="ai-md-chip" id="aiAttachChip" style="display:none;width:fit-content;"><span id="aiAttachChipText"></span></div>' +
                '<div class="ai-composer-row">' +
                  '<textarea class="ai-input" id="aiInput" rows="2"></textarea>' +
                  '<button type="button" class="ai-send-btn is-muted" id="aiSendBtn"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg></button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="md-drag-ghost" id="mdDragGhost"></div>' +
        '</div>' +

        /* SCENE 3: LIVE TEXT + DRAGGABLE SELECTION TRANSLATION POPOVER + FULL-IMAGE OVERLAY BAR */
        '<div class="md-scene" id="sceneOcr">' +
          '<div class="ocr-stage-wrap">' +
            '<div class="ocr-pin-card" id="ocrPinCard">' +
              '<div class="ocr-pin-paper" id="ocrPaper">' +
                '<div class="ocr-doc-eyebrow"><span id="ocrDocLabel"></span><span id="ocrDocMeta"></span></div>' +
                '<div id="ocrBlocksHost"></div>' +
                '<div class="ocr-capsule is-shown" id="ocrCapsule">' +
                  '<button type="button" class="ocr-cap-btn" id="ocrCopyBtn"></button>' +
                  '<button type="button" class="ocr-cap-btn is-primary" id="ocrTranslateBtn"></button>' +
                  '<button type="button" class="ocr-cap-btn" id="ocrSaveNoteBtn"></button>' +
                '</div>' +
              '</div>' +
              '<div class="ocr-trans-popover" id="ocrTransPopover">' +
                '<div class="ocr-pop-head" id="ocrPopDragHandle">' +
                  '<div class="ocr-pop-langs">' +
                    '<span class="ocr-pop-grip" aria-hidden="true"><svg width="7" height="12" viewBox="0 0 7 12" fill="currentColor"><circle cx="1.5" cy="2" r="1.1"/><circle cx="5.5" cy="2" r="1.1"/><circle cx="1.5" cy="6" r="1.1"/><circle cx="5.5" cy="6" r="1.1"/><circle cx="1.5" cy="10" r="1.1"/><circle cx="5.5" cy="10" r="1.1"/></svg></span>' +
                    '<button type="button" class="ocr-lang-pill" id="ocrPopSrcBtn">English ▾</button>' +
                    '<button type="button" class="ocr-swap-btn" id="ocrPopSwapBtn" title="⇄">⇄</button>' +
                    '<button type="button" class="ocr-lang-pill is-target" id="ocrPopTgtBtn">简体中文 ▾</button>' +
                  '</div>' +
                  '<button type="button" class="ocr-pop-close" id="ocrPopCloseBtn">×</button>' +
                '</div>' +
                '<textarea class="ocr-pop-editor" id="ocrPopEditor" spellcheck="false"></textarea>' +
                '<div class="ocr-pop-foot">' +
                  '<button type="button" class="ocr-pop-act is-primary" id="ocrPopCopyBtn"></button>' +
                  '<button type="button" class="ocr-pop-act" id="ocrPopOverlayBtn"></button>' +
                  '<button type="button" class="ocr-pop-act" id="ocrPopToNoteBtn"></button>' +
                '</div>' +
              '</div>' +
              '<div class="ocr-bottom-bar">' +
                '<button type="button" class="ocr-bar-btn is-primary" id="ocrBarCopyBtn"></button>' +
                '<button type="button" class="ocr-bar-btn" id="ocrBarToggleBtn"></button>' +
                '<button type="button" class="ocr-bar-btn" id="ocrBarClearBtn">✕</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        /* SCENE 4: DARK IDE + FRAMELESS PIN (#303030 BORDER) + EDGE DOCK */
        '<div class="md-scene" id="scenePin">' +
          '<div class="ide-win">' +
            '<div class="ide-tabs">' +
              '<div class="ide-tab-list">' +
                '<div class="ide-tab is-active"><span style="color:#d4d4d4;font-weight:700;">TS</span> retry-client.ts</div>' +
                '<div class="ide-tab">stream-router.ts</div>' +
                '<div class="ide-tab">rate-limit.ts</div>' +
              '</div>' +
              '<div style="font-family:var(--md-font-mono);font-size:11px;color:#787878;" id="ideProject"></div>' +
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
                '<div class="ide-ln"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>10</span><span>11</span><span>12</span><span>13</span><span>14</span><span>15</span><span>16</span><span>17</span><span>18</span><span>19</span><span>20</span></div>' +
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
            '<div class="ide-foot"><span>main · gateway-service</span><span>Ln 14, Col 38 · UTF-8 · TypeScript</span></div>' +
          '</div>' +

          '<div class="pin-card" id="pinCard">' +
            '<div class="pin-body">' +
              '<div class="pin-doc-title"><span id="pinCardTitle"></span><span style="font-family:var(--md-font-mono);font-size:10px;color:#525252;">200 OK · 14 ms</span></div>' +
              '<div class="diag-row">' +
                '<div class="diag-node is-accent"><div class="diag-k">Edge Ingress</div><div class="diag-v">14 ms</div></div>' +
                '<span style="color:#8c8c8c;font-weight:700;">→</span>' +
                '<div class="diag-node"><div class="diag-k">Rate Limit</div><div class="diag-v">429 Check</div></div>' +
                '<span style="color:#8c8c8c;font-weight:700;">→</span>' +
                '<div class="diag-node"><div class="diag-k">Backoff</div><div class="diag-v">200ms × 2ⁿ</div></div>' +
                '<span style="color:#8c8c8c;font-weight:700;">→</span>' +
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
            '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>' +
            '<div class="dock-stripe"></div>' +
          '</div>' +
          '<div class="dock-popover" id="dockPopover">' +
            '<div class="dock-pop-thumb">' +
              '<div style="font-size:10px;font-weight:700;color:#181818;display:flex;justify-content:space-between;"><span>API Gateway Spec</span><span style="color:#525252;font-family:var(--md-font-mono);">200 OK</span></div>' +
              '<div class="diag-row" style="transform:scale(0.92);transform-origin:left;">' +
                '<div class="diag-node is-accent" style="padding:5px 3px;"><div class="diag-k" style="font-size:8.5px;">Ingress</div></div>' +
                '<div class="diag-node" style="padding:5px 3px;"><div class="diag-k" style="font-size:8.5px;">Backoff</div></div>' +
                '<div class="diag-node is-green" style="padding:5px 3px;"><div class="diag-k" style="font-size:8.5px;">Stream</div></div>' +
              '</div>' +
            '</div>' +
            '<div class="dock-pop-foot"><span class="dock-pop-title" id="dockPopTitle"></span><span class="dock-pop-dim">922 × 680</span></div>' +
          '</div>' +
        '</div>' +

        /* CLEAN WINDOWS NATIVE POINTER CURSOR */
        '<div class="md-cursor-layer">' +
          '<svg class="md-cursor" id="mdCursor" viewBox="0 0 20 20" fill="none">' +
            '<path d="M2 1.5L14.5 13.5L9.1 13.9L11.6 18.8L9.6 19.8L7.1 14.9L3.5 18.2V1.5Z" fill="#ffffff" stroke="#111111" stroke-width="1.25" stroke-linejoin="round"/>' +
          '</svg>' +
        '</div>' +
      '</div>';

    var ids = [
      'mdScaler', 'mdCursor', 'wsThemePopover', 'mdThemePopover',
      'wsTitle', 'wsCount', 'wsSearchInput', 'wsCaptureBtn', 'wsCaptureText',
      'wsGrid', 'wsPinStatus', 'wsBtnRestore', 'wsBtnDock', 'wsBtnClose', 'wsBtnSaveWs',
      'wsSavePopover', 'wsSavePopTitle', 'wsSavePopMeta', 'wsSaveNameInput', 'wsSaveCancelBtn', 'wsSaveConfirmBtn', 'wsToast',
      'wsQuickNotepad', 'wsNpTitleInput', 'wsNpTextarea', 'wsNpSaveBtn', 'wsNpCloseBtn', 'wsNpStatus', 'wsNpTime',
      'wsFloatPin', 'wsDockMini', 'wsNewNoteBtn',
      'snipMask', 'captureSel', 'captureDim', 'captureSvg', 'captureToolbar', 'capRectBtn', 'capArrowBtn', 'capDoneBtn', 'capCancelBtn',
      'mdWsTitle', 'mdWsCount', 'mdNewNoteBtn', 'mdSearchInput', 'mdGrid', 'mdToast',
      'darkNotepad', 'npTitleInput', 'npTextarea', 'npSaveBtn', 'npCloseBtn', 'npStatus', 'npTime',
      'aiHeaderTitle', 'aiHeaderMeta', 'aiThread', 'aiComposer', 'aiDropMaskText', 'aiAttachChip', 'aiAttachChipText', 'aiInput', 'aiSendBtn', 'mdDragGhost',
      'ocrPinCard', 'ocrDocLabel', 'ocrDocMeta', 'ocrPaper', 'ocrBlocksHost', 'ocrCapsule', 'ocrCopyBtn', 'ocrTranslateBtn', 'ocrSaveNoteBtn',
      'ocrTransPopover', 'ocrPopDragHandle', 'ocrPopSrcBtn', 'ocrPopSwapBtn', 'ocrPopTgtBtn', 'ocrPopCloseBtn', 'ocrPopEditor', 'ocrPopCopyBtn', 'ocrPopOverlayBtn', 'ocrPopToNoteBtn',
      'ocrBarCopyBtn', 'ocrBarToggleBtn', 'ocrBarClearBtn',
      'ideProject', 'pinCard', 'pinCardTitle', 'dockGlowBar', 'dockCapsule', 'dockPopover', 'dockPopTitle'
    ];
    $ = {};
    ids.forEach(function (id) { $[id] = document.getElementById(id); });
    scenes = {
      workspace: document.getElementById('sceneWorkspace'),
      md: document.getElementById('sceneMd'),
      ocr: document.getElementById('sceneOcr'),
      pin: document.getElementById('scenePin')
    };
  }

  function getFilteredItems(category, query) {
    var q = query.trim().toLowerCase();
    return state.items.filter(function (it) {
      if (category !== 'all' && it.kind !== category) return false;
      if (!q) return true;
      return (it.titleZh + ' ' + it.titleEn + ' ' + (it.textZh || '') + ' ' + (it.textEn || '')).toLowerCase().indexOf(q) !== -1;
    });
  }

  function syncRailActive(scope, cat) {
    root.querySelectorAll('[data-rail-scope="' + scope + '"][data-rail-cat]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-rail-cat') === cat);
    });
  }

  function renderGalleries(highlightFirst) {
    var catNames = { all: T('all'), image: T('images'), note: T('notes'), doc: T('docs'), workspaces: T('workspaces') };
    $.wsTitle.textContent = catNames[state.category];
    syncRailActive('ws', state.category);

    if (state.category === 'workspaces') {
      var q = state.search.trim().toLowerCase();
      var list = state.workspaces.filter(function (w) { return !q || (w.nameZh + ' ' + w.nameEn).toLowerCase().indexOf(q) !== -1; });
      $.wsCount.textContent = list.length + ' ' + T('itemsUnit');
      $.wsGrid.innerHTML = list.length ? list.map(buildWorkspaceCardMarkup).join('') : '<div class="app-empty" style="grid-column:1/-1;">' + esc(T('emptySearch')) + '</div>';
    } else {
      var wsItems = getFilteredItems(state.category, state.search);
      $.wsCount.textContent = wsItems.length + ' ' + T('itemsUnit');
      $.wsGrid.innerHTML = wsItems.length ? wsItems.map(function (it) { return buildCardMarkup(it, true); }).join('') : '<div class="app-empty" style="grid-column:1/-1;">' + esc(T('emptySearch')) + '</div>';
      if (highlightFirst && $.wsGrid.firstElementChild) $.wsGrid.firstElementChild.classList.add('is-new-glow');
    }

    var mdCat = state.mdCategory === 'workspaces' ? 'all' : state.mdCategory;
    var mdItems = getFilteredItems(mdCat, $.mdSearchInput.value);
    syncRailActive('md', state.mdCategory);
    $.mdWsTitle.textContent = catNames[mdCat];
    $.mdWsCount.textContent = mdItems.length + ' ' + T('itemsUnit');
    $.mdGrid.innerHTML = mdItems.length
      ? mdItems.slice(0, 9).map(function (it) { return buildCardMarkup(it, false); }).join('')
      : '<div class="app-empty" style="grid-column:1/-1;">' + esc(T('emptySearch')) + '</div>';

    $.wsPinStatus.textContent = state.activePins + ' ' + T('pinsRunning');
    $.wsSavePopMeta.textContent = Math.max(1, state.activePins) + ' ' + T('wsMetaPins');
  }

  function createWorkspaceRecord(customName, isDemo) {
    var nameStr = customName.trim() || T('saveWsDefaultName');
    var wsId = isDemo ? 'demo-ws-saved' : ('ws-' + Date.now());
    state.workspaces = state.workspaces.filter(function (w) { return w.id !== wsId; });
    state.workspaces.unshift({
      id: wsId,
      nameZh: isDemo ? I18N.zh.saveWsDefaultName : nameStr,
      nameEn: isDemo ? I18N.en.saveWsDefaultName : nameStr,
      pinCount: Math.max(2, state.activePins), docCount: 1, noteCount: 1, active: false,
      timeZh: I18N.zh.wsJustNow, timeEn: I18N.en.wsJustNow,
      tiles: [
        { kind: 'image', src: 'assets/thumb-chart.webp' },
        { kind: 'doc', titleZh: 'cache-invalidation.md', titleEn: 'cache-invalidation.md', excerptZh: '写库后广播版本号，L1 15s 兜底', excerptEn: 'Broadcast version ticks, 15s L1 cap' },
        { kind: 'image', src: 'assets/thumb-code.webp' },
        { kind: 'note', titleZh: 'Prompt 片段', titleEn: 'Prompt Snippet', excerptZh: '透传 AbortSignal 与退避阈值', excerptEn: 'Forward AbortSignal & backoff' }
      ]
    });
  }

  function getSelectedOcrBlocks() {
    var list = OCR_BLOCKS.filter(function (b) { return state.ocrSelected[b.id]; });
    return list.length ? list : [OCR_BLOCKS[0], OCR_BLOCKS[1]];
  }

  function getTranslatedTextForBlocks(blocks, targetLang) {
    return blocks.map(function (b) { return b[targetLang] || b.zh; }).join('\n\n');
  }

  function syncOcrPopoverUi() {
    $.ocrTransPopover.classList.toggle('is-open', state.ocrPopOpen);
    $.ocrTransPopover.style.left = state.ocrPopPos.x.toFixed(1) + 'px';
    $.ocrTransPopover.style.top = state.ocrPopPos.y.toFixed(1) + 'px';
    $.ocrPopSrcBtn.textContent = langLabel(state.ocrSrcLang) + ' ▾';
    $.ocrPopTgtBtn.textContent = langLabel(state.ocrTgtLang) + ' ▾';
    var hasSel = OCR_BLOCKS.some(function (b) { return state.ocrSelected[b.id]; });
    $.ocrCapsule.classList.toggle('is-shown', hasSel && !state.ocrPopOpen);
  }

  function openOcrPopover() {
    if (!OCR_BLOCKS.some(function (b) { return state.ocrSelected[b.id]; })) {
      state.ocrSelected = { b1: true, b2: true, b3: false };
    }
    state.ocrPopOpen = true;
    $.ocrPopEditor.value = getTranslatedTextForBlocks(getSelectedOcrBlocks(), state.ocrTgtLang);
    renderOcrBlocks();
    syncOcrPopoverUi();
  }

  function renderOcrBlocks() {
    $.ocrBlocksHost.innerHTML = OCR_BLOCKS.map(function (b) {
      var sel = Boolean(state.ocrSelected[b.id]);
      var override = state.ocrOverrides[b.id];
      var tr = state.ocrTranslated || Boolean(override);
      var displayText = override ? override : (state.ocrTranslated ? b[state.ocrTgtLang] || b.zh : b.en);
      return '<div class="ocr-block' + (sel ? ' is-selected' : '') + (tr ? ' is-translated' : '') + '" data-ocr-block="' + b.id + '">' +
        '<div class="ocr-block-kicker">' + b.kicker + '</div>' +
        '<div class="ocr-block-text">' + esc(displayText) + '</div>' +
      '</div>';
    }).join('');
    $.ocrTranslateBtn.textContent = T('ocrTranslate');
    $.ocrBarToggleBtn.textContent = state.ocrTranslated ? T('ocrBarOriginal') : T('ocrBarTranslate');
    $.ocrBarToggleBtn.classList.toggle('is-active', state.ocrTranslated);
    syncOcrPopoverUi();
  }

  function renderAiWelcome() {
    $.aiThread.innerHTML = '<div class="ai-row"><div class="ai-badge">AI</div><div style="font-size:12px;line-height:1.58;color:#999999;">' + esc(T('aiWelcome')) + '</div></div>';
  }

  function syncNotepadStatus(ta, statusEl) {
    var len = ta.value.trim().length;
    statusEl.textContent = len + ' ' + T('charsUnit');
  }

  function syncComposerState() {
    $.aiAttachChip.style.display = state.aiAttachment ? 'inline-flex' : 'none';
    if (state.aiAttachment) $.aiAttachChipText.textContent = state.aiAttachment.label;
    $.aiSendBtn.classList.toggle('is-muted', !(Boolean($.aiInput.value.trim() || state.aiAttachment)));
  }

  function syncPinManualVisual() {
    if (state.pinDocked) {
      $.pinCard.style.opacity = '0';
      $.pinCard.style.pointerEvents = 'none';
      $.dockCapsule.style.opacity = '1';
      $.dockCapsule.style.transform = 'translate3d(0,0,0)';
      $.dockCapsule.classList.add('is-interactive');
      $.dockPopover.style.opacity = state.pinHoverPop ? '1' : '0';
      $.dockPopover.style.transform = state.pinHoverPop ? 'translate3d(0,0,0)' : 'translate3d(6px,0,0)';
    } else {
      $.pinCard.style.pointerEvents = 'auto';
      $.pinCard.style.left = state.pinPos.x.toFixed(1) + 'px';
      $.pinCard.style.top = state.pinPos.y.toFixed(1) + 'px';
      $.pinCard.style.transform = 'scale(' + state.pinScale.toFixed(3) + ')';
      $.pinCard.style.opacity = String(state.pinOpacity);
      $.dockCapsule.style.opacity = '0';
      $.dockCapsule.style.transform = 'translate3d(32px,0,0)';
      $.dockCapsule.classList.remove('is-interactive');
      $.dockPopover.style.opacity = '0';
    }
  }

  function showToast(el, msg) {
    el.textContent = msg;
    el.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-shown'); }, 1800);
  }

  function syncStaticLabels() {
    var textMap = {
      wsCaptureText: 'captureBtn', wsBtnRestore: 'restoreAll', wsBtnDock: 'dockAll', wsBtnClose: 'closeAll',
      wsBtnSaveWs: 'saveWorkspace', wsSavePopTitle: 'saveWsTitle', wsSaveConfirmBtn: 'saveWsConfirm', wsSaveCancelBtn: 'saveWsCancel',
      wsNpTime: 'npTime', npTime: 'npTime',
      aiHeaderTitle: 'aiHeader', aiHeaderMeta: 'aiHeaderMeta',
      ocrDocLabel: 'ocrDocLabel', ocrDocMeta: 'ocrDocMeta', ocrCopyBtn: 'ocrCopy', ocrSaveNoteBtn: 'ocrSaveNote',
      ocrPopCopyBtn: 'ocrPopCopy', ocrPopOverlayBtn: 'ocrPopOverlay', ocrPopToNoteBtn: 'ocrPopToNote',
      ocrBarCopyBtn: 'ocrBarCopy',
      pinCardTitle: 'pinTitle', dockPopTitle: 'popTitle', ideProject: 'ideProject'
    };
    for (var id in textMap) $[id].textContent = T(textMap[id]);
    root.querySelectorAll('[data-i18n]').forEach(function (n) { n.textContent = T(n.getAttribute('data-i18n')); });
    root.querySelectorAll('[data-tip-key]').forEach(function (b) { b.title = T(b.getAttribute('data-tip-key')); });
    $.wsSearchInput.placeholder = T('searchPlaceholder');
    $.mdSearchInput.placeholder = T('searchPlaceholder');
    $.aiInput.placeholder = T('aiInputPlaceholder');
    $.npTitleInput.placeholder = T('npTitlePlaceholder');
    $.wsNpTitleInput.placeholder = T('npTitlePlaceholder');
    if (!state.manual) {
      $.wsNpTitleInput.value = T('wsNpTitle');
      $.npTitleInput.value = 'api-retry-spec.md';
    }
    renderGalleries(false);
    renderOcrBlocks();
    if (!state.manual || $.aiThread.children.length <= 1) renderAiWelcome();
    syncNotepadStatus($.npTextarea, $.npStatus);
    syncNotepadStatus($.wsNpTextarea, $.wsNpStatus);
    syncPinManualVisual();
  }

  function syncScale() {
    var w = root.getBoundingClientRect().width;
    if (w > 0) $.mdScaler.style.transform = 'scale(' + (w / 1280) + ')';
  }

  function renderCaptureShapes(shapes) {
    $.captureSvg.innerHTML = shapes.map(function (s) {
      if (s.type === 'rect') {
        return '<rect x="' + s.x + '" y="' + s.y + '" width="' + s.w + '" height="' + s.h + '" rx="4" fill="rgba(248,113,113,0.06)" stroke="#f87171" stroke-width="2.2"/>';
      }
      if (s.type === 'ellipse') {
        return '<ellipse cx="' + s.cx + '" cy="' + s.cy + '" rx="' + s.rx + '" ry="' + s.ry + '" fill="rgba(248,113,113,0.06)" stroke="#f87171" stroke-width="2.2"/>';
      }
      if (s.type === 'pen') {
        return '<path d="' + s.d + '" fill="none" stroke="#f87171" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>';
      }
      if (s.type === 'arrow') {
        var ang = Math.atan2(s.y2 - s.y1, s.x2 - s.x1);
        var a1 = ang - 2.6, a2 = ang + 2.6;
        var p1 = (s.x2 + Math.cos(a1) * 12).toFixed(1) + ',' + (s.y2 + Math.sin(a1) * 12).toFixed(1);
        var p2 = (s.x2 + Math.cos(a2) * 12).toFixed(1) + ',' + (s.y2 + Math.sin(a2) * 12).toFixed(1);
        return '<line x1="' + s.x1 + '" y1="' + s.y1 + '" x2="' + s.x2 + '" y2="' + s.y2 + '" stroke="#f87171" stroke-width="2.4" stroke-linecap="round"/>' +
          '<polygon points="' + s.x2 + ',' + s.y2 + ' ' + p1 + ' ' + p2 + '" fill="#f87171"/>';
      }
      if (s.type === 'text') {
        return '<text x="' + s.x + '" y="' + s.y + '" fill="#f87171" font-family="Segoe UI Variable Text, sans-serif" font-size="14" font-weight="600">' + esc(s.text) + '</text>';
      }
      if (s.type === 'mosaic') {
        var cells = '';
        for (var r = 0; r < 3; r++) {
          for (var c = 0; c < 6; c++) {
            var shade = (r + c) % 2 === 0 ? 'rgba(229,229,229,0.28)' : 'rgba(110,110,110,0.34)';
            cells += '<rect x="' + (s.x + c * 12) + '" y="' + (s.y + r * 12) + '" width="12" height="12" fill="' + shade + '"/>';
          }
        }
        return '<g>' + cells + '</g>';
      }
      return '';
    }).join('');
  }

  function syncCaptureToolButtons() {
    root.querySelectorAll('[data-cap-tool]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-cap-tool') === state.captureTool);
    });
  }

  /* =========================================================================
     AUTO-DIRECTORS (TIGHTENED FIRST-5S OPENING RHYTHM)
     ========================================================================= */
  function renderDirectorWorkspace(t) {
    var phase = t < 5.2 ? 'init'
      : t < 11.75 ? 'captured'
      : t < 13.75 ? 'noted'
      : t < 22.85 ? 'pinned'
      : t < 24.05 ? 'ws-created'
      : t < 28.05 ? 'ws-view'
      : 'end';

    if (phase !== lastWsPhase) {
      lastWsPhase = phase;
      state.search = '';
      $.wsSearchInput.value = '';
      if (phase === 'init' || phase === 'end') {
        state.category = 'all';
        state.activePins = 2;
        state.items = state.items.filter(function (it) { return it.id !== 'demo-cap-1' && it.id !== 'demo-note-1'; });
        state.workspaces = state.workspaces.filter(function (w) { return w.id !== 'demo-ws-saved'; });
        renderGalleries(false);
      } else if (phase === 'captured') {
        state.category = 'all';
        state.items.unshift({ id: 'demo-cap-1', kind: 'image', src: 'assets/thumb-chart.webp', titleZh: 'p95-spike-marked.png', titleEn: 'p95-spike-marked.png' });
        renderGalleries(true);
      } else if (phase === 'noted') {
        state.category = 'all';
        state.items.unshift({ id: 'demo-note-1', kind: 'doc', titleZh: 'cache-invalidation.md', titleEn: 'cache-invalidation.md', textZh: I18N.zh.wsNpBase + I18N.zh.wsNpExtra, textEn: I18N.en.wsNpBase + I18N.en.wsNpExtra, chars: 386 });
        renderGalleries(true);
        showToast($.wsToast, T('toastSavedMd'));
      } else if (phase === 'pinned') {
        state.activePins = 3;
        renderGalleries(false);
        showToast($.wsToast, T('toastPinned'));
      } else if (phase === 'ws-created') {
        createWorkspaceRecord(T('saveWsDefaultName'), true);
        renderGalleries(false);
        showToast($.wsToast, T('toastSavedWs') + T('saveWsDefaultName'));
      } else if (phase === 'ws-view') {
        state.category = 'workspaces';
        renderGalleries(false);
      }
    }

    var cards = $.wsGrid.children;
    for (var i = 0; i < cards.length; i++) {
      cards[i].classList.toggle('is-hovered', t >= 12.65 && t < 13.75 && i === 1);
    }
    if (state.category === 'workspaces' && cards[0]) {
      cards[0].querySelector('.ws-restore-pill').classList.toggle('is-hovered', t >= 25.4 && t < 27.2);
    }

    /* 0.85s - 5.20s: Immediate Signature Capture + Vector Annotation */
    $.wsCaptureBtn.classList.toggle('is-pressed', t >= 0.85 && t < 1.08);
    var capOpen = t >= 1.08 && t < 5.2;
    $.snipMask.classList.toggle('is-open', capOpen);
    if (capOpen) {
      var dragP = easeOutQuint(seg(t, 1.32, 2.35));
      var w = Math.round(lerp(24, 520, dragP)), h = Math.round(lerp(18, 296, dragP));
      $.captureSel.style.left = '360px';
      $.captureSel.style.top = '174px';
      $.captureSel.style.width = w + 'px';
      $.captureSel.style.height = h + 'px';
      $.captureDim.textContent = w + ' × ' + h + ' px';
      $.captureSvg.setAttribute('viewBox', '0 0 520 296');
      $.captureToolbar.style.opacity = t >= 2.3 ? '1' : '0';
      $.capRectBtn.classList.toggle('is-active', t < 3.45);
      $.capArrowBtn.classList.toggle('is-active', t >= 3.45);
      var rP = easeOutCubic(seg(t, 2.55, 3.35)), aP = easeOutCubic(seg(t, 3.5, 4.35));
      var svg = rP > 0.01 ? '<rect x="78" y="62" width="' + (218 * rP).toFixed(1) + '" height="' + (120 * rP).toFixed(1) + '" rx="4" fill="rgba(248,113,113,0.06)" stroke="#f87171" stroke-width="2.2"/>' : '';
      if (aP > 0.01) {
        svg += '<line x1="420" y1="216" x2="' + lerp(420, 316, aP).toFixed(1) + '" y2="' + lerp(216, 134, aP).toFixed(1) + '" stroke="#f87171" stroke-width="2.4" stroke-linecap="round"/>';
        if (aP > 0.85) svg += '<polygon points="312,130 327,133 319,144" fill="#f87171"/>';
      }
      $.captureSvg.innerHTML = svg;
    }

    /* 6.50s - 11.75s: Quick Notepad */
    var npOpen = t >= 6.5 && t < 11.75;
    $.wsQuickNotepad.classList.toggle('is-open', npOpen);
    if (npOpen) {
      $.wsNpTitleInput.value = T('wsNpTitle');
      var typP = seg(t, 6.85, 10.4);
      $.wsNpTextarea.value = T('wsNpBase') + T('wsNpExtra').slice(0, Math.floor(typP * T('wsNpExtra').length));
      var len = Math.round(lerp(298, 386, typP));
      $.wsNpStatus.textContent = len + ' ' + T('charsUnit');
      $.wsNpSaveBtn.classList.toggle('is-pressed', t >= 11.4 && t < 11.68);
    }

    /* 13.75s - 19.65s: Frameless Mini Pin Zoom + Translucent Compare + Edge Dock */
    var fpOp = 0, fpX = 720, fpY = 172, fpScale = 1.0, dockOp = 0, dockTx = 30;
    if (t >= 13.75 && t < 14.5) {
      fpOp = easeOutCubic(seg(t, 13.75, 14.0));
    } else if (t >= 14.5 && t < 15.8) {
      var dp = easeOutQuint(seg(t, 14.55, 15.65));
      fpOp = 1; fpX = lerp(720, 796, dp); fpY = lerp(172, 220, dp);
    } else if (t >= 15.8 && t < 17.1) {
      fpX = 796; fpY = 220; fpOp = 1;
      fpScale = t < 16.45 ? lerp(1.0, 1.12, easeOutCubic(seg(t, 15.8, 16.4))) : lerp(1.12, 1.0, easeOutCubic(seg(t, 16.45, 17.05)));
    } else if (t >= 17.1 && t < 18.45) {
      fpX = 796; fpY = 220;
      fpOp = lerp(1.0, 0.45, easeOutCubic(seg(t, 17.15, 18.2)));
    } else if (t >= 18.45 && t < 19.55) {
      var ep = easeOutQuint(seg(t, 18.5, 19.25));
      fpX = lerp(796, 1140, ep); fpY = lerp(220, 309, ep); fpOp = lerp(0.85, 0, ep);
      var cp = easeOutQuint(seg(t, 19.0, 19.35));
      dockOp = cp; dockTx = lerp(30, 0, cp);
    } else if (t >= 19.55 && t < 27.6) {
      dockOp = 1; dockTx = 0;
    } else if (t >= 27.6 && t < 28.2) {
      var outP = easeOutCubic(seg(t, 27.6, 28.05));
      dockOp = 1 - outP; dockTx = lerp(0, 30, outP);
    }
    $.wsFloatPin.style.opacity = String(fpOp.toFixed(3));
    $.wsFloatPin.style.left = fpX.toFixed(1) + 'px';
    $.wsFloatPin.style.top = fpY.toFixed(1) + 'px';
    $.wsFloatPin.style.transform = 'scale(' + fpScale.toFixed(3) + ')';
    $.wsDockMini.style.opacity = String(dockOp.toFixed(3));
    $.wsDockMini.style.transform = 'translate3d(' + dockTx.toFixed(1) + 'px,0,0)';
    $.wsDockMini.classList.toggle('is-interactive', dockOp > 0.5);

    /* 20.6s - 22.85s: Save Workspace Popover */
    var saveOpen = t >= 20.6 && t < 22.85;
    $.wsSavePopover.classList.toggle('is-open', saveOpen);
    if (saveOpen) {
      var nm = T('saveWsDefaultName');
      $.wsSaveNameInput.value = nm.slice(0, Math.max(1, Math.floor(seg(t, 20.85, 22.0) * nm.length)));
    }

    var cx = 1084, cy = 78, p;
    if (t < 1.08) { p = easeOutQuint(seg(t, 0.12, 0.85)); cx = lerp(740, 1084, p); cy = lerp(260, 78, p); }
    else if (t < 1.32) { p = easeOutCubic(seg(t, 1.08, 1.32)); cx = lerp(1084, 360, p); cy = lerp(78, 174, p); }
    else if (t < 2.35) { p = easeOutQuint(seg(t, 1.32, 2.35)); cx = lerp(360, 880, p); cy = lerp(174, 470, p); }
    else if (t < 3.45) { p = easeOutCubic(seg(t, 2.55, 3.35)); cx = lerp(438, 656, p); cy = lerp(236, 356, p); }
    else if (t < 4.4) { p = easeOutCubic(seg(t, 3.5, 4.35)); cx = lerp(780, 676, p); cy = lerp(390, 308, p); }
    else if (t < 5.2) { p = easeOutQuint(seg(t, 4.45, 5.05)); cx = lerp(676, 862, p); cy = lerp(308, 496, p); }
    else if (t < 6.55) { p = easeOutQuint(seg(t, 5.65, 6.45)); cx = lerp(862, 276, p); cy = lerp(496, 78, p); }
    else if (t < 11.75) { p = easeOutQuint(seg(t, 10.6, 11.45)); cx = lerp(620, 834, p); cy = lerp(310, 182, p); }
    else if (t < 13.75) { p = easeOutQuint(seg(t, 12.45, 13.5)); cx = lerp(834, 626, p); cy = lerp(182, 124, p); }
    else if (t < 14.55) { p = easeOutCubic(seg(t, 13.9, 14.5)); cx = lerp(626, 878, p); cy = lerp(124, 186, p); }
    else if (t < 15.8) { p = easeOutQuint(seg(t, 14.55, 15.65)); cx = lerp(878, 954, p); cy = lerp(186, 238, p); }
    else if (t < 18.5) { cx = 954; cy = 266; }
    else if (t < 19.35) { p = easeOutQuint(seg(t, 18.5, 19.25)); cx = lerp(954, 1168, p); cy = lerp(266, 326, p); }
    else if (t < 20.7) { p = easeOutQuint(seg(t, 19.65, 20.55)); cx = lerp(1168, 1118, p); cy = lerp(326, 672, p); }
    else if (t < 22.85) { p = easeOutCubic(seg(t, 22.05, 22.65)); cx = lerp(1118, 1122, p); cy = lerp(672, 626, p); }
    else if (t < 24.15) { p = easeOutQuint(seg(t, 23.15, 24.0)); cx = lerp(1122, 126, p); cy = lerp(626, 300, p); }
    else if (t < 27.6) { p = easeOutQuint(seg(t, 24.5, 25.4)); cx = lerp(126, 216, p); cy = lerp(300, 294, p); }
    else { p = easeOutQuint(seg(t, 27.6, 28.15)); cx = lerp(216, 126, p); cy = lerp(294, 124, p); }
    $.mdCursor.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
  }

  function renderDirectorMd(t) {
    var typeP = seg(t, 0.15, 1.55);
    $.npTextarea.value = NP_BASE[state.lang] + T('npDemoTyping').slice(0, Math.floor(typeP * T('npDemoTyping').length));
    var count = Math.round(lerp(334, 464, typeP));
    $.npSaveBtn.classList.toggle('is-pressed', t >= 1.6 && t < 1.85);
    $.npStatus.textContent = count + ' ' + T('charsUnit');

    if (t < 2.2) {
      $.darkNotepad.style.display = 'flex';
      $.darkNotepad.style.opacity = String((1 - easeOutCubic(seg(t, 1.9, 2.2))).toFixed(3));
    } else {
      $.darkNotepad.style.display = 'none';
    }

    var slot1 = $.mdGrid.firstElementChild;
    var isDrag = t >= 3.55 && t < 6.15;
    if (slot1) {
      slot1.classList.toggle('is-dragging-src', isDrag);
      slot1.classList.toggle('is-new-glow', t >= 2.25 && t < 3.55);
    }

    var cx = 420, cy = 260, gOp = 0, p;
    if (t < 1.65) { p = easeOutQuint(seg(t, 0.35, 1.55)); cx = lerp(420, 582, p); cy = lerp(260, 140, p); }
    else if (t < 3.55) { p = easeOutQuint(seg(t, 2.35, 3.45)); cx = lerp(582, 198, p); cy = lerp(140, 178, p); }
    else if (t < 6.15) { p = easeOutQuint(seg(t, 3.55, 6.08)); cx = lerp(198, 976, p); cy = lerp(178, 600, p); gOp = 1; }
    else if (t < 6.85) { p = easeOutCubic(seg(t, 6.22, 6.75)); cx = lerp(976, 1208, p); cy = lerp(600, 634, p); }
    else { p = easeOutQuint(seg(t, 6.95, 8.0)); cx = lerp(1208, 1080, p); cy = lerp(634, 420, p); }
    $.mdCursor.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';

    $.mdDragGhost.style.opacity = String(gOp);
    if (gOp) {
      $.mdDragGhost.innerHTML =
        '<div class="note-card-head" style="padding:0;background:transparent;border:0;"><span class="note-type-badge">' + svgIcon(ICONS.doc, 10) + 'Markdown</span><span class="note-chars">464 ' + T('charsUnit') + '</span></div>' +
        '<div style="font-size:11.5px;font-weight:560;">api-retry-spec.md</div>';
      $.mdDragGhost.style.transform = 'translate3d(' + (cx - 88).toFixed(1) + 'px,' + (cy - 28).toFixed(1) + 'px,0)';
    }

    $.aiComposer.classList.toggle('is-drop-hover', t >= 5.35 && t < 6.15);
    $.aiDropMaskText.textContent = T('aiDropMd');
    var attached = t >= 6.15 && t < 6.85, sent = t >= 6.85;
    $.aiAttachChip.style.display = attached ? 'inline-flex' : 'none';
    $.aiAttachChipText.textContent = 'api-retry-spec.md · 1.8 KB';
    $.aiInput.value = attached ? T('aiDemoPrompt') : '';
    $.aiSendBtn.classList.toggle('is-muted', !attached);

    var html = '<div class="ai-row"><div class="ai-badge">AI</div><div style="font-size:12px;line-height:1.58;color:#999999;">' + esc(T('aiWelcome')) + '</div></div>';
    if (sent) {
      html += '<div class="ai-user-col"><div class="ai-md-chip">api-retry-spec.md · 1.8 KB</div><div class="ai-user-bubble">' + esc(T('aiDemoPrompt')) + '</div></div>';
    }
    if (t >= 7.15) {
      var intro = T('aiDemoIntro'), ip = seg(t, 7.15, 7.85);
      var code = t >= 7.9 ? '<div class="ai-code-box">' + highlightTs(AI_CODE_SNIPPET.slice(0, Math.floor(seg(t, 7.9, 10.35) * AI_CODE_SNIPPET.length))) + (t < 10.35 ? '<span class="ai-caret"></span>' : '') + '</div>' : '';
      html += '<div class="ai-row"><div class="ai-badge">AI</div><div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:8px;"><div style="font-size:12px;line-height:1.55;color:#e5e5e5;">' + esc(intro.slice(0, Math.floor(ip * intro.length))) + (ip < 1 ? '<span class="ai-caret"></span>' : '') + '</div>' + code + '</div></div>';
    }
    if (html !== lastAiThreadHtml) { lastAiThreadHtml = html; $.aiThread.innerHTML = html; }
  }

  function renderDirectorOcr(t) {
    var ocrState = t < 1.45 ? 'b1'
      : t < 3.65 ? 'b1b2'
      : t < 7.25 ? 'popover'
      : 'overlaid';

    if (ocrState !== lastOcrPhase) {
      lastOcrPhase = ocrState;
      state.ocrSrcLang = 'en';
      state.ocrTgtLang = 'zh';
      state.ocrOverrides = {};
      state.ocrPopPos = { x: 206, y: 232 };
      state.ocrSelected = { b1: true, b2: ocrState !== 'b1', b3: false };
      if (ocrState === 'popover') {
        state.ocrTranslated = false;
        state.ocrPopOpen = true;
        $.ocrPopEditor.value = getTranslatedTextForBlocks([OCR_BLOCKS[0], OCR_BLOCKS[1]], 'zh');
      } else if (ocrState === 'overlaid') {
        state.ocrPopOpen = false;
        state.ocrTranslated = true;
      } else {
        state.ocrPopOpen = false;
        state.ocrTranslated = false;
      }
      renderOcrBlocks();
    }

    var cx = 310, cy = 228, p;
    if (t < 2.2) { p = easeOutQuint(seg(t, 0.35, 2.05)); cx = lerp(310, 845, p); cy = lerp(228, 336, p); }
    else if (t < 3.7) { p = easeOutQuint(seg(t, 2.45, 3.55)); cx = lerp(845, 640, p); cy = lerp(336, 408, p); }
    else if (t < 7.3) { p = easeOutQuint(seg(t, 5.65, 7.15)); cx = lerp(640, 742, p); cy = lerp(408, 526, p); }
    else { p = easeOutQuint(seg(t, 7.6, 8.9)); cx = lerp(742, 956, p); cy = lerp(526, 560, p); }
    $.mdCursor.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
  }

  function renderDirectorPin(t) {
    var px = 180, py = 124, pScale = 1.0, pOp = 1.0, glowOp = 0, capOp = 0, capTx = 32, popOp = 0, popTx = 6, p;
    if (t >= 0.85 && t < 1.95) {
      p = easeOutQuint(seg(t, 0.85, 1.9));
      px = lerp(180, 412, p); py = lerp(124, 198, p);
    } else if (t >= 1.95 && t < 3.65) {
      px = 412; py = 198;
      pScale = t < 2.8 ? lerp(1.0, 1.16, easeOutCubic(seg(t, 2.0, 2.75))) : lerp(1.16, 1.0, easeOutCubic(seg(t, 2.85, 3.6)));
    } else if (t >= 3.65 && t < 5.45) {
      px = 412; py = 198;
      pOp = lerp(1.0, 0.42, easeOutCubic(seg(t, 3.7, 5.0)));
    } else if (t >= 5.45 && t < 6.85) {
      pOp = lerp(0.42, 1.0, easeOutCubic(seg(t, 5.45, 5.85)));
      p = easeOutQuint(seg(t, 5.8, 6.8));
      px = lerp(412, 868, p); py = lerp(198, 236, p);
    } else if (t >= 6.85 && t < 7.85) {
      glowOp = t < 7.25 ? easeOutCubic(seg(t, 6.75, 7.15)) : 1 - easeOutCubic(seg(t, 7.25, 7.6));
      var mp = easeOutQuint(seg(t, 6.9, 7.45));
      px = lerp(868, 1244, mp); py = lerp(236, 309, mp); pOp = lerp(1.0, 0, mp);
      var cp = easeOutQuint(seg(t, 7.28, 7.6));
      capOp = cp; capTx = lerp(32, 0, cp);
    } else if (t >= 7.85 && t < 10.6) {
      pOp = 0; capOp = 1; capTx = 0;
      if (t >= 8.35) {
        var sp = easeOutQuint(seg(t, 8.35, 8.5));
        popOp = sp; popTx = lerp(6, 0, sp);
      }
    } else if (t >= 10.6) {
      var tp = easeOutCubic(seg(t, 10.6, 10.8));
      popOp = 1 - tp; popTx = lerp(0, 6, tp);
      var rp = easeOutQuint(seg(t, 10.85, 11.5));
      capOp = 1 - rp; capTx = lerp(0, 32, rp);
      px = lerp(780, 180, rp); py = lerp(220, 124, rp); pOp = rp;
    }

    state.pinPos.x = px; state.pinPos.y = py;
    state.pinScale = pScale;
    state.pinOpacity = pOp > 0.1 ? pOp : 1.0;
    state.pinDocked = capOp > 0.5;

    $.pinCard.style.pointerEvents = pOp > 0.1 ? 'auto' : 'none';
    $.pinCard.style.left = px.toFixed(1) + 'px';
    $.pinCard.style.top = py.toFixed(1) + 'px';
    $.pinCard.style.transform = 'scale(' + pScale.toFixed(3) + ')';
    $.pinCard.style.opacity = String(pOp.toFixed(3));
    $.dockGlowBar.style.opacity = String(glowOp.toFixed(3));
    $.dockCapsule.style.opacity = String(capOp.toFixed(3));
    $.dockCapsule.style.transform = 'translate3d(' + capTx.toFixed(1) + 'px,0,0)';
    $.dockCapsule.classList.toggle('is-interactive', capOp > 0.5);
    $.dockPopover.style.opacity = String(popOp.toFixed(3));
    $.dockPopover.style.transform = 'translate3d(' + popTx.toFixed(1) + 'px,0,0)';

    var cx = 680, cy = 440;
    if (t < 0.85) { p = easeOutQuint(seg(t, 0.12, 0.8)); cx = lerp(680, 326, p); cy = lerp(440, 142, p); }
    else if (t < 1.95) { p = easeOutQuint(seg(t, 0.85, 1.9)); cx = lerp(326, 560, p); cy = lerp(142, 224, p); }
    else if (t < 5.8) { cx = 610; cy = 278; }
    else if (t < 6.85) { p = easeOutQuint(seg(t, 5.8, 6.8)); cx = lerp(610, 1080, p); cy = lerp(278, 256, p); }
    else if (t < 8.3) { p = easeOutQuint(seg(t, 7.6, 8.2)); cx = lerp(1080, 1264, p); cy = lerp(256, 330, p); }
    else if (t < 10.6) { cx = 1264; cy = 330; }
    else { p = easeOutQuint(seg(t, 10.6, 11.4)); cx = lerp(1264, 980, p); cy = lerp(330, 420, p); }
    $.mdCursor.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
  }

  /* =========================================================================
     MANUAL TAKEOVER & 2.5s SILENT AUTO-RESUME
     ========================================================================= */
  function enterManualMode(target) {
    var wasManual = state.manual;
    state.manual = true;
    root.classList.add('is-manual');
    scheduleIdleResume();
    if (wasManual) return;

    var closest = function (sel) { return target && target.closest && target.closest(sel); };
    if (state.tab === 'workspace') {
      if (!closest('#snipMask')) $.snipMask.classList.remove('is-open');
      if (!closest('#wsQuickNotepad')) $.wsQuickNotepad.classList.remove('is-open');
      if (!closest('#wsSavePopover') && !closest('#wsBtnSaveWs')) $.wsSavePopover.classList.remove('is-open');
      $.wsFloatPin.style.opacity = '0';
      $.wsDockMini.style.opacity = '0';
      state.search = '';
      $.wsSearchInput.value = '';
    } else if (state.tab === 'md') {
      $.darkNotepad.style.display = closest('#darkNotepad') ? 'flex' : 'none';
      $.darkNotepad.style.opacity = '1';
      $.mdDragGhost.style.opacity = '0';
      $.aiComposer.classList.remove('is-drop-hover');
      $.aiInput.value = '';
      state.aiAttachment = null;
      syncComposerState();
      renderAiWelcome();
    } else if (state.tab === 'pin') {
      if (!state.pinDocked) {
        state.pinPos.x = clamp(state.pinPos.x, 40, 780);
        state.pinPos.y = clamp(state.pinPos.y, 40, 320);
      }
      $.dockGlowBar.style.opacity = '0';
      syncPinManualVisual();
    } else if (state.tab === 'ocr') {
      if (!OCR_BLOCKS.some(function (b) { return state.ocrSelected[b.id]; })) {
        state.ocrSelected = { b1: true, b2: true, b3: false };
      }
      renderOcrBlocks();
    }
    renderGalleries(false);
  }

  function resumeDirector() {
    clearTimeout(idleTimer);
    state.manual = false;
    root.classList.remove('is-manual');
    closeThemePopovers();
    $.snipMask.classList.remove('is-open');
    $.wsQuickNotepad.classList.remove('is-open');
    $.wsSavePopover.classList.remove('is-open');
    $.wsFloatPin.style.opacity = '0';
    $.wsDockMini.style.opacity = '0';
    state.category = 'all';
    state.mdCategory = 'all';
    state.search = '';
    $.wsSearchInput.value = '';
    state.ocrPopOpen = false;
    state.ocrOverrides = {};
    directorTime = 0;
    lastTs = null;
    lastWsPhase = '';
    lastOcrPhase = '';
    lastAiThreadHtml = '';
    clearInterval(aiStreamTimer);
    renderGalleries(false);
  }

  function clientToStage(x, y) {
    var r = root.getBoundingClientRect();
    var s = r.width / 1280;
    return { x: (x - r.left) / s, y: (y - r.top) / s };
  }

  function navigateTab(nextTab, keepManual) {
    if (!scenes[nextTab]) return;
    state.tab = nextTab;
    for (var k in scenes) scenes[k].classList.toggle('is-active', k === nextTab);
    if (onTabSyncCb) onTabSyncCb(nextTab);
    if (keepManual) {
      state.manual = true;
      root.classList.add('is-manual');
      if (nextTab === 'pin') {
        state.pinDocked = false; state.pinScale = 1.0; state.pinOpacity = 1.0; state.pinPos = { x: 240, y: 140 };
        syncPinManualVisual();
      } else if (nextTab === 'ocr') {
        state.ocrSelected = { b1: true, b2: true, b3: false };
        state.ocrPopOpen = false;
        state.ocrTranslated = false;
        renderOcrBlocks();
      }
      scheduleIdleResume();
    } else {
      resumeDirector();
    }
    ensureRunning();
  }

  function commitCaptureToGallery() {
    $.snipMask.classList.remove('is-open');
    if (state.category === 'workspaces') state.category = 'all';
    state.items.unshift({ id: 'cap-' + Date.now(), kind: 'image', src: 'assets/thumb-chart.webp', titleZh: 'capture-' + (state.items.length + 1) + '.png', titleEn: 'capture-' + (state.items.length + 1) + '.png' });
    renderGalleries(true);
    showToast($.wsToast, T('toastCaptured'));
  }

  function saveNotepad(scope, alsoPin) {
    var ta = scope === 'ws' ? $.wsNpTextarea : $.npTextarea;
    var titleInput = scope === 'ws' ? $.wsNpTitleInput : $.npTitleInput;
    var win = scope === 'ws' ? $.wsQuickNotepad : $.darkNotepad;
    var toastEl = scope === 'ws' ? $.wsToast : $.mdToast;
    var text = ta.value.trim();
    if (!text) return;
    var isMd = text.length >= 350;
    var title = titleInput.value.trim() || (isMd ? 'note-spec.md' : T('noteBadge'));
    if (isMd && title.slice(-3).toLowerCase() !== '.md') title += '.md';
    state.items.unshift({ id: 'note-' + Date.now(), kind: isMd ? 'doc' : 'note', titleZh: title, titleEn: title, textZh: text, textEn: text, chars: text.length });
    if (scope === 'ws') { win.classList.remove('is-open'); if (state.category === 'workspaces') state.category = 'all'; }
    else win.style.display = 'none';
    ta.blur();
    if (alsoPin) {
      state.activePins += 1;
      renderGalleries(true);
      showToast(toastEl, T('toastPinned'));
      navigateTab('pin', true);
      return;
    }
    renderGalleries(true);
    showToast(toastEl, isMd ? T('toastSavedMd') : T('toastSavedNote'));
    scheduleIdleResume();
  }

  function toggleNotepadTranslate(scope) {
    var ta = scope === 'ws' ? $.wsNpTextarea : $.npTextarea;
    var statusEl = scope === 'ws' ? $.wsNpStatus : $.npStatus;
    var toastEl = scope === 'ws' ? $.wsToast : $.mdToast;
    if (scope === 'ws') {
      state.wsNpTranslated = !state.wsNpTranslated;
      var target = state.wsNpTranslated ? (state.lang === 'zh' ? 'en' : 'zh') : state.lang;
      ta.value = I18N[target].wsNpBase + I18N[target].wsNpExtra;
    } else {
      state.mdNpTranslated = !state.mdNpTranslated;
      var targetMd = state.mdNpTranslated ? (state.lang === 'zh' ? 'en' : 'zh') : state.lang;
      ta.value = NP_BASE[targetMd];
    }
    syncNotepadStatus(ta, statusEl);
    showToast(toastEl, T('toastTranslated'));
  }

  function sendManualAiMessage() {
    var prompt = $.aiInput.value.trim();
    var att = state.aiAttachment;
    if (!prompt && !att) return;

    var userRow = document.createElement('div');
    userRow.className = 'ai-user-col';
    userRow.innerHTML = (att ? '<div class="ai-md-chip">' + esc(att.label) + '</div>' : '') + '<div class="ai-user-bubble">' + esc(prompt || att.label) + '</div>';
    $.aiThread.appendChild(userRow);

    $.aiInput.value = '';
    var kind = att ? att.kind : 'plain';
    state.aiAttachment = null;
    syncComposerState();

    var replyRow = document.createElement('div');
    replyRow.className = 'ai-row';
    var intro = kind === 'doc' ? T('aiManualMdReply') : (kind === 'image' ? T('aiManualImgReply') : T('aiManualPlainReply'));
    replyRow.innerHTML = '<div class="ai-badge">AI</div><div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:8px;"><div style="font-size:12px;line-height:1.55;color:#e5e5e5;">' + esc(intro) + '</div><div class="ai-code-box"></div></div>';
    $.aiThread.appendChild(replyRow);

    var codeBox = replyRow.querySelector('.ai-code-box'), idx = 0;
    clearInterval(aiStreamTimer);
    aiStreamTimer = setInterval(function () {
      idx += 10;
      if (idx >= AI_CODE_SNIPPET.length) {
        codeBox.innerHTML = highlightTs(AI_CODE_SNIPPET);
        clearInterval(aiStreamTimer);
      } else {
        codeBox.innerHTML = highlightTs(AI_CODE_SNIPPET.slice(0, idx)) + '<span class="ai-caret"></span>';
      }
      $.aiThread.scrollTop = $.aiThread.scrollHeight;
    }, 24);
  }

  function addSampleShape(tool) {
    var n = state.captureShapes.length;
    var dx = (n % 3) * 26, dy = (n % 2) * 18;
    state.captureRedo = [];
    if (tool === 'rect') state.captureShapes.push({ type: 'rect', x: 54 + dx, y: 52 + dy, w: 170, h: 92 });
    else if (tool === 'ellipse') state.captureShapes.push({ type: 'ellipse', cx: 290 + dx, cy: 138 + dy, rx: 74, ry: 42 });
    else if (tool === 'pen') state.captureShapes.push({ type: 'pen', d: 'M' + (110 + dx) + ',' + (190 + dy) + ' Q' + (175 + dx) + ',' + (142 + dy) + ' ' + (248 + dx) + ',' + (182 + dy) + ' T' + (342 + dx) + ',' + (164 + dy) });
    else if (tool === 'arrow') state.captureShapes.push({ type: 'arrow', x1: 410, y1: 215 - dy, x2: 292 - dx, y2: 134 });
    else if (tool === 'text') state.captureShapes.push({ type: 'text', x: 86 + dx, y: 234 - dy, text: state.lang === 'en' ? 'P95 Spike +42ms' : 'P95 延迟毛刺' });
    else if (tool === 'mosaic') state.captureShapes.push({ type: 'mosaic', x: 318 - dx, y: 46 + dy });
    renderCaptureShapes(state.captureShapes);
  }

  function bindEvents() {
    root.addEventListener('pointerdown', function (e) { isPointerPressed = true; enterManualMode(e.target); }, true);
    root.addEventListener('wheel', function (e) { enterManualMode(e.target); }, { capture: true, passive: true });
    root.addEventListener('keydown', function (e) { enterManualMode(e.target); }, true);
    root.addEventListener('input', function (e) { enterManualMode(e.target); }, true);
    root.addEventListener('focusout', function () {
      setTimeout(function () { if (state.manual && !isInputFocused() && !isActiveDrag()) scheduleIdleResume(); }, 25);
    });
    window.addEventListener('pointercancel', function () { isPointerPressed = false; scheduleIdleResume(); });

    root.addEventListener('click', function (e) {
      var themePick = e.target.closest('[data-theme-pick]');
      if (themePick) {
        applyAppTheme(themePick.getAttribute('data-theme-pick'));
        closeThemePopovers();
        return;
      }

      var settingsBtn = e.target.closest('[data-rail-action="settings"]');
      if (settingsBtn) {
        var pop = settingsBtn.getAttribute('data-rail-scope') === 'md' ? $.mdThemePopover : $.wsThemePopover;
        var next = !pop.classList.contains('is-open');
        closeThemePopovers();
        pop.classList.toggle('is-open', next);
        return;
      }

      if (!e.target.closest('.theme-popover')) closeThemePopovers();

      var npAct = e.target.closest('[data-np-act]');
      if (npAct) {
        var sc = npAct.getAttribute('data-np-scope');
        if (npAct.getAttribute('data-np-act') === 'translate') toggleNotepadTranslate(sc);
        else saveNotepad(sc, true);
        return;
      }

      var capToolBtn = e.target.closest('[data-cap-tool]');
      if (capToolBtn) {
        state.captureTool = capToolBtn.getAttribute('data-cap-tool');
        syncCaptureToolButtons();
        addSampleShape(state.captureTool);
        return;
      }

      var capActBtn = e.target.closest('[data-cap-act]');
      if (capActBtn) {
        var ca = capActBtn.getAttribute('data-cap-act');
        if (ca === 'undo' && state.captureShapes.length) {
          state.captureRedo.push(state.captureShapes.pop());
          renderCaptureShapes(state.captureShapes);
        } else if (ca === 'redo' && state.captureRedo.length) {
          state.captureShapes.push(state.captureRedo.pop());
          renderCaptureShapes(state.captureShapes);
        } else if (ca === 'save' || ca === 'done') {
          commitCaptureToGallery();
        } else if (ca === 'pin') {
          $.snipMask.classList.remove('is-open');
          state.activePins += 1;
          navigateTab('pin', true);
        } else if (ca === 'ocr') {
          $.snipMask.classList.remove('is-open');
          navigateTab('ocr', true);
        } else if (ca === 'cancel') {
          $.snipMask.classList.remove('is-open');
        }
        return;
      }

      var hdrAct = e.target.closest('[data-hdr-act]');
      if (hdrAct) {
        var toastEl = hdrAct.getAttribute('data-scope') === 'md' ? $.mdToast : $.wsToast;
        if (hdrAct.getAttribute('data-hdr-act') === 'paste') {
          state.items.unshift({ id: 'paste-' + Date.now(), kind: 'note', titleZh: '剪贴板便签', titleEn: 'Pasted Note', textZh: '快速从剪贴板创建的新便签，拖进 AI 对话框即落纯文本。', textEn: 'Quick note created from clipboard, ready to drop into AI chat.', chars: 56 });
          renderGalleries(true);
          showToast(toastEl, T('toastPasted'));
        } else {
          showToast(toastEl, T('toastImported'));
        }
        return;
      }

      var railBtn = e.target.closest('[data-rail-cat]');
      if (railBtn) {
        var cat = railBtn.getAttribute('data-rail-cat');
        if (railBtn.getAttribute('data-rail-scope') === 'ws') {
          state.category = cat;
        } else {
          state.mdCategory = cat;
          if (cat === 'workspaces') { state.category = 'workspaces'; navigateTab('workspace', true); }
        }
        renderGalleries(false);
        return;
      }

      var restoreWs = e.target.closest('[data-action="restore-ws"]');
      if (restoreWs) {
        e.stopPropagation();
        var ws = state.workspaces.find(function (w) { return w.id === restoreWs.getAttribute('data-ws-id'); });
        ws.active = !ws.active;
        state.activePins = ws.active ? ws.pinCount : 0;
        showToast($.wsToast, ws.active ? T('toastRestoredWs') : T('toastClosedWs'));
        renderGalleries(false);
        return;
      }

      var cardAct = e.target.closest('[data-card-act]');
      if (cardAct) {
        e.stopPropagation();
        var act = cardAct.getAttribute('data-card-act'), cid = cardAct.getAttribute('data-id');
        if (act === 'copy') showToast($.wsToast, T('toastCopied'));
        else if (act === 'pin') { state.activePins += 1; showToast($.wsToast, T('toastPinned')); navigateTab('pin', true); }
        else if (act === 'delete') { state.items = state.items.filter(function (x) { return x.id !== cid; }); showToast($.wsToast, T('toastDeleted')); }
        renderGalleries(false);
        return;
      }

      var pinAct = e.target.closest('[data-pin-act]');
      if (pinAct) {
        var pa = pinAct.getAttribute('data-pin-act');
        if (pa === 'close') { state.activePins = 0; state.workspaces.forEach(function (w) { w.active = false; }); showToast($.wsToast, T('toastClosedAll')); }
        else if (pa === 'dock') showToast($.wsToast, T('toastDockedAll'));
        else if (pa === 'restore') { if (!state.activePins) state.activePins = 2; showToast($.wsToast, T('toastRestoredAll')); }
        else if (pa === 'savews') {
          $.wsSaveNameInput.value = T('saveWsDefaultName');
          $.wsSavePopover.classList.add('is-open');
          $.wsSaveNameInput.focus();
          $.wsSaveNameInput.select();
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
        if (!OCR_BLOCKS.some(function (b) { return state.ocrSelected[b.id]; })) state.ocrPopOpen = false;
        renderOcrBlocks();
      }
    });

    function commitSaveWs() {
      var name = $.wsSaveNameInput.value.trim() || T('saveWsDefaultName');
      createWorkspaceRecord(name, false);
      $.wsSavePopover.classList.remove('is-open');
      $.wsSaveNameInput.blur();
      renderGalleries(state.category === 'workspaces');
      showToast($.wsToast, T('toastSavedWs') + name);
      scheduleIdleResume();
    }
    $.wsSaveConfirmBtn.addEventListener('click', commitSaveWs);
    $.wsSaveCancelBtn.addEventListener('click', function () { $.wsSavePopover.classList.remove('is-open'); $.wsSaveNameInput.blur(); scheduleIdleResume(); });
    $.wsSaveNameInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); commitSaveWs(); }
      else if (e.key === 'Escape') { $.wsSavePopover.classList.remove('is-open'); $.wsSaveNameInput.blur(); scheduleIdleResume(); }
    });

    $.wsNewNoteBtn.addEventListener('click', function () {
      state.wsNpTranslated = false;
      $.wsNpTitleInput.value = T('wsNpTitle');
      $.wsNpTextarea.value = T('wsNpBase');
      syncNotepadStatus($.wsNpTextarea, $.wsNpStatus);
      $.wsQuickNotepad.classList.add('is-open');
      $.wsNpTextarea.focus();
    });
    $.wsNpTextarea.addEventListener('input', function () { syncNotepadStatus($.wsNpTextarea, $.wsNpStatus); });
    $.wsNpCloseBtn.addEventListener('click', function () { $.wsQuickNotepad.classList.remove('is-open'); $.wsNpTextarea.blur(); scheduleIdleResume(); });
    $.wsNpSaveBtn.addEventListener('click', function () { saveNotepad('ws', false); });

    $.wsSearchInput.addEventListener('input', function () { state.search = $.wsSearchInput.value; renderGalleries(false); });
    $.mdSearchInput.addEventListener('input', function () { renderGalleries(false); });

    $.wsCaptureBtn.addEventListener('click', function () {
      state.captureTool = 'rect';
      state.captureShapes = [{ type: 'rect', x: 78, y: 62, w: 218, h: 120 }];
      state.captureRedo = [];
      syncCaptureToolButtons();
      $.captureSel.style.left = '360px'; $.captureSel.style.top = '174px'; $.captureSel.style.width = '520px'; $.captureSel.style.height = '296px';
      $.captureDim.textContent = '520 × 296 px';
      $.captureSvg.setAttribute('viewBox', '0 0 520 296');
      $.captureToolbar.style.opacity = '1';
      renderCaptureShapes(state.captureShapes);
      $.snipMask.classList.add('is-open');
    });
    $.snipMask.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.capture-toolbar')) return;
      var pt = clientToStage(e.clientX, e.clientY);
      manualCaptureDrag = { startX: pt.x, startY: pt.y };
      $.snipMask.setPointerCapture(e.pointerId);
    });
    $.snipMask.addEventListener('pointermove', function (e) {
      if (!manualCaptureDrag) return;
      var pt = clientToStage(e.clientX, e.clientY);
      var x = clamp(Math.min(manualCaptureDrag.startX, pt.x), 40, 1200);
      var y = clamp(Math.min(manualCaptureDrag.startY, pt.y), 40, 640);
      var w = Math.max(80, Math.abs(pt.x - manualCaptureDrag.startX));
      var h = Math.max(60, Math.abs(pt.y - manualCaptureDrag.startY));
      $.captureSel.style.left = x.toFixed(0) + 'px'; $.captureSel.style.top = y.toFixed(0) + 'px';
      $.captureSel.style.width = w.toFixed(0) + 'px'; $.captureSel.style.height = h.toFixed(0) + 'px';
      $.captureDim.textContent = Math.round(w) + ' × ' + Math.round(h) + ' px';
      $.captureSvg.setAttribute('viewBox', '0 0 ' + Math.round(w) + ' ' + Math.round(h));
    });
    $.snipMask.addEventListener('pointerup', function () { manualCaptureDrag = null; });

    $.mdNewNoteBtn.addEventListener('click', function () {
      var open = $.darkNotepad.style.display === 'flex';
      $.darkNotepad.style.display = open ? 'none' : 'flex';
      if (!open) {
        state.mdNpTranslated = false;
        $.darkNotepad.style.opacity = '1';
        if (!$.npTextarea.value.trim()) $.npTextarea.value = NP_BASE[state.lang];
        syncNotepadStatus($.npTextarea, $.npStatus);
        $.npTextarea.focus();
      }
    });
    $.npCloseBtn.addEventListener('click', function () { $.darkNotepad.style.display = 'none'; $.npTextarea.blur(); scheduleIdleResume(); });
    $.npTextarea.addEventListener('input', function () { syncNotepadStatus($.npTextarea, $.npStatus); });
    $.npSaveBtn.addEventListener('click', function () { saveNotepad('md', false); });

    $.mdGrid.addEventListener('pointerdown', function (e) {
      var cardEl = e.target.closest('.app-card');
      if (!cardEl) return;
      var item = state.items.find(function (x) { return x.id === cardEl.getAttribute('data-card-id'); });
      var pt = clientToStage(e.clientX, e.clientY);
      manualDrag = { item: item, cardEl: cardEl, startX: pt.x, startY: pt.y, active: false };
    });

    $.ocrPaper.addEventListener('pointerdown', function (e) {
      var blk = e.target.closest('[data-ocr-block]');
      if (!blk) return;
      ocrDragSelecting = false;
      var startId = blk.getAttribute('data-ocr-block');
      var onMove = function (ev) {
        var b = document.elementFromPoint(ev.clientX, ev.clientY);
        b = b && b.closest('[data-ocr-block]');
        if (b && b.getAttribute('data-ocr-block') !== startId) {
          ocrDragSelecting = true;
          state.ocrSelected[startId] = true;
          state.ocrSelected[b.getAttribute('data-ocr-block')] = true;
          renderOcrBlocks();
        }
      };
      var onUp = function () { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    });

    /* Draggable OCR Selection Translation Popover */
    $.ocrPopDragHandle.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button')) return;
      var pt = clientToStage(e.clientX, e.clientY);
      manualOcrPopDrag = { startX: pt.x, startY: pt.y, origX: state.ocrPopPos.x, origY: state.ocrPopPos.y };
      e.preventDefault();
    });

    function cycleLang(current, other) {
      var idx = OCR_LANGS.findIndex(function (l) { return l.code === current; });
      for (var step = 1; step <= OCR_LANGS.length; step++) {
        var cand = OCR_LANGS[(idx + step) % OCR_LANGS.length].code;
        if (cand !== other) return cand;
      }
      return current;
    }

    $.ocrPopSrcBtn.addEventListener('click', function () {
      state.ocrSrcLang = cycleLang(state.ocrSrcLang, state.ocrTgtLang);
      $.ocrPopEditor.value = getTranslatedTextForBlocks(getSelectedOcrBlocks(), state.ocrTgtLang);
      syncOcrPopoverUi();
    });
    $.ocrPopTgtBtn.addEventListener('click', function () {
      state.ocrTgtLang = cycleLang(state.ocrTgtLang, state.ocrSrcLang);
      $.ocrPopEditor.value = getTranslatedTextForBlocks(getSelectedOcrBlocks(), state.ocrTgtLang);
      syncOcrPopoverUi();
    });
    $.ocrPopSwapBtn.addEventListener('click', function () {
      var tmp = state.ocrSrcLang;
      state.ocrSrcLang = state.ocrTgtLang;
      state.ocrTgtLang = tmp;
      $.ocrPopEditor.value = getTranslatedTextForBlocks(getSelectedOcrBlocks(), state.ocrTgtLang);
      syncOcrPopoverUi();
    });
    $.ocrPopCloseBtn.addEventListener('click', function () {
      state.ocrPopOpen = false;
      syncOcrPopoverUi();
    });
    $.ocrPopCopyBtn.addEventListener('click', function () {
      var txt = $.ocrPopEditor.value;
      if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(function () {});
      var orig = $.ocrPopCopyBtn.textContent;
      $.ocrPopCopyBtn.textContent = orig + ' ✓';
      setTimeout(function () { $.ocrPopCopyBtn.textContent = T('ocrPopCopy'); }, 1200);
    });
    $.ocrPopOverlayBtn.addEventListener('click', function () {
      var blocks = getSelectedOcrBlocks();
      var parts = $.ocrPopEditor.value.split(/\n{2,}/);
      blocks.forEach(function (b, idx) {
        state.ocrOverrides[b.id] = parts[idx] || (idx === 0 ? $.ocrPopEditor.value : b[state.ocrTgtLang] || b.zh);
      });
      state.ocrPopOpen = false;
      renderOcrBlocks();
    });
    $.ocrPopToNoteBtn.addEventListener('click', function () {
      var text = $.ocrPopEditor.value.trim();
      if (!text) return;
      state.items.unshift({ id: 'ocr-' + Date.now(), kind: text.length >= 350 ? 'doc' : 'note', titleZh: 'OCR 译文摘录', titleEn: 'OCR Translation Note', textZh: text, textEn: text, chars: text.length });
      renderGalleries(true);
      $.ocrPopToNoteBtn.textContent = T('ocrSaved');
      setTimeout(function () { $.ocrPopToNoteBtn.textContent = T('ocrPopToNote'); }, 1200);
    });

    window.addEventListener('pointermove', function (e) {
      if (manualDrag) {
        var pt = clientToStage(e.clientX, e.clientY);
        if (!manualDrag.active && Math.hypot(pt.x - manualDrag.startX, pt.y - manualDrag.startY) > 6) {
          manualDrag.active = true;
          manualDrag.cardEl.classList.add('is-dragging-src');
          var it = manualDrag.item;
          var label = it.kind === 'image' ? 'PNG' : (it.kind === 'doc' ? 'Markdown' : T('noteBadge'));
          $.mdDragGhost.innerHTML = '<div class="note-card-head" style="padding:0;background:transparent;border:0;"><span class="note-type-badge">' + esc(label) + '</span>' + (it.chars ? '<span class="note-chars">' + it.chars + ' ' + T('charsUnit') + '</span>' : '') + '</div><div style="font-size:11.5px;font-weight:560;">' + esc(state.lang === 'en' ? it.titleEn : it.titleZh) + '</div>';
          $.mdDragGhost.style.opacity = '1';
        }
        if (manualDrag.active) {
          $.mdDragGhost.style.transform = 'translate3d(' + (pt.x - 90).toFixed(1) + 'px,' + (pt.y - 28).toFixed(1) + 'px,0)';
          var overAi = pt.x >= 716 && pt.x <= 1246 && pt.y >= 440 && pt.y <= 682;
          $.aiComposer.classList.toggle('is-drop-hover', overAi);
          if (overAi) $.aiDropMaskText.textContent = manualDrag.item.kind === 'image' ? T('aiDropImg') : (manualDrag.item.kind === 'doc' ? T('aiDropMd') : T('aiDropText'));
          scheduleIdleResume();
        }
      }
      if (manualOcrPopDrag) {
        var oPt = clientToStage(e.clientX, e.clientY);
        state.ocrPopPos.x = clamp(manualOcrPopDrag.origX + (oPt.x - manualOcrPopDrag.startX), 16, 396);
        state.ocrPopPos.y = clamp(manualOcrPopDrag.origY + (oPt.y - manualOcrPopDrag.startY), 16, 268);
        syncOcrPopoverUi();
        scheduleIdleResume();
      }
      if (manualPinDrag) {
        var pPt = clientToStage(e.clientX, e.clientY);
        state.pinPos.x = clamp(pPt.x - manualPinDrag.offX, 24, 1040);
        state.pinPos.y = clamp(pPt.y - manualPinDrag.offY, 24, 560);
        $.dockGlowBar.style.opacity = state.pinPos.x + 444 * state.pinScale >= 1228 ? '1' : '0';
        syncPinManualVisual();
        scheduleIdleResume();
      }
    });

    window.addEventListener('pointerup', function (e) {
      var wasPressed = isPointerPressed;
      isPointerPressed = false;
      if (manualDrag) {
        var d = manualDrag; manualDrag = null;
        d.cardEl.classList.remove('is-dragging-src');
        $.mdDragGhost.style.opacity = '0';
        $.aiComposer.classList.remove('is-drop-hover');
        if (d.active) {
          var pt = clientToStage(e.clientX, e.clientY);
          if (pt.x >= 716 && pt.x <= 1246 && pt.y >= 440 && pt.y <= 682) {
            var it = d.item;
            if (it.kind === 'note') {
              $.aiInput.value = ($.aiInput.value ? $.aiInput.value + '\n' : '') + (state.lang === 'en' ? it.textEn : it.textZh);
              $.aiInput.focus();
            } else {
              state.aiAttachment = { kind: it.kind, label: (state.lang === 'en' ? it.titleEn : it.titleZh) + (it.chars ? ' · ' + it.chars + ' ' + T('charsUnit') : '') };
            }
            syncComposerState();
          }
        }
      }
      if (manualOcrPopDrag) manualOcrPopDrag = null;
      if (manualPinDrag) {
        manualPinDrag = null;
        $.dockGlowBar.style.opacity = '0';
        if (state.pinPos.x + 444 * state.pinScale >= 1228) { state.pinDocked = true; state.pinHoverPop = false; }
        syncPinManualVisual();
      }
      if (wasPressed && state.manual) scheduleIdleResume();
    });

    $.aiInput.addEventListener('input', syncComposerState);
    $.aiInput.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendManualAiMessage(); } });
    $.aiSendBtn.addEventListener('click', sendManualAiMessage);

    function getSelectedOcrText() {
      var list = OCR_BLOCKS.filter(function (b) { return state.ocrSelected[b.id]; });
      return (list.length ? list : OCR_BLOCKS).map(function (b) {
        return state.ocrOverrides[b.id] || (state.ocrTranslated ? b[state.ocrTgtLang] || b.zh : b.en);
      }).join('\n\n');
    }
    function copyOcr(btn, labelKey) {
      if (navigator.clipboard) navigator.clipboard.writeText(getSelectedOcrText()).catch(function () {});
      btn.textContent = T('ocrCopied');
      setTimeout(function () { btn.textContent = T(labelKey); }, 1200);
    }
    $.ocrCopyBtn.addEventListener('click', function () { copyOcr($.ocrCopyBtn, 'ocrCopy'); });
    $.ocrBarCopyBtn.addEventListener('click', function () { copyOcr($.ocrBarCopyBtn, 'ocrBarCopy'); });
    $.ocrTranslateBtn.addEventListener('click', openOcrPopover);
    $.ocrBarToggleBtn.addEventListener('click', function () {
      state.ocrPopOpen = false;
      state.ocrOverrides = {};
      state.ocrTranslated = !state.ocrTranslated;
      renderOcrBlocks();
    });
    $.ocrSaveNoteBtn.addEventListener('click', function () {
      var text = getSelectedOcrText();
      state.items.unshift({ id: 'ocr-' + Date.now(), kind: text.length >= 350 ? 'doc' : 'note', titleZh: state.ocrTranslated ? 'OCR 译文摘录' : 'OCR 识文摘录', titleEn: 'OCR Extract Note', textZh: text, textEn: text, chars: text.length });
      renderGalleries(true);
      $.ocrSaveNoteBtn.textContent = T('ocrSaved');
      setTimeout(function () { $.ocrSaveNoteBtn.textContent = T('ocrSaveNote'); }, 1200);
    });
    $.ocrBarClearBtn.addEventListener('click', function () {
      state.ocrSelected = { b1: false, b2: false, b3: false };
      state.ocrTranslated = false;
      state.ocrPopOpen = false;
      state.ocrOverrides = {};
      renderOcrBlocks();
    });

    /* Desktop Pin: Drag + Direct Wheel Zoom + Shift+Wheel 5% Opacity */
    $.pinCard.addEventListener('pointerdown', function (e) {
      var pt = clientToStage(e.clientX, e.clientY);
      manualPinDrag = { offX: pt.x - state.pinPos.x, offY: pt.y - state.pinPos.y };
    });
    $.pinCard.addEventListener('wheel', function (e) {
      e.preventDefault();
      if (e.shiftKey) {
        state.pinOpacity = clamp(Math.round((state.pinOpacity + (e.deltaY > 0 ? -0.05 : 0.05)) * 20) / 20, 0.15, 1.0);
      } else {
        state.pinScale = clamp(state.pinScale * (e.deltaY > 0 ? (1 / 1.1) : 1.1), 0.65, 1.45);
      }
      syncPinManualVisual();
    }, { passive: false });
    $.dockCapsule.addEventListener('pointerenter', function () { if (state.pinDocked) { state.pinHoverPop = true; syncPinManualVisual(); } });
    $.dockCapsule.addEventListener('pointerleave', function () { if (state.pinDocked) { state.pinHoverPop = false; syncPinManualVisual(); } });
    $.dockCapsule.addEventListener('click', function () { state.pinDocked = false; state.pinHoverPop = false; state.pinScale = 1.0; state.pinOpacity = 1.0; state.pinPos = { x: 412, y: 180 }; syncPinManualVisual(); });
    $.wsDockMini.addEventListener('click', function () { navigateTab('pin', true); });
  }

  function tick(ts) {
    if (!state.visible) { rafId = null; return; }
    if (lastTs === null) lastTs = ts;
    var dt = Math.min(0.35, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;
    if (!state.manual) {
      directorTime = (directorTime + dt) % DURATIONS[state.tab];
      if (state.tab === 'workspace') renderDirectorWorkspace(directorTime);
      else if (state.tab === 'md') renderDirectorMd(directorTime);
      else if (state.tab === 'ocr') renderDirectorOcr(directorTime);
      else renderDirectorPin(directorTime);
    }
    rafId = requestAnimationFrame(tick);
  }

  function ensureRunning() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (state.tab === 'workspace') renderDirectorWorkspace(5.5);
      else if (state.tab === 'md') renderDirectorMd(5.2);
      else if (state.tab === 'ocr') renderDirectorOcr(5.2);
      else renderDirectorPin(3.2);
      return;
    }
    if (state.visible && rafId === null) { lastTs = null; rafId = requestAnimationFrame(tick); }
  }

  function switchTab(nextTab) {
    navigateTab(nextTab, false);
  }

  function setLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'zh';
    if (root) syncStaticLabels();
  }

  function mount(lang, initialTab, onTabSync) {
    root = document.getElementById('microDesktop');
    if (!root) return;
    onTabSyncCb = typeof onTabSync === 'function' ? onTabSync : null;
    state.lang = lang === 'en' ? 'en' : 'zh';
    state.tab = initialTab || 'workspace';
    buildDom();
    syncStaticLabels();
    bindEvents();
    syncScale();
    window.addEventListener('resize', syncScale);
    new ResizeObserver(syncScale).observe(root);
    new IntersectionObserver(function (entries) {
      state.visible = entries[0].isIntersecting;
      if (state.visible) ensureRunning();
    }, { threshold: 0.05 }).observe(root);
    switchTab(state.tab);
  }

  window.SlenvaMicroDesktop = { mount: mount, switchTab: switchTab, setLanguage: setLanguage };
})();
