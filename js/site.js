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

    var show = function (text, isError) {
      status.textContent = text;
      status.className = 'form-status' + (isError ? ' error' : '');
      status.hidden = false;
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
        show('Please enter your name and a valid email address.', true);
        return;
      }
      var endpoint = form.getAttribute('data-endpoint');
      if (!endpoint) {
        // No form service is connected yet, so do not pretend the message was sent.
        show('Online enquiries are not switched on yet. Please call us on 0800 424 797.', true);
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
          show('Thank you. We will reply within one working day.', false);
        })
        .catch(function () {
          show('Sorry, that did not send. Please call us on 0800 424 797.', true);
        })
        .then(function () { button.disabled = false; });
    });
  }
})();
