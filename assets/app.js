(function () {
  var root = document.documentElement;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return document.querySelector(s); };
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  /* light / dark */
  var themeBtn = $('.theme-btn'), meta = $('meta[name="theme-color"]');
  function paintTheme() {
    var light = root.getAttribute('data-theme') === 'light';
    themeBtn.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    meta.setAttribute('content', light ? '#f5eede' : '#15110d');
  }
  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    paintTheme();
  });
  paintTheme();

  /* mobile menu */
  var menuBtn = $('.menu-btn'), nav = $('#menu');
  function menu(open) { nav.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', String(open)); }
  menuBtn.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') menu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menu(false); });

  /* rotating role */
  var roles = ['AI Automation Developer', 'App Builder', 'Dashboard Builder'], r = 0;
  var chip = $('.chip'), roleText = $('#role-text');
  if (!calm) setInterval(function () {
    chip.classList.add('out');
    setTimeout(function () {
      r = (r + 1) % roles.length;
      roleText.textContent = roles[r];
      chip.classList.remove('out'); chip.classList.add('pre');
      void chip.offsetWidth;
      chip.classList.remove('pre');
    }, 340);
  }, 2600);

  /* gentle depth on the portrait */
  var hero = $('.hero'), stage = $('#stage');
  if (!calm && window.matchMedia('(pointer: fine)').matches) hero.addEventListener('pointermove', function (e) {
    stage.style.setProperty('--mx', (e.clientX / window.innerWidth * 2 - 1).toFixed(3));
    stage.style.setProperty('--my', (e.clientY / window.innerHeight * 2 - 1).toFixed(3));
  });

  /* doors */
  var doors = all('.door'), rooms = all('.room');
  rooms.forEach(function (room) { room.hidden = true; });
  doors.forEach(function (door) {
    door.addEventListener('click', function () {
      var open = door.getAttribute('aria-expanded') !== 'true';
      doors.forEach(function (d) { d.setAttribute('aria-expanded', 'false'); });
      rooms.forEach(function (room) { room.hidden = true; });
      if (!open) return;
      door.setAttribute('aria-expanded', 'true');
      var room = $('#room-' + door.dataset.room);
      room.hidden = false;
      setTimeout(function () { room.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'nearest' }); }, calm ? 0 : 450);
    });
  });

  /* illustrative project screens (decorative, no real data) */
  function rows(n, labels) {
    var out = '';
    for (var i = 0; i < n; i++) out += '<div class="row"><span class="av"></span><span class="ln" style="max-width:' + (68 - i * 9) + '%"></span><span class="pill">' + labels[i] + '</span></div>';
    return out;
  }
  var wave = '<div class="wave">' + Array.apply(null, Array(22)).map(function (_, i) { return '<i style="--n:' + ((i * 7) % 12) + '"></i>'; }).join('') + '</div>';
  var screens = {
    chat: ['Policy assistant', '<div class="bub me2">How many casual leaves do I get?</div><div class="bub">Here is the answer from the approved leave policy.</div><span class="src">Source: Leave policy document</span><div class="field">Ask about a policy…</div>'],
    voice: ['Voice booking', wave + '<div class="bub">“I would like an appointment tomorrow.”</div><div class="row">Calendar event<span class="pill">Created</span></div><div class="row">Confirmation email<span class="pill">Sent</span></div>'],
    reception: ['AI receptionist', '<div class="bub">Hello! How can I help you today?</div><div class="bub me2">What are your timings?</div><div class="bub">Here are our working hours.</div><div class="row">Complex case<span class="pill">To a person</span></div>'],
    approve: ['Requisitions', '<div class="steps"><span class="on">Raised</span><span class="on">Approval</span><span>Order</span><span>Done</span></div>' + rows(3, ['Approved', 'Pending', 'In review'])],
    form: ['Daily report', '<div class="field">Site / location</div><div class="field">Work done today</div><div class="field">Add photo</div><div class="do">Submit report</div>'],
    table: ['Asset register', rows(4, ['Assigned', 'In store', 'Assigned', 'Repair'])],
    people: ['Staff directory', '<div class="field">Search staff…</div>' + rows(3, ['Working', 'On field', 'On leave'])],
    chart: ['Director view', '<div class="kpis"><span>Pipeline<i class="ln"></i></span><span>Attendance<i class="ln"></i></span><span>Tally<i class="ln"></i></span></div><div class="bars">' + [38, 55, 46, 70, 62, 84, 74, 92].map(function (h) { return '<i style="--h:' + h + '%"></i>'; }).join('') + '</div>'],
    flow: ['Lead workflow', '<div class="node"><b></b>Capture lead</div><div class="node"><b></b>Enrich via API</div><div class="node"><b></b>Save to sheet</div><div class="node"><b></b>Email + voice follow-up</div>'],
    news: ['News automation', '<div class="node"><b></b>Collect news</div><div class="node"><b></b>AI processing</div><div class="row"><span class="av"></span><span class="ln"></span><span class="pill">Maharashtra</span></div><div class="row"><span class="av"></span><span class="ln" style="max-width:55%"></span><span class="pill">Ready</span></div>'],
    gauge: ['Risk model', '<div class="gauge"></div><div class="big">~85% accuracy</div><div class="steps"><span>BMI</span><span>Glucose</span><span>BP</span><span>Age</span></div>'],
    remote: ['Remote access', '<div class="screen"><u>⇄</u><strong>Secure session</strong><small>Details on request</small></div>']
  };
  var clips = [];
  all('.proj').forEach(function (card) {
    var demo = card.dataset.demo;
    if (demo) {
      var box = document.createElement('div');
      box.className = 'mock';
      box.innerHTML = '<div class="top"><s></s><s></s><s></s><span>Demo app</span><small>Sample data</small></div><video muted loop playsinline preload="none" poster="assets/demo/' + demo + '.webp" src="assets/demo/' + demo + '.mp4" aria-label="Screen recording of a demo app"></video>';
      var video = box.querySelector('video');
      if (calm) video.controls = true; else clips.push(video);
      card.appendChild(box);
      return;
    }
    var s = screens[card.dataset.mock];
    if (!s) return;
    var el = document.createElement('div');
    el.className = 'mock';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="top"><s></s><s></s><s></s><span>' + s[0] + '</span><small>Illustration</small></div><div class="body">' + s[1] + '</div>';
    card.appendChild(el);
  });
  all('.stack').forEach(function (stack) {
    Array.prototype.forEach.call(stack.children, function (card, i) { card.style.setProperty('--i', i); });
  });
  /* a sticky card reports its stuck position, so jump to a card through its stack */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#p-"]');
    if (!a) return;
    var card = $(a.getAttribute('href')), stack = card.parentNode;
    var y = stack.getBoundingClientRect().top + window.scrollY;
    for (var el = stack.firstElementChild; el && el !== card; el = el.nextElementSibling) y += el.offsetHeight + parseFloat(getComputedStyle(stack).rowGap || 0);
    e.preventDefault();
    var offset = 92 + (parseInt(card.style.getPropertyValue('--i'), 10) || 0) * 20;
    window.scrollTo({ top: y - offset, behavior: calm ? 'auto' : 'smooth' });
    history.replaceState(null, '', a.getAttribute('href'));
  });

  /* clips play only while on screen */
  if ('IntersectionObserver' in window) {
    var vo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { var p = en.target.play(); if (p) p.catch(function () {}); } else en.target.pause();
      });
    }, { threshold: 0.35 });
    clips.forEach(function (v) { vo.observe(v); });
  }

  /* demo player */
  var player = $('#player'), pv = $('#player-video');
  all('.shot').forEach(function (shot) {
    shot.addEventListener('click', function () {
      var n = shot.dataset.clip;
      $('#player-h').textContent = shot.querySelector('.shot-name').textContent;
      pv.poster = 'assets/demo/' + n + '.webp';
      pv.src = 'assets/demo/' + n + '.mp4';
      player.showModal();
      var p = pv.play(); if (p) p.catch(function () {});
    });
  });
  player.querySelector('.close').addEventListener('click', function () { player.close(); });
  player.addEventListener('click', function (e) { if (e.target === player) player.close(); });
  player.addEventListener('close', function () { pv.pause(); });

  /* timeline year */
  var big = $('#big-year'), items = all('.timeline li'), current = null;
  function pick() {
    var mark = window.innerHeight * (window.innerWidth > 960 ? 0.35 : 0.55), active = items[0];
    items.forEach(function (li) { if (li.getBoundingClientRect().top < mark) active = li; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) active = items[items.length - 1];
    if (active === current) return;
    current = active;
    items.forEach(function (li) { li.classList.toggle('on', li === active); });
    var year = active.dataset.year;
    if (big.textContent === year) return;
    if (calm) { big.textContent = year; return; }
    big.classList.add('swap');
    setTimeout(function () { big.textContent = current.dataset.year; big.classList.remove('swap'); }, 200);
  }

  /* current nav link */
  var links = all('nav.primary a');
  function spy() {
    var found = null;
    links.forEach(function (a) { var s = $(a.getAttribute('href')); if (s && s.getBoundingClientRect().top < window.innerHeight * 0.45) found = a; });
    links.forEach(function (a) { if (a === found) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    setTimeout(function () { ticking = false; pick(); spy(); }, 60);
  }, { passive: true });
  pick(); spy();

  /* reveal on scroll */
  var rev = all('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.08 });
    rev.forEach(function (el) { io.observe(el); });
  } else { rev.forEach(function (el) { el.classList.add('in'); }); }

  /* contact: opens the visitor's own email app */
  $('#letter').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('#f-name').value.trim(), msg = $('#f-msg').value.trim();
    window.location.href = 'mailto:rushikeshnargale11@gmail.com?subject=' + encodeURIComponent('Project enquiry from ' + name) + '&body=' + encodeURIComponent(msg + '\n\n' + name);
  });
})();
