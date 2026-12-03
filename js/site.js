/* Connected Healthcare Systems website: journey scroll scene and enquiry form. */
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
    vd.classList.add('vd-anim');
    if ('IntersectionObserver' in window) {
      var seen = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { playVd(); seen.disconnect(); }
      }, { threshold: 0.4 });
      seen.observe(vd);
    } else {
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
    var canHide = !document.getElementById('journey') && !document.getElementById('reel') && !document.querySelector('.subnav');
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
  if (subLinks.length && hasIO) {
    var byId = {};
    Array.prototype.forEach.call(subLinks, function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        Array.prototype.forEach.call(subLinks, function (a) { a.classList.remove('is-current'); a.removeAttribute('aria-current'); });
        var a = byId[en.target.id];
        if (a) {
          a.classList.add('is-current');
          a.setAttribute('aria-current', 'true');
          var bar = a.parentNode;
          if (bar.scrollWidth > bar.clientWidth) bar.scrollLeft = a.offsetLeft - 24;
        }
      });
    }, { rootMargin: '-25% 0px -65% 0px' });
    Object.keys(byId).forEach(function (id) { var el = document.getElementById(id); if (el) spy.observe(el); });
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
      '.sec-head, .tile, .card, .mini, .photo-trio img, .split > *, .prod-hero > *, .three-up > *, .cta-band .wrap, .vid-band .wrap, .feat-list li'
    );
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        revealer.unobserve(el);
        el.classList.add('in');
        var done = function (ev) {
          if (ev.target !== el || ev.propertyName !== 'opacity') return;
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
      el.style.setProperty('--d', Math.min(n, 5) * 70 + 'ms');
      el.classList.add('rv');
      revealer.observe(el);
    });
  }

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
  var withYT = function (cb) {
    if (ytState === 2) { cb(); return; }
    ytQueue.push(cb);
    if (ytState === 1) return;
    ytState = 1;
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
  var makePlayer = function (host, id, title, onState) {
    return new YT.Player(host, {
      videoId: id,
      host: 'https://www.youtube-nocookie.com',
      playerVars: { autoplay: 0, controls: 0, mute: 1, loop: 1, playlist: id, playsinline: 1, rel: 0, modestbranding: 1, iv_load_policy: 3, cc_load_policy: 0, fs: 0, disablekb: 1 },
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
          player = makePlayer(host, box.getAttribute('data-yt'), box.getAttribute('data-title'), function (e) {
            if (e.data === 1) { frame.classList.add('is-playing'); if (ctl) ctl.hidden = false; }
          });
          player.addEventListener('onReady', function () { ready = true; apply(); });
        });
      };
      wireControls(box, function () { return player; }, function (p) { manualPause = p; });
      overlay.addEventListener('click', function () {
        wantPlay = true; manualPause = false; visible = true;
        if (!player) create(); else apply();
        if (ready) player.playVideo();
      });
      if (!reduceMotion) wantPlay = true;
      new IntersectionObserver(function (en) { if (en[0].isIntersecting) create(); }, { rootMargin: '400px 0px' }).observe(box);
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; apply(); }, { threshold: 0.5 }).observe(box);
    });
  }

  // Home reel: one video that changes as you scroll through the product areas
  var reel = document.getElementById('reel');
  if (reel) {
    if (!hasIO || reduceMotion) {
      reel.hidden = true;
      document.documentElement.classList.add('no-reel'); // show the plain cards instead
    } else {
      var track = reel.querySelector('.reel-track');
      var reelStage = reel.querySelector('.reel-stage');
      var items = reel.querySelectorAll('.reel-item');
      var frameEl = reel.querySelector('.vid-frame');
      var fill = reel.querySelector('.reel-bar span');
      var rp = null, rReady = false, current = -1, inView = false, rManual = false, rRaf = 0;
      var posters = reel.querySelectorAll('.reel-poster img');
      var idOf = function (i) { return items[i].getAttribute('data-yt'); };
      var reelShow = function (i) {
        if (i === current) return;
        current = i;
        for (var k = 0; k < items.length; k++) {
          items[k].classList.toggle('is-active', k === i);
          if (posters[k]) posters[k].classList.toggle('is-on', k === i);
        }
        if (rReady) { rp.loadVideoById({ videoId: idOf(i) }); frameEl.classList.remove('is-playing'); if (rManual || !inView) rp.pauseVideo(); }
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
            if (e.data === 1) frameEl.classList.add('is-playing');
            if (e.data === 0) { rp.seekTo(0); rp.playVideo(); } // loop
          });
          rp.addEventListener('onReady', function () { rReady = true; rApply(); });
        });
      };
      wireControls(reel, function () { return rp; }, function (p) { rManual = p; });
      new IntersectionObserver(function (en) { if (en[0].isIntersecting) rCreate(); }, { rootMargin: '600px 0px' }).observe(reel);
      new IntersectionObserver(function (en) { inView = en[0].isIntersecting; rApply(); }, { threshold: 0.35 }).observe(reelStage);
      rSync();
    }
  }

  /* ---------- Home hero carousel ---------- */
  var car = document.querySelector('.hero-car');
  if (car) {
    var slides = car.querySelectorAll('.slide');
    var dots = car.querySelectorAll('.car-dot');
    var idx = 0, timer = null, paused = false;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var go = function (n) {
      idx = (n + slides.length) % slides.length;
      for (var i = 0; i < slides.length; i++) {
        var on = i === idx;
        slides[i].classList.toggle('is-active', on);
        slides[i].setAttribute('aria-hidden', on ? 'false' : 'true');
        if (dots[i]) { if (on) dots[i].setAttribute('aria-current', 'true'); else dots[i].removeAttribute('aria-current'); }
      }
    };
    var userPaused = false;
    var start = function () { stop(); if (!reduce && !userPaused) timer = setInterval(function () { if (!paused) go(idx + 1); }, 7000); };
    // A pause button, so the slides never move on without the visitor's say (WCAG 2.2.2).
    var pauseBtn = document.getElementById('car-pause');
    if (pauseBtn) {
      if (reduce) pauseBtn.hidden = true;
      pauseBtn.addEventListener('click', function () {
        userPaused = !userPaused;
        pauseBtn.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
        pauseBtn.setAttribute('aria-label', userPaused ? 'Play slides automatically' : 'Pause automatic slides');
        pauseBtn.textContent = userPaused ? '▶' : '❚❚';
        start();
      });
    }
    var stop = function () { if (timer) { clearInterval(timer); timer = null; } };
    for (var d = 0; d < dots.length; d++) (function (n) { dots[n].addEventListener('click', function () { go(n); start(); }); })(d);
    document.getElementById('car-prev').addEventListener('click', function () { go(idx - 1); start(); });
    document.getElementById('car-next').addEventListener('click', function () { go(idx + 1); start(); });
    car.addEventListener('mouseenter', function () { paused = true; });
    car.addEventListener('mouseleave', function () { paused = false; });
    car.addEventListener('focusin', function () { paused = true; });
    car.addEventListener('focusout', function () { paused = false; });
    start();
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
      sresults.innerHTML = '';
      if (!terms.length) { sstatus.textContent = ''; return; }
      var hits = [];
      index.forEach(function (e) {
        var title = e.t.toLowerCase(), desc = (e.d || '').toLowerCase(), kw = (e.k || '').toLowerCase();
        var score = 0;
        for (var i = 0; i < terms.length; i++) {
          var t = terms[i], s = 0;
          if (title.indexOf(t) > -1) s += title.indexOf(t) === 0 ? 5 : 3;
          if (kw.indexOf(t) > -1) s += 2;
          if (desc.indexOf(t) > -1) s += 1;
          if (!s) { score = 0; break; }   // every word must match somewhere
          score += s;
        }
        if (score) hits.push({ e: e, score: score });
      });
      hits.sort(function (a, b) { return b.score - a.score || a.e.t.localeCompare(b.e.t); });
      sstatus.textContent = hits.length ? hits.length + (hits.length === 1 ? ' result' : ' results') : 'No results. Try a product name, or browse the A to Z list below.';
      hits.slice(0, 20).forEach(function (h) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = base + h.e.u;
        a.textContent = h.e.t;
        var p = document.createElement('p');
        var d = h.e.d || '';
        p.textContent = d.length > 150 ? d.slice(0, 147).replace(/\s+\S*$/, '') + '…' : d;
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
    var MAX_FILES = 5, MAX_TOTAL = 10 * 1024 * 1024;
    var ALLOWED = /\.(pdf|docx?|xlsx?|txt|png|jpe?g)$/i;
    var chosen = [];

    var params = new URLSearchParams(window.location.search);
    var product = params.get('product');
    if (product && message && !message.value) {
      message.value = 'I would like to know more about the ' + product + '.\n\n';
    }
    // Pre-select the enquiry type from the page the visitor came from; they can change it.
    var topic = form.elements['topic'];
    if (product && topic && !topic.value) {
      topic.value = /education/i.test(product) ? 'Education booking' : /demonstration|demo\b/i.test(product) ? 'Demonstration' : 'Sales enquiry';
    }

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
          if (chosen.length >= MAX_FILES) { problems.push('Only ' + MAX_FILES + ' files can be attached.'); return; }
          if (total() + f.size > MAX_TOTAL) { problems.push(f.name + ' would take the attachments over 10 MB.'); return; }
          chosen.push(f);
        });
        fileInput.value = '';
        drawFiles();
        if (problems.length) show(problems.join(' '), true); else status.hidden = true;
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.elements['website'] && form.elements['website'].value) return; // spam trap
      if (!form.elements['name'].value.trim() || !form.elements['email'].validity.valid || !form.elements['email'].value) {
        show('Please enter your name and a valid email address.', true, true);
        return;
      }
      if (topic && !topic.value) {
        show('Please choose what your enquiry is about, so that it reaches the right person.', true, true);
        topic.focus();
        return;
      }
      var endpoint = form.getAttribute('data-endpoint');
      if (!endpoint) {
        // No form service is connected yet, so do not pretend the message was sent.
        show('Sorry, online enquiries are unavailable at the moment. Please call us on 0800 424 797.', true, true);
        return;
      }
      var data = new FormData(form);
      data.delete('attachments');
      chosen.forEach(function (f) { data.append('attachments', f, f.name); });
      data.append('page', window.location.pathname);
      var button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      show('Sending…', false);
      fetch(endpoint, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } })
        .then(function (res) {
          if (!res.ok) throw new Error('Request failed');
          form.reset();
          chosen = [];
          drawFiles();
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
