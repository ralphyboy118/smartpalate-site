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

  // hero night sky (Mr. Parker, Dec 11: Maître d' "is suspended in the background space with the
  // stars pulsating"): still stars, no connecting lines, each one slowly brightening and dimming
  // on its own rhythm. Reduced motion gets the same stars, still. Pauses when the sky is off-screen.
  var c = document.getElementById('net');
  if (c) {
    var x = c.getContext('2d'), stars = [], W, H, dpr = Math.min(window.devicePixelRatio || 1, 2), on = true, raf = 0;
    var size = function () {
      W = c.offsetWidth; H = c.offsetHeight; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(W * H / 6500); stars = [];
      for (var i = 0; i < n; i++) {
        var big = Math.random() < .08;
        stars.push({ x: Math.random() * W, y: Math.random() * H, r: big ? 1.3 + Math.random() * .9 : .4 + Math.random() * .8,
          gold: Math.random() < .18, base: .25 + Math.random() * .45, amp: .2 + Math.random() * .35,
          speed: .0006 + Math.random() * .0016, phase: Math.random() * 6.283, big: big });
      }
    };
    var draw = function (t) {
      x.clearRect(0, 0, W, H);
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i], a = reduce ? s.base + s.amp / 2 : s.base + s.amp * (.5 + .5 * Math.sin(t * s.speed + s.phase));
        var col = s.gold ? '246,169,50,' : '255,248,232,';
        if (s.big) {
          var g = x.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 5);
          g.addColorStop(0, 'rgba(' + col + (a * .5) + ')'); g.addColorStop(1, 'rgba(' + col + '0)');
          x.fillStyle = g; x.beginPath(); x.arc(s.x, s.y, s.r * 5, 0, 6.283); x.fill();
        }
        x.fillStyle = 'rgba(' + col + a + ')'; x.beginPath(); x.arc(s.x, s.y, s.r, 0, 6.283); x.fill();
      }
      if (!reduce && on) raf = requestAnimationFrame(draw);
    };
    size(); draw(performance.now());
    window.addEventListener('resize', function () { size(); if (reduce) draw(0); });
    if ('IntersectionObserver' in window && !reduce) new IntersectionObserver(function (es) {
      on = es[0].isIntersecting; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(draw);
    }).observe(c);
  }

  // Sample conversations (Mr. Parker, Dec 11, 2026: "should run different examples and not
  // just the one to show how we solve complexity"). The first is in the page for no-script
  // readers; the rest rotate. Illustrative only: names and results are examples.
  var cv = document.querySelector('.convo');
  if (cv) {
    var G = 'guest', M = 'md', X = 'match';
    var SETS = [
      { label: 'Dinner tonight', msgs: null },
      { label: 'A farmer selling across state lines', msgs: [
        [G, 'I raise hogs near Opelousas. Can I sell whole hogs to families in Houston?'],
        [M, 'Gotcha. Live, or cut and wrapped?'],
        [G, 'Cut and wrapped.'],
        [X, '<b>The path</b> &middot; Pork sold across state lines must be processed at a USDA-inspected plant. A state-inspected or custom-exempt plant can\'t ship to Texas.<br><span class="ok">&#10003; USDA-inspected plant, 40 miles, on the federal list</span>'],
        [M, 'I can ask that plant about a processing date and line up Houston buyers for when it\'s ready. Want me to start?']
      ] },
      { label: 'A restaurant\'s weekly order', msgs: [
        [G, 'Restaurant in Baton Rouge. I need 40 lb of Gulf shrimp every Thursday, 16/20, heads off.'],
        [M, 'Gotcha. Fresh or frozen, and brought to your back door?'],
        [G, 'Fresh, delivered.'],
        [X, '<b>Example match</b> &middot; Gulf dock, 52 miles<br><span class="ok">&#10003; Seafood dealer license active</span> &middot; <span class="ok">&#10003; Delivers Thursdays in its own truck</span>'],
        [M, 'I\'ll ask them to confirm a price per pound for a standing order. Nothing is final until you say so.']
      ] },
      { label: 'A reunion for 120', msgs: [
        [G, 'Family reunion, 120 people, June 14 in Lake Charles. Brisket, crawfish, and something vegetarian.'],
        [M, 'Gotcha. Crawfish season is usually winding down by mid-June, so I\'ll check who still has them and hold a backup. Cooked and ready, or live for your own boil?'],
        [G, 'Cooked. We\'ll pick up.'],
        [X, '<b>Example plan</b> &middot; 3 sellers, one pickup route<br><span class="ok">&#10003; Caterer: food service permit active</span> (brisket, vegetable jambalaya)<br><span class="ok">&#10003; Crawfish: seafood dealer license active</span> &middot; backup: boiled shrimp'],
        [M, 'I\'ll get each price and pickup time confirmed, then bring you one plan.']
      ] },
      { label: 'A school cafeteria', msgs: [
        [G, 'School cafeteria in Lafayette Parish. Local sweet potatoes for 600 lunches in March?'],
        [M, 'Gotcha. School meals follow their own buying rules, so I\'ll only bring sellers who can work through your district\'s purchasing office. Whole, or cut and ready to cook?'],
        [G, 'Whole.'],
        [X, '<b>Example match</b> &middot; 2 farms within 60 miles<br><span class="ok">&#10003; Registered with the state</span> &middot; <span class="ok">&#10003; Can deliver to the district warehouse</span>'],
        [M, 'I\'ll send your purchasing office what each farm can supply. The district makes the buy.']
      ] }
    ];
    var first = [].map.call(cv.querySelectorAll('.msg'), function (m) {
      return [m.classList.contains('guest') ? G : m.classList.contains('match') ? X : M, m.innerHTML, m.className];
    });
    SETS[0].msgs = first;
    var typing = cv.querySelector('.typing'), cur = 0, timer = null, run = 0;
    var bar = document.createElement('div');
    bar.className = 'convo-nav';
    bar.innerHTML = '<span class="convo-label"></span><button type="button" class="convo-next">Next example &rarr;</button>';
    cv.querySelector('.bar').after(bar);
    var label = bar.querySelector('.convo-label');
    var render = function (k) {
      [].forEach.call(cv.querySelectorAll('.msg'), function (m) { m.remove(); });
      label.textContent = 'Example ' + (k + 1) + ' of ' + SETS.length + ' \u00b7 ' + SETS[k].label;
      return SETS[k].msgs.map(function (x) {
        var d = document.createElement('div');
        d.className = x[2] || ('msg ' + x[0]);
        d.innerHTML = x[1];
        cv.insertBefore(d, typing);
        return d;
      });
    };
    var show = function (k, animate) {
      clearTimeout(timer); run++;
      var mine = run, els = render(k);
      if (!animate) { els.forEach(function (m) { m.classList.add('show'); }); if (typing) typing.textContent = ''; return; }
      var i = 0;
      var next = function () {
        if (mine !== run) return;
        if (i >= els.length) { if (typing) typing.textContent = ''; timer = setTimeout(function () { cur = (cur + 1) % SETS.length; show(cur, true); }, 6000); return; }
        var m = els[i++];
        if (typing) typing.textContent = m.classList.contains('guest') ? '' : "Maître d' is checking…";
        timer = setTimeout(function () { if (mine !== run) return; m.classList.add('show'); if (typing) typing.textContent = ''; timer = setTimeout(next, 700); }, m.classList.contains('guest') ? 500 : 1300);
      };
      next();
    };
    var animate = !reduce && ('IntersectionObserver' in window);
    bar.querySelector('.convo-next').addEventListener('click', function () { cur = (cur + 1) % SETS.length; show(cur, animate); });
    if (!animate) show(0, false);
    else {
      render(0);
      var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { o.disconnect(); show(0, true); } }, { threshold: .4 });
      o.observe(cv);
    }
  }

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
