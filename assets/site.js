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
    var x = c.getContext('2d'), stars = [], W, H, dpr = Math.min(window.devicePixelRatio || 1, 2), on = true, raf = 0, t0 = performance.now();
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
    // Twinkles for 5 seconds, then rests (WCAG 2.2.2); again each time the stars come back into view.
    var draw = function (t) {
      var e = t - t0, k = reduce ? 0 : Math.max(0, Math.min(1, (5000 - e) / 1000));
      x.clearRect(0, 0, W, H);
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i], a = s.base + s.amp * (.5 + .5 * k * Math.sin(t * s.speed + s.phase));
        var col = s.gold ? '246,169,50,' : '255,248,232,';
        if (s.big) {
          var g = x.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 5);
          g.addColorStop(0, 'rgba(' + col + (a * .5) + ')'); g.addColorStop(1, 'rgba(' + col + '0)');
          x.fillStyle = g; x.beginPath(); x.arc(s.x, s.y, s.r * 5, 0, 6.283); x.fill();
        }
        x.fillStyle = 'rgba(' + col + a + ')'; x.beginPath(); x.arc(s.x, s.y, s.r, 0, 6.283); x.fill();
      }
      if (!reduce && on && k > 0) raf = requestAnimationFrame(draw);
    };
    size(); draw(performance.now());
    window.addEventListener('resize', function () { cancelAnimationFrame(raf); size(); draw(performance.now()); });
    if ('IntersectionObserver' in window && !reduce) new IntersectionObserver(function (es) {
      on = es[0].isIntersecting; cancelAnimationFrame(raf); if (on) { t0 = performance.now(); raf = requestAnimationFrame(draw); }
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
        [X, '<b>The path</b> &middot; Pork you plan to sell across state lines needs a federally inspected plant, or another plant authorized for interstate shipment. Custom-exempt processing isn\'t for sale.<br><span class="ok">&#10003; Example: USDA-inspected plant, 40 miles, on the federal list</span>'],
        [M, 'I\'ll look for plants that fit and tell you what each one needs from you. You and the plant set the dates.']
      ] },
      { label: 'A restaurant\'s weekly order', msgs: [
        [G, 'Restaurant in Baton Rouge. I need 40 lb of Gulf shrimp every Thursday, 16/20, heads off.'],
        [M, 'Gotcha. Fresh or frozen, and brought to your back door?'],
        [G, 'Fresh, delivered.'],
        [X, '<b>Possible source</b> &middot; Gulf dock, 52 miles<br><span class="ok">&#10003; Seafood dealer license on the state record</span><br>Weekly delivery to be confirmed by the seller.'],
        [M, 'I\'ll ask whether they can do a weekly order, and at what price per pound. Nothing is set until you both agree.']
      ] },
      { label: 'A reunion for 120', msgs: [
        [G, 'Family reunion, 120 people, June 14 in Lake Charles. Brisket, crawfish, and something vegetarian.'],
        [M, 'Gotcha. Crawfish season is usually winding down by mid-June, so I\'ll check who still has them. Cooked and ready, or live for your own boil?'],
        [G, 'Cooked. We\'ll pick up.'],
        [X, '<b>Possible sources</b> &middot; 3 sellers<br><span class="ok">&#10003; Caterer: food service permit on record</span> (brisket, vegetable jambalaya)<br><span class="ok">&#10003; Crawfish: seafood dealer license on record</span> &middot; if crawfish are done: boiled shrimp'],
        [M, 'I\'ll ask each one for a price and a pickup time, and bring you what they say.']
      ] },
      { label: 'A school cafeteria', msgs: [
        [G, 'School cafeteria in Lafayette Parish. Local sweet potatoes for 600 lunches in March?'],
        [M, 'Gotcha. School meals follow your district\'s own buying rules, and your purchasing office decides who qualifies. Whole, or cut and ready to cook?'],
        [G, 'Whole.'],
        [X, '<b>Possible sources</b> &middot; 2 farms within 60 miles<br><span class="ok">&#10003; Registered with the state</span><br>Pending your district\'s purchasing review.'],
        [M, 'I\'ll share what each farm says it can supply with your purchasing office. The district decides and makes the buy.']
      ] },
      { label: 'A food pantry', msgs: [
        [G, 'Food pantry in Jackson, Mississippi. We could use about 500 lb of fresh produce a week for families.'],
        [M, 'Gotcha. Donated, bought, or either? And can you pick it up?'],
        [G, 'Either. We have a van.'],
        [X, '<b>Possible sources</b> &middot; 2 farms with extra, 1 grocer<br><span class="ok">&#10003; Farms registered with the state</span><br>Each giver confirms the food is fit to share; what they give or sell is up to them.'],
        [M, 'I\'ll ask who has extra this month and when your van can come by.']
      ] },
      { label: 'A pepper sauce maker', msgs: [
        [G, 'I make pepper sauce at home in Austin. Can I sell it in stores?'],
        [M, 'Gotcha. Is it kept in the fridge, fermented, or bottled to keep on the shelf?'],
        [G, 'Bottled for the shelf.'],
        [X, '<b>Possible paths</b> &middot; Texas cottage food rules may let some home-made foods reach stores through registered sellers. The recipe, how it\'s made, the label and registration all depend on the product.'],
        [M, 'I\'ll check which rules fit your sauce, and whether you need a commercial kitchen at all.']
      ] },
      { label: 'A refrigerated carrier', msgs: [
        [G, 'I run two refrigerated trucks out of Memphis. Looking for loads.'],
        [M, 'Gotcha. Which routes, and do you haul frozen, chilled, or both?'],
        [G, 'Both, within 300 miles.'],
        [X, '<b>Your record</b> &middot; carrier details on the federal record, checked with the date we read them. A record isn\'t proof that authority fits every load.'],
        [M, 'I\'ll check your carrier records and which transport needs fit your routes. You and the shipper decide whether to work together.']
      ] }
    ];
    var first = [].map.call(cv.querySelectorAll('.msg'), function (m) {
      return [m.classList.contains('guest') ? G : m.classList.contains('match') ? X : M, m.innerHTML, m.className];
    });
    SETS[0].msgs = first;
    var typing = cv.querySelector('.typing'), cur = 0, timer = null, run = 0, paused = false;
    var bar = document.createElement('div');
    bar.className = 'convo-nav';
    bar.innerHTML = '<span class="convo-label" aria-live="off"></span><button type="button" class="convo-pause" aria-pressed="false">Pause</button>';
    (cv.querySelector('.app-door') || cv.querySelector('.bar')).after(bar);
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
      if (!animate) { els.forEach(function (m) { m.classList.add('show'); }); if (typing) typing.textContent = ''; if (!paused) timer = setTimeout(function () { cur = (cur + 1) % SETS.length; show(cur, false); }, 14000); return; }
      var i = 0;
      var next = function () {
        if (mine !== run) return;
        if (i >= els.length) { if (typing) typing.textContent = ''; if (paused) return; timer = setTimeout(function () { cur = (cur + 1) % SETS.length; show(cur, true); }, 6000); return; }
        var m = els[i++];
        if (typing) typing.textContent = m.classList.contains('guest') ? '' : "Maître d' is checking…";
        timer = setTimeout(function () { if (mine !== run || paused) return; m.classList.add('show'); if (typing) typing.textContent = ''; timer = setTimeout(next, 700); }, m.classList.contains('guest') ? 500 : 1300);
      };
      next();
    };
    // SP-WEB-22-07: the box keeps the height of its tallest example, so the page never jumps.
    var fit = function () {
      cv.style.minHeight = ''; var tallest = 0;
      SETS.forEach(function (st, k) { render(k).forEach(function (m) { m.classList.add('show'); }); tallest = Math.max(tallest, cv.offsetHeight); });
      cv.style.minHeight = tallest + 'px';
    };
    fit();
    var fw = window.innerWidth;
    window.addEventListener('resize', function () { if (window.innerWidth !== fw) { fw = window.innerWidth; fit(); show(cur, false); if (animate && !paused) { clearTimeout(timer); timer = setTimeout(function () { cur = (cur + 1) % SETS.length; show(cur, true); }, 6000); } } });
    var animate = !reduce && ('IntersectionObserver' in window);
    var pb = bar.querySelector('.convo-pause');
    pb.addEventListener('click', function () {
      paused = !paused; pb.textContent = paused ? 'Play' : 'Pause'; pb.setAttribute('aria-pressed', paused ? 'true' : 'false');
      cv.classList.toggle('is-paused', paused); // Pause also stops Maître d' floating
      if (paused) { clearTimeout(timer); run++; cv.querySelectorAll('.msg').forEach(function (m) { m.classList.add('show'); }); if (typing) typing.textContent = ''; }
      else { cur = (cur + 1) % SETS.length; show(cur, animate); }
    });
    if (!animate) show(0, false);
    else {
      render(0);
      var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { o.disconnect(); show(cur, !paused); } }, { rootMargin: '-20% 0px' }); // starts once the box reaches the middle of any screen, short ones too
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
    var zf = document.getElementById('news-zip'), zip = ((zf && zf.value) || '').trim();
    if (zip && !/^[0-9]{5}$/.test(zip)) { note.textContent = 'A ZIP has five numbers. You can also leave it blank.'; zf.focus(); return; }
    var ask = { email: val, source: 'website' };
    if (zip) ask.zip = zip;
    b.disabled = true; note.textContent = 'One moment…';
    fetch('https://api.smartpalate.co/api/v1/newsletter/subscribe', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ask)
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
    // The owners' own devices are not counted (Mr. Parker, Dec 14, 2026: "does visitors count
    // me"). Open smartpalate.co/?notme=1 once on a device; ?notme=0 counts it again.
    try {
      if (params.get('notme') === '1') localStorage.setItem('sp_not_counted', '1');
      if (params.get('notme') === '0') localStorage.removeItem('sp_not_counted');
      if (localStorage.getItem('sp_not_counted') === '1') return;
    } catch (e) {}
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
