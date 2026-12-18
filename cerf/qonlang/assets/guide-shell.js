/* Qonlang 1.4.0 Interactive Mirror Guide Runtime */
(function () {
  'use strict';

  var html = document.documentElement;
  var lang = html.getAttribute('data-guide-lang') || 'zh';
  var isEn = lang === 'en';
  var section = html.getAttribute('data-guide-section') || 'overview';
  var shell = document.getElementById('q-shell');
  var mainEl = document.getElementById('q-main');
  var inspEl = document.getElementById('q-inspector');
  var detailEl = document.getElementById('q-insp-detail');
  var outlineEl = document.getElementById('q-insp-outline');
  var syntaxEl = document.getElementById('q-insp-syntax');
  var backdropEl = document.getElementById('q-backdrop');

  var DATA = (window.QONLANG_GUIDE_DATA && window.QONLANG_GUIDE_DATA[lang]) || { topbar: {}, pages: {}, shots: {}, search: [] };
  var SYNTAX = (window.QONLANG_GUIDE_SYNTAX && window.QONLANG_GUIDE_SYNTAX[lang]) || [];
  var T = isEn
    ? {
        where: 'Location in Qonlang',
        how: 'How to use',
        example: 'Worked example',
        jumpSection: 'Jump to detailed section ↓',
        prev: '← Prev',
        next: 'Next →',
        zoom: 'Zoom image',
        clickHint: 'Click any numbered arrow, dashed highlight, or mirrored toolbar button to inspect it here.',
        noResults: 'No matching feature or FAQ found.',
        allHotspots: 'Annotated controls on this page',
        copyDone: 'Copied'
      }
    : {
        where: '软件中的位置',
        how: '操作步骤',
        example: '示例解释',
        jumpSection: '跳到下方详述 ↓',
        prev: '← 上一标注',
        next: '下一标注 →',
        zoom: '放大查看',
        clickHint: '点击界面上的任意按钮、图片里的箭头或编号卡片，这里会立刻显示操作步骤与示例解释。',
        noResults: '没有找到匹配的功能或常见问答。',
        allHotspots: '本页已标注的界面位置',
        copyDone: '已复制'
      };

  var SYNTAX_MAP = {
    morphemes: 'allomorph',
    paradigms: 'adjust',
    phonology: 'classes',
    script: 'places',
    'sound-changes': 'rule'
  };

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function fmt(s) {
    return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  /* ── Theme Toggle ── */
  var themeBtn = document.getElementById('q-toggle-theme');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var dark = html.getAttribute('data-theme') === 'dark';
      if (dark) {
        html.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
      } else {
        html.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
      }
    });
  }

  /* ── Inspector Tabs & Open/Close ── */
  var inspTabBtns = document.querySelectorAll('[data-insp-tab]');
  var toggleInspBtn = document.getElementById('q-toggle-inspector');
  var toggleSyntaxBtn = document.getElementById('q-toggle-syntax');
  var inspCloseBtn = document.getElementById('q-insp-close');

  function isMobileInsp() {
    return window.innerWidth <= 1120;
  }

  function openInspector() {
    if (isMobileInsp()) {
      shell.classList.add('mobile-insp-open');
      if (backdropEl) backdropEl.hidden = false;
    } else {
      shell.classList.remove('no-inspector');
    }
    if (toggleInspBtn) toggleInspBtn.classList.add('active');
  }

  function closeInspector() {
    if (isMobileInsp()) {
      shell.classList.remove('mobile-insp-open');
      if (backdropEl && !shell.classList.contains('mobile-nav-open')) backdropEl.hidden = true;
    } else {
      shell.classList.add('no-inspector');
    }
    if (toggleInspBtn) toggleInspBtn.classList.remove('active');
  }

  function setInspTab(tab) {
    inspTabBtns.forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-insp-tab') === tab);
    });
    if (detailEl) detailEl.hidden = tab !== 'detail';
    if (outlineEl) outlineEl.hidden = tab !== 'outline';
    if (syntaxEl) syntaxEl.hidden = tab !== 'syntax';
    if (toggleSyntaxBtn) toggleSyntaxBtn.classList.toggle('active', tab === 'syntax');
  }

  inspTabBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      openInspector();
      setInspTab(b.getAttribute('data-insp-tab'));
    });
  });

  if (toggleInspBtn) {
    toggleInspBtn.addEventListener('click', function () {
      var open = isMobileInsp() ? shell.classList.contains('mobile-insp-open') : !shell.classList.contains('no-inspector');
      if (open) closeInspector();
      else openInspector();
    });
  }
  if (inspCloseBtn) inspCloseBtn.addEventListener('click', closeInspector);

  if (toggleSyntaxBtn) {
    toggleSyntaxBtn.addEventListener('click', function () {
      var isSyntaxActive = syntaxEl && !syntaxEl.hidden && (isMobileInsp() ? shell.classList.contains('mobile-insp-open') : !shell.classList.contains('no-inspector'));
      if (isSyntaxActive) {
        setInspTab('detail');
      } else {
        openInspector();
        setInspTab('syntax');
        var anchor = SYNTAX_MAP[section] || 'rule';
        var el = document.getElementById('q-syn-' + anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  /* Mobile Nav Drawer */
  var mobileNavBtn = document.getElementById('q-mobile-nav-btn');
  if (mobileNavBtn) {
    mobileNavBtn.addEventListener('click', function () {
      var open = shell.classList.toggle('mobile-nav-open');
      shell.classList.remove('mobile-insp-open');
      if (backdropEl) backdropEl.hidden = !open;
    });
  }
  if (backdropEl) {
    backdropEl.addEventListener('click', function () {
      shell.classList.remove('mobile-nav-open', 'mobile-insp-open');
      backdropEl.hidden = true;
    });
  }

  /* Resizer (exact Qonlang behavior: drag width, dblclick resets) */
  var resizer = document.getElementById('q-resizer');
  if (resizer) {
    var savedW = sessionStorage.getItem('q-guide-insp-w');
    if (savedW) html.style.setProperty('--inspector-w', savedW + 'px');
    resizer.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      shell.classList.add('dragging');
      var startX = e.clientX;
      var startW = inspEl.getBoundingClientRect().width;
      function move(ev) {
        var next = Math.max(280, Math.min(680, Math.round(startW + (startX - ev.clientX))));
        html.style.setProperty('--inspector-w', next + 'px');
        sessionStorage.setItem('q-guide-insp-w', String(next));
      }
      function up() {
        shell.classList.remove('dragging');
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
      }
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
    });
    resizer.addEventListener('dblclick', function () {
      html.style.setProperty('--inspector-w', '380px');
      sessionStorage.removeItem('q-guide-insp-w');
    });
  }

  /* ── Render Rule Syntax Tab ── */
  if (syntaxEl && SYNTAX.length) {
    syntaxEl.innerHTML = SYNTAX.map(function (blk) {
      var rows = blk.rows
        .map(function (r) {
          return '<div class="q-syn-row"><code>' + esc(r[0]) + '</code><span>' + fmt(r[1]) + '</span></div>';
        })
        .join('');
      return (
        '<div class="q-syn-block" id="q-syn-' + esc(blk.id) + '">' +
        '<h4>' + esc(blk.title) + '</h4>' +
        '<p>' + fmt(blk.desc) + '</p>' +
        rows +
        '</div>'
      );
    }).join('');
  }

  /* ── Build Page Outline Tab ── */
  function buildOutline() {
    if (!outlineEl || !mainEl) return;
    var heads = mainEl.querySelectorAll('.q-doc-body h2, .q-doc-body h3, .q-stage[id]');
    if (!heads.length) return;
    var items = [];
    heads.forEach(function (h) {
      var id = h.id;
      if (!id) return;
      var isH3 = h.tagName === 'H3';
      var text = h.classList.contains('q-stage')
        ? (h.getAttribute('data-stage-title') || h.querySelector('.q-stage-title')?.textContent || id)
        : h.textContent.trim();
      items.push(
        '<li><a href="#' + esc(id) + '" class="' + (isH3 ? 'q-ol-h3' : 'q-ol-h2') + '">' + esc(text) + '</a></li>'
      );
    });
    outlineEl.innerHTML = '<ul class="q-outline-list">' + items.join('') + '</ul>';
    outlineEl.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        if (isMobileInsp()) closeInspector();
      });
    });
  }
  buildOutline();

  /* ── Collect All Page Hotspots & Render Annotated Figures ── */
  var pageHotspots = []; // ordered list of { shotId, hs, index }
  var hotspotById = {};
  var activeHotspotId = null;

  function edgePoint(rect, pin) {
    var rx = rect[0], ry = rect[1], rw = rect[2], rh = rect[3];
    var cx = rx + rw / 2, cy = ry + rh / 2;
    var px = pin[0], py = pin[1];
    var dx = px - cx, dy = py - cy;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return [cx, ry];
    var sx = rw / 2 / (Math.abs(dx) || 0.001);
    var sy = rh / 2 / (Math.abs(dy) || 0.001);
    var s = Math.min(sx, sy);
    return [cx + dx * s, cy + dy * s];
  }

  function renderAnnotatedFigure(fig, inLightbox) {
    var shotId = fig.getAttribute('data-shot');
    var shotData = DATA.shots && DATA.shots[shotId];
    if (!shotData || !shotData.hotspots || !shotData.hotspots.length) return;

    var W = Number(fig.getAttribute('data-w')) || 1440;
    var H = Number(fig.getAttribute('data-h')) || 900;
    var svg = fig.querySelector('.q-annot-svg');
    var pinsWrap = fig.querySelector('.q-annot-pins');
    if (!svg || !pinsWrap) return;

    var ns = 'http://www.w3.org/2000/svg';
    var defs =
      '<defs>' +
      '<marker id="q-ah-' + shotId + (inLightbox ? '-lb' : '') + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
      '<path d="M 0 1 L 10 5 L 0 9 z" fill="#0c8b79"/>' +
      '</marker>' +
      '<marker id="q-ah-act-' + shotId + (inLightbox ? '-lb' : '') + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
      '<path d="M 0 1 L 10 5 L 0 9 z" fill="#d9532f"/>' +
      '</marker>' +
      '</defs>';

    var boxesHtml = '';
    var arrowsHtml = '';
    var pinsHtml = '';
    var cardsHtml = '';

    shotData.hotspots.forEach(function (hs, idx) {
      var num = hs.num || idx + 1;
      var hsId = hs.id || shotId + '-' + num;
      hs._uid = hsId;
      hs._shotId = shotId;
      hs._num = num;
      if (!inLightbox) {
        hotspotById[hsId] = hs;
        pageHotspots.push(hs);
      }

      var r = hs.rect;
      var p = hs.pin;
      if (r && r.length === 4) {
        boxesHtml +=
          '<rect class="q-box-hit" data-hs="' + esc(hsId) + '" x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" rx="6"/>';
      }
      if (r && p) {
        var ep = edgePoint(r, p);
        var mx = (p[0] + ep[0]) / 2;
        var my = (p[1] + ep[1]) / 2;
        var dx = ep[0] - p[0], dy = ep[1] - p[1];
        var len = Math.hypot(dx, dy) || 1;
        var bend = Math.min(28, len * 0.16);
        var cx = mx - (dy / len) * bend;
        var cy = my + (dx / len) * bend;
        var d = 'M ' + Math.round(p[0]) + ' ' + Math.round(p[1]) + ' Q ' + Math.round(cx) + ' ' + Math.round(cy) + ' ' + Math.round(ep[0]) + ' ' + Math.round(ep[1]);
        arrowsHtml += '<path class="q-arrow-halo" data-hs="' + esc(hsId) + '" d="' + d + '"/>';
        arrowsHtml +=
          '<path class="q-arrow-line" data-hs="' + esc(hsId) + '" d="' + d + '" marker-end="url(#q-ah-' + shotId + (inLightbox ? '-lb' : '') + ')"/>';
      }
      if (p) {
        var leftPct = ((p[0] / W) * 100).toFixed(2);
        var topPct = ((p[1] / H) * 100).toFixed(2);
        pinsHtml +=
          '<button type="button" class="q-pin" data-hs="' + esc(hsId) + '" style="left:' + leftPct + '%;top:' + topPct + '%;" title="' + esc(hs.label) + '">' +
          '<span class="q-pin-num">' + num + '</span><span>' + esc(hs.short || hs.label) + '</span>' +
          '</button>';
      }
      if (!inLightbox) {
        cardsHtml +=
          '<button type="button" class="q-callout-card" data-hs="' + esc(hsId) + '">' +
          '<div class="q-callout-top"><span class="q-callout-num">' + num + '</span><span>' + esc(hs.label) + '</span></div>' +
          '<div class="q-callout-desc">' + fmt(hs.summary) + '</div>' +
          (hs.example ? '<div class="q-callout-ex"><strong>' + (isEn ? 'Ex: ' : '示例：') + '</strong>' + fmt(hs.example) + '</div>' : '') +
          '</button>';
      }
    });

    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.innerHTML = defs + boxesHtml + arrowsHtml;
    pinsWrap.innerHTML = pinsHtml;

    if (!inLightbox) {
      var stage = fig.closest('.q-stage');
      var calloutsEl = stage && stage.querySelector('.q-callouts');
      if (calloutsEl) calloutsEl.innerHTML = cardsHtml;
    }

    // Bind clicks inside this figure
    fig.querySelectorAll('[data-hs]').forEach(function (el) {
      el.addEventListener('click', function (ev) {
        ev.stopPropagation();
        var id = el.getAttribute('data-hs');
        selectHotspot(id, false);
        if (inLightbox) closeLightbox();
      });
    });
    if (!inLightbox) {
      var stage2 = fig.closest('.q-stage');
      if (stage2) {
        stage2.querySelectorAll('.q-callout-card[data-hs]').forEach(function (card) {
          card.addEventListener('click', function () {
            selectHotspot(card.getAttribute('data-hs'), false);
          });
        });
      }
      var zoomBtn = fig.querySelector('.q-annot-zoom');
      if (zoomBtn) {
        zoomBtn.textContent = T.zoom;
        zoomBtn.addEventListener('click', function () {
          openLightbox(fig, shotData.title || shotId);
        });
      }
    }
  }

  document.querySelectorAll('figure.q-annot[data-shot]').forEach(function (fig) {
    renderAnnotatedFigure(fig, false);
  });

  /* ── Inspector Detail Card Renderer ── */
  function renderInspectorCard(item, opts) {
    if (!detailEl || !item) return;
    opts = opts || {};
    var idx = opts.pageIndex;
    var total = pageHotspots.length;
    var stepsHtml = '';
    if (item.steps && item.steps.length) {
      stepsHtml =
        '<div class="q-insp-sec"><h4>' + esc(T.how) + '</h4><ol class="q-insp-steps">' +
        item.steps.map(function (st) { return '<li>' + fmt(st) + '</li>'; }).join('') +
        '</ol></div>';
    }
    var exHtml = '';
    if (item.example) {
      exHtml =
        '<div class="q-insp-sec q-insp-example"><h4>' + esc(T.example) + '</h4><div>' + fmt(item.example) + '</div></div>';
    }
    var jumpHtml = '';
    if (item.anchor) {
      jumpHtml =
        '<a class="q-btn q-sm" href="' + esc(item.anchor) + '" id="q-insp-jump">' + esc(T.jumpSection) + '</a>';
    }
    var navHtml = '';
    if (typeof idx === 'number' && total > 1) {
      navHtml =
        '<div class="q-insp-nav">' +
        '<button type="button" class="q-btn q-sm" id="q-hs-prev">' + esc(T.prev) + '</button>' +
        '<span class="q-insp-counter">' + (idx + 1) + ' / ' + total + '</span>' +
        '<button type="button" class="q-btn q-sm" id="q-hs-next">' + esc(T.next) + '</button>' +
        '</div>';
    }

    detailEl.innerHTML =
      '<div class="q-insp-card">' +
      (item.where ? '<span class="q-insp-where">' + esc(item.where) + '</span>' : '') +
      '<h3 class="q-insp-title">' + (item._num ? '<span class="q-callout-num" style="margin-right:6px;">' + item._num + '</span>' : '') + esc(item.label || item.title) + '</h3>' +
      '<p class="q-insp-summary">' + fmt(item.summary) + '</p>' +
      stepsHtml +
      exHtml +
      jumpHtml +
      navHtml +
      '</div>';

    var prevBtn = document.getElementById('q-hs-prev');
    var nextBtn = document.getElementById('q-hs-next');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        var prev = pageHotspots[(idx - 1 + total) % total];
        if (prev) selectHotspot(prev._uid, true);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        var next = pageHotspots[(idx + 1) % total];
        if (next) selectHotspot(next._uid, true);
      });
    }
    var jumpBtn = document.getElementById('q-insp-jump');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', function () {
        if (isMobileInsp()) closeInspector();
      });
    }
  }

  function selectHotspot(hsId, scrollToStage) {
    var hs = hotspotById[hsId];
    if (!hs) return;
    activeHotspotId = hsId;

    // Clear old highlights
    document.querySelectorAll('.q-box-hit.active, .q-arrow-line.active, .q-pin.active, .q-callout-card.active, [data-hotspot].active').forEach(function (el) {
      el.classList.remove('active');
      if (el.classList.contains('q-arrow-line')) {
        var fig = el.closest('.q-annot');
        var sid = fig && fig.getAttribute('data-shot');
        if (sid) el.setAttribute('marker-end', 'url(#q-ah-' + sid + ')');
      }
    });

    // Apply active highlights
    document.querySelectorAll('[data-hs="' + hsId + '"], [data-hotspot="' + hsId + '"]').forEach(function (el) {
      el.classList.add('active');
      if (el.classList.contains('q-arrow-line')) {
        var fig = el.closest('.q-annot');
        var sid = fig && fig.getAttribute('data-shot');
        if (sid) el.setAttribute('marker-end', 'url(#q-ah-act-' + sid + ')');
      }
    });

    if (scrollToStage) {
      var targetFig = document.querySelector('figure.q-annot[data-shot="' + hs._shotId + '"]');
      if (targetFig) {
        var stage = targetFig.closest('.q-stage') || targetFig;
        stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }

    var pageIndex = pageHotspots.indexOf(hs);
    openInspector();
    setInspTab('detail');
    renderInspectorCard(hs, { pageIndex: pageIndex });
  }

  /* ── Default Inspector Card on Page Load ── */
  function renderPageIntro() {
    var pInfo = DATA.pages && DATA.pages[section];
    if (pInfo) {
      renderInspectorCard(
        {
          where: pInfo.where || (isEn ? 'Module Guide' : '当前模块导览'),
          label: pInfo.title || document.title,
          summary: pInfo.summary || T.clickHint,
          steps: pInfo.steps || [],
          example: pInfo.example || ''
        },
        { pageIndex: pageHotspots.length ? -1 : undefined }
      );
      if (pageHotspots.length && detailEl) {
        var quickList = document.createElement('div');
        quickList.className = 'q-insp-sec';
        quickList.style.marginTop = '12px';
        quickList.innerHTML =
          '<h4>' + esc(T.allHotspots) + ' (' + pageHotspots.length + ')</h4>' +
          '<div style="display:flex;flex-wrap:wrap;gap:5px;">' +
          pageHotspots
            .slice(0, 14)
            .map(function (hs) {
              return (
                '<button type="button" class="q-btn q-sm" data-quick-hs="' + esc(hs._uid) + '">' +
                '<span class="q-callout-num" style="width:16px;height:16px;font-size:10px;">' + hs._num + '</span>' +
                esc(hs.short || hs.label) +
                '</button>'
              );
            })
            .join('') +
          '</div>';
        detailEl.appendChild(quickList);
        quickList.querySelectorAll('[data-quick-hs]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            selectHotspot(btn.getAttribute('data-quick-hs'), true);
          });
        });
      }
    } else if (pageHotspots.length) {
      renderInspectorCard(pageHotspots[0], { pageIndex: 0 });
    }
  }
  renderPageIntro();

  /* ── Bind Mirrored Topbar Buttons & Module Header Controls ── */
  document.querySelectorAll('[data-inspect-top]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-inspect-top');
      var info = DATA.topbar && DATA.topbar[key];
      if (!info) return;
      openInspector();
      setInspTab('detail');
      renderInspectorCard(info, {});
    });
  });

  document.querySelectorAll('[data-hotspot]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var hsId = btn.getAttribute('data-hotspot');
      if (hotspotById[hsId]) {
        selectHotspot(hsId, true);
      }
    });
  });

  document.querySelectorAll('[data-stage-jump]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = btn.getAttribute('data-stage-jump');
      var group = btn.closest('.q-seg, .q-booktabs');
      if (group) {
        group.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
      }
      var el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        var firstHs = el.querySelector('[data-hs]');
        if (firstHs) selectHotspot(firstHs.getAttribute('data-hs'), false);
      }
    });
  });

  /* ── Lightbox ── */
  var lbEl = document.getElementById('q-lightbox');
  var lbStage = document.getElementById('q-lightbox-stage');
  var lbTitle = document.getElementById('q-lightbox-title');
  var lbClose = document.getElementById('q-lightbox-close');
  var lbBg = document.getElementById('q-lightbox-close-bg');

  function openLightbox(fig, title) {
    if (!lbEl || !lbStage) return;
    var clone = fig.cloneNode(true);
    var zb = clone.querySelector('.q-annot-zoom');
    if (zb) zb.remove();
    lbStage.innerHTML = '';
    lbStage.appendChild(clone);
    renderAnnotatedFigure(clone, true);
    if (lbTitle) lbTitle.textContent = title;
    lbEl.hidden = false;
  }

  function closeLightbox() {
    if (lbEl) lbEl.hidden = true;
  }
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbBg) lbBg.addEventListener('click', closeLightbox);

  /* ── Cross-Module Search (Topbar SearchBar + Ctrl+K) ── */
  var searchInput = document.getElementById('q-guide-search');
  var searchDrop = document.getElementById('q-search-drop');
  var searchIdx = -1;

  function renderSearch(q) {
    if (!searchDrop) return;
    var term = (q || '').trim().toLowerCase();
    if (!term) {
      searchDrop.hidden = true;
      searchDrop.innerHTML = '';
      return;
    }
    var list = (DATA.search || []).filter(function (it) {
      var hay = (it.t + ' ' + (it.d || '') + ' ' + (it.m || '') + ' ' + (it.k || '')).toLowerCase();
      return term.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
    }).slice(0, 14);

    searchIdx = list.length ? 0 : -1;
    if (!list.length) {
      searchDrop.innerHTML = '<div class="q-search-empty">' + esc(T.noResults) + '</div>';
      searchDrop.hidden = false;
      return;
    }
    searchDrop.innerHTML = list
      .map(function (it, i) {
        return (
          '<a class="q-search-item' + (i === 0 ? ' active' : '') + '" href="' + esc(it.u) + '" data-si="' + i + '">' +
          '<div class="q-search-item-head"><span>' + esc(it.t) + '</span><span class="q-badge">' + esc(it.m) + '</span></div>' +
          (it.d ? '<div class="q-search-item-sub">' + esc(it.d) + '</div>' : '') +
          '</a>'
        );
      })
      .join('');
    searchDrop.hidden = false;
  }

  if (searchInput && searchDrop) {
    searchInput.addEventListener('input', function () {
      renderSearch(searchInput.value);
    });
    searchInput.addEventListener('focus', function () {
      if (searchInput.value.trim()) renderSearch(searchInput.value);
    });
    searchInput.addEventListener('keydown', function (e) {
      var items = searchDrop.querySelectorAll('.q-search-item');
      if (!items.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        searchIdx = (searchIdx + 1) % items.length;
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        searchIdx = (searchIdx - 1 + items.length) % items.length;
      } else if (e.key === 'Enter' && searchIdx >= 0 && items[searchIdx]) {
        e.preventDefault();
        items[searchIdx].click();
        return;
      } else if (e.key === 'Escape') {
        searchDrop.hidden = true;
        searchInput.blur();
        return;
      }
      items.forEach(function (el, i) { el.classList.toggle('active', i === searchIdx); });
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('#q-search-wrap')) searchDrop.hidden = true;
    });
  }

  /* ── FAQ Filter Chips (on FAQ page) ── */
  document.querySelectorAll('[data-faq-cat]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-faq-cat');
      document.querySelectorAll('[data-faq-cat]').forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      document.querySelectorAll('.q-faq-card').forEach(function (card) {
        card.hidden = cat !== 'all' && card.getAttribute('data-cat') !== cat;
      });
    });
  });

  /* ── Keyboard Shortcuts (mirroring Qonlang!) ── */
  window.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (searchInput) { searchInput.focus(); searchInput.select(); }
    } else if ((e.ctrlKey || e.metaKey) && e.key === '\\') {
      e.preventDefault();
      if (toggleInspBtn) toggleInspBtn.click();
    } else if (e.key === 'Escape') {
      closeLightbox();
      if (searchDrop) searchDrop.hidden = true;
    }
  });

  /* ── Handle Deep-Link Hotspot Hash (#hs-...) ── */
  function checkHash() {
    var h = (location.hash || '').slice(1);
    if (h && hotspotById[h]) {
      selectHotspot(h, true);
    }
  }
  window.addEventListener('hashchange', checkHash);
  checkHash();
})();
