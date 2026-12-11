// SmartPalate site: menu, scroll reveal, hero network, sample conversation, tabs, inquiry form.
document.documentElement.classList.add('js');
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // mobile menu
  var mb = document.querySelector('.menu-btn'), ul = document.querySelector('.nav ul');
  if (mb && ul) mb.addEventListener('click', function () {
    var open = ul.classList.toggle('open'); mb.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // reveal on scroll
  var rv = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .12 });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  // hero network: gold points linking up, the idea of connection
  var c = document.getElementById('net');
  if (c && !reduce) {
    var x = c.getContext('2d'), pts = [], W, H, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var size = function () {
      W = c.offsetWidth; H = c.offsetHeight; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(W * H / 16000); pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25 });
    };
    var draw = function () {
      x.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i]; p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 130) { x.strokeStyle = 'rgba(246,169,50,' + (0.22 * (1 - d / 130)) + ')'; x.lineWidth = 1; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke(); }
        }
        x.fillStyle = 'rgba(246,169,50,.7)'; x.beginPath(); x.arc(p.x, p.y, 1.6, 0, 6.283); x.fill();
      }
      // Moving content stops by itself after 5 seconds (WCAG 2.2.2); the picture stays.
      if (Date.now() - t0 < 5000) requestAnimationFrame(draw);
    };
    var t0 = Date.now();
    size(); window.addEventListener('resize', function () { size(); t0 = Date.now() - 4000; draw(); }); draw();
  }

  // sample conversation: plays once when it comes into view
  var cv = document.querySelector('.convo');
  if (cv) {
    var msgs = cv.querySelectorAll('.msg'), typing = cv.querySelector('.typing');
    var play = function () {
      var i = 0;
      var next = function () {
        if (i >= msgs.length) { if (typing) typing.textContent = ''; return; }
        var m = msgs[i++];
        if (typing) typing.textContent = m.classList.contains('guest') ? '' : "Maître d' is checking…";
        setTimeout(function () { m.classList.add('show'); if (typing) typing.textContent = ''; setTimeout(next, 700); }, m.classList.contains('guest') ? 500 : 1300);
      };
      next();
    };
    if (reduce || !('IntersectionObserver' in window)) msgs.forEach(function (m) { m.classList.add('show'); });
    else {
      var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { o.disconnect(); play(); } }, { threshold: .4 });
      o.observe(cv);
    }
  }

  // tabs
  document.querySelectorAll('[role="tablist"]').forEach(function (tl) {
    var tabs = tl.querySelectorAll('[role="tab"]');
    var pick = function (t) {
      tabs.forEach(function (b) {
        var on = b === t; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1;
        document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
      });
    };
    tabs.forEach(function (b, k) {
      b.addEventListener('click', function () { pick(b); history.replaceState(null, '', '#' + b.dataset.hash); });
      b.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { var n = tabs[(k + d + tabs.length) % tabs.length]; n.focus(); pick(n); }
      });
    });
    var h = location.hash.slice(1);
    tabs.forEach(function (b) { if (b.dataset.hash === h) pick(b); });
  });

  // inquiry form: opens the visitor's own email, addressed to info@smartpalate.co. Nothing is stored here.
  var f = document.getElementById('inquiry');
  if (f) f.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (n) { return (f.elements[n] && f.elements[n].value || '').trim(); };
    var body = [
      'Name: ' + v('name'), 'Organization: ' + v('org'), 'Role: ' + v('role'),
      'Country / state: ' + v('where'), 'Inquiry type: ' + v('type'), 'Reply to: ' + v('email'), '', v('message')
    ].join('\n');
    location.href = 'mailto:info@smartpalate.co?subject=' + encodeURIComponent(v('type') + ': ' + (v('org') || v('name'))) + '&body=' + encodeURIComponent(body);
  });

  // newsletter signup: double opt-in. The API emails a confirm link; nothing is sent until they tap it.
  var nf = document.getElementById('news');
  if (nf) nf.addEventListener('submit', function (e) {
    e.preventDefault();
    var em = document.getElementById('news-email'), note = document.getElementById('news-note'), b = nf.querySelector('button');
    var val = (em.value || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) { note.textContent = 'Please enter a full email address.'; em.focus(); return; }
    b.disabled = true; note.textContent = 'One moment…';
    fetch('https://api.smartpalate.co/api/v1/newsletter/subscribe', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: val, source: 'website' })
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      nf.reset(); note.textContent = 'Check your email and tap the link to confirm.';
    }).catch(function () {
      note.innerHTML = 'That didn’t go through. Please try again, or write to <a href="mailto:info@smartpalate.co">info@smartpalate.co</a>.';
    }).then(function () { b.disabled = false; });
  });

  var y = document.getElementById('yr'); if (y) y.textContent = new Date().getFullYear();
})();

// Cookie-free visitor count (Mr. Parker, Dec 10, 2026: "we need to track visitors").
// No cookies, no IP stored; skipped when the browser asks not to be tracked. Never breaks the page.
(function () {
  try {
    if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
    var URL_ = 'https://api.smartpalate.co/api/v1/site/visit';
    var params = new URLSearchParams(location.search);
    var src = params.get('utm_source') || params.get('ref') || '';
    // Only the referring site's name leaves the browser, never the full address.
    var refHost = '';
    try { refHost = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
    var send = function (event) {
      try {
        fetch(URL_, {
          method: 'POST', mode: 'no-cors', keepalive: true,
          headers: { 'Content-Type': 'text/plain' },
          body: JSON.stringify({ path: location.pathname, ref: event === 'view' ? refHost : '', src: src, event: event })
        }).catch(function () {});
      } catch (e) {}
    };
    send('view');
    document.addEventListener('click', function (e) {
      try {
        var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
        if (a && a.hostname === 'app.smartpalate.co') send('enter');
      } catch (err) {}
    }, true);
  } catch (e) {}
})();
