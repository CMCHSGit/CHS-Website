/* Connected Healthcare Systems website: journey scroll scene and enquiry form. */

/* Image viewer: click (or press Enter on) a product picture to enlarge it, then zoom and pan to see close-up detail.
   Without JavaScript the pictures simply stay as they are. Written to work on older phones too: no CSS inset, touch events
   where pointer events are missing, and the full-size file is always used (never the small phone copy). */
try { (function () {
  'use strict';
  var all = Array.prototype.filter.call(
    document.querySelectorAll('.fig-row figure img, .prod-photo img, img.fig'),
    function (i) { return !(i.closest ? i.closest('a, button') : false); }
  );
  if (!all.length) return;
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var box, stage, view, pic, cap, count, btnIn, btnOut, btnClose, btnPrev, btnNext;
  var cur = 0, opener = null, crops = {};
  var s = 1, tx = 0, ty = 0, fit = 1, maxS = 4, W = 0, H = 0, dw = 0, dh = 0;
  var ptrs = {}, pinch = null, drag = null, lastTap = null, hintTimer = 0;

  // The full-size file named in src, not the 480 px phone copy the browser may have picked from srcset.
  var srcOf = function (img) { return img.src || img.currentSrc; };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var up_ = function (el, sel) { while (el && el.nodeType === 1) { if (el.matches ? el.matches(sel) : el.msMatchesSelector(sel)) return el; el = el.parentNode; } return null; };

  // Studio pictures have wide white margins. Find where the equipment is, so the viewer can crop the empty margin away.
  var contentBox = function (im) {
    var nw = im.naturalWidth, nh = im.naturalHeight, full = { x: 0, y: 0, w: nw, h: nh };
    try {
      var k = Math.min(1, 320 / Math.max(nw, nh));
      var cw = Math.max(1, Math.round(nw * k)), ch = Math.max(1, Math.round(nh * k));
      var cv = document.createElement('canvas');
      cv.width = cw; cv.height = ch;
      var cx = cv.getContext('2d');
      cx.drawImage(im, 0, 0, cw, ch);
      var d = cx.getImageData(0, 0, cw, ch).data;
      var x0 = cw, y0 = ch, x1 = -1, y1 = -1, x, y, i;
      for (y = 0; y < ch; y++) {
        for (x = 0; x < cw; x++) {
          i = (y * cw + x) * 4;
          if (d[i + 3] > 24 && (d[i] < 246 || d[i + 1] < 246 || d[i + 2] < 246)) {
            if (x < x0) x0 = x; if (x > x1) x1 = x;
            if (y < y0) y0 = y; if (y > y1) y1 = y;
          }
        }
      }
      if (x1 < 0) return full;
      var pad = Math.round(Math.max(cw, ch) * 0.02);
      x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad);
      x1 = Math.min(cw - 1, x1 + pad); y1 = Math.min(ch - 1, y1 + pad);
      var r = { x: Math.floor(x0 / k), y: Math.floor(y0 / k), w: Math.min(nw, Math.ceil((x1 - x0 + 1) / k)), h: Math.min(nh, Math.ceil((y1 - y0 + 1) / k)) };
      if (r.x + r.w > nw) r.w = nw - r.x;
      if (r.y + r.h > nh) r.h = nh - r.y;
      return (r.w > nw * 0.99 && r.h > nh * 0.99) ? full : r;
    } catch (e) { return full; }
  };

  var build = function () {
    box = document.createElement('div');
    box.className = 'lb';
    box.hidden = true;
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Enlarged picture');
    box.innerHTML =
      '<div class="lb-stage"><div class="lb-view"><img class="lb-img" alt="" draggable="false"></div></div>' +
      '<div class="lb-top"><p class="lb-count" aria-live="polite"></p>' +
      '<div class="lb-tools">' +
      '<button type="button" class="lb-btn" data-a="out" aria-label="Zoom out">&minus;</button>' +
      '<button type="button" class="lb-btn" data-a="in" aria-label="Zoom in">+</button>' +
      '<button type="button" class="lb-btn lb-wide" data-a="fit" aria-label="Fit picture to screen">Fit</button>' +
      '<button type="button" class="lb-btn lb-wide" data-a="close" aria-label="Close enlarged picture">Close</button>' +
      '</div></div>' +
      '<button type="button" class="lb-nav lb-prev" data-a="prev" aria-label="Previous picture">&lsaquo;</button>' +
      '<button type="button" class="lb-nav lb-next" data-a="next" aria-label="Next picture">&rsaquo;</button>' +
      '<div class="lb-foot"><p class="lb-cap"></p><p class="lb-hint">Scroll or pinch to zoom, drag to move</p></div>';
    document.body.appendChild(box);
    stage = box.querySelector('.lb-stage');
    view = box.querySelector('.lb-view');
    pic = box.querySelector('.lb-img');
    cap = box.querySelector('.lb-cap');
    count = box.querySelector('.lb-count');
    btnIn = box.querySelector('[data-a="in"]');
    btnOut = box.querySelector('[data-a="out"]');
    btnClose = box.querySelector('[data-a="close"]');
    btnPrev = box.querySelector('[data-a="prev"]');
    btnNext = box.querySelector('[data-a="next"]');
    if (all.length < 2) { btnPrev.hidden = true; btnNext.hidden = true; }

    box.addEventListener('click', function (e) {
      var b = up_(e.target, '[data-a]');
      if (!b) return;
      var a = b.getAttribute('data-a');
      if (a === 'in') zoomBy(1.6, true);
      else if (a === 'out') zoomBy(1 / 1.6, true);
      else if (a === 'fit') setView(1, 0, 0, true);
      else if (a === 'close') close();
      else if (a === 'prev') show(cur - 1);
      else if (a === 'next') show(cur + 1);
    });
    stage.addEventListener('wheel', function (e) {
      e.preventDefault();
      var k = e.ctrlKey ? 0.01 : 0.0018; // a trackpad pinch arrives as ctrl + wheel
      var dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      zoomAt(s * Math.exp(-dy * k), e.clientX, e.clientY, false);
    }, { passive: false });
    if (window.PointerEvent) {
      stage.addEventListener('pointerdown', down);
      stage.addEventListener('pointermove', move);
      stage.addEventListener('pointerup', up);
      stage.addEventListener('pointercancel', up);
    } else {
      // Older phones without pointer events: the same handlers, fed from touch events.
      var feed = function (fn, type) {
        return function (e) {
          e.preventDefault();
          for (var i = 0; i < e.changedTouches.length; i++) {
            var t = e.changedTouches[i];
            fn({ pointerId: t.identifier, clientX: t.clientX, clientY: t.clientY, target: e.target, type: type || e.type });
          }
        };
      };
      stage.addEventListener('touchstart', feed(down, 'pointerdown'), { passive: false });
      stage.addEventListener('touchmove', feed(move, 'pointermove'), { passive: false });
      stage.addEventListener('touchend', feed(up, 'pointerup'), { passive: false });
      stage.addEventListener('touchcancel', feed(up, 'pointercancel'), { passive: false });
    }
    pic.addEventListener('load', function () { ready(true); });
    var resized = function () { if (!box.hidden) { sizeBox(); layout(false); } };
    window.addEventListener('resize', resized);
    window.addEventListener('orientationchange', function () { setTimeout(resized, 250); });
    document.addEventListener('keydown', key);
  };

  // A fixed layer can be taller than the visible screen on phones whose address bar slides away: size it to what is visible.
  var sizeBox = function () {
    var h = window.innerHeight || document.documentElement.clientHeight;
    box.style.height = h + 'px';
  };

  var apply = function (animate) {
    view.style.transition = animate && !reduce ? 'transform .18s ease' : 'none';
    var t = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) scale(' + s.toFixed(4) + ')';
    view.style.webkitTransform = t;
    view.style.transform = t;
    box.className = box.className.replace(/\s*\bis-zoomed\b/, '') + (s > 1.01 ? ' is-zoomed' : '');
    btnIn.disabled = s >= maxS - 0.01;
    btnOut.disabled = s <= 1.01;
  };
  // Keep the picture covering the screen once it is larger than it; centre it while smaller.
  var bound = function () {
    var lx = Math.max(0, (dw * s - W) / 2), ly = Math.max(0, (dh * s - H) / 2);
    tx = clamp(tx, -lx, lx);
    ty = clamp(ty, -ly, ly);
  };
  var setView = function (ns, nx, ny, animate) {
    s = clamp(ns, 1, maxS);
    tx = nx; ty = ny;
    bound();
    apply(animate);
  };
  // Zoom so the point under (cx, cy) stays where it is.
  var zoomAt = function (ns, cx, cy, animate) {
    ns = clamp(ns, 1, maxS);
    var r = stage.getBoundingClientRect();
    var px = cx - (r.left + r.width / 2), py = cy - (r.top + r.height / 2);
    var f = ns / s;
    setView(ns, px - (px - tx) * f, py - (py - ty) * f, animate);
  };
  var zoomBy = function (f, animate) {
    var r = stage.getBoundingClientRect();
    zoomAt(s * f, r.left + r.width / 2, r.top + r.height / 2, animate);
  };
  var layout = function (fresh) {
    W = stage.clientWidth; H = stage.clientHeight;
    var nw = pic.naturalWidth || 1, nh = pic.naturalHeight || 1;
    var cb = crops[pic.src] || { x: 0, y: 0, w: nw, h: nh };
    // Leave room for the buttons above and the caption below, so nothing sits on top of the picture.
    var availW = W * 0.96, availH = Math.max(H * 0.5, H - 150);
    fit = Math.min(availW / cb.w, availH / cb.h, 2);
    dw = cb.w * fit; dh = cb.h * fit;
    view.style.width = dw + 'px';
    view.style.height = dh + 'px';
    pic.style.width = (nw * fit) + 'px';
    pic.style.height = (nh * fit) + 'px';
    pic.style.left = (-cb.x * fit) + 'px';
    pic.style.top = (-cb.y * fit) + 'px';
    // Up to twice the picture's own pixel size, and never less than 2.5 times the fitted view.
    maxS = clamp(2 / fit, 2.5, 6);
    if (fresh) { s = 1; tx = 0; ty = 0; }
    s = clamp(s, 1, maxS);
    bound();
    apply(false);
  };
  var ready = function (fresh) {
    if (!crops[pic.src]) crops[pic.src] = contentBox(pic);
    layout(fresh);
    view.style.opacity = '1';
  };

  var show = function (n) {
    cur = (n + all.length) % all.length;
    var img = all[cur];
    view.style.opacity = '0';
    pic.alt = img.alt || '';
    var url = srcOf(img);
    if (pic.src !== url) pic.src = url;
    var fig = up_(img, 'figure');
    var fc = fig && fig.querySelector('figcaption');
    cap.textContent = fc ? fc.textContent : (img.alt || '');
    count.textContent = all.length > 1 ? (cur + 1) + ' of ' + all.length : '';
    box.setAttribute('aria-label', 'Enlarged picture: ' + (img.alt || 'product'));
    if (pic.complete && pic.naturalWidth) ready(true);
    [cur - 1, cur + 1].forEach(function (k) { new Image().src = srcOf(all[(k + all.length) % all.length]); });
  };

  var open = function (n, from) {
    if (!box) build();
    opener = from || null;
    document.documentElement.classList.add('lb-open');
    box.hidden = false;
    sizeBox();
    box.className = box.className.replace(/\s*\bhint-off\b/, '');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(function () { box.className += ' hint-off'; }, 3500);
    show(n);
    btnClose.focus();
  };
  var close = function () {
    box.hidden = true;
    document.documentElement.classList.remove('lb-open');
    ptrs = {}; pinch = null; drag = null;
    if (opener && document.contains(opener)) opener.focus();
  };

  /* Mouse, touch and pen: drag to move, pinch to zoom, double-tap to zoom in or back out. */
  var dist = function () {
    var k = Object.keys(ptrs);
    return Math.sqrt(Math.pow(ptrs[k[0]].x - ptrs[k[1]].x, 2) + Math.pow(ptrs[k[0]].y - ptrs[k[1]].y, 2));
  };
  var mid = function () {
    var k = Object.keys(ptrs);
    return { x: (ptrs[k[0]].x + ptrs[k[1]].x) / 2, y: (ptrs[k[0]].y + ptrs[k[1]].y) / 2 };
  };
  var down = function (e) {
    if (up_(e.target, 'button')) return;
    if (stage.setPointerCapture && e.type === 'pointerdown' && e.pointerType !== undefined) { try { stage.setPointerCapture(e.pointerId); } catch (err) { /* not needed */ } }
    ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
    var n = Object.keys(ptrs).length;
    if (n === 2) { pinch = { d: dist() || 1, s: s }; drag = null; }
    else if (n === 1) { drag = { x: e.clientX, y: e.clientY, tx: tx, ty: ty, moved: false, onPic: e.target === pic || e.target === view }; }
    if (box.className.indexOf('is-dragging') < 0) box.className += ' is-dragging';
  };
  var move = function (e) {
    if (!ptrs[e.pointerId]) return;
    ptrs[e.pointerId].x = e.clientX; ptrs[e.pointerId].y = e.clientY;
    if (pinch && Object.keys(ptrs).length === 2) {
      var m = mid();
      zoomAt(pinch.s * dist() / pinch.d, m.x, m.y, false);
    } else if (drag) {
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 6) drag.moved = true;
      if (drag.moved) { tx = drag.tx + dx; ty = drag.ty + dy; bound(); apply(false); }
    }
  };
  var up = function (e) {
    if (!ptrs[e.pointerId]) return;
    delete ptrs[e.pointerId];
    var left = Object.keys(ptrs).length;
    if (left === 0) box.className = box.className.replace(/\s*\bis-dragging\b/, '');
    if (pinch && left < 2) {
      pinch = null;
      // The finger left over carries on as a drag from where it is.
      var k = Object.keys(ptrs)[0];
      drag = k ? { x: ptrs[k].x, y: ptrs[k].y, tx: tx, ty: ty, moved: true, onPic: true } : null;
      return;
    }
    if (drag && !drag.moved && e.type === 'pointerup') {
      var now = Date.now();
      // A tap on the dark area closes the viewer; the picture and its crop count as the picture.
      if (!drag.onPic) { drag = null; close(); return; }
      if (lastTap && now - lastTap.t < 350 && Math.abs(e.clientX - lastTap.x) < 30 && Math.abs(e.clientY - lastTap.y) < 30) {
        lastTap = null;
        if (s > 1.05) setView(1, 0, 0, true); else zoomAt(clamp(1.4 / fit, 2.5, maxS), e.clientX, e.clientY, true);
      } else {
        lastTap = { t: now, x: e.clientX, y: e.clientY };
      }
    }
    drag = null;
  };

  var key = function (e) {
    if (!box || box.hidden) return;
    var k = e.key;
    if (k === 'Escape') { e.preventDefault(); close(); }
    else if (k === '+' || k === '=') { e.preventDefault(); zoomBy(1.6, true); }
    else if (k === '-' || k === '_') { e.preventDefault(); zoomBy(1 / 1.6, true); }
    else if (k === '0') { e.preventDefault(); setView(1, 0, 0, true); }
    else if (k === 'ArrowLeft' || k === 'ArrowRight' || k === 'ArrowUp' || k === 'ArrowDown') {
      e.preventDefault();
      if (s > 1.01) {
        var step = 80;
        setView(s, tx + (k === 'ArrowLeft' ? step : k === 'ArrowRight' ? -step : 0), ty + (k === 'ArrowUp' ? step : k === 'ArrowDown' ? -step : 0), true);
      } else if (k === 'ArrowLeft') show(cur - 1);
      else if (k === 'ArrowRight') show(cur + 1);
    } else if (k === 'Tab') {
      // Keep keyboard focus inside the viewer.
      var f = Array.prototype.filter.call(box.querySelectorAll('button'), function (b) { return !b.hidden && !b.disabled; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (!box.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    }
  };

  all.forEach(function (img, n) {
    img.parentNode.classList.add('zm');
    img.setAttribute('role', 'button');
    img.setAttribute('tabindex', '0');
    img.setAttribute('aria-label', 'Enlarge picture' + (img.alt ? ': ' + img.alt : ''));
    img.addEventListener('click', function () { open(n, img); });
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(n, img); }
    });
  });
})(); } catch (e) { /* the pictures just stay as they are */ }

(function () {
  'use strict';

  /* ---------- Patient journey scroll scene ---------- */
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var hasIO = 'IntersectionObserver' in window;
  var section = document.getElementById('journey');
  var stage = document.getElementById('stage');
  if (section && stage) {
    var raf = 0;
    var steps = stage.querySelectorAll('.stp');
    var clamp = function (v) { return Math.min(1, Math.max(0, v)); };
    var ramp = function (p, a, b) { return clamp((p - a) / (b - a)); };

    var sync = function () {
      raf = 0;
      var r = section.getBoundingClientRect();
      var top = parseFloat(getComputedStyle(stage).top) || 0;
      var travel = section.offsetHeight - stage.offsetHeight;
      var p = travel > 0 ? clamp((top - r.top) / travel) : 0;
      var x12 = ramp(p, 0.34, 0.40);
      var x23 = ramp(p, 0.68, 0.74);
      var vars = {
        '--p': p,
        '--sa': ramp(p, 0, 0.34),
        '--sb': ramp(p, 0.40, 0.68),
        '--sc': ramp(p, 0.74, 1),
        '--x12': x12,
        '--x23': x23,
        '--o1': 1 - x12,
        '--o2': x12 - x23,
        '--o3': x23
      };
      for (var k in vars) stage.style.setProperty(k, vars[k].toFixed(4));

      // Keep screen readers on the visible stage only.
      var panels = stage.querySelectorAll('.panel');
      var active = x23 > 0.5 ? 2 : (x12 > 0.5 ? 1 : 0);
      for (var i = 0; i < panels.length; i++) {
        panels[i].setAttribute('aria-hidden', i === active ? 'false' : 'true');
      }
      for (var j = 0; j < steps.length; j++) {
        if (j === active) steps[j].setAttribute('aria-current', 'step'); else steps[j].removeAttribute('aria-current');
      }
    };
    var queue = function () { if (!raf) raf = requestAnimationFrame(sync); };

    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    // If the visitor stops scrolling while two stages are blended into one picture, settle on the nearer stage.
    var snapTimer = 0;
    var settle = function () {
      var top = parseFloat(getComputedStyle(stage).top) || 0;
      var travel = section.offsetHeight - stage.offsetHeight;
      if (travel <= 0) return;
      var p = (top - section.getBoundingClientRect().top) / travel;
      var zones = [[0.34, 0.40], [0.68, 0.74]];
      for (var z = 0; z < zones.length; z++) {
        var a = zones[z][0], b = zones[z][1];
        if (p > a + 0.003 && p < b - 0.003) {
          var to = p - a < b - p ? a : b;
          window.scrollTo({ top: window.pageYOffset + (to - p) * travel, behavior: 'smooth' });
          return;
        }
      }
    };
    if (!reduceMotion) {
      window.addEventListener('scroll', function () { clearTimeout(snapTimer); snapTimer = setTimeout(settle, 220); }, { passive: true });
    }
    // The stage buttons jump to the point where that stage is fully shown.
    var stops = [0.32, 0.66, 0.98];
    Array.prototype.forEach.call(steps, function (btn, n) {
      btn.addEventListener('click', function () {
        var top = parseFloat(getComputedStyle(stage).top) || 0;
        var travel = section.offsetHeight - stage.offsetHeight;
        var y = window.pageYOffset + section.getBoundingClientRect().top - top + travel * stops[n];
        window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    });
    queue();
    setTimeout(queue, 250);
  }


  /* ---------- Vocera systems diagram ---------- */
  var vd = document.getElementById('vd');
  if (vd && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    var replay = vd.querySelector('.vd-replay');
    var playVd = function () {
      vd.classList.remove('is-playing');
      void vd.offsetWidth; // restart the CSS animations
      vd.classList.add('is-playing');
    };
    window.addEventListener('beforeprint', function () { vd.classList.remove('vd-anim', 'is-playing'); });
    if ('IntersectionObserver' in window) {
      var near = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { vd.classList.add('vd-anim'); near.disconnect(); }
      }, { rootMargin: '0px 0px 200px 0px' });
      near.observe(vd);
      var seen = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { playVd(); seen.disconnect(); }
      }, { threshold: 0.4 });
      seen.observe(vd);
    } else {
      vd.classList.add('vd-anim');
      playVd();
    }
    if (replay) { replay.hidden = false; replay.addEventListener('click', playVd); }
  }

  /* ---------- Header: menu button, Solutions menu, shrink on scroll, hide on scroll down (phones) ---------- */
  var header = document.querySelector('.site-header');
  var nav = document.getElementById('site-nav');
  var menuBtn = document.querySelector('.menu-btn');
  var phone = window.matchMedia ? window.matchMedia('(max-width: 900px)') : { matches: false };
  var setMenu = function (open) {
    if (!nav || !menuBtn) return;
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open && header) header.classList.remove('is-away');
  };
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  }
  var navItems = document.querySelectorAll('.nav-item');
  var setItem = function (item, open) {
    var t = item.querySelector('.sub-toggle');
    item.classList.toggle('is-open', open);
    if (t) {
      t.setAttribute('aria-expanded', open ? 'true' : 'false');
      t.setAttribute('aria-label', (open ? 'Hide ' : 'Show ') + t.getAttribute('data-name') + ' menu');
    }
  };
  Array.prototype.forEach.call(navItems, function (item) {
    var t = item.querySelector('.sub-toggle');
    if (!t) return;
    t.addEventListener('click', function () { setItem(item, !item.classList.contains('is-open')); });
    item.addEventListener('focusout', function (e) {
      if (e.relatedTarget && !item.contains(e.relatedTarget)) setItem(item, false);
    });
  });
  document.addEventListener('click', function (e) {
    Array.prototype.forEach.call(navItems, function (item) { if (!item.contains(e.target)) setItem(item, false); });
    if (nav && menuBtn && phone.matches && !nav.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var closedItem = false;
    Array.prototype.forEach.call(navItems, function (item) {
      if (item.classList.contains('is-open')) {
        closedItem = true;
        var hadFocus = item.contains(document.activeElement);
        setItem(item, false);
        var t = item.querySelector('.sub-toggle');
        if (t && hadFocus) t.focus();
      }
    });
    if (!closedItem && nav && nav.classList.contains('is-open')) { setMenu(false); if (menuBtn) menuBtn.focus(); }
  });
  if (phone.addEventListener) phone.addEventListener('change', function () { if (!phone.matches) setMenu(false); });

  if (header) {
    var lastY = window.pageYOffset, hdrRaf = 0;
    // Pinned scenes and in-page menus need the header to stay put, so it only hides on pages without them.
    var canHide = !document.getElementById('journey') && !document.getElementById('reel') && !document.querySelector('.subnav:not(.pdp)');
    var hdrTick = function () {
      hdrRaf = 0;
      var y = window.pageYOffset;
      var root = document.documentElement;
      if (y > 80) root.classList.add('hdr-small'); else if (y < 24) root.classList.remove('hdr-small');
      if (canHide && phone.matches && !reduceMotion) {
        var menuOpen = nav && nav.classList.contains('is-open');
        if (y > lastY + 6 && y > 140 && !menuOpen) header.classList.add('is-away');
        else if (y < lastY - 6 || y < 140) header.classList.remove('is-away');
      }
      if (Math.abs(y - lastY) > 6) lastY = y;
    };
    window.addEventListener('scroll', function () { if (!hdrRaf) hdrRaf = requestAnimationFrame(hdrTick); }, { passive: true });
    header.addEventListener('focusin', function () { header.classList.remove('is-away'); });
    hdrTick();
  }

  /* ---------- In-page menus: highlight the section being read ---------- */
  var subLinks = document.querySelectorAll('.subnav a[href^="#"]');
  if (subLinks.length) {
    var spyRaf = 0;
    var spy = function () {
      spyRaf = 0;
      // the section being read is the lowest one that has reached the menu, or the top third of the screen
      var line = Math.max((parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0) + 8, window.innerHeight * 0.3);
      var current = null, best = -Infinity;
      Array.prototype.forEach.call(subLinks, function (a) {
        var el = document.getElementById(a.getAttribute('href').slice(1));
        var top = el ? el.getBoundingClientRect().top : Infinity;
        // headings side by side count as one row: the first wins, unless the address names another
        if (top <= line && (top > best + 60 || (top > best - 60 && location.hash === a.hash))) { best = top; current = a; }
      });
      Array.prototype.forEach.call(subLinks, function (a) {
        if (a === current || !a.classList.contains('is-current')) return;
        a.classList.remove('is-current'); a.removeAttribute('aria-current');
      });
      if (!current || current.classList.contains('is-current')) return;
      current.classList.add('is-current');
      current.setAttribute('aria-current', 'true');
      var bar = current.parentNode;
      if (bar.scrollWidth > bar.clientWidth) bar.scrollLeft = current.offsetLeft - 24;
    };
    window.addEventListener('scroll', function () { if (!spyRaf) spyRaf = requestAnimationFrame(spy); }, { passive: true });
    window.addEventListener('load', spy);
  }

  /* A sticky in-page menu can wrap to two or three rows on a phone, so jumps are offset by its real height */
  var stuck = document.querySelector('.subnav');
  if (stuck) {
    var offsetJumps = function () {
      var sticks = getComputedStyle(stuck).position === 'sticky';
      document.documentElement.style.scrollPaddingTop = sticks ? 'calc(var(--hdr-total) + ' + stuck.offsetHeight + 'px)' : '';
    };
    offsetJumps();
    window.addEventListener('resize', offsetJumps, { passive: true });
    window.addEventListener('load', function () {
      offsetJumps();
      // the browser may already have jumped using the stylesheet's offset, leaving the heading under the menu
      var target = location.hash && document.getElementById(location.hash.slice(1));
      if (target && target.getBoundingClientRect().top < stuck.getBoundingClientRect().bottom - 2) target.scrollIntoView({ behavior: 'instant' });
    });
  }

  /* ---------- Scroll progress bar ---------- */
  var bar = document.querySelector('.scroll-progress');
  if (bar && !reduceMotion) {
    var barRaf = 0;
    var drawBar = function () {
      barRaf = 0;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.pageYOffset / max) : 0).toFixed(4) + ')';
    };
    window.addEventListener('scroll', function () { if (!barRaf) barRaf = requestAnimationFrame(drawBar); }, { passive: true });
    drawBar();
  } else if (bar) {
    bar.hidden = true;
  }

  /* ---------- Reveal on scroll ---------- */
  if (hasIO && !reduceMotion) {
    var targets = document.querySelectorAll(
      '.sec-head, .tile, .card, .mini, .photo-trio img, .split > *, .prod-hero > *, .three-up > *, .cta-band .wrap, .vid-band .wrap, .feat-list li, .flow3 li, .iso-grid > *, .stat-card, .numlist li, .stats .wrap > *, img.photo, details.faq'
    );
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        revealer.unobserve(el);
        el.classList.add('in');
        var done = function (ev) {
          if (ev.target !== el || ev.propertyName !== 'transform') return;
          el.classList.remove('rv', 'in');
          el.style.removeProperty('--d');
          el.removeEventListener('transitionend', done);
        };
        el.addEventListener('transitionend', done);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    var counts = new Map();
    Array.prototype.forEach.call(targets, function (el) {
      if (el.closest('.hero-car, .reel, #journey, .site-header, .vd, .site-footer')) return;
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) return; // already on screen at load
      var n = counts.get(el.parentNode) || 0;
      counts.set(el.parentNode, n + 1);
      // In a grid, stagger across each row (left to right); elsewhere stagger the first few siblings
      var cols = 0, pcs = getComputedStyle(el.parentNode);
      if (pcs.display === 'grid') cols = pcs.gridTemplateColumns.split(' ').length;
      el.style.setProperty('--d', (cols > 1 ? (n % cols) * 120 : Math.min(n, 5) * 80) + 'ms');
      el.classList.add('rv');
      revealer.observe(el);
    });
  }

  /* ---------- Key figures count up once when they scroll into view (plain numbers only; years and "24/7" stay as written) ---------- */
  if (hasIO && !reduceMotion) {
    var counters = [];
    Array.prototype.forEach.call(document.querySelectorAll('.stats b, .stat-card .n'), function (el) {
      var m = /^(\d[\d,]*)([+%]?)$/.exec(el.textContent.trim());
      if (!m || el.children.length) return;
      var end = parseInt(m[1].replace(/,/g, ''), 10);
      if (!end || (end >= 1900 && end <= 2100)) return;
      var comma = m[1].indexOf(',') > -1, suffix = m[2], final = el.textContent;
      var fmt = function (v) { v = Math.round(v); return (comma ? v.toLocaleString('en-NZ') : String(v)) + suffix; };
      var counter = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return;
        counter.disconnect();
        var t0 = null;
        var tick = function (t) {
          if (t0 === null) t0 = t;
          var p = Math.min(1, (t - t0) / 1200);
          el.textContent = p < 1 ? fmt(end * (1 - Math.pow(1 - p, 3))) : final;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }, { threshold: 0 });
      counter.observe(el);
      counters.push({ el: el, final: final });
    });
    // A printed page should never show a half-finished count
    window.addEventListener('beforeprint', function () {
      counters.forEach(function (c) { c.el.textContent = c.final; });
    });
  }

  /* ---------- Printing shows the whole page ---------- */
  window.addEventListener('beforeprint', function () {
    Array.prototype.forEach.call(document.querySelectorAll('img[loading="lazy"]'), function (img) { img.loading = 'eager'; });
    Array.prototype.forEach.call(document.querySelectorAll('details.faq'), function (d) { d.open = true; });
  });

  /* ---------- Images fade in once loaded (lazy images that scroll-reveal does not already handle) ---------- */
  if (!reduceMotion) {
    Array.prototype.forEach.call(document.querySelectorAll('img[loading="lazy"]'), function (img) {
      // Posters and revealed images already manage their own opacity.
      if (img.complete || img.classList.contains('rv') || img.closest('.reel-poster, .vid-frame')) return;
      img.classList.add('img-fade');
      var done = function () { img.classList.add('img-done'); };
      img.addEventListener('load', done);
      img.addEventListener('error', done);
    });
  }

  /* ---------- YouTube players: product video bands and the home reel ---------- */
  var ytQueue = [], ytState = 0; // 0 not requested, 1 loading, 2 ready
  /* The YouTube player is a third-party script that sets cookies, so it loads only after a visitor presses play. The privacy statement
     says so: keep the two in step. */
  var userActive = false, userWaiting = [];
  var inputTypes = ['pointerdown', 'pointermove', 'wheel', 'touchstart', 'keydown'];
  var wake = function () {
    userActive = true;
    inputTypes.forEach(function (type) { window.removeEventListener(type, wake); });
    userWaiting.splice(0).forEach(function (fn) { fn(); });
  };
  inputTypes.forEach(function (type) { window.addEventListener(type, wake, { passive: true }); });
  var onFirstInput = function (fn) { if (userActive) fn(); else userWaiting.push(fn); };
  var withYT = function (cb) {
    if (ytState === 2) { cb(); return; }
    ytQueue.push(cb);
    if (ytState === 1) return;
    ytState = 1;
    onFirstInput(loadYT);
  };
  var loadYT = function () {
    var prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () {
      if (typeof prev === 'function') prev();
      ytState = 2;
      ytQueue.splice(0).forEach(function (f) { f(); });
    };
    var s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.async = true;
    document.head.appendChild(s);
  };
  var makePlayer = function (host, id, title, onState, start) {
    start = parseInt(start, 10) || 0;
    var vars = { autoplay: 0, controls: 0, mute: 1, playsinline: 1, rel: 0, modestbranding: 1, iv_load_policy: 3, cc_load_policy: 0, fs: 0, disablekb: 1 };
    if (start) vars.start = start; // a clip that starts part-way in is looped by hand, so it returns to the start point
    else { vars.loop = 1; vars.playlist = id; }
    return new YT.Player(host, {
      videoId: id,
      host: 'https://www.youtube-nocookie.com',
      playerVars: vars,
      events: { onStateChange: onState }
    });
  };
  var wireControls = function (box, getPlayer, onManualPause) {
    var pauseBtn = box.querySelector('[data-act="pause"]');
    var soundBtn = box.querySelector('[data-act="sound"]');
    if (pauseBtn) pauseBtn.addEventListener('click', function () {
      var p = getPlayer(); if (!p || !p.getPlayerState) return;
      var playing = p.getPlayerState() === 1;
      onManualPause(playing);
      if (playing) p.pauseVideo(); else p.playVideo();
      pauseBtn.textContent = playing ? 'Play' : 'Pause';
      pauseBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    });
    if (soundBtn) soundBtn.addEventListener('click', function () {
      var p = getPlayer(); if (!p || !p.isMuted) return;
      var muted = p.isMuted();
      if (muted) p.unMute(); else p.mute();
      soundBtn.textContent = muted ? 'Turn sound off' : 'Turn sound on';
      soundBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
    });
  };

  // Single video bands on product pages
  var bands = document.querySelectorAll('.vid');
  if (bands.length && hasIO) {
    Array.prototype.forEach.call(bands, function (box) {
      var frame = box.querySelector('.vid-frame');
      var host = box.querySelector('.vid-host');
      var overlay = box.querySelector('.vid-load');
      var ctl = box.querySelector('.vid-ctl');
      var player = null, ready = false, wantPlay = false, manualPause = false, visible = false;
      var apply = function () {
        if (!ready) return;
        if (wantPlay && visible && !manualPause) player.playVideo(); else if (!visible) player.pauseVideo();
      };
      var create = function () {
        if (player) return;
        withYT(function () {
          var startAt = parseInt(box.getAttribute('data-start'), 10) || 0;
          player = makePlayer(host, box.getAttribute('data-yt'), box.getAttribute('data-title'), function (e) {
            if (e.data === 1) { frame.classList.add('is-playing'); if (ctl) ctl.hidden = false; }
            if (e.data === 0 && startAt) { player.seekTo(startAt); player.playVideo(); }
          }, startAt);
          player.addEventListener('onReady', function () { ready = true; apply(); });
        });
      };
      wireControls(box, function () { return player; }, function (p) { manualPause = p; });
      overlay.addEventListener('click', function () {
        wantPlay = true; manualPause = false; visible = true;
        if (!player) create(); else apply();
        if (ready) player.playVideo();
      });
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; apply(); }, { threshold: 0.5 }).observe(box);
    });
  }

  // Home reel: one video that changes as you scroll through the product areas
  var reel = document.getElementById('reel');
  if (reel) {
    if (!hasIO || reduceMotion) {
      reel.hidden = true;
    } else {
      var track = reel.querySelector('.reel-track');
      var reelStage = reel.querySelector('.reel-stage');
      var items = reel.querySelectorAll('.reel-item');
      var frameEl = reel.querySelector('.vid-frame');
      var fill = reel.querySelector('.reel-bar span');
      var rp = null, rReady = false, current = -1, inView = false, rManual = false, rRaf = 0;
      var posters = reel.querySelectorAll('.reel-poster img');
      var idOf = function (i) { return items[i].getAttribute('data-yt'); };
      var startOf = function (i) { return parseInt(items[i].getAttribute('data-start'), 10) || 0; };
      var reelShow = function (i) {
        if (i === current) return;
        current = i;
        for (var k = 0; k < items.length; k++) {
          items[k].classList.toggle('is-active', k === i);
          if (posters[k]) posters[k].classList.toggle('is-on', k === i);
        }
        if (rReady) { rp.loadVideoById({ videoId: idOf(i), startSeconds: startOf(i) }); frameEl.classList.remove('is-playing'); if (rManual || !inView) rp.pauseVideo(); }
      };
      var rSync = function () {
        rRaf = 0;
        var r = track.getBoundingClientRect();
        var top = parseFloat(getComputedStyle(reelStage).top) || 0;
        var travel = track.offsetHeight - reelStage.offsetHeight;
        var p = travel > 0 ? Math.min(1, Math.max(0, (top - r.top) / travel)) : 0;
        reelShow(Math.min(items.length - 1, Math.floor(p * items.length)));
        if (fill) fill.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      };
      var rQueue = function () { if (!rRaf) rRaf = requestAnimationFrame(rSync); };
      window.addEventListener('scroll', rQueue, { passive: true });
      window.addEventListener('resize', rQueue);
      Array.prototype.forEach.call(items, function (it, i) {
        it.querySelector('.reel-row').addEventListener('click', function () {
          var travel = track.offsetHeight - reelStage.offsetHeight;
          var top = parseFloat(getComputedStyle(reelStage).top) || 0;
          var y = window.pageYOffset + track.getBoundingClientRect().top - top + travel * ((i + 0.5) / items.length);
          window.scrollTo({ top: y, behavior: 'smooth' });
        });
      });
      var rApply = function () {
        if (!rReady) return;
        if (inView && !rManual) rp.playVideo(); else if (!inView) rp.pauseVideo();
      };
      var rCreate = function () {
        if (rp) return;
        withYT(function () {
          rp = makePlayer(reel.querySelector('.vid-host'), idOf(Math.max(0, current)), 'Product video', function (e) {
            if (e.data === 1) {
              frameEl.classList.add('is-playing');
              if (!frameEl.classList.contains('is-started')) {
                var hadFocus = document.activeElement === rPlay;
                frameEl.classList.add('is-started');
                rCtl.hidden = false;
                if (hadFocus) rCtl.querySelector('button').focus();
              }
            }
            if (e.data === 0) { rp.seekTo(startOf(Math.max(0, current))); rp.playVideo(); } // loop
          }, startOf(Math.max(0, current)));
          rp.addEventListener('onReady', function () { rReady = true; rApply(); });
        });
      };
      wireControls(reel, function () { return rp; }, function (p) { rManual = p; });
      var rPlay = reel.querySelector('.vid-load');
      var rCtl = reel.querySelector('.reel-ctl');
      rPlay.addEventListener('click', function () { inView = true; rCreate(); });
      new IntersectionObserver(function (en) { inView = en[0].isIntersecting; rApply(); }, { threshold: 0.35 }).observe(reelStage);
      rSync();
    }
  }

  /* ---------- Home hero carousel ---------- */
  /* Slides stay put until the visitor chooses one. Nothing moves on a timer, so there is no pause control. */
  var car = document.querySelector('.hero-car');
  if (car) {
    var slides = car.querySelectorAll('.slide');
    var dots = car.querySelectorAll('.car-dot');
    var idx = 0;
    var go = function (n) {
      idx = (n + slides.length) % slides.length;
      for (var i = 0; i < slides.length; i++) {
        var on = i === idx;
        slides[i].classList.toggle('is-active', on);
        slides[i].setAttribute('aria-hidden', on ? 'false' : 'true');
        if (dots[i]) { if (on) dots[i].setAttribute('aria-current', 'true'); else dots[i].removeAttribute('aria-current'); }
      }
    };
    for (var d = 0; d < dots.length; d++) (function (n) { dots[n].addEventListener('click', function () { go(n); }); })(d);
    document.getElementById('car-prev').addEventListener('click', function () { go(idx - 1); });
    document.getElementById('car-next').addEventListener('click', function () { go(idx + 1); });
  }

  /* ---------- Site search (the index is a small JSON file built with the pages) ---------- */
  var sform = document.querySelector('.search-form');
  if (sform && window.fetch) {
    var sq = sform.elements['q'];
    var sstatus = document.getElementById('search-status');
    var sresults = document.getElementById('search-results');
    var index = null;
    var base = sform.getAttribute('data-index').replace('search-index.json', '');
    var run = function () {
      var terms = sq.value.toLowerCase().split(/\s+/).filter(Boolean);
      var wasEmpty = !sresults.children.length;
      sresults.innerHTML = '';
      sresults.classList.toggle('anim', wasEmpty);
      if (!terms.length) { sstatus.textContent = ''; return; }
      var hits = [];
      index.forEach(function (e) {
        var title = e.t.toLowerCase(), desc = (e.d || '').toLowerCase(), kw = (e.k || '').toLowerCase();
        var score = 0;
        for (var i = 0; i < terms.length; i++) {
          var t = terms[i], s = 0;
          // Short words must start a word, so "AED" does not match "paediatric".
          if (t.length < 4 && !new RegExp('(^|[^a-z0-9])' + t.replace(/[^a-z0-9]/g, '\\$&')).test(title + ' ' + desc + ' ' + kw)) { score = 0; break; }
          if (title.indexOf(t) > -1) s += title.indexOf(t) === 0 ? 5 : 3;
          if (kw.indexOf(t) > -1) s += 2;
          if (desc.indexOf(t) > -1) s += 1;
          if (!s) { score = 0; break; }   // every word must match somewhere
          score += s;
        }
        if (score) hits.push({ e: e, score: score });
      });
      hits.sort(function (a, b) { return b.score - a.score || a.e.t.localeCompare(b.e.t); });
      sstatus.textContent = hits.length ? hits.length + (hits.length === 1 ? ' result' : ' results') : 'No results. Try a product name, or browse the A to Z list below. If you cannot find what you need, ';
      if (!hits.length) {
        var ask = document.createElement('a');
        ask.href = base + 'contact/?product=' + encodeURIComponent(sq.value);
        ask.textContent = 'ask us about “' + sq.value.trim() + '”';
        sstatus.appendChild(ask);
        sstatus.appendChild(document.createTextNode(' or call 0800 424 797.'));
      }
      hits.slice(0, 20).forEach(function (h) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = base + h.e.u;
        a.textContent = h.e.t;
        var p = document.createElement('p');
        var d = h.e.d || '';
        p.textContent = d.length > 150 ? d.slice(0, 147).replace(/\s+\S*$/, '') + '…' : d;
        li.style.setProperty('--i', Math.min(sresults.children.length, 8));
        li.appendChild(a);
        li.appendChild(p);
        sresults.appendChild(li);
      });
    };
    var load = function () {
      if (index) return Promise.resolve();
      return fetch(sform.getAttribute('data-index')).then(function (r) { return r.json(); }).then(function (j) { index = j; });
    };
    var go = function () {
      load().then(run).catch(function () { sstatus.textContent = 'Search is unavailable at the moment. Browse the A to Z list below.'; });
      if (window.history && history.replaceState) history.replaceState(null, '', sq.value ? '?q=' + encodeURIComponent(sq.value) : window.location.pathname);
    };
    sform.addEventListener('submit', function (e) { e.preventDefault(); go(); });
    sq.addEventListener('input', go);
    var initial = new URLSearchParams(window.location.search).get('q');
    if (initial) { sq.value = initial; go(); }
  }

  /* ---------- Sticky call to action on phones: appears once the first screen has scrolled past ---------- */
  var sticky = document.getElementById('sticky-cta');
  if (sticky && hasIO) {
    var first = document.querySelector(sticky.getAttribute('data-after'));
    if (first) {
      sticky.hidden = false;
      document.body.classList.add('has-sticky');
      new IntersectionObserver(function (en) {
        sticky.classList.toggle('is-on', !en[0].isIntersecting && en[0].boundingClientRect.top < 0);
      }).observe(first);
    }
  }

  /* ---------- Enquiry form ---------- */
  var form = document.getElementById('enquiry');
  if (form) {
    var status = document.getElementById('form-status');
    var message = form.elements['message'];
    var fileInput = document.getElementById('f-files');
    var fileList = document.getElementById('file-list');
    var MAX_FILES = 5, MAX_TOTAL = 10 * 1024 * 1024, MAX_FILE = 5 * 1024 * 1024;
    var ALLOWED = /\.(pdf|docx?|xlsx?|txt|png|jpe?g)$/i;
    var chosen = [];

    var params = new URLSearchParams(window.location.search);
    var product = params.get('product');
    if (product && message && !message.value && params.get('topic') !== 'Service request') {
      message.value = 'I would like to know more about the ' + product + '.\n\n';
    }
    // Pre-select the enquiry type from the page the visitor came from; they can change it.
    var topic = form.elements['topic'];
    if (product && topic && !topic.value && !params.get('topic')) {
      topic.value = /education/i.test(product) ? 'Education booking' : /demonstration|demo\b/i.test(product) ? 'Demonstration' : 'Product enquiry';
    }

    // ?topic=Service request (for example) pre-selects the enquiry type.
    var wantTopic = params.get('topic');
    if (wantTopic && topic && !topic.value) {
      Array.prototype.forEach.call(topic.options, function (o) { if (o.value === wantTopic || o.text === wantTopic) topic.value = o.value || o.text; });
    }

    // A service request asks for the details an engineer needs: product, serial number, hospital and department.
    var deviceBox = document.getElementById('device-fields');
    var messageLabel = document.getElementById('f-message-label');
    var syncService = function () {
      var isService = !!topic && topic.value === 'Service request';
      if (deviceBox) deviceBox.hidden = !isService;
      if (messageLabel) messageLabel.textContent = isService ? 'What happened? Include any message shown on the screen.' : 'How can we help?';
    };
    if (topic) topic.addEventListener('change', syncService);
    if (product && params.get('topic') === 'Service request' && form.elements['device_model'] && !form.elements['device_model'].value) form.elements['device_model'].value = product;
    syncService();

    // Field-level messages: shown beside the field, announced to screen readers, and cleared as soon as the field is corrected.
    var setError = function (field, text) {
      var id = field.id + '-err';
      var msg = document.getElementById(id);
      if (field.dataset.d0 === undefined) field.dataset.d0 = field.getAttribute('aria-describedby') || '';
      if (!text) {
        if (msg) msg.remove();
        field.removeAttribute('aria-invalid');
        if (field.dataset.d0) field.setAttribute('aria-describedby', field.dataset.d0); else field.removeAttribute('aria-describedby');
        return;
      }
      if (!msg) {
        msg = document.createElement('p');
        msg.id = id;
        msg.className = 'field-err';
        field.parentNode.insertBefore(msg, field.nextSibling);
      }
      msg.textContent = text;
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', (field.dataset.d0 + ' ' + id).trim());
    };
    ['name', 'email', 'topic', 'device_model', 'device_site'].forEach(function (n) {
      var el = form.elements[n];
      if (el) ['input', 'change'].forEach(function (ev) { el.addEventListener(ev, function () { if (el.getAttribute('aria-invalid')) setError(el, ''); }); });
    });

    // focus: move keyboard and screen-reader users to the result, but not for the interim "Sending…" message.
    var show = function (text, isError, focus) {
      status.textContent = text;
      status.className = 'form-status' + (isError ? ' error' : '');
      status.hidden = false;
      if (focus) { status.setAttribute('tabindex', '-1'); status.focus(); }
    };
    var mb = function (n) { return (n / 1048576).toFixed(1) + ' MB'; };
    var total = function () { return chosen.reduce(function (t, f) { return t + f.size; }, 0); };

    var drawFiles = function () {
      fileList.innerHTML = '';
      chosen.forEach(function (f, idx) {
        var li = document.createElement('li');
        var label = document.createElement('span');
        label.textContent = f.name + ' (' + mb(f.size) + ')';
        var rm = document.createElement('button');
        rm.type = 'button';
        rm.textContent = 'Remove';
        rm.setAttribute('aria-label', 'Remove ' + f.name);
        rm.addEventListener('click', function () { chosen.splice(idx, 1); drawFiles(); });
        li.appendChild(label);
        li.appendChild(rm);
        fileList.appendChild(li);
      });
    };

    if (fileInput) {
      fileInput.addEventListener('change', function () {
        var problems = [];
        Array.prototype.forEach.call(fileInput.files, function (f) {
          if (!ALLOWED.test(f.name)) { problems.push(f.name + ' is not a supported file type.'); return; }
          if (f.size > MAX_FILE) { problems.push(f.name + ' is over 5 MB. Please send a smaller file.'); return; }
          if (chosen.length >= MAX_FILES) { problems.push('Only ' + MAX_FILES + ' files can be attached.'); return; }
          if (total() + f.size > MAX_TOTAL) { problems.push(f.name + ' would take the attachments over 10 MB.'); return; }
          chosen.push(f);
        });
        fileInput.value = '';
        drawFiles();
        if (problems.length) show(problems.join(' '), true); else status.hidden = true;
      });
    }

    var formOpenedAt = Date.now(); // how long the form was open before it was sent: the hub treats a few seconds as a program, not a person
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.elements['website'] && form.elements['website'].value) return; // spam trap
      var nameEl = form.elements['name'], emailEl = form.elements['email'];
      var firstBad = null;
      if (!nameEl.value.trim()) { setError(nameEl, 'Please enter your name.'); firstBad = firstBad || nameEl; }
      if (!emailEl.value || !emailEl.validity.valid) { setError(emailEl, emailEl.value ? 'That email address does not look right. Please check it.' : 'Please enter your email address, so that we can reply.'); firstBad = firstBad || emailEl; }
      if (topic && !topic.value) { setError(topic, 'Please choose what your enquiry is about, so that it reaches the right person.'); firstBad = firstBad || topic; }
      if (topic && topic.value === 'Service request') {
        [['device_model', 'Please tell us which product and model it is.'], ['device_site', 'Please tell us which hospital or site the device is at.']].forEach(function (p) {
          var el = form.elements[p[0]];
          if (el && !el.value.trim()) { setError(el, p[1]); firstBad = firstBad || el; }
        });
      }
      if (firstBad) {
        show('Your enquiry has not been sent yet. Please read the message under each field that needs fixing.', true);
        firstBad.focus();
        return;
      }
      var endpoint = form.getAttribute('data-endpoint');
      if (!endpoint) {
        // No form service is connected yet, so do not pretend the message was sent.
        show('Sorry, online enquiries are unavailable at the moment. Please call us on 0800 424 797.', true, true);
        return;
      }
      var button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      show('Sending…', false);
      // The enquiry goes to the CMCHS Hub as one JSON body (sent as text/plain so the browser makes no pre-flight request),
      // with each attachment as base64. The hub checks everything again; these limits are only for the visitor's convenience.
      var readFile = function (f) {
        return new Promise(function (resolve, reject) {
          var r = new FileReader();
          r.onload = function () { var s = String(r.result); resolve({ name: f.name, type: f.type || '', data: s.slice(s.indexOf(',') + 1) }); };
          r.onerror = function () { reject(new Error('Could not read ' + f.name)); };
          r.readAsDataURL(f);
        });
      };
      Promise.all(chosen.map(readFile))
        .then(function (files) {
          var body = { page: window.location.pathname, website: form.elements['website'] ? form.elements['website'].value : '', took: Math.round((Date.now() - formOpenedAt) / 1000), files: files };
          if (window.CHS_JOURNEY) body.journey = window.CHS_JOURNEY(); // the pages viewed in this visit, if the tracker is on
          ['name', 'organisation', 'email', 'phone', 'topic', 'message', 'product'].forEach(function (n) { if (form.elements[n]) body[n] = form.elements[n].value; });
          // The service details and the enquiry list go into the message, so the team sees them without any change to the form service.
          var dv = function (n) { return form.elements[n] ? form.elements[n].value.trim() : ''; };
          if (topic && topic.value === 'Service request') {
            var det = [];
            [['Product and model', 'device_model'], ['Serial number', 'device_serial'], ['Hospital or site', 'device_site'], ['Department or ward', 'device_dept'], ['In clinical use', 'device_state']].forEach(function (p) { if (dv(p[1])) det.push(p[0] + ': ' + dv(p[1])); });
            if (det.length) body.message = 'Device details\n' + det.join('\n') + '\n\n' + (body.message || '');
            if (dv('device_model')) body.product = dv('device_model');
          }
          var picked = window.CHS_ENQ_LIST ? window.CHS_ENQ_LIST() : [];
          if (picked.length) {
            body.message = (body.message ? body.message + '\n\n' : '') + 'Products in my enquiry list:\n- ' + picked.join('\n- ');
            if (!body.product) body.product = picked.join('; ');
          }
          if (!body.product && product) body.product = product;
          return fetch(endpoint, { method: 'POST', body: JSON.stringify(body), headers: { 'Content-Type': 'text/plain;charset=utf-8' } });
        })
        .then(function (res) {
          if (!res.ok) throw new Error('Request failed');
          return res.json();
        })
        .then(function (reply) {
          if (!reply || !reply.success) {
            // The hub says why (a file that is too big, a missing field). The form is left as typed.
            show((reply && reply.error) || 'Sorry, that did not send. Please call us on 0800 424 797.', true, true);
            return;
          }
          form.reset();
          syncService();
          if (window.CHS_ENQ_CLEAR) window.CHS_ENQ_CLEAR();
          chosen = [];
          drawFiles();
          if (window.CHS_STAT) window.CHS_STAT('form_sent');
          show('Thank you. We will reply within one working day.', false, true);
        })
        .catch(function () {
          // The form is left as typed, so nothing needs re-entering.
          show('Sorry, that did not send. Please call us on 0800 424 797.', true, true);
        })
        .then(function () { button.disabled = false; });
    });
  }
})();

/* Key features: "Show more" reveals the features beyond the first ten. */
(function () {
  var btn = document.querySelector('.feat-toggle');
  var list = document.getElementById('feat-list');
  if (!btn || !list) return;
  btn.addEventListener('click', function () {
    var open = list.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? btn.getAttribute('data-less') : btn.getAttribute('data-more');
    if (!open) list.scrollIntoView({ block: 'nearest' });
  });
})();

/* Visitor statistics: our own small tracker. It counts page views and a few clicks by sending a short message to our enquiries
   service (the same one the contact form uses); nothing that identifies a visitor is sent. It runs only when the page carries
   <meta name="chs-stats">, only on our own host names, and never for visitors with Do Not Track on or for bots. The privacy
   statement describes it. A random code kept in the browser lets us tell a returning visitor from a new one; it is never sent. */
(function () {
  var meta = document.querySelector('meta[name="chs-stats"]');
  var endpoint = meta && meta.getAttribute('content');
  if (!endpoint) return;
  var HOSTS = ['chsnz.co.nz', 'www.chsnz.co.nz', 'cmchsgit.github.io'];
  var dnt = navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.msDoNotTrack === '1';
  var bot = navigator.webdriver || /bot|crawl|spider|slurp|headless|lighthouse|facebookexternalhit|monitor/i.test(navigator.userAgent || '');
  if (dnt || bot || HOSTS.indexOf(location.hostname) < 0) return;

  function read(store, key) { try { return window[store].getItem(key); } catch (e) { return null; } }
  function write(store, key, value) { try { window[store].setItem(key, value); } catch (e) {} }

  // Staff can leave their own browser out of the counts: open any page of the site with ?chs_ignore=1 once (?chs_ignore=0 turns it back on).
  var ignoreAsked = /[?&]chs_ignore=([01])/.exec(location.search);
  if (ignoreAsked) write('localStorage', 'chs_ignore', ignoreAsked[1]);
  if (read('localStorage', 'chs_ignore') === '1') return;

  var now = new Date();
  var today = now.toLocaleDateString('en-CA');
  var monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7)).toLocaleDateString('en-CA');
  var vid = read('localStorage', 'chs_vid');
  var knownBrowser = !!vid;
  if (!vid) { vid = Math.random().toString(16).slice(2) + Date.now().toString(16); write('localStorage', 'chs_vid', vid); }
  var firstToday = read('localStorage', 'chs_day') !== today;
  if (firstToday) write('localStorage', 'chs_day', today);
  // First view of the week (from Monday) and of the month: adding these up gives unique visitors for the week and the month.
  var firstWeek = read('localStorage', 'chs_week') !== monday;
  if (firstWeek) write('localStorage', 'chs_week', monday);
  var firstMonth = read('localStorage', 'chs_month') !== today.slice(0, 7);
  if (firstMonth) write('localStorage', 'chs_month', today.slice(0, 7));
  var newSession = read('sessionStorage', 'chs_sid') === null;
  if (newSession) write('sessionStorage', 'chs_sid', '1');

  // The pages viewed in this visit, kept for the contact form (so an enquiry shows what the person looked at).
  var journey = [];
  try { journey = JSON.parse(read('sessionStorage', 'chs_journey') || '[]'); } catch (e) { journey = []; }
  if (!Array.isArray(journey)) journey = [];
  var path = location.pathname;
  if (journey[journey.length - 1] !== path) journey.push(path);
  journey = journey.slice(-15);
  write('sessionStorage', 'chs_journey', JSON.stringify(journey));
  window.CHS_JOURNEY = function () { return journey.slice(); };

  function send(hit) {
    hit.t = 'hit';
    hit.h = location.hostname;
    hit.p = path;
    var body = JSON.stringify(hit);
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(endpoint, new Blob([body], { type: 'text/plain;charset=UTF-8' }))) return;
    } catch (e) {}
    try { fetch(endpoint, { method: 'POST', mode: 'no-cors', keepalive: true, body: body, headers: { 'Content-Type': 'text/plain;charset=utf-8' } }); } catch (e) {}
  }

  var w = window.innerWidth || 1200;
  var referrer = '';
  try { referrer = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
  if (referrer === location.hostname) referrer = '';
  // The page's title, without the company name on the end, so the hub's lists can show it instead of the address.
  var pageTitle = (document.title || '').replace(/\s*[|\u2013\u2014-]\s*Connected Healthcare Systems\s*$/i, '').slice(0, 100);
  send({
    k: 'view', ti: pageTitle, d: w < 768 ? 'mobile' : w < 1100 ? 'tablet' : 'desktop', r: newSession ? referrer : '',
    ns: newSession ? 1 : 0, nv: firstToday ? 1 : 0, rv: firstToday && knownBrowser ? 1 : 0,
    nw: firstWeek ? 1 : 0, nm: firstMonth ? 1 : 0
  });

  // Time on the page: the seconds it was actually on screen (not while the tab is hidden), sent when the visitor leaves or hides the page.
  // A page view counts up to 5 minutes, so a tab left open doesn't skew the average. The first report for a page view says so (f: 1).
  var shownAt = document.visibilityState === 'hidden' ? 0 : Date.now();
  var onScreenMs = 0, reportedSec = 0, firstReport = true;
  function reportTime() {
    if (shownAt) { onScreenMs += Date.now() - shownAt; shownAt = 0; }
    var sec = Math.min(Math.round(onScreenMs / 1000), 300 - reportedSec);
    if (sec >= 1) {
      send({ k: 'time', s: sec, f: firstReport ? 1 : 0 });
      reportedSec += sec; firstReport = false; onScreenMs = 0;
    }
  }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') reportTime();
    else if (!shownAt) shownAt = Date.now();
  });
  window.addEventListener('pagehide', reportTime);

  // A click on something we want to count: the form being sent (called by the form), the phone number, the email address, "Ask about".
  window.CHS_STAT = function (name, label) { send({ k: 'event', e: name, l: label || '' }); };
  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (/^tel:/i.test(href)) window.CHS_STAT('phone');
    else if (/^mailto:/i.test(href)) window.CHS_STAT('email');
    else if (/contact(\/|\.html)?\?product=/.test(href)) {
      var name = href.split('product=')[1].split('&')[0];
      try { name = decodeURIComponent(name); } catch (e) {}
      window.CHS_STAT('ask', name);
    }
  }, true);
})();

/* Enquiry list: a visitor comparing several products adds each one, then sends a single enquiry that covers them all.
   The list lives only in this browser (localStorage) and is sent to us only inside an enquiry the visitor submits.
   Without JavaScript the pages work as before, one enquiry per product. */
try { (function () {
  'use strict';
  var KEY = 'chs_enquiry_list', MAX = 12;
  var safeUrl = /^\/[A-Za-z0-9_\-\/.]*$/;
  function load() {
    try {
      var v = JSON.parse(window.localStorage.getItem(KEY) || '[]');
      if (!Array.isArray(v)) return [];
      return v.filter(function (i) { return i && typeof i.n === 'string' && typeof i.u === 'string' && safeUrl.test(i.u); }).slice(0, MAX);
    } catch (e) { return []; }
  }
  function save(list) { try { window.localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} }
  function meta(name) { var m = document.querySelector('meta[name="' + name + '"]'); return m ? m.getAttribute('content') : ''; }
  function make(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }

  var list = load();
  var contactUrl = meta('chs-contact') || '/contact/';
  var thisName = (meta('chs-product') || '').slice(0, 80);
  var thisUrl = window.location.pathname;
  var onContact = !!document.getElementById('enquiry');

  window.CHS_ENQ_LIST = function () { return load().map(function (i) { return i.n; }); };
  window.CHS_ENQ_CLEAR = function () { list = []; save(list); render(); };

  var live = make('p', 'sr');
  live.setAttribute('role', 'status');
  document.body.appendChild(live);

  var pill = make('button', 'enq-pill');
  pill.type = 'button';
  pill.setAttribute('aria-expanded', 'false');
  pill.setAttribute('aria-controls', 'enq-panel');
  pill.hidden = true;
  var panel = make('div', 'enq-panel');
  panel.id = 'enq-panel';
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-label', 'Your enquiry list');
  panel.hidden = true;
  if (!onContact) { document.body.appendChild(pill); document.body.appendChild(panel); }

  var addBtn = null;
  if (thisName && !onContact) {
    var row = document.querySelector('main .btn-row');
    if (row) {
      addBtn = make('button', 'btn secondary enq-add');
      addBtn.type = 'button';
      row.appendChild(addBtn);
      addBtn.addEventListener('click', function () {
        var at = indexOf(thisUrl);
        if (at >= 0) { list.splice(at, 1); announce(thisName + ' removed from your enquiry list.'); }
        else if (list.length >= MAX) { announce('Your enquiry list is full. Please send an enquiry or remove a product.'); return; }
        else { list.push({ n: thisName, u: thisUrl }); announce(thisName + ' added to your enquiry list.'); }
        save(list); render();
      });
    }
  }

  function indexOf(url) { for (var i = 0; i < list.length; i++) if (list[i].u === url) return i; return -1; }
  function announce(t) { live.textContent = ''; setTimeout(function () { live.textContent = t; }, 30); }
  function remove(url) { var at = indexOf(url); if (at >= 0) { list.splice(at, 1); save(list); render(); } }

  function itemRow(item, withLink) {
    var li = make('li');
    if (withLink) { var a = make('a', '', item.n); a.href = item.u; li.appendChild(a); } else li.appendChild(make('span', '', item.n));
    var rm = make('button', 'enq-rm', 'Remove');
    rm.type = 'button';
    rm.setAttribute('aria-label', 'Remove ' + item.n + ' from your enquiry list');
    rm.addEventListener('click', function () { remove(item.u); });
    li.appendChild(rm);
    return li;
  }

  function render() {
    list = load();
    pill.textContent = 'Enquiry list (' + list.length + ')';
    pill.hidden = !list.length;
    if (!list.length) { panel.hidden = true; pill.setAttribute('aria-expanded', 'false'); }
    if (addBtn) {
      var inList = indexOf(thisUrl) >= 0;
      addBtn.textContent = inList ? 'Remove from enquiry list' : 'Add to enquiry list';
      addBtn.setAttribute('aria-pressed', inList ? 'true' : 'false');
    }
    panel.textContent = '';
    if (list.length) {
      panel.appendChild(make('h2', '', 'Your enquiry list'));
      var ul = make('ul');
      list.forEach(function (i) { ul.appendChild(itemRow(i, true)); });
      panel.appendChild(ul);
      var go = make('a', 'btn', 'Send one enquiry');
      go.href = contactUrl;
      var clear = make('button', 'enq-clear', 'Clear list');
      clear.type = 'button';
      clear.addEventListener('click', function () { list = []; save(list); render(); announce('Enquiry list cleared.'); });
      var acts = make('div', 'enq-acts');
      acts.appendChild(go); acts.appendChild(clear);
      panel.appendChild(acts);
    }
    var sum = document.getElementById('enq-summary');
    if (sum) {
      sum.textContent = '';
      sum.hidden = !list.length;
      if (list.length) {
        sum.appendChild(make('h2', '', 'Your enquiry list'));
        sum.appendChild(make('p', 'hint', 'These products will be included in your message.'));
        var u2 = make('ul');
        list.forEach(function (i) { u2.appendChild(itemRow(i, false)); });
        sum.appendChild(u2);
      }
    }
  }

  pill.addEventListener('click', function () {
    var open = panel.hidden;
    panel.hidden = !open;
    pill.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panel.hidden) { panel.hidden = true; pill.setAttribute('aria-expanded', 'false'); pill.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (!panel.hidden && !panel.contains(e.target) && e.target !== pill) { panel.hidden = true; pill.setAttribute('aria-expanded', 'false'); }
  });
  window.addEventListener('storage', function (e) { if (e.key === KEY) render(); });

  render();
  if (onContact && list.length) {
    var t = document.getElementById('f-topic');
    if (t && !t.value) t.value = 'Product enquiry';
  }
})(); } catch (e) { /* the enquiry list is an extra: the pages work without it */ }

/* ---------- Training videos (education pages) ----------
   Each video is a poster and play button served from this site. Nothing is requested from Vimeo or YouTube until the
   visitor presses play. The player then opens large, over the page, with its own Full screen button. Playing inside
   the card left the picture a few hundred pixels wide, and the player sat inside the link, so the host's full-screen
   control could not take the screen. Without JavaScript the button is a normal link to the video. */
try { (function () {
  var cards = document.querySelectorAll('.tv-play');
  if (!cards.length) return;
  var warmed = {};
  // Open the connection to the player as soon as someone points at or tabs to a video, so it starts sooner when pressed.
  var warm = function (host) {
    var origin = host === 'vimeo' ? 'https://player.vimeo.com' : 'https://www.youtube-nocookie.com';
    if (warmed[origin]) return;
    warmed[origin] = 1;
    var l = document.createElement('link');
    l.rel = 'preconnect'; l.href = origin;
    document.head.appendChild(l);
  };

  var box = document.createElement('div');
  box.className = 'tv-lb';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.innerHTML =
    '<div class="lb-top"><p class="lb-count tv-lb-title"></p>' +
    '<div class="lb-tools">' +
    '<button type="button" class="lb-btn lb-wide tv-full" aria-pressed="false">Full screen</button>' +
    '<button type="button" class="lb-btn lb-wide tv-close">Close</button>' +
    '</div></div>' +
    '<div class="tv-stage"><div class="tv-frame"></div></div>';
  document.body.appendChild(box);
  var titleEl = box.querySelector('.tv-lb-title');
  var stage = box.querySelector('.tv-stage');
  var frame = box.querySelector('.tv-frame');
  var fullBtn = box.querySelector('.tv-full');
  var closeBtn = box.querySelector('.tv-close');
  var opener = null;
  var fsExitAt = 0;

  var fsEl = function () { return document.fullscreenElement || document.webkitFullscreenElement || null; };
  // Size the player to the largest 16:9 rectangle that fits on the visible screen, under the title bar.
  var fit = function () {
    var h = window.innerHeight || document.documentElement.clientHeight;
    box.style.height = h + 'px';
    if (fsEl() === frame) return;
    var r = stage.getBoundingClientRect();
    var w = Math.min(r.width, r.height * 16 / 9);
    var vh = w * 9 / 16;
    if (w < 2 || vh < 2) return;
    frame.style.width = Math.floor(w) + 'px';
    frame.style.height = Math.floor(vh) + 'px';
  };
  var syncFs = function () {
    var on = fsEl() === frame;
    fullBtn.textContent = on ? 'Exit full screen' : 'Full screen';
    fullBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (on) {
      frame.style.width = '100%';
      frame.style.height = '100%';
    } else {
      fsExitAt = Date.now();
      if (!box.hidden) fit();
    }
  };
  document.addEventListener('fullscreenchange', syncFs);
  document.addEventListener('webkitfullscreenchange', syncFs);

  var close = function () {
    var exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (fsEl() === frame && exit) { try { exit.call(document); } catch (err) { /* already left full screen */ } }
    frame.innerHTML = '';
    box.hidden = true;
    if (!document.querySelector('.lb:not([hidden])')) document.documentElement.classList.remove('lb-open');
    if (opener && opener.focus) opener.focus();
    opener = null;
  };
  closeBtn.addEventListener('click', close);
  box.addEventListener('click', function (e) {
    if (e.target === box || e.target === stage) close();
  });
  fullBtn.addEventListener('click', function () {
    var exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (fsEl() === frame && exit) { exit.call(document); return; }
    var req = frame.requestFullscreen || frame.webkitRequestFullscreen;
    if (!req) return;
    try {
      var ret = req.call(frame);
      if (ret && ret.catch) ret.catch(function () { /* the large player stays; the video's own control can still try */ });
    } catch (err) { /* same */ }
  });
  document.addEventListener('keydown', function (e) {
    if (box.hidden || e.key !== 'Escape') return;
    // The first Escape leaves full screen. Closing as well would drop the person back to the small card.
    if (fsEl() || Date.now() - fsExitAt < 500) return;
    e.preventDefault();
    close();
  });
  window.addEventListener('resize', function () { if (!box.hidden) fit(); });
  window.addEventListener('orientationchange', function () { if (!box.hidden) setTimeout(fit, 250); });

  var openPlayer = function (a) {
    var host = a.getAttribute('data-host');
    var id = a.getAttribute('data-id'), h = a.getAttribute('data-h');
    var src = host === 'vimeo'
      ? 'https://player.vimeo.com/video/' + id + '?' + (h ? 'h=' + h + '&' : '') + 'autoplay=1&dnt=1&title=0&byline=0&portrait=0'
      : 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&fs=1';
    var f = document.createElement('iframe');
    f.className = 'tv-player';
    f.src = src;
    f.title = a.getAttribute('data-title') || 'Training video';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen';
    f.setAttribute('allowfullscreen', '');
    f.setAttribute('webkitallowfullscreen', '');
    f.setAttribute('mozallowfullscreen', '');
    f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    frame.innerHTML = '';
    frame.appendChild(f);
    return f;
  };

  Array.prototype.forEach.call(cards, function (a) {
    var host = a.getAttribute('data-host');
    a.addEventListener('pointerenter', function () { warm(host); }, { once: true });
    a.addEventListener('focus', function () { warm(host); }, { once: true });
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return; // let "open in a new tab" work as usual
      e.preventDefault();
      var f = openPlayer(a);
      var name = a.getAttribute('data-title') || 'Training video';
      titleEl.textContent = name;
      box.setAttribute('aria-label', name);
      opener = a;
      document.documentElement.classList.add('lb-open');
      box.hidden = false;
      fit();
      f.focus();
    });
  });
})(); } catch (e) { /* the links to the videos still work */ }
