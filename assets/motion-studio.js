(function () {
  'use strict';

  var DURATION = 8.0;
  var activeScene = 'md';
  var isRunning = false;
  var rafId = null;
  var currentTime = 0.0;
  var lastTs = null;
  var initialized = false;

  var stageHost, stageScaler, cameraRig, sceneMd, scenePin;
  var vectorCursor, clickRipple, wheelPill, wheelPillText;
  var fluentNotepad, npSaveBtn, npTypingLine, npWordBadge, slot1Frame, dragGhost;
  var aiComposer, aiDropOverlay, composerChip, composerInput, aiSendBtn, aiUserMsg, aiReplyRow, aiReplyIntro, aiStreamCode;
  var pinWin, pinHudPill, edgeGlowBar, edgeCapsule, hoverPopover;

  var NP_FINAL_LINE = '- 透传 CancellationToken，确保客户端取消时立即中止请求';
  var AI_INTRO = '已读取 api-retry-spec.md，以下为带指数退避与抖动的 C# 实现：';
  var AI_CODE_RAW =
    'public async Task<T> ExecuteWithBackoffAsync<T>(\n' +
    '    Func<CancellationToken, Task<T>> action, CancellationToken ct)\n' +
    '{\n' +
    '    for (int attempt = 0; attempt < 3; attempt++)\n' +
    '    {\n' +
    '        try { return await action(ct); }\n' +
    '        catch (HttpRequestException ex) when (ex.StatusCode is 429 or 503)\n' +
    '        {\n' +
    '            var delay = 200 * Math.Pow(2, attempt);\n' +
    '            var jitter = delay * (Random.Shared.NextDouble() * 0.15);\n' +
    '            await Task.Delay(TimeSpan.FromMilliseconds(delay + jitter), ct);\n' +
    '        }\n' +
    '    }\n' +
    '    return await action(ct);\n' +
    '}';

  function highlightCSharp(str) {
    return str
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/\b(public|async|for|int|try|return|await|catch|when|is|or|var)\b/g, '<span class="tk-kw">$1</span>')
      .replace(/\b(Task|Func|CancellationToken|HttpRequestException|Math|Random|TimeSpan)\b/g, '<span class="tk-ty">$1</span>')
      .replace(/\b(ExecuteWithBackoffAsync|Pow|NextDouble|Delay|FromMilliseconds)\b/g, '<span class="tk-fn">$1</span>')
      .replace(/\b(0|3|429|503|200|2|0\.15)\b/g, '<span class="tk-num">$1</span>');
  }

  function clamp01(v) { return Math.max(0, Math.min(1, v)); }
  function lerp(a, b, p) { return a + (b - a) * p; }
  function seg(t, s, e) { return clamp01((t - s) / (e - s)); }
  function easeInOutCubic(x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function easeOutCubic(x) { return 1 - Math.pow(1 - x, 3); }
  function easeOutBack(x) {
    var c1 = 1.45, c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  }

  function syncStageScale() {
    if (!stageHost || !stageScaler) return;
    var rect = stageHost.getBoundingClientRect();
    if (rect.width > 0) {
      stageScaler.style.transform = 'scale(' + (rect.width / 1280) + ')';
    }
  }

  function setCamera(scale, focusX, focusY, opacity) {
    var tx = 640 - focusX * scale;
    var ty = 360 - focusY * scale;
    tx = Math.min(0, Math.max(1280 - 1280 * scale, tx));
    ty = Math.min(0, Math.max(720 - 720 * scale, ty));
    cameraRig.style.transform = 'translate3d(' + tx.toFixed(2) + 'px, ' + ty.toFixed(2) + 'px, 0) scale(' + scale.toFixed(4) + ')';
    cameraRig.style.opacity = String(opacity);
  }

  function applyRipple(t, trigger, x, y) {
    var dt = t - trigger;
    if (dt >= 0 && dt <= 0.38) {
      var p = easeOutCubic(dt / 0.38);
      clickRipple.style.transform = 'translate3d(' + x + 'px, ' + y + 'px, 0) scale(' + lerp(0.25, 1.35, p) + ')';
      clickRipple.style.opacity = String((1 - p) * 0.9);
      return true;
    }
    return false;
  }

  function renderSceneMd(t) {
    var fade = Math.min(easeOutCubic(seg(t, 0.0, 0.2)), 1 - easeInOutCubic(seg(t, 7.55, 8.0)));

    var cScale = 1.0, cX = 640, cY = 360, p;
    if (t < 1.5) {
      p = easeInOutCubic(seg(t, 0.0, 1.0));
      cScale = lerp(1.0, 1.12, p);
      cX = lerp(640, 380, p);
      cY = lerp(360, 340, p);
    } else if (t < 2.3) {
      p = easeInOutCubic(seg(t, 1.5, 2.2));
      cScale = lerp(1.12, 1.24, p);
      cX = lerp(380, 210, p);
      cY = lerp(340, 220, p);
    } else if (t < 4.1) {
      p = easeInOutCubic(seg(t, 2.4, 4.05));
      cScale = lerp(1.24, 1.16, p);
      cX = lerp(210, 940, p);
      cY = lerp(220, 520, p);
    } else if (t < 5.0) {
      p = easeInOutCubic(seg(t, 4.1, 4.9));
      cScale = lerp(1.16, 1.14, p);
      cX = lerp(940, 980, p);
      cY = lerp(520, 480, p);
    } else if (t < 7.1) {
      p = easeInOutCubic(seg(t, 5.0, 5.8));
      cScale = lerp(1.14, 1.06, p);
      cX = lerp(980, 950, p);
      cY = lerp(480, 350, p);
    } else {
      p = easeInOutCubic(seg(t, 7.1, 7.85));
      cScale = lerp(1.06, 1.0, p);
      cX = lerp(950, 640, p);
      cY = lerp(350, 360, p);
    }
    setCamera(cScale, cX, cY, fade);

    var typeP = seg(t, 0.05, 0.78);
    var chars = Math.floor(typeP * NP_FINAL_LINE.length);
    npTypingLine.textContent = NP_FINAL_LINE.slice(0, chars);
    var wordCount = Math.round(lerp(342, 464, typeP));

    var saved = t >= 0.85;
    npSaveBtn.classList.toggle('pressed', t >= 0.82 && t < 1.15);
    if (saved) {
      npWordBadge.textContent = '≥ 350 字 · 已转为 Markdown';
      npWordBadge.classList.add('converted');
    } else {
      npWordBadge.textContent = wordCount + ' 字';
      npWordBadge.classList.remove('converted');
    }

    if (t < 1.52) {
      fluentNotepad.style.display = 'flex';
      var foldP = easeInOutCubic(seg(t, 1.05, 1.50));
      var nx = lerp(0, 26, foldP);
      var ny = lerp(0, 24, foldP);
      var ns = lerp(1, 0.32, foldP);
      fluentNotepad.style.transform = 'translate3d(' + nx + 'px, ' + ny + 'px, 0) scale(' + ns + ')';
      fluentNotepad.style.opacity = String(1 - easeInOutCubic(seg(t, 1.32, 1.50)));
    } else {
      fluentNotepad.style.display = 'none';
    }

    var isDragging = t >= 2.35 && t < 4.35;
    var slotPop = easeOutBack(seg(t, 1.38, 1.65));
    slot1Frame.style.transform = t < 1.65 ? 'scale(' + lerp(0.85, 1, clamp01(slotPop)) + ')' : 'scale(1)';
    slot1Frame.style.opacity = isDragging ? '0.30' : String(lerp(0.2, 1, seg(t, 1.38, 1.55)));
    slot1Frame.style.borderStyle = isDragging ? 'dashed' : 'solid';
    slot1Frame.style.borderColor = (t >= 1.5 && t < 2.35)
      ? 'rgba(47, 107, 255, 0.72)'
      : (isDragging ? 'rgba(148, 163, 184, 0.45)' : '');

    var cx = 420, cy = 260;
    var gOp = 0, gx = 0, gy = 0, gTilt = 0;

    if (t < 0.85) {
      p = easeOutCubic(seg(t, 0.15, 0.82));
      cx = lerp(420, 594, p);
      cy = lerp(260, 114, p);
    } else if (t < 2.35) {
      p = easeInOutCubic(seg(t, 1.55, 2.28));
      cx = lerp(594, 192, p);
      cy = lerp(114, 198, p);
    } else if (t < 4.35) {
      p = easeInOutCubic(seg(t, 2.35, 4.30));
      cx = lerp(192, 950, p);
      cy = lerp(198, 596, p) - Math.sin(p * Math.PI) * 58;
      gOp = 1;
      gx = cx - 80;
      gy = cy - 28;
      gTilt = -2.5 * Math.sin(p * Math.PI);
    } else if (t < 4.75) {
      p = easeInOutCubic(seg(t, 4.38, 4.70));
      cx = lerp(950, 1204, p);
      cy = lerp(596, 628, p);
    } else {
      p = easeOutCubic(seg(t, 4.85, 5.7));
      cx = lerp(1204, 1080, p);
      cy = lerp(628, 430, p);
    }

    vectorCursor.style.transform = 'translate3d(' + cx.toFixed(1) + 'px, ' + cy.toFixed(1) + 'px, 0)';
    dragGhost.style.opacity = String(gOp);
    if (gOp > 0) {
      dragGhost.style.transform = 'translate3d(' + gx.toFixed(1) + 'px, ' + gy.toFixed(1) + 'px, 0) scale(1.04) rotate(' + gTilt.toFixed(2) + 'deg)';
    }

    var r1 = applyRipple(t, 0.85, 594, 114);
    var r2 = !r1 && applyRipple(t, 2.35, 192, 198);
    var r3 = !r1 && !r2 && applyRipple(t, 4.72, 1204, 628);
    if (!r1 && !r2 && !r3) clickRipple.style.opacity = '0';
    wheelPill.style.opacity = '0';

    var hoveringDrop = t >= 3.70 && t < 4.35;
    aiComposer.classList.toggle('drop-glow', hoveringDrop);
    aiDropOverlay.style.opacity = hoveringDrop ? '1' : '0';

    var attached = t >= 4.35 && t < 4.80;
    var sent = t >= 4.80;
    composerChip.style.display = attached ? 'inline-flex' : 'none';

    if (attached) {
      composerInput.textContent = '请结合这份规范给出带退避的重试实现';
      aiSendBtn.classList.remove('muted');
    } else {
      composerInput.innerHTML = '<span class="composer-placeholder">输入消息，或拖入截图 / .md 文档...</span>';
      aiSendBtn.classList.add('muted');
    }

    if (sent) {
      var mp = easeOutCubic(seg(t, 4.80, 5.10));
      aiUserMsg.style.opacity = String(mp);
      aiUserMsg.style.transform = 'translate3d(0, ' + lerp(14, 0, mp) + 'px, 0)';
    } else {
      aiUserMsg.style.opacity = '0';
    }

    if (t >= 5.0) {
      aiReplyRow.style.opacity = '1';
      var ip = seg(t, 5.02, 5.50);
      var iChars = Math.floor(ip * AI_INTRO.length);
      aiReplyIntro.innerHTML = AI_INTRO.slice(0, iChars) + (ip < 1 ? '<span class="stream-caret"></span>' : '');

      if (t >= 5.52) {
        var cp = seg(t, 5.52, 7.05);
        var cChars = Math.floor(cp * AI_CODE_RAW.length);
        aiStreamCode.style.opacity = '1';
        aiStreamCode.innerHTML = highlightCSharp(AI_CODE_RAW.slice(0, cChars)) + (cp < 1 ? '<span class="stream-caret"></span>' : '');
      } else {
        aiStreamCode.style.opacity = '0';
        aiStreamCode.innerHTML = '';
      }
    } else {
      aiReplyRow.style.opacity = '0';
      aiReplyIntro.innerHTML = '';
      aiStreamCode.style.opacity = '0';
    }
  }

  function renderScenePin(t) {
    var fade = Math.min(easeOutCubic(seg(t, 0.0, 0.2)), 1 - easeInOutCubic(seg(t, 7.55, 8.0)));

    var cScale = 1.0, cX = 640, cY = 360, p;
    if (t < 1.2) {
      cScale = 1.0;
    } else if (t < 2.9) {
      p = easeInOutCubic(seg(t, 1.6, 2.3));
      cScale = lerp(1.0, 1.26, p);
      cX = lerp(640, 620, p);
      cY = lerp(360, 320, p);
    } else if (t < 4.8) {
      p = easeInOutCubic(seg(t, 3.2, 4.3));
      cScale = lerp(1.26, 1.22, p);
      cX = lerp(620, 1080, p);
      cY = lerp(320, 336, p);
    } else if (t < 7.0) {
      cScale = 1.22; cX = 1080; cY = 336;
    } else {
      p = easeInOutCubic(seg(t, 7.0, 7.85));
      cScale = lerp(1.22, 1.0, p);
      cX = lerp(1080, 640, p);
      cY = lerp(336, 360, p);
    }
    setCamera(cScale, cX, cY, fade);

    var px = 168, py = 112, pOp = 1.0, pScale = 1.0, pTilt = 0;
    var hudOp = 0, hudPct = 100;
    var glowOp = 0;
    var capOp = 0, capTx = 46;
    var popOp = 0, popScale = 0.88, popTx = 14;

    if (t < 1.2) {
      px = 168; py = 112;
    } else if (t < 1.8) {
      p = easeOutCubic(seg(t, 1.2, 1.8));
      px = lerp(168, 410, p);
      py = lerp(112, 220, p);
      pTilt = -1.2 * Math.sin(p * Math.PI);
    } else if (t < 2.9) {
      px = 410; py = 220;
      p = easeInOutCubic(seg(t, 1.85, 2.75));
      pOp = lerp(1.0, 0.40, p);
      hudPct = Math.round(pOp * 100);
      hudOp = 1;
    } else if (t < 3.9) {
      var opP = easeOutCubic(seg(t, 2.9, 3.2));
      pOp = lerp(0.40, 0.96, opP);
      hudPct = Math.round(pOp * 100);
      hudOp = t < 3.25 ? 1 : 0;

      var dp = easeInOutCubic(seg(t, 3.2, 3.9));
      px = lerp(410, 860, dp);
      py = lerp(220, 240, dp);
      pTilt = 1.8 * Math.sin(dp * Math.PI);
    } else if (t < 4.8) {
      glowOp = t < 4.15 ? easeOutCubic(seg(t, 3.9, 4.12)) : 1 - easeOutCubic(seg(t, 4.15, 4.45));
      var mp = easeInOutCubic(seg(t, 4.05, 4.45));
      px = lerp(860, 1246, mp);
      py = lerp(240, 308, mp);
      pScale = lerp(1.0, 0.14, mp);
      pOp = lerp(0.96, 0, mp);

      var cp = easeOutBack(seg(t, 4.25, 4.60));
      capOp = clamp01(cp);
      capTx = lerp(46, 0, clamp01(cp));
    } else if (t < 7.0) {
      pOp = 0;
      capOp = 1;
      capTx = 0;
      if (t >= 5.15) {
        var sp = easeOutBack(seg(t, 5.15, 5.50));
        popOp = easeOutCubic(seg(t, 5.15, 5.38));
        popScale = lerp(0.88, 1.0, clamp01(sp));
        popTx = lerp(16, 0, clamp01(sp));
      }
    } else {
      var tp = easeInOutCubic(seg(t, 7.0, 7.35));
      popOp = 1 - tp;
      popScale = lerp(1.0, 0.9, tp);
      popTx = lerp(0, 14, tp);

      var rp = easeInOutCubic(seg(t, 7.25, 7.80));
      capOp = 1 - rp;
      capTx = lerp(0, 46, rp);
      px = lerp(780, 168, rp);
      py = lerp(220, 112, rp);
      pOp = rp;
      pScale = lerp(0.85, 1.0, rp);
    }

    pinWin.style.left = px.toFixed(1) + 'px';
    pinWin.style.top = py.toFixed(1) + 'px';
    pinWin.style.opacity = String(pOp);
    pinWin.style.transform = 'scale(' + pScale.toFixed(3) + ') rotate(' + pTilt.toFixed(2) + 'deg)';
    pinHudPill.style.opacity = String(hudOp);
    pinHudPill.textContent = '透明度 ' + hudPct + '%';
    edgeGlowBar.style.opacity = String(glowOp);
    edgeCapsule.style.opacity = String(capOp);
    edgeCapsule.style.transform = 'translate3d(' + capTx.toFixed(1) + 'px, 0, 0)';
    hoverPopover.style.opacity = String(popOp);
    hoverPopover.style.transform = 'translate3d(' + popTx.toFixed(1) + 'px, 0, 0) scale(' + popScale.toFixed(3) + ')';

    var cx = 680, cy = 440;
    if (t < 1.2) {
      p = easeOutCubic(seg(t, 0.15, 1.15));
      cx = lerp(680, 320, p);
      cy = lerp(440, 130, p);
    } else if (t < 1.8) {
      p = easeOutCubic(seg(t, 1.2, 1.8));
      cx = lerp(320, 562, p);
      cy = lerp(130, 238, p);
    } else if (t < 2.9) {
      p = easeOutCubic(seg(t, 1.8, 2.0));
      cx = lerp(562, 620, p);
      cy = lerp(238, 295, p);
    } else if (t < 3.9) {
      p = easeInOutCubic(seg(t, 3.2, 3.9));
      cx = lerp(620, 1080, p);
      cy = lerp(295, 260, p);
    } else if (t < 5.2) {
      p = easeInOutCubic(seg(t, 4.75, 5.18));
      cx = lerp(1080, 1256, p);
      cy = lerp(260, 334, p);
    } else if (t < 7.0) {
      cx = 1256; cy = 334;
    } else {
      p = easeOutCubic(seg(t, 7.0, 7.6));
      cx = lerp(1256, 980, p);
      cy = lerp(334, 420, p);
    }

    vectorCursor.style.transform = 'translate3d(' + cx.toFixed(1) + 'px, ' + cy.toFixed(1) + 'px, 0)';
    var r1 = applyRipple(t, 1.20, 320, 130);
    var r2 = !r1 && applyRipple(t, 3.20, 620, 295);
    if (!r1 && !r2) clickRipple.style.opacity = '0';

    if (t >= 1.85 && t <= 2.80) {
      wheelPill.style.opacity = '1';
      wheelPill.style.transform = 'translate3d(' + (cx + 22).toFixed(1) + 'px, ' + (cy - 6).toFixed(1) + 'px, 0)';
      wheelPillText.textContent = '滚轮 · ' + hudPct + '%';
    } else {
      wheelPill.style.opacity = '0';
    }
  }

  function renderFrame(t) {
    if (activeScene === 'md') {
      renderSceneMd(t);
    } else {
      renderScenePin(t);
    }
  }

  function tick(ts) {
    if (!isRunning) return;
    if (lastTs === null) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    currentTime = (currentTime + dt) % DURATION;
    renderFrame(currentTime);
    rafId = requestAnimationFrame(tick);
  }

  function ensureInit() {
    if (initialized) return true;
    stageHost = document.getElementById('motionStage');
    stageScaler = document.getElementById('stageScaler');
    cameraRig = document.getElementById('cameraRig');
    sceneMd = document.getElementById('sceneMd');
    scenePin = document.getElementById('scenePin');
    if (!stageHost || !stageScaler || !cameraRig || !sceneMd || !scenePin) return false;

    vectorCursor = document.getElementById('vectorCursor');
    clickRipple = document.getElementById('clickRipple');
    wheelPill = document.getElementById('wheelPill');
    wheelPillText = document.getElementById('wheelPillText');

    fluentNotepad = document.getElementById('fluentNotepad');
    npSaveBtn = document.getElementById('npSaveBtn');
    npTypingLine = document.getElementById('npTypingLine');
    npWordBadge = document.getElementById('npWordBadge');
    slot1Frame = document.getElementById('slot1Frame');
    dragGhost = document.getElementById('dragGhost');
    aiComposer = document.getElementById('aiComposer');
    aiDropOverlay = document.getElementById('aiDropOverlay');
    composerChip = document.getElementById('composerChip');
    composerInput = document.getElementById('composerInput');
    aiSendBtn = document.getElementById('aiSendBtn');
    aiUserMsg = document.getElementById('aiUserMsg');
    aiReplyRow = document.getElementById('aiReplyRow');
    aiReplyIntro = document.getElementById('aiReplyIntro');
    aiStreamCode = document.getElementById('aiStreamCode');

    pinWin = document.getElementById('pinWin');
    pinHudPill = document.getElementById('pinHudPill');
    edgeGlowBar = document.getElementById('edgeGlowBar');
    edgeCapsule = document.getElementById('edgeCapsule');
    hoverPopover = document.getElementById('hoverPopover');

    window.addEventListener('resize', syncStageScale);
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(syncStageScale).observe(stageHost);
    }
    syncStageScale();
    initialized = true;
    return true;
  }

  function activate(sceneName) {
    if (!ensureInit()) return;
    activeScene = sceneName === 'pin' ? 'pin' : 'md';
    sceneMd.classList.toggle('active', activeScene === 'md');
    scenePin.classList.toggle('active', activeScene === 'pin');
    syncStageScale();

    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      deactivate();
      renderFrame(activeScene === 'md' ? 3.55 : 2.55);
      return;
    }

    currentTime = 0.0;
    lastTs = null;
    renderFrame(0.0);
    if (!isRunning) {
      isRunning = true;
      rafId = requestAnimationFrame(tick);
    }
  }

  function deactivate() {
    isRunning = false;
    lastTs = null;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  window.SlenvaMotionStudio = {
    activate: activate,
    deactivate: deactivate
  };
})();
