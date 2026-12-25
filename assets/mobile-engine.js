(function () {
  'use strict';

  var ICONS = {
    all: 'M3,3 H10 V10 H3 Z M14,3 H21 V10 H14 Z M3,14 H10 V21 H3 Z M14,14 H21 V21 H14 Z',
    image: 'M6.5,3 V17.5 H21 M3,6.5 H17.5 V21',
    note: 'M3.5,3 H20.5 V15.5 L15.5,21 H3.5 Z M7.5,10.5 Q10.2,8.5 12,10.5 T16.5,10.5',
    doc: 'M4,3 H14.5 L20,8.5 V21 H4 Z M14.5,3 V8.5 H20 M7.5,13 H16.5 M7.5,16.8 H13.5 M7.5,8.5 H11',
    rect: 'M3,3 H15 V15 H3 Z',
    arrow: 'M3,15 L15,3 M7,3 H15 V11',
    undo: 'M6,4 L2,8 L6,12 M2,8 H11 A5,5 0 0 1 16,13',
    download: 'M3,14 H15 M9,3 V11 M5,7 L9,11 L13,7',
    pin: 'M7,3 H13 V6.5 L15,9.5 H5 L7,6.5 Z M10,9.5 V16.5',
    ocr: 'M2,6 V2 H6 M12,2 H16 V6 M16,12 V16 H12 M6,16 H2 V12 M5,6 H13 M9,6 V13',
    save: 'M3,3 H12 L15,6 V15 H3 Z M5,3 V6 H10 V3 M5,10 H13 V15 H5 Z',
    translate: 'M2.5,4.5 H10.5 M6.5,2.5 V4.5 M4,4.5 C4.5,8 6.8,10.5 10,12 M9.5,4.5 C8.8,7.8 6.5,10.2 3.2,12 M11,14.5 L13.5,8.5 L16,14.5 M11.8,12.8 H15.2',
    close: 'M4,4 L14,14 M14,4 L4,14',
    check: 'M3,9 L7,13 L15,5'
  };

  var I18N = {
    zh: {
      wbAll: '全部', wbItems: '12 项', wbCap: '截图',
      mdBadge: 'Markdown', noteBadge: '便签', charsUnit: '字',
      ocrHead: 'optics-poster-04.png', ocrCopy: '复制', ocrTranslate: '翻译', ocrSave: '存为便签',
      ocrOriginal: '原文', ocrPopCopy: '复制译文', ocrPopOverlay: '贴面覆盖', ocrPopNote: '存为便签',
      npTitle: 'api-retry-spec.md', npTime: '2026-12-24 14:20',
      aiHead: 'AI 对话窗', aiMeta: 'OLE 就绪',
      aiWelcome: '便签越过 350 字保存，自动以 .md 附件落入对话窗。',
      aiPrompt: '按这份规范给出带抖动的重试实现',
      aiIntroPre: '已读取 api-retry-spec.md（', aiIntroSuf: ' 字）：',
      aiDrop: '松开挂载 Markdown 附件 (.md)',
      pinPreviewName: 'pavilion-sunlight.png'
    },
    en: {
      wbAll: 'All', wbItems: '12 items', wbCap: 'Capture',
      mdBadge: 'Markdown', noteBadge: 'Note', charsUnit: 'chars',
      ocrHead: 'optics-poster-04.png', ocrCopy: 'Copy', ocrTranslate: 'Translate', ocrSave: 'Save Note',
      ocrOriginal: 'Original', ocrPopCopy: 'Copy', ocrPopOverlay: 'Overlay', ocrPopNote: 'Save Note',
      npTitle: 'api-retry-spec.md', npTime: '2026-12-24 14:20',
      aiHead: 'AI Chat', aiMeta: 'OLE Ready',
      aiWelcome: 'Notes over 350 chars attach cleanly as .md files.',
      aiPrompt: 'Implement jittered exponential backoff from this spec',
      aiIntroPre: 'Loaded api-retry-spec.md (', aiIntroSuf: ' chars):',
      aiDrop: 'Release to attach Markdown (.md)',
      pinPreviewName: 'pavilion-sunlight.png'
    }
  };

  var ACT_DUR = 7.0;
  var TOTAL_DUR = ACT_DUR * 4; /* 28s seamless 4-act loop */

  var state = { lang: 'zh', visible: false };
  var root, $, store, rafId = null, lastTs = null, reelTime = 0;
  var lastAct = -1, lastOcrBeat = '', lastAiHtml = '';

  function T(k) { return I18N[state.lang][k]; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function svgIcon(d, sz, vb) {
    return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 ' + (vb || '24 24') + '" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>';
  }
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function seg(t, s, e) { return clamp((t - s) / (e - s), 0, 1); }
  function lerp(a, b, p) { return a + (b - a) * p; }
  function easeCubic(x) { return 1 - Math.pow(1 - x, 3); }
  function easeQuint(x) { return 1 - Math.pow(1 - x, 5); }
  function isMobile() { return window.innerWidth < 900; }

  function highlightTs(str) {
    return esc(str)
      .replace(/\b(export|async|function|for|let|try|return|await|catch|const)\b/g, '<span class="tk-kw">$1</span>')
      .replace(/\b(Promise|AbortSignal|Math)\b/g, '<span class="tk-ty">$1</span>')
      .replace(/\b(retryFetch|delay|random|fn|dispatchGateway|sleepWithJitter)\b/g, '<span class="tk-fn">$1</span>')
      .replace(/\b(0|3|200|2|1|0\.15)\b/g, '<span class="tk-num">$1</span>');
  }

  function renderAct1Cards() {
    var picks = store.items.slice(0, 6);
    $.mobWbCards.innerHTML = picks.map(function (it, idx) {
      var title = state.lang === 'en' ? it.titleEn : it.titleZh;
      var body;
      if (it.kind === 'image') {
        body = '<img src="' + it.src + '" alt="" draggable="false">';
      } else {
        var realChars = (state.lang === 'en' ? it.textEn : it.textZh).trim().length;
        var isMd = it.kind === 'doc' || realChars >= 350;
        var text = state.lang === 'en' ? it.textEn : it.textZh;
        body =
          '<div class="mob-reel-note-head"><span class="mob-reel-note-badge">' + esc(isMd ? T('mdBadge') : T('noteBadge')) + '</span><span class="mob-reel-note-cnt">' + realChars + ' ' + T('charsUnit') + '</span></div>' +
          '<div class="mob-reel-note-body"><div class="mob-reel-note-clamp">' + esc(text) + '</div></div>';
      }
      return '<div class="mob-reel-card" data-rc="' + idx + '"><div class="mob-reel-thumb">' + body + '</div><div class="mob-reel-card-title">' + esc(title) + '</div></div>';
    }).join('');
  }

  function buildDom() {
    root.innerHTML =
      '<div class="mob-cinema-frame" id="mobCinemaFrame">' +

        /* ACT 1: 1:1 WORKBENCH GALLERY GLIDE */
        '<div class="mob-act is-active" id="mobAct0">' +
          '<div class="mob-wb-pan" id="mobWbPan">' +
            '<div class="mob-wb-rail">' +
              '<div class="mob-wb-brand"><img src="assets/logo.png" alt="" draggable="false"></div>' +
              '<div class="mob-wb-rail-dot is-active">' + svgIcon(ICONS.all, 16) + '</div>' +
              '<div class="mob-wb-rail-dot">' + svgIcon(ICONS.image, 16) + '</div>' +
              '<div class="mob-wb-rail-dot">' + svgIcon(ICONS.note, 16) + '</div>' +
              '<div class="mob-wb-rail-dot">' + svgIcon(ICONS.doc, 16) + '</div>' +
            '</div>' +
            '<div class="mob-wb-main">' +
              '<div class="mob-wb-head">' +
                '<div class="mob-wb-h-left"><span class="mob-wb-h-title" id="mrWbTitle"></span><span class="mob-wb-h-count" id="mrWbCount"></span></div>' +
                '<div class="mob-wb-cap-pill"><span id="mrWbCap"></span><span style="font-family:var(--font-mono);font-size:9.5px;color:#999;">Ctrl+Alt+A</span></div>' +
              '</div>' +
              '<div class="mob-wb-cards" id="mobWbCards"></div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        /* ACT 2: 1:1 LUMINOUS POSTER CAPTURE -> OCR -> TRANSLATE */
        '<div class="mob-act" id="mobAct1">' +
          '<div class="mob-ocr-scene" id="mrOcrScene">' +
            '<div class="sp-ocr-head"><span id="mrOcrHead"></span><span>PP-OCRv5</span></div>' +
            '<div class="mob-ocr-poster-wrap">' +
              '<img class="sp-ocr-poster-img" src="assets/vis-ocr-poster.webp" alt="" draggable="false">' +
              '<div class="sp-ocr-poster-scrim"></div>' +
              '<div class="sp-ocr-blocks" id="mrOcrBlocks"></div>' +
              '<div class="sp-cap-overlay" id="mrCapOverlay">' +
                '<div class="sp-cap-rect">' +
                  '<span class="sp-cap-dim">428 × 214 px</span>' +
                  '<svg class="sp-cap-svg" viewBox="0 0 400 260"><rect x="118" y="42" width="252" height="128" rx="4" fill="rgba(248,113,113,0.06)" stroke="#ef4444" stroke-width="2.2"/></svg>' +
                  '<div class="sp-cap-toolbar">' +
                    '<span class="sp-cap-btn is-active">' + svgIcon(ICONS.rect, 11, '18 18') + '</span>' +
                    '<span class="sp-cap-btn">' + svgIcon(ICONS.arrow, 11, '18 18') + '</span>' +
                    '<span class="sp-cap-sep"></span>' +
                    '<span class="sp-cap-btn">' + svgIcon(ICONS.undo, 11, '18 18') + '</span>' +
                    '<span class="sp-cap-btn">' + svgIcon(ICONS.download, 11, '18 18') + '</span>' +
                    '<span class="sp-cap-btn is-highlight">' + svgIcon(ICONS.ocr, 11, '18 18') + '</span>' +
                    '<span class="sp-cap-sep"></span>' +
                    '<span class="sp-cap-btn is-done">' + svgIcon(ICONS.check, 12, '18 18') + '</span>' +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div class="mob-ocr-pill" id="mrOcrPill">' +
                '<span class="sp-pill-btn" id="mrPillCopy"></span>' +
                '<span class="sp-pill-btn is-primary" id="mrPillTrans"></span>' +
                '<span class="sp-pill-btn" id="mrPillSave"></span>' +
              '</div>' +
              '<div class="mob-ocr-pop" id="mrOcrPop">' +
                '<div class="sp-pop-head"><div class="sp-pop-langs"><span class="sp-lang-pill">English ▾</span><span class="sp-pop-mini-btn">⇄</span><span class="sp-lang-pill is-target">简体中文 ▾</span></div><span class="sp-pop-mini-btn">×</span></div>' +
                '<div class="sp-pop-editor" id="mrOcrPopText" style="min-height:54px;"></div>' +
                '<div class="sp-pop-foot"><span class="sp-pop-act is-primary" id="mrPopCopy"></span><span class="sp-pop-act" id="mrPopOverlay"></span><span class="sp-pop-act" id="mrPopNote"></span></div>' +
              '</div>' +
              '<div class="sp-ocr-bottom" id="mrOcrBottom">' +
                '<span class="sp-pill-btn is-primary" id="mrBarCopy"></span>' +
                '<span class="sp-pill-btn" id="mrBarToggle"></span>' +
                '<span class="sp-pill-btn">✕</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        /* ACT 3: 1:1 INSTANT MD FOLLOW-FOCUS PAN (NOTEPAD -> GHOST .MD -> AI CHAT) */
        '<div class="mob-act" id="mobAct2">' +
          '<div class="mob-md-pan" id="mobMdPan">' +
            '<div class="mob-md-win">' +
              '<div class="sp-np-titlebar">' +
                '<div class="sp-np-title-left"><span class="sp-np-dot"></span><span id="mrNpTitle" style="font-size:11.5px;font-weight:540;"></span></div>' +
                '<div class="sp-win-caps"><span>—</span><span>□</span><span>×</span></div>' +
              '</div>' +
              '<div class="sp-np-actions">' +
                '<span class="sp-icon-btn">' + svgIcon(ICONS.translate, 12, '18 18') + '</span>' +
                '<span class="sp-icon-btn" id="mrNpSave">' + svgIcon(ICONS.save, 12, '18 18') + '</span>' +
                '<span class="sp-icon-btn">' + svgIcon(ICONS.pin, 12, '20 20') + '</span>' +
              '</div>' +
              '<div class="mob-md-editor" id="mrNpBody"></div>' +
              '<div class="sp-np-status"><span id="mrNpTime"></span><span id="mrNpChars"></span></div>' +
            '</div>' +
            '<div class="mob-md-win is-ai">' +
              '<div class="sp-ai-head"><div class="sp-ai-head-left"><span class="sp-ai-dot"></span><span id="mrAiHead"></span></div><span class="sp-ai-meta" id="mrAiMeta"></span></div>' +
              '<div class="sp-ai-thread" id="mrAiThread"></div>' +
              '<div class="sp-ai-composer-wrap">' +
                '<div class="sp-ai-composer" id="mrAiComposer">' +
                  '<div class="sp-ai-drop-mask"><span id="mrAiDrop"></span></div>' +
                  '<div class="sp-ai-chip" id="mrAiChip" style="display:none;width:fit-content;">api-retry-spec.md · 1.8 KB</div>' +
                  '<div class="sp-ai-row-input"><span id="mrAiPromptLine" style="flex:1;font-size:11.5px;color:#e5e5e5;min-height:17px;"></span><span class="sp-ai-send" id="mrAiSend"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg></span></div>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="mob-md-ghost" id="mrMdGhost"></div>' +
          '</div>' +
        '</div>' +

        /* ACT 4: 1:1 DESKTOP PIN -> SEE-THROUGH -> RIGHT-EDGE MAGNETIC DOCK -> 248px PREVIEW */
        '<div class="mob-act" id="mobAct3">' +
          '<div class="mob-pin-ide">' +
            '<div class="mob-pin-ide-tabs"><span>retry-client.ts</span><span>stream-router.ts</span><span>rate-limit.ts</span></div>' +
            '<div class="mob-pin-code" id="mrPinCode"></div>' +
          '</div>' +
          '<div class="mob-reel-pin" id="mrReelPin"><img src="assets/vis-pin-hero.webp" alt="" draggable="false"></div>' +
          '<div class="mob-reel-glow" id="mrReelGlow"></div>' +
          '<div class="mob-reel-capsule" id="mrReelCapsule">' +
            '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>' +
            '<div class="edge-dock-stripe"></div>' +
          '</div>' +
          '<div class="mob-reel-preview" id="mrReelPreview">' +
            '<div class="edge-preview-thumb"><img src="assets/vis-pin-hero.webp" alt="" draggable="false"></div>' +
            '<div class="edge-preview-foot"><span class="edge-preview-title" id="mrPreviewName"></span><span class="edge-preview-dim">922 × 680</span></div>' +
          '</div>' +
        '</div>' +

      '</div>' +

      /* TEXTLESS WHISPER-QUIET 4-SEGMENT PROGRESS HAIRLINE */
      '<div class="mob-reel-progress" aria-hidden="true">' +
        '<div class="mob-prog-track"><div class="mob-prog-fill" id="mobProg0"></div></div>' +
        '<div class="mob-prog-track"><div class="mob-prog-fill" id="mobProg1"></div></div>' +
        '<div class="mob-prog-track"><div class="mob-prog-fill" id="mobProg2"></div></div>' +
        '<div class="mob-prog-track"><div class="mob-prog-fill" id="mobProg3"></div></div>' +
      '</div>';

    var ids = [
      'mobCinemaFrame', 'mobAct0', 'mobAct1', 'mobAct2', 'mobAct3',
      'mobWbPan', 'mobWbCards', 'mrWbTitle', 'mrWbCount', 'mrWbCap',
      'mrOcrScene', 'mrOcrHead', 'mrOcrBlocks', 'mrCapOverlay', 'mrOcrPill', 'mrPillCopy', 'mrPillTrans', 'mrPillSave',
      'mrOcrPop', 'mrOcrPopText', 'mrPopCopy', 'mrPopOverlay', 'mrPopNote', 'mrOcrBottom', 'mrBarCopy', 'mrBarToggle',
      'mobMdPan', 'mrNpTitle', 'mrNpSave', 'mrNpBody', 'mrNpTime', 'mrNpChars',
      'mrAiHead', 'mrAiMeta', 'mrAiThread', 'mrAiComposer', 'mrAiDrop', 'mrAiChip', 'mrAiPromptLine', 'mrAiSend', 'mrMdGhost',
      'mrPinCode', 'mrReelPin', 'mrReelGlow', 'mrReelCapsule', 'mrReelPreview', 'mrPreviewName',
      'mobProg0', 'mobProg1', 'mobProg2', 'mobProg3'
    ];
    $ = {};
    ids.forEach(function (id) { $[id] = document.getElementById(id); });

    $.mrPinCode.innerHTML = highlightTs(
      'export const DEFAULT_POLICY = {\n' +
      '  initialDelayMs: 200,\n' +
      '  maxAttempts: 3,\n' +
      '  jitterRatio: 0.15\n' +
      '};\n\n' +
      'export async function dispatchGateway(\n' +
      '  endpoint: string,\n' +
      '  signal: AbortSignal\n' +
      ') {\n' +
      '  for (let i = 0; i < 3; i++) {\n' +
      '    const res = await fetch(endpoint, { signal });\n' +
      '    if (res.ok) return res.json();\n' +
      '    await sleepWithJitter(200 * 2 ** i, 0.15);\n' +
      '  }\n' +
      '}'
    );
  }

  function syncLabels() {
    var map = {
      mrWbTitle: 'wbAll', mrWbCount: 'wbItems', mrWbCap: 'wbCap',
      mrOcrHead: 'ocrHead', mrPillCopy: 'ocrCopy', mrPillTrans: 'ocrTranslate', mrPillSave: 'ocrSave',
      mrPopCopy: 'ocrPopCopy', mrPopOverlay: 'ocrPopOverlay', mrPopNote: 'ocrPopNote', mrBarCopy: 'ocrCopy',
      mrNpTitle: 'npTitle', mrNpTime: 'npTime', mrAiHead: 'aiHead', mrAiMeta: 'aiMeta', mrAiDrop: 'aiDrop',
      mrPreviewName: 'pinPreviewName'
    };
    for (var id in map) $[id].textContent = T(map[id]);
    renderAct1Cards();
    lastOcrBeat = '';
    lastAiHtml = '';
  }

  function renderFrame(t) {
    if (!isMobile()) return;
    var actIdx = Math.floor(t / ACT_DUR) % 4;
    var lt = t - actIdx * ACT_DUR;
    var fw = $.mobCinemaFrame.clientWidth || 358;
    var fh = $.mobCinemaFrame.clientHeight || 448;

    if (actIdx !== lastAct) {
      lastAct = actIdx;
      for (var i = 0; i < 4; i++) {
        $['mobAct' + i].classList.toggle('is-active', i === actIdx);
      }
    }

    for (var p = 0; p < 4; p++) {
      var pct = p < actIdx ? 100 : (p === actIdx ? (lt / ACT_DUR) * 100 : 0);
      $['mobProg' + p].style.width = pct.toFixed(1) + '%';
    }

    /* ACT 1: 1:1 Workbench Gallery Pan */
    if (actIdx === 0) {
      var panP = easeQuint(seg(lt, 0.4, 6.4));
      var maxShift = Math.max(220, 720 - fw);
      $.mobWbPan.style.transform = 'translate3d(' + (-panP * maxShift).toFixed(1) + 'px,0,0)';
      var litIdx = lt < 2.2 ? 0 : (lt < 4.4 ? 1 : 2);
      var rc = $.mobWbCards.children;
      for (var c = 0; c < rc.length; c++) rc[c].classList.toggle('is-lit', c === litIdx);
    }

    /* ACT 2: 1:1 Bright Poster Capture -> OCR -> Translate */
    if (actIdx === 1) {
      var beat = lt < 1.6 ? 'cap' : (lt < 3.2 ? 'pill' : (lt < 5.2 ? 'pop' : 'overlay'));
      if (beat !== lastOcrBeat) {
        lastOcrBeat = beat;
        var isOcr = beat !== 'cap';
        $.mrCapOverlay.style.opacity = isOcr ? '0' : '1';
        $.mrOcrBottom.style.opacity = isOcr ? '1' : '0';
        $.mrOcrPill.classList.toggle('is-shown', beat === 'pill');
        $.mrOcrPop.classList.toggle('is-open', beat === 'pop');
        $.mrOcrPopText.textContent = store.ocrBlocks[0].zh + '\n' + store.ocrBlocks[1].zh;
        $.mrBarToggle.textContent = beat === 'overlay' ? T('ocrOriginal') : T('ocrTranslate');
        $.mrOcrBlocks.innerHTML = store.ocrBlocks.map(function (b, idx) {
          var sel = isOcr && idx < 2;
          var tr = beat === 'overlay';
          return '<div class="sp-ocr-block' + (sel ? ' is-selected' : '') + (tr ? ' is-translated' : '') + '">' +
            '<div class="sp-ocr-kicker">' + b.kicker + '</div>' +
            '<div class="sp-ocr-text">' + esc(tr ? b.zh : b.en) + '</div>' +
          '</div>';
        }).join('');
      }
    }

    /* ACT 3: 1:1 Follow-Focus Pan (Notepad real char count >350 -> Ghost .md -> AI Chat Stream) */
    if (actIdx === 2) {
      var baseTxt = store.npBase[state.lang];
      var extraTxt = store.npExtra[state.lang];
      var fullLen = (baseTxt + extraTxt).trim().length;
      var typP = seg(lt, 0.25, 1.85);
      var shownTxt = baseTxt + extraTxt.slice(0, Math.floor(typP * extraTxt.length));
      $.mrNpBody.textContent = shownTxt;
      $.mrNpChars.textContent = shownTxt.trim().length + ' ' + T('charsUnit');
      $.mrNpSave.classList.toggle('is-pressed', lt >= 1.9 && lt < 2.2);

      var panProgress = easeQuint(seg(lt, 2.2, 3.85));
      var targetPan = Math.min(356, 720 - fw);
      $.mobMdPan.style.transform = 'translate3d(' + (-panProgress * targetPan).toFixed(1) + 'px,0,0)';

      var flying = lt >= 2.15 && lt < 3.85;
      if (flying) {
        var fp = easeQuint(seg(lt, 2.15, 3.85));
        $.mrMdGhost.innerHTML = '<div style="font-size:9.5px;color:#b0b0b0;font-family:var(--font-mono);">Markdown · ' + fullLen + ' ' + T('charsUnit') + '</div><div style="font-size:11px;font-weight:560;">api-retry-spec.md</div>';
        $.mrMdGhost.style.opacity = String(fp < 0.12 ? fp / 0.12 : (fp > 0.9 ? (1 - fp) / 0.1 : 1));
        $.mrMdGhost.style.transform = 'translate3d(' + lerp(120, 446, fp).toFixed(1) + 'px,' + lerp(165, fh - 110, fp).toFixed(1) + 'px,0)';
      } else {
        $.mrMdGhost.style.opacity = '0';
      }

      $.mrAiComposer.classList.toggle('is-drop-hover', lt >= 3.3 && lt < 3.85);
      var attached = lt >= 3.85 && lt < 4.55;
      var sent = lt >= 4.55;
      $.mrAiChip.style.display = attached ? 'inline-flex' : 'none';
      $.mrAiPromptLine.textContent = attached ? T('aiPrompt') : '';
      $.mrAiSend.classList.toggle('is-muted', !attached);

      var html = '<div class="sp-ai-row"><div class="sp-ai-badge">AI</div><div style="font-size:11.5px;line-height:1.5;color:#999;">' + esc(T('aiWelcome')) + '</div></div>';
      if (sent) {
        html += '<div class="sp-ai-user-col"><div class="sp-ai-chip">api-retry-spec.md · 1.8 KB</div><div class="sp-ai-bubble">' + esc(T('aiPrompt')) + '</div></div>';
      }
      if (lt >= 4.85) {
        var cp = seg(lt, 5.15, 6.75);
        var intro = T('aiIntroPre') + fullLen + T('aiIntroSuf');
        html += '<div class="sp-ai-row"><div class="sp-ai-badge">AI</div><div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:5px;"><div style="font-size:11px;color:#e5e5e5;">' + esc(intro) + '</div><div class="sp-ai-code">' + highlightTs(store.aiCode.slice(0, Math.floor(cp * store.aiCode.length))) + (cp < 1 ? '<span class="sp-ai-caret"></span>' : '') + '</div></div></div>';
      }
      if (html !== lastAiHtml) {
        lastAiHtml = html;
        $.mrAiThread.innerHTML = html;
        $.mrAiThread.scrollTop = $.mrAiThread.scrollHeight;
      }
    }

    /* ACT 4: 1:1 Desktop Pin -> See-Through -> Magnetic Edge Dock -> 248px Preview */
    if (actIdx === 3) {
      var pinW = 286, pinH = 179;
      var cx = (fw - pinW) * 0.5, cy = (fh - pinH) * 0.46;
      var px = cx, py = cy, op = 1.0, glow = 0, capOp = 0, capTx = 34, prevOp = 0, prevTx = 8;

      if (lt < 1.8) {
        op = lt < 1.0 ? lerp(1.0, 0.42, easeCubic(seg(lt, 0.25, 0.95))) : lerp(0.42, 1.0, easeCubic(seg(lt, 1.1, 1.75)));
      } else if (lt < 3.4) {
        var dp2 = easeQuint(seg(lt, 1.85, 3.2));
        px = lerp(cx, fw - 14, dp2);
        py = lerp(cy, fh * 0.5 - pinH * 0.5, dp2);
        op = lerp(1.0, 0.0, dp2);
        glow = dp2 > 0.28 && dp2 < 0.96 ? 1 : 0;
        var cp2 = easeQuint(seg(lt, 2.95, 3.35));
        capOp = cp2;
        capTx = lerp(34, 0, cp2);
      } else if (lt < 6.0) {
        op = 0;
        capOp = 1;
        capTx = 0;
        var pv = easeQuint(seg(lt, 3.7, 4.1));
        prevOp = pv;
        prevTx = lerp(8, 0, pv);
      } else {
        op = 0;
        capOp = 1;
        capTx = 0;
        var out = easeCubic(seg(lt, 6.0, 6.5));
        prevOp = 1 - out;
        prevTx = lerp(0, 8, out);
      }

      $.mrReelPin.style.left = px.toFixed(1) + 'px';
      $.mrReelPin.style.top = py.toFixed(1) + 'px';
      $.mrReelPin.style.opacity = op.toFixed(3);
      $.mrReelGlow.style.opacity = String(glow);
      $.mrReelCapsule.style.opacity = capOp.toFixed(3);
      $.mrReelCapsule.style.transform = 'translateY(-50%) translateX(' + capTx.toFixed(1) + 'px)';
      $.mrReelPreview.style.opacity = prevOp.toFixed(3);
      $.mrReelPreview.style.transform = 'translateY(-50%) translateX(' + prevTx.toFixed(1) + 'px)';
    }
  }

  function tick(ts) {
    if (!state.visible) { rafId = null; return; }
    if (lastTs === null) lastTs = ts;
    var dt = Math.min(0.35, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;
    if (isMobile()) {
      reelTime = (reelTime + dt) % TOTAL_DUR;
      renderFrame(reelTime);
    }
    rafId = requestAnimationFrame(tick);
  }

  function ensureRunning() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (isMobile()) renderFrame(0.8);
      return;
    }
    if (state.visible && rafId === null) { lastTs = null; rafId = requestAnimationFrame(tick); }
  }

  function mount(lang) {
    root = document.getElementById('mobileStageMount');
    store = window.SlenvaStore;
    if (!root || !store) return;
    state.lang = lang === 'en' ? 'en' : 'zh';
    buildDom();
    syncLabels();
    new IntersectionObserver(function (entries) {
      state.visible = entries[0].isIntersecting;
      if (state.visible) ensureRunning();
    }, { threshold: 0.05 }).observe(root);
    if (isMobile()) renderFrame(0.5);
  }

  function setLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'zh';
    if (root) {
      syncLabels();
      if (isMobile()) renderFrame(reelTime);
    }
  }

  window.SlenvaMobile = { mount: mount, setLanguage: setLanguage };
})();
