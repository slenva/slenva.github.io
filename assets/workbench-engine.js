(function () {
  'use strict';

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
    close: 'M4,4 L14,14 M14,4 L4,14',
    check: 'M3,9 L7,13 L15,5'
  };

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
      capUndo: '撤销', capRedo: '重做', capSave: '保存', capPin: '钉住', capCancel: '取消', capDone: '完成',
      emptySearch: '未找到匹配的记录',
      toastCopied: '已复制到剪贴板', toastPinned: '已置顶到桌面', toastDeleted: '已移除记录',
      toastImported: '支持拖入图片或 Markdown 文件', toastPasted: '已从剪贴板创建记录',
      toastDockedAll: '已收纳全部图钉', toastRestoredAll: '已恢复全部图钉', toastClosedAll: '已清空图钉会话',
      toastSavedWs: '已保存工作区：', toastRestoredWs: '已恢复工作区布局', toastClosedWs: '已收起工作区图钉',
      toastCaptured: '新截图已保存到工作台', toastSavedMd: '已存为 Markdown 文档', toastSavedNote: '已保存便签',
      toastTranslated: '已切换中英译文',
      npTitlePlaceholder: '无标题', npTranslateTip: '翻译', npSaveTip: '保存', npPinTip: '置顶为图钉',
      npTime: '2026-12-24 14:20',
      npSampleTitle: 'cache-invalidation.md',
      npSampleBody: '# 分布式缓存失效策略\n\n## 1. 一致性边界\n- 写库完成后异步广播版本号，避免热点 key 并发击穿\n- 本地 L1 缓存 TTL 设为 15s，兜底防脏读\n\n## 2. 降级与观测\n- 监控命中率低于 92% 时自动输出分片追踪快照\n- 接入指数退避与熔断阈值，保证高峰期 P99 < 120ms'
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
      capUndo: 'Undo', capRedo: 'Redo', capSave: 'Save', capPin: 'Pin', capCancel: 'Cancel', capDone: 'Done',
      emptySearch: 'No matching items',
      toastCopied: 'Copied to clipboard', toastPinned: 'Pinned always-on-top', toastDeleted: 'Item removed',
      toastImported: 'Drop images or Markdown files to import', toastPasted: 'Created from clipboard',
      toastDockedAll: 'Docked all pins', toastRestoredAll: 'Restored all pins', toastClosedAll: 'Closed active pins',
      toastSavedWs: 'Workspace saved: ', toastRestoredWs: 'Workspace restored', toastClosedWs: 'Workspace pins closed',
      toastCaptured: 'Capture saved to gallery', toastSavedMd: 'Saved as Markdown', toastSavedNote: 'Note saved',
      toastTranslated: 'Toggled translation',
      npTitlePlaceholder: 'Untitled', npTranslateTip: 'Translate', npSaveTip: 'Save', npPinTip: 'Pin to desktop',
      npTime: '2026-12-24 14:20',
      npSampleTitle: 'cache-invalidation.md',
      npSampleBody: '# Distributed Cache Invalidation\n\n## 1. Consistency Boundary\n- Broadcast version ticks after DB commit to avoid hot-key stampedes\n- Cap local L1 TTL at 15s as a stale-read safeguard\n\n## 2. Observability\n- Emit shard trace snapshot automatically when hit ratio drops below 92%\n- Pair exponential backoff with circuit breaker to keep P99 < 120ms'
    }
  };

  var state = {
    lang: 'zh',
    theme: 'dark',
    category: 'all',
    search: '',
    capTool: 'rect',
    capShapes: [],
    capRedo: [],
    npTranslated: false
  };

  var root, $, store;
  var toastTimer = null, capDrag = null;

  function T(k) { return I18N[state.lang][k]; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function svgIcon(d, size, vb) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + (vb || '24 24') + '" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>';
  }

  function showToast(msg) {
    $.wbToast.textContent = msg;
    $.wbToast.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { $.wbToast.classList.remove('is-shown'); }, 1800);
  }

  function applyTheme(next) {
    state.theme = next;
    root.setAttribute('data-app-theme', next);
    root.querySelectorAll('[data-wb-theme-pick]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-wb-theme-pick') === next);
    });
  }

  function buildCardMarkup(item) {
    var title = state.lang === 'en' ? item.titleEn : item.titleZh;
    var body;
    if (item.kind === 'image') {
      body = '<img class="wb-thumb-img" src="' + item.src + '" alt="" draggable="false">';
    } else {
      var text = state.lang === 'en' ? item.textEn : item.textZh;
      var realChars = text.trim().length;
      var isMd = item.kind === 'doc' || realChars >= 350;
      body =
        '<div class="wb-note-head">' +
          '<span class="wb-note-badge">' + svgIcon(isMd ? ICONS.doc : ICONS.note, 10) + esc(isMd ? T('mdBadge') : T('noteBadge')) + '</span>' +
          '<span class="wb-note-chars">' + realChars + ' ' + T('charsUnit') + '</span>' +
        '</div>' +
        '<div class="wb-note-body"><div class="wb-note-clamp">' + esc(text) + '</div></div>';
    }
    return '<div class="wb-card" data-wb-card="' + item.id + '">' +
      '<div class="wb-card-box">' + body +
        '<div class="wb-hover-bar">' +
          '<button type="button" class="wb-act-btn" data-wb-card-act="copy" data-id="' + item.id + '" title="' + esc(T('copyTip')) + '">' + svgIcon(ICONS.copy, 12, '16 16') + '</button>' +
          '<button type="button" class="wb-act-btn" data-wb-card-act="pin" data-id="' + item.id + '" title="' + esc(T('pinTip')) + '">' + svgIcon(ICONS.pin, 12, '20 20') + '</button>' +
          '<button type="button" class="wb-act-btn is-danger" data-wb-card-act="delete" data-id="' + item.id + '" title="' + esc(T('deleteTip')) + '">' + svgIcon(ICONS.del, 12) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="wb-card-title">' + esc(title) + '</div>' +
    '</div>';
  }

  function buildWorkspaceCardMarkup(ws) {
    var name = state.lang === 'en' ? ws.nameEn : ws.nameZh;
    var tiles = ws.tiles.slice(0, 4);
    var cls = tiles.length >= 4 ? 'tiles-4' : (tiles.length === 3 ? 'tiles-3' : 'tiles-2');
    var collage = tiles.map(function (t) {
      if (t.kind === 'image') return '<div class="wb-tile"><img class="wb-thumb-img" src="' + t.src + '" alt="" draggable="false"></div>';
      return '<div class="wb-tile"><div class="wb-tile-note"><div class="wb-tile-h">' + esc(state.lang === 'en' ? t.titleEn : t.titleZh) + '</div><div class="wb-tile-p">' + esc(state.lang === 'en' ? t.excerptEn : t.excerptZh) + '</div></div></div>';
    }).join('');
    var meta = [ws.pinCount + ' ' + T('wsMetaPins'), ws.docCount ? ws.docCount + ' ' + T('wsMetaDocs') : ws.noteCount + ' ' + T('wsMetaNotes'), state.lang === 'en' ? ws.timeEn : ws.timeZh].join(' · ');
    return '<div class="wb-ws-card' + (ws.active ? ' is-active-ws' : '') + '">' +
      '<div class="wb-collage ' + cls + '" data-wb-ws-restore="' + ws.id + '">' + collage + '</div>' +
      '<div class="wb-ws-info">' +
        '<div class="wb-ws-row"><span class="wb-ws-name">' + esc(name) + '</span>' + (ws.active ? '<span class="wb-active-dot"></span>' : '') + '</div>' +
        '<div class="wb-ws-meta">' + esc(meta) + '</div>' +
        '<div><button type="button" class="wb-restore-pill' + (ws.active ? ' is-active' : '') + '" data-wb-ws-restore="' + ws.id + '">' + esc(ws.active ? T('wsActiveLabel') : T('wsRestore')) + '</button></div>' +
      '</div>' +
    '</div>';
  }

  function buildDom() {
    root.setAttribute('data-app-theme', state.theme);
    var cats = [['all', 'all'], ['image', 'images'], ['note', 'notes'], ['doc', 'docs'], ['workspaces', 'workspaces']];
    var navHtml = cats.map(function (c) {
      return '<button type="button" class="wb-rail-btn' + (c[0] === 'all' ? ' is-active' : '') + '" data-wb-cat="' + c[0] + '" data-wb-tip="' + c[1] + '">' + svgIcon(ICONS[c[0]], 17) + '</button>';
    }).join('');

    root.innerHTML =
      '<div class="wb-app-win" id="wbAppWin">' +
        '<aside class="wb-rail">' +
          '<div class="wb-rail-brand"><img src="assets/logo.png" alt="Slenva" width="34" height="34" draggable="false"></div>' +
          '<div class="wb-rail-nav">' + navHtml + '</div>' +
          '<div class="wb-rail-bottom"><button type="button" class="wb-rail-btn" id="wbSettingsBtn" data-wb-tip="settings">' + svgIcon(ICONS.settings, 17) + '</button></div>' +
        '</aside>' +

        '<div class="wb-body">' +
          '<div class="wb-caption-strip"><span>—</span><span>□</span><span>×</span></div>' +
          '<div class="wb-header">' +
            '<div class="wb-header-left">' +
              '<span class="wb-view-title" id="wbTitle"></span>' +
              '<span class="wb-view-count" id="wbCount"></span>' +
              '<span class="wb-vdiv"></span>' +
              '<div class="wb-quick-actions">' +
                '<button type="button" class="wb-tool-btn" id="wbNewNoteBtn" data-wb-tip="newNoteTip">' + svgIcon(ICONS.newNote, 13, '20 20') + '</button>' +
                '<button type="button" class="wb-tool-btn" id="wbImportBtn" data-wb-tip="importTip">' + svgIcon(ICONS.importBtn, 13, '20 20') + '</button>' +
                '<button type="button" class="wb-tool-btn" id="wbPasteBtn" data-wb-tip="pasteTip">' + svgIcon(ICONS.pasteBtn, 13, '20 20') + '</button>' +
              '</div>' +
            '</div>' +
            '<div class="wb-header-right">' +
              '<div class="wb-search-box">' +
                '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--wb-muted)"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
                '<input type="text" class="wb-search-input" id="wbSearchInput" autocomplete="off" spellcheck="false">' +
              '</div>' +
              '<button type="button" class="wb-capture-btn" id="wbCaptureBtn">' +
                '<svg width="12.5" height="12.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>' +
                '<span id="wbCaptureText"></span>' +
                '<span class="wb-capture-kbd">Ctrl + Alt + A</span>' +
              '</button>' +
            '</div>' +
          '</div>' +
          '<div class="wb-grid-scroll"><div class="wb-grid" id="wbGrid"></div></div>' +
          '<div class="wb-session-bar">' +
            '<div class="wb-session-left"><span class="wb-live-dot"></span><span id="wbPinStatus"></span></div>' +
            '<div class="wb-session-actions">' +
              '<button type="button" class="wb-ghost-btn" data-wb-pin-act="restore" id="wbBtnRestore"></button>' +
              '<button type="button" class="wb-ghost-btn" data-wb-pin-act="dock" id="wbBtnDock"></button>' +
              '<button type="button" class="wb-ghost-btn" data-wb-pin-act="close" id="wbBtnClose"></button>' +
              '<span class="wb-vdiv" style="height:10px;"></span>' +
              '<button type="button" class="wb-ghost-btn primary" data-wb-pin-act="savews" id="wbBtnSaveWs"></button>' +
            '</div>' +
          '</div>' +

          '<div class="wb-save-popover" id="wbSavePopover">' +
            '<div class="wb-save-label"><span id="wbSaveTitle"></span><span class="wb-save-meta" id="wbSaveMeta"></span></div>' +
            '<input type="text" class="wb-save-input" id="wbSaveNameInput" autocomplete="off" spellcheck="false">' +
            '<div class="wb-save-actions">' +
              '<button type="button" class="wb-pop-btn" id="wbSaveCancelBtn"></button>' +
              '<button type="button" class="wb-pop-btn is-primary" id="wbSaveConfirmBtn"></button>' +
            '</div>' +
          '</div>' +

          '<div class="wb-quick-notepad" id="wbQuickNotepad">' +
            '<div class="wb-np-titlebar">' +
              '<div class="sp-np-title-left">' + svgIcon(ICONS.doc, 13) + '<input type="text" class="sp-np-title-input" id="wbNpTitle"></div>' +
              '<div class="sp-win-caps"><span>—</span><span>□</span><span id="wbNpClose" style="cursor:pointer;">×</span></div>' +
            '</div>' +
            '<div class="wb-np-actions">' +
              '<button type="button" class="sp-icon-btn" id="wbNpTransBtn" data-wb-tip="npTranslateTip">' + svgIcon(ICONS.translate, 13, '18 18') + '</button>' +
              '<button type="button" class="sp-icon-btn" id="wbNpSaveBtn" data-wb-tip="npSaveTip">' + svgIcon(ICONS.save, 13, '18 18') + '</button>' +
              '<button type="button" class="sp-icon-btn" id="wbNpPinBtn" data-wb-tip="npPinTip">' + svgIcon(ICONS.pin, 13, '20 20') + '</button>' +
            '</div>' +
            '<textarea class="wb-np-editor" id="wbNpEditor" spellcheck="false"></textarea>' +
            '<div class="wb-np-status"><span id="wbNpTime"></span><span id="wbNpChars"></span></div>' +
          '</div>' +

          '<div class="wb-snip-mask" id="wbSnipMask">' +
            '<div class="wb-cap-sel" id="wbCapSel" style="left:210px;top:110px;width:540px;height:310px;">' +
              '<span class="wb-cap-dim" id="wbCapDim">540 × 310 px</span>' +
              '<svg class="sp-cap-svg" id="wbCapSvg" viewBox="0 0 540 310"></svg>' +
              '<div class="sp-cap-toolbar" id="wbCapToolbar">' +
                '<button type="button" class="sp-cap-btn is-active" data-wb-cap-tool="rect" data-wb-tip="capRect">' + svgIcon(ICONS.rect, 12, '18 18') + '</button>' +
                '<button type="button" class="sp-cap-btn" data-wb-cap-tool="ellipse" data-wb-tip="capEllipse">' + svgIcon(ICONS.ellipse, 12, '18 18') + '</button>' +
                '<button type="button" class="sp-cap-btn" data-wb-cap-tool="pen" data-wb-tip="capPen">' + svgIcon(ICONS.pen, 12, '18 18') + '</button>' +
                '<button type="button" class="sp-cap-btn" data-wb-cap-tool="arrow" data-wb-tip="capArrow">' + svgIcon(ICONS.arrow, 12, '18 18') + '</button>' +
                '<button type="button" class="sp-cap-btn" data-wb-cap-tool="text" data-wb-tip="capText">' + svgIcon(ICONS.text, 12, '18 18') + '</button>' +
                '<button type="button" class="sp-cap-btn" data-wb-cap-tool="mosaic" data-wb-tip="capMosaic">' + svgIcon(ICONS.mosaic, 12, '18 18') + '</button>' +
                '<span class="sp-cap-sep"></span>' +
                '<button type="button" class="sp-cap-btn" data-wb-cap-act="undo" data-wb-tip="capUndo">' + svgIcon(ICONS.undo, 12, '18 18') + '</button>' +
                '<button type="button" class="sp-cap-btn" data-wb-cap-act="redo" data-wb-tip="capRedo">' + svgIcon(ICONS.redo, 12, '18 18') + '</button>' +
                '<button type="button" class="sp-cap-btn" data-wb-cap-act="save" data-wb-tip="capSave">' + svgIcon(ICONS.download, 12, '18 18') + '</button>' +
                '<button type="button" class="sp-cap-btn" data-wb-cap-act="pin" data-wb-tip="capPin">' + svgIcon(ICONS.pin, 12, '20 20') + '</button>' +
                '<span class="sp-cap-sep"></span>' +
                '<button type="button" class="sp-cap-btn is-cancel" data-wb-cap-act="cancel" data-wb-tip="capCancel">' + svgIcon(ICONS.close, 12, '18 18') + '</button>' +
                '<button type="button" class="sp-cap-btn is-done" data-wb-cap-act="done" data-wb-tip="capDone">' + svgIcon(ICONS.check, 13, '18 18') + '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="wb-toast" id="wbToast"></div>' +
        '</div>' +

        '<div class="wb-theme-popover" id="wbThemePopover">' +
          '<div class="wb-theme-head" data-wb-i18n="themeMenuTitle"></div>' +
          '<button type="button" class="wb-theme-opt" data-wb-theme-pick="default"><span class="wb-swatch is-default"></span><span data-wb-i18n="themeDefault"></span><span class="wb-theme-check">✓</span></button>' +
          '<button type="button" class="wb-theme-opt" data-wb-theme-pick="pure-light"><span class="wb-swatch is-pure-light"></span><span data-wb-i18n="themePureLight"></span><span class="wb-theme-check">✓</span></button>' +
          '<button type="button" class="wb-theme-opt is-active" data-wb-theme-pick="dark"><span class="wb-swatch is-dark"></span><span data-wb-i18n="themeDark"></span><span class="wb-theme-check">✓</span></button>' +
        '</div>' +
      '</div>';

    var ids = [
      'wbAppWin', 'wbSettingsBtn', 'wbThemePopover', 'wbTitle', 'wbCount', 'wbNewNoteBtn', 'wbImportBtn', 'wbPasteBtn',
      'wbSearchInput', 'wbCaptureBtn', 'wbCaptureText', 'wbGrid', 'wbPinStatus', 'wbBtnRestore', 'wbBtnDock', 'wbBtnClose', 'wbBtnSaveWs',
      'wbSavePopover', 'wbSaveTitle', 'wbSaveMeta', 'wbSaveNameInput', 'wbSaveCancelBtn', 'wbSaveConfirmBtn',
      'wbQuickNotepad', 'wbNpTitle', 'wbNpClose', 'wbNpTransBtn', 'wbNpSaveBtn', 'wbNpPinBtn', 'wbNpEditor', 'wbNpTime', 'wbNpChars',
      'wbSnipMask', 'wbCapSel', 'wbCapDim', 'wbCapSvg', 'wbCapToolbar', 'wbToast'
    ];
    $ = {};
    ids.forEach(function (id) { $[id] = document.getElementById(id); });
  }

  function renderGallery(highlightFirst) {
    var catNames = { all: T('all'), image: T('images'), note: T('notes'), doc: T('docs'), workspaces: T('workspaces') };
    $.wbTitle.textContent = catNames[state.category];
    root.querySelectorAll('[data-wb-cat]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-wb-cat') === state.category);
    });

    var q = state.search.trim().toLowerCase();
    if (state.category === 'workspaces') {
      var list = store.workspaces.filter(function (w) { return !q || (w.nameZh + ' ' + w.nameEn).toLowerCase().indexOf(q) !== -1; });
      $.wbCount.textContent = list.length + ' ' + T('itemsUnit');
      $.wbGrid.innerHTML = list.length ? list.map(buildWorkspaceCardMarkup).join('') : '<div class="wb-empty">' + esc(T('emptySearch')) + '</div>';
    } else {
      var items = store.items.filter(function (it) {
        if (state.category !== 'all' && it.kind !== state.category) return false;
        if (!q) return true;
        return (it.titleZh + ' ' + it.titleEn + ' ' + (it.textZh || '') + ' ' + (it.textEn || '')).toLowerCase().indexOf(q) !== -1;
      });
      $.wbCount.textContent = items.length + ' ' + T('itemsUnit');
      $.wbGrid.innerHTML = items.length ? items.map(buildCardMarkup).join('') : '<div class="wb-empty">' + esc(T('emptySearch')) + '</div>';
      if (highlightFirst && $.wbGrid.firstElementChild) $.wbGrid.firstElementChild.classList.add('is-new-glow');
    }

    $.wbPinStatus.textContent = store.activePins + ' ' + T('pinsRunning');
    $.wbSaveMeta.textContent = Math.max(1, store.activePins) + ' ' + T('wsMetaPins');
  }

  function renderCapShapes() {
    $.wbCapSvg.innerHTML = state.capShapes.map(function (s) {
      if (s.type === 'rect') return '<rect x="' + s.x + '" y="' + s.y + '" width="' + s.w + '" height="' + s.h + '" rx="4" fill="rgba(248,113,113,0.06)" stroke="#f87171" stroke-width="2.2"/>';
      if (s.type === 'ellipse') return '<ellipse cx="' + s.cx + '" cy="' + s.cy + '" rx="' + s.rx + '" ry="' + s.ry + '" fill="rgba(248,113,113,0.06)" stroke="#f87171" stroke-width="2.2"/>';
      if (s.type === 'pen') return '<path d="' + s.d + '" fill="none" stroke="#f87171" stroke-width="2.4" stroke-linecap="round"/>';
      if (s.type === 'arrow') return '<line x1="' + s.x1 + '" y1="' + s.y1 + '" x2="' + s.x2 + '" y2="' + s.y2 + '" stroke="#f87171" stroke-width="2.4" stroke-linecap="round"/><polygon points="' + s.x2 + ',' + s.y2 + ' ' + (s.x2 + 12) + ',' + (s.y2 + 3) + ' ' + (s.x2 + 5) + ',' + (s.y2 + 12) + '" fill="#f87171"/>';
      if (s.type === 'text') return '<text x="' + s.x + '" y="' + s.y + '" fill="#f87171" font-family="Segoe UI Variable Text, sans-serif" font-size="14" font-weight="600">' + esc(s.text) + '</text>';
      if (s.type === 'mosaic') {
        var c = '';
        for (var r = 0; r < 3; r++) for (var col = 0; col < 6; col++) c += '<rect x="' + (s.x + col * 12) + '" y="' + (s.y + r * 12) + '" width="12" height="12" fill="' + ((r + col) % 2 ? 'rgba(110,110,110,0.34)' : 'rgba(229,229,229,0.28)') + '"/>';
        return '<g>' + c + '</g>';
      }
      return '';
    }).join('');
  }

  function addSampleShape(tool) {
    var n = state.capShapes.length;
    var dx = (n % 3) * 28, dy = (n % 2) * 18;
    state.capRedo = [];
    if (tool === 'rect') state.capShapes.push({ type: 'rect', x: 58 + dx, y: 52 + dy, w: 170, h: 92 });
    else if (tool === 'ellipse') state.capShapes.push({ type: 'ellipse', cx: 290 + dx, cy: 138 + dy, rx: 74, ry: 42 });
    else if (tool === 'pen') state.capShapes.push({ type: 'pen', d: 'M' + (110 + dx) + ',' + (190 + dy) + ' Q' + (180 + dx) + ',' + (142 + dy) + ' ' + (254 + dx) + ',' + (184 + dy) + ' T' + (348 + dx) + ',' + (162 + dy) });
    else if (tool === 'arrow') state.capShapes.push({ type: 'arrow', x1: 410, y1: 215 - dy, x2: 292 - dx, y2: 134 });
    else if (tool === 'text') state.capShapes.push({ type: 'text', x: 86 + dx, y: 234 - dy, text: state.lang === 'en' ? 'P95 Spike +42ms' : 'P95 延迟毛刺' });
    else if (tool === 'mosaic') state.capShapes.push({ type: 'mosaic', x: 318 - dx, y: 46 + dy });
    renderCapShapes();
  }

  function syncLabels() {
    var map = {
      wbCaptureText: 'captureBtn', wbBtnRestore: 'restoreAll', wbBtnDock: 'dockAll', wbBtnClose: 'closeAll',
      wbBtnSaveWs: 'saveWorkspace', wbSaveTitle: 'saveWsTitle', wbSaveConfirmBtn: 'saveWsConfirm', wbSaveCancelBtn: 'saveWsCancel',
      wbNpTime: 'npTime'
    };
    for (var id in map) $[id].textContent = T(map[id]);
    root.querySelectorAll('[data-wb-i18n]').forEach(function (n) { n.textContent = T(n.getAttribute('data-wb-i18n')); });
    root.querySelectorAll('[data-wb-tip]').forEach(function (b) { b.title = T(b.getAttribute('data-wb-tip')); });
    $.wbSearchInput.placeholder = T('searchPlaceholder');
    $.wbNpTitle.placeholder = T('npTitlePlaceholder');
    $.wbNpChars.textContent = $.wbNpEditor.value.trim().length + ' ' + T('charsUnit');
    renderGallery(false);
  }

  function commitWbCapture() {
    $.wbSnipMask.classList.remove('is-open');
    if (state.category === 'workspaces') state.category = 'all';
    store.addItem({ id: 'wb-cap-' + Date.now(), kind: 'image', src: 'assets/vis-scifi.webp', titleZh: 'capture-' + (store.items.length + 1) + '.png', titleEn: 'capture-' + (store.items.length + 1) + '.png' });
    showToast(T('toastCaptured'));
  }

  function saveWbNote(alsoPin) {
    var text = $.wbNpEditor.value.trim();
    if (!text) return;
    var isMd = text.length >= 350;
    var title = $.wbNpTitle.value.trim() || (isMd ? 'note-spec.md' : T('noteBadge'));
    if (isMd && title.slice(-3).toLowerCase() !== '.md') title += '.md';
    $.wbQuickNotepad.classList.remove('is-open');
    if (state.category === 'workspaces') state.category = 'all';
    store.addItem({ id: 'wb-note-' + Date.now(), kind: isMd ? 'doc' : 'note', titleZh: title, titleEn: title, textZh: text, textEn: text, chars: text.length });
    if (alsoPin) {
      store.setActivePins(store.activePins + 1);
      if (window.SlenvaSpatial) window.SlenvaSpatial.openPin();
      showToast(T('toastPinned'));
    } else {
      showToast(isMd ? T('toastSavedMd') : T('toastSavedNote'));
    }
  }

  function bindEvents() {
    root.addEventListener('click', function (e) {
      var themeBtn = e.target.closest('[data-wb-theme-pick]');
      if (themeBtn) {
        applyTheme(themeBtn.getAttribute('data-wb-theme-pick'));
        $.wbThemePopover.classList.remove('is-open');
        return;
      }

      if (e.target.closest('#wbSettingsBtn')) {
        $.wbThemePopover.classList.toggle('is-open');
        return;
      }

      if (!e.target.closest('#wbThemePopover')) $.wbThemePopover.classList.remove('is-open');

      var catBtn = e.target.closest('[data-wb-cat]');
      if (catBtn) {
        state.category = catBtn.getAttribute('data-wb-cat');
        renderGallery(false);
        return;
      }

      var cardAct = e.target.closest('[data-wb-card-act]');
      if (cardAct) {
        e.stopPropagation();
        var act = cardAct.getAttribute('data-wb-card-act');
        var id = cardAct.getAttribute('data-id');
        if (act === 'copy') showToast(T('toastCopied'));
        else if (act === 'pin') {
          store.setActivePins(store.activePins + 1);
          if (window.SlenvaSpatial) window.SlenvaSpatial.openPin();
          showToast(T('toastPinned'));
        } else if (act === 'delete') {
          store.removeItem(id);
          showToast(T('toastDeleted'));
        }
        return;
      }

      var wsBtn = e.target.closest('[data-wb-ws-restore]');
      if (wsBtn) {
        var ws = store.workspaces.find(function (w) { return w.id === wsBtn.getAttribute('data-wb-ws-restore'); });
        if (!ws) return;
        ws.active = !ws.active;
        store.setActivePins(ws.active ? ws.pinCount : 0);
        showToast(ws.active ? T('toastRestoredWs') : T('toastClosedWs'));
        return;
      }

      var pinAct = e.target.closest('[data-wb-pin-act]');
      if (pinAct) {
        var pa = pinAct.getAttribute('data-wb-pin-act');
        if (pa === 'close') {
          store.workspaces.forEach(function (w) { w.active = false; });
          store.setActivePins(0);
          if (window.SlenvaSpatial) window.SlenvaSpatial.dockPin();
          showToast(T('toastClosedAll'));
        } else if (pa === 'dock') {
          if (window.SlenvaSpatial) window.SlenvaSpatial.dockPin();
          showToast(T('toastDockedAll'));
        } else if (pa === 'restore') {
          if (!store.activePins) store.setActivePins(2);
          if (window.SlenvaSpatial) window.SlenvaSpatial.openPin();
          showToast(T('toastRestoredAll'));
        } else if (pa === 'savews') {
          $.wbSaveNameInput.value = T('saveWsDefaultName');
          $.wbSavePopover.classList.add('is-open');
          $.wbSaveNameInput.focus();
          $.wbSaveNameInput.select();
        }
        return;
      }

      var capTool = e.target.closest('[data-wb-cap-tool]');
      if (capTool) {
        state.capTool = capTool.getAttribute('data-wb-cap-tool');
        root.querySelectorAll('[data-wb-cap-tool]').forEach(function (b) {
          b.classList.toggle('is-active', b.getAttribute('data-wb-cap-tool') === state.capTool);
        });
        addSampleShape(state.capTool);
        return;
      }

      var capAct = e.target.closest('[data-wb-cap-act]');
      if (capAct) {
        var ca = capAct.getAttribute('data-wb-cap-act');
        if (ca === 'undo' && state.capShapes.length) { state.capRedo.push(state.capShapes.pop()); renderCapShapes(); }
        else if (ca === 'redo' && state.capRedo.length) { state.capShapes.push(state.capRedo.pop()); renderCapShapes(); }
        else if (ca === 'save' || ca === 'done') commitWbCapture();
        else if (ca === 'pin') {
          $.wbSnipMask.classList.remove('is-open');
          store.setActivePins(store.activePins + 1);
          if (window.SlenvaSpatial) window.SlenvaSpatial.openPin();
          showToast(T('toastPinned'));
        } else if (ca === 'cancel') $.wbSnipMask.classList.remove('is-open');
      }
    });

    $.wbSearchInput.addEventListener('input', function () { state.search = $.wbSearchInput.value; renderGallery(false); });
    $.wbImportBtn.addEventListener('click', function () { showToast(T('toastImported')); });
    $.wbPasteBtn.addEventListener('click', function () {
      store.addItem({ id: 'wb-paste-' + Date.now(), kind: 'note', titleZh: '剪贴板便签', titleEn: 'Pasted Note', textZh: '快速从剪贴板创建的新便签，拖进 AI 对话框即落纯文本。', textEn: 'Quick note created from clipboard, ready to drop into AI chat.', chars: 56 });
      showToast(T('toastPasted'));
    });

    /* Quick Notepad */
    $.wbNewNoteBtn.addEventListener('click', function () {
      state.npTranslated = false;
      $.wbNpTitle.value = T('npSampleTitle');
      $.wbNpEditor.value = T('npSampleBody');
      $.wbNpChars.textContent = $.wbNpEditor.value.trim().length + ' ' + T('charsUnit');
      $.wbQuickNotepad.classList.add('is-open');
      $.wbNpEditor.focus();
    });
    $.wbNpEditor.addEventListener('input', function () { $.wbNpChars.textContent = $.wbNpEditor.value.trim().length + ' ' + T('charsUnit'); });
    $.wbNpClose.addEventListener('click', function () { $.wbQuickNotepad.classList.remove('is-open'); });
    $.wbNpTransBtn.addEventListener('click', function () {
      state.npTranslated = !state.npTranslated;
      var target = state.npTranslated ? (state.lang === 'zh' ? 'en' : 'zh') : state.lang;
      $.wbNpEditor.value = I18N[target].npSampleBody;
      $.wbNpChars.textContent = $.wbNpEditor.value.trim().length + ' ' + T('charsUnit');
      showToast(T('toastTranslated'));
    });
    $.wbNpSaveBtn.addEventListener('click', function () { saveWbNote(false); });
    $.wbNpPinBtn.addEventListener('click', function () { saveWbNote(true); });

    /* Save Workspace Popover */
    function commitSaveWs() {
      var name = $.wbSaveNameInput.value.trim() || T('saveWsDefaultName');
      store.workspaces.unshift({
        id: 'ws-' + Date.now(),
        nameZh: name, nameEn: name,
        pinCount: Math.max(2, store.activePins), docCount: 1, noteCount: 1, active: false,
        timeZh: I18N.zh.wsJustNow, timeEn: I18N.en.wsJustNow,
        tiles: [
          { kind: 'image', src: 'assets/vis-pin-hero.webp' },
          { kind: 'doc', titleZh: 'api-retry-spec.md', titleEn: 'api-retry-spec.md', excerptZh: '200ms 指数退避 + 15% 抖动', excerptEn: '200ms backoff + 15% jitter' },
          { kind: 'image', src: 'assets/vis-industrial.webp' },
          { kind: 'note', titleZh: '设计走查清单', titleEn: 'Design Checklist', excerptZh: '核对 1px 顶边微高光与投影层次', excerptEn: 'Verify 1px top specular rim' }
        ]
      });
      $.wbSavePopover.classList.remove('is-open');
      state.category = 'workspaces';
      renderGallery(true);
      showToast(T('toastSavedWs') + name);
    }
    $.wbSaveConfirmBtn.addEventListener('click', commitSaveWs);
    $.wbSaveCancelBtn.addEventListener('click', function () { $.wbSavePopover.classList.remove('is-open'); });
    $.wbSaveNameInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); commitSaveWs(); }
      else if (e.key === 'Escape') $.wbSavePopover.classList.remove('is-open');
    });

    /* Interactive In-Workbench Capture Region & Annotations */
    $.wbCaptureBtn.addEventListener('click', function () {
      state.capTool = 'rect';
      state.capShapes = [{ type: 'rect', x: 78, y: 62, w: 218, h: 120 }];
      state.capRedo = [];
      root.querySelectorAll('[data-wb-cap-tool]').forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-wb-cap-tool') === 'rect'); });
      $.wbCapSel.style.left = '210px'; $.wbCapSel.style.top = '110px'; $.wbCapSel.style.width = '540px'; $.wbCapSel.style.height = '310px';
      $.wbCapDim.textContent = '540 × 310 px';
      $.wbCapSvg.setAttribute('viewBox', '0 0 540 310');
      renderCapShapes();
      $.wbSnipMask.classList.add('is-open');
    });

    $.wbSnipMask.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.sp-cap-toolbar')) return;
      var r = $.wbSnipMask.getBoundingClientRect();
      capDrag = { sx: e.clientX - r.left, sy: e.clientY - r.top, left: r.left, top: r.top, maxW: r.width, maxH: r.height };
      $.wbSnipMask.setPointerCapture(e.pointerId);
    });
    $.wbSnipMask.addEventListener('pointermove', function (e) {
      if (!capDrag) return;
      var cx = Math.max(12, Math.min(capDrag.maxW - 12, e.clientX - capDrag.left));
      var cy = Math.max(12, Math.min(capDrag.maxH - 48, e.clientY - capDrag.top));
      var x = Math.min(capDrag.sx, cx), y = Math.min(capDrag.sy, cy);
      var w = Math.max(96, Math.abs(cx - capDrag.sx)), h = Math.max(68, Math.abs(cy - capDrag.sy));
      $.wbCapSel.style.left = x.toFixed(0) + 'px'; $.wbCapSel.style.top = y.toFixed(0) + 'px';
      $.wbCapSel.style.width = w.toFixed(0) + 'px'; $.wbCapSel.style.height = h.toFixed(0) + 'px';
      $.wbCapDim.textContent = Math.round(w) + ' × ' + Math.round(h) + ' px';
      $.wbCapSvg.setAttribute('viewBox', '0 0 ' + Math.round(w) + ' ' + Math.round(h));
    });
    $.wbSnipMask.addEventListener('pointerup', function () { capDrag = null; });
  }

  function mount(lang) {
    root = document.getElementById('workbenchMount');
    store = window.SlenvaStore;
    if (!root || !store) return;
    state.lang = lang === 'en' ? 'en' : 'zh';
    buildDom();
    syncLabels();
    bindEvents();
    store.subscribe(function (highlightFirst) { renderGallery(highlightFirst); });
  }

  function setLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'zh';
    if (root) syncLabels();
  }

  window.SlenvaWorkbench = { mount: mount, setLanguage: setLanguage };
})();
