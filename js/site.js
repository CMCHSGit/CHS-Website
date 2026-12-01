/* Connected Healthcare Systems website: journey scroll scene and enquiry form. */
(function () {
  'use strict';

  /* ---------- Patient journey scroll scene ---------- */
  var section = document.getElementById('journey');
  var stage = document.getElementById('stage');
  if (section && stage) {
    var raf = 0;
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
    };
    var queue = function () { if (!raf) raf = requestAnimationFrame(sync); };

    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    queue();
    setTimeout(queue, 250);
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
    var start = function () { stop(); if (!reduce) timer = setInterval(function () { if (!paused) go(idx + 1); }, 7000); };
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

  /* ---------- Enquiry form ---------- */
  var form = document.getElementById('enquiry');
  if (form) {
    var status = document.getElementById('form-status');
    var message = form.elements['message'];
    var params = new URLSearchParams(window.location.search);
    var product = params.get('product');
    if (product && message && !message.value) {
      message.value = 'I would like to know more about the ' + product + '.\n\n';
    }

    var show = function (text) {
      status.textContent = text;
      status.hidden = false;
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var endpoint = form.getAttribute('data-endpoint');
      if (!endpoint) {
        // No form service is connected yet, so do not pretend the message was sent.
        show('Online enquiries are not switched on yet. Please call us on 0800 424 797.');
        return;
      }
      var data = new FormData(form);
      fetch(endpoint, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } })
        .then(function (res) {
          if (!res.ok) throw new Error('Request failed');
          form.reset();
          show('Thank you. We will reply within one working day.');
        })
        .catch(function () {
          show('Sorry, that did not send. Please call us on 0800 424 797.');
        });
    });
  }
})();
