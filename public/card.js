/* Noor Mahal: puts the client's details on the page, then opens the jaali doors, runs the scratch card, the lantern chain and the countdown, and takes replies. */
(function () {
  var D = window.__NM, T = D.t || {};
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function lines(e, v) { e.textContent = v || ''; if (String(v || '').indexOf('\n') >= 0) e.style.whiteSpace = 'pre-line'; }
  function maps(q) { q = String(q || '').trim(); return /^https?:\/\//.test(q) ? q : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q); }

  /* words, names and the date */
  $$('[data-t]').forEach(function (e) { var v = T[e.getAttribute('data-t')]; if (typeof v === 'string') lines(e, v); });
  /* families: a card shows only with names in it, and the section only when a card has names */
  (function () { var g = !!String(T.famG || '').trim(), b = !!String(T.famB || '').trim(), fg = $('#famG'), fb = $('#famB'), s = $('#sFamily'); if (fg) fg.hidden = !g; if (fb) fb.hidden = !b; if (s) s.hidden = !g && !b; })();
  $$('[data-ph]').forEach(function (e) { e.placeholder = T[e.getAttribute('data-ph')] || ''; });
  $$('[data-n]').forEach(function (e) { e.textContent = D['n' + e.getAttribute('data-n')] || ''; });
  var when = new Date(D.iso || '2027-02-14T16:00:00+05:30'); if (isNaN(when)) when = new Date('2027-02-14T16:00:00+05:30');
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var dd = { weekday: DAY[when.getDay()], day: when.getDate(), month: MON[when.getMonth()], year: when.getFullYear(), long: DAY[when.getDay()] + ' · ' + when.getDate() + ' ' + MON[when.getMonth()] + ' ' + when.getFullYear() };
  $$('[data-d]').forEach(function (e) { e.textContent = dd[e.getAttribute('data-d')]; });
  document.title = (D.n1 || '') + ' & ' + (D.n2 || '') + ' · Nikah Invitation';

  /* events on the lantern chain */
  var ICON = { lantern: 'lantern', scroll: 'icon-scroll', table: 'icon-table', dome: 'icon-dome' }, ORDER = ['lantern', 'scroll', 'table', 'dome'];
  (D.events || []).filter(function (x) { return x && String(x.name || '').trim(); }).forEach(function (x, i) {
    var li = el('li', 'ev'), c = el('div', 'c'), im = el('img', 'ic'); im.src = 'assets/' + ICON[ICON[x.icon] ? x.icon : ORDER[i % 4]] + '.webp'; im.alt = '';
    c.append(im, el('p', 't', x.time || ''), el('h3', '', x.name), el('p', '', x.desc || '')); li.append(c); $('#evList').append(li);
  });
  if (!$('#evList').children.length) $('#sDay').style.display = 'none';

  /* venue passes */
  var ROMAN = ['i', 'ii', 'iii', 'iv', 'v', 'vi'], first = '';
  var CAL = '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>', PIN = '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
  (D.venues || []).filter(function (v) { return v && String(v.name || '').trim(); }).forEach(function (v, i) {
    var q = v.map || String(v.addr || '').split('\n').pop(); if (!first) first = q;
    var c = el('div', 'place rv'), pic = el('div', 'pic'), tag = el('span', 'tag'), gf = el('img'); gf.src = 'assets/gold-flower.webp'; gf.alt = '';
    pic.style.backgroundImage = 'url("' + (v.photo || 'assets/palace-night.webp') + '")'; if (/arch-painting/.test(v.photo || '')) pic.style.backgroundPosition = 'center 62%';
    tag.append(gf, document.createTextNode(v.kind || '')); pic.append(el('span', 'num', ROMAN[i] || ''), tag);
    var bd = el('div', 'bd'), r1 = el('div', 'row'), r2 = el('div', 'row'), w1 = el('div'), w2 = el('div');
    r1.innerHTML = CAL; w1.append(el('b', '', T.whenL || 'When'), document.createTextNode(v.when || '')); r1.append(w1);
    r2.innerHTML = PIN; w2.append(el('b', '', T.whereL || 'Where')); var ad = el('span'); lines(ad, v.addr); w2.append(ad); r2.append(w2);
    var a = el('a', 'btn' + (i % 2 ? ' gold' : ''), T.mapBtn || 'Open in Maps'); a.target = '_blank'; a.rel = 'noopener'; a.href = maps(q);
    bd.append(el('h3', '', v.name), r1, r2, a); c.append(pic, el('div', 'cut'), bd); $('#venList').append(c);
  });
  if (first && !/^https?:\/\//.test(first)) $('#map').src = 'https://www.google.com/maps?q=' + encodeURIComponent(first) + '&output=embed'; else $('#map').parentNode.style.display = 'none';
  if (!$('#venList').children.length) $('#sVenues').style.display = 'none';

  /* pictures, the couple and the dress code, which stays hidden until it is turned on */
  (D.gallery || []).filter(Boolean).slice(0, 12).forEach(function (src) { var f = el('figure', 'rv'), im = el('img'); im.src = src; im.alt = ''; f.append(im); $('#gallery').append(f); });
  if (!$('#gallery').children.length) $('#sStory').style.display = 'none';
  if (D.couple) $('#couple').src = D.couple; else $('#couple').parentNode.style.display = 'none';
  if (!D.dressShow) $('#sDress').style.display = 'none';

  var gate = $('#gate'), song = $('#song'), music = $('#music');
  /* the song starts loading straight away, so it can play the moment the doors are touched */
  if (D.song) { song.preload = 'auto'; song.src = D.song; song.load(); music.hidden = false; }
  function play() { if (D.song && song.paused) song.play().then(function () { music.classList.add('on'); }).catch(function () {}); }
  /* the seal lifts, the jaali doors open on the arch and the names, then the page opens */
  function open() {
    if (gate.classList.contains('open')) return;
    gate.classList.add('open'); play(); shower(22, 34);
    setTimeout(function () { document.body.classList.remove('locked'); reveal(); drawChain(); paintFoil(); }, 3600);
  }
  gate.addEventListener('pointerdown', play);
  gate.addEventListener('click', open);
  gate.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  music.addEventListener('click', function () { if (song.paused) play(); else { song.pause(); music.classList.remove('on'); } });

  var box = $('#petals');
  function drop(tag, s, delay) {
    var p = document.createElement(tag); p.style.left = Math.random() * 100 + 'vw';
    if (tag === 'i') { p.style.width = s + 'px'; p.style.height = s * 1.2 + 'px'; }
    p.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px'); p.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg');
    p.style.animationDuration = 5 + Math.random() * 5 + 's'; p.style.animationDelay = delay + 's';
    p.addEventListener('animationend', function () { this.remove(); }); box.appendChild(p);
  }
  function shower(a, b) { for (var i = 0; i < a; i++) drop('i', 12 + Math.random() * 14, Math.random() * 2.5); for (var j = 0; j < b; j++) drop('b', 0, Math.random() * 3); }
  setInterval(function () { if (gate.classList.contains('open') && !document.hidden) shower(1, 3); }, 7000);

  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12 }) : null;
  function reveal() { document.querySelectorAll('.rv').forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); }); }

  /* the lantern chain: the lantern follows the scroll, swings a little, and lights the events it passes */
  var chain = $('#chain'), lamp = chain.querySelector('.lamp'), lit = chain.querySelector('.lit-line'), evs = [].slice.call(chain.querySelectorAll('.ev')), stops = [];
  function drawChain() { stops = evs.map(function (e) { return e.offsetTop + 30; }); moveChain(); }
  function moveChain() {
    var r = chain.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * .5 - r.top) / r.height)), y = p * (chain.offsetHeight - 80);
    lit.style.height = y + 'px';
    lamp.style.transform = 'translateY(' + y + 'px) rotate(' + Math.sin(p * 18) * 6 + 'deg)';
    evs.forEach(function (e, i) { e.classList.toggle('lit', y + 40 >= stops[i]); });
  }
  addEventListener('scroll', function () { requestAnimationFrame(moveChain); }, { passive: true });
  addEventListener('resize', drawChain); drawChain();

  /* countdown: the ring goes round once a minute */
  var ring = document.querySelector('.medal .fg'), C = 2 * Math.PI * 110; ring.style.strokeDasharray = C;
  function pad(v) { return String(v).padStart(2, '0'); }
  function tick() {
    var s = Math.max(0, Math.floor((when - Date.now()) / 1000));
    $('#cDays').textContent = Math.floor(s / 86400); $('#cH').textContent = pad(Math.floor(s / 3600) % 24); $('#cM').textContent = pad(Math.floor(s / 60) % 60); $('#cS').textContent = pad(s % 60);
    ring.style.strokeDashoffset = C * (1 - (60 - s % 60) / 60);
  }
  tick(); setInterval(tick, 1000);

  /* scratch to reveal: a soft brush, gaps on a fast drag filled in, progress counted on a grid;
     part way the foil catches the light, then it melts away, the date springs up and gold falls */
  var card = $('#scCard'), foil = $('#foil'), fx = foil.getContext('2d'), shine = $('#shine'), conf = $('#confetti'), fw = 0, fh = 0, drawing = false, last = null, done = false, touched = {}, cells = 0;
  function paintFoil() {
    if (done) return; var d = devicePixelRatio || 1; fw = foil.offsetWidth; fh = foil.offsetHeight; if (!fw) return;
    foil.width = fw * d; foil.height = fh * d; fx.setTransform(d, 0, 0, d, 0, 0); fx.globalCompositeOperation = 'source-over';
    var g = fx.createLinearGradient(0, 0, fw, fh); g.addColorStop(0, '#d4af37'); g.addColorStop(.3, '#e6c27a'); g.addColorStop(.5, '#c9a227'); g.addColorStop(.7, '#fdf2a9'); g.addColorStop(1, '#aa771c');
    fx.fillStyle = g; fx.fillRect(0, 0, fw, fh);
    for (var i = 0; i < fw * fh * .04; i++) { fx.fillStyle = Math.random() > .5 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.05)'; fx.fillRect(Math.random() * fw, Math.random() * fh, 1, 1); }
    fx.globalAlpha = .5; fx.fillStyle = '#7a5a20'; fx.font = '500 11px Jost, sans-serif'; fx.textAlign = 'center';
    fx.fillText('\u2726  SCRATCH HERE  \u2726', fw / 2, fh * .55); fx.globalAlpha = 1;
  }
  function rub(x, y) {
    var r = fw * .11, f = fx.createRadialGradient(x, y, 0, x, y, r);
    f.addColorStop(0, 'rgba(0,0,0,1)'); f.addColorStop(.4, 'rgba(0,0,0,.8)'); f.addColorStop(.8, 'rgba(0,0,0,.2)'); f.addColorStop(1, 'rgba(0,0,0,0)');
    fx.globalCompositeOperation = 'destination-out'; fx.fillStyle = f; fx.beginPath(); fx.arc(x, y, r, 0, Math.PI * 2); fx.fill();
  }
  function scratch(e) {
    if (done) return; var b = foil.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * fw, y = (e.clientY - b.top) / b.height * fh, from = last || { x: x, y: y };
    var steps = Math.max(1, Math.ceil(Math.hypot(x - from.x, y - from.y) / (fw * .02)));
    for (var i = 0; i <= steps; i++) {
      var px = from.x + (x - from.x) * i / steps, py = from.y + (y - from.y) * i / steps; rub(px, py);
      var cx = Math.floor(px / fw * 10), cy = Math.floor(py / fh * 10); if (cx < 1 || cx > 8 || cy < 1 || cy > 8) continue;
      var k = cx + ',' + cy; if (!touched[k]) { touched[k] = true; cells++; }
    }
    last = { x: x, y: y }; var pct = cells / 64 * 100;
    if (pct > 16 && shine.hidden) shine.hidden = false;
    if (pct > 30) revealDate();
  }
  function revealDate() {
    if (done) return; done = true;
    foil.classList.add('cleared'); card.classList.add('open'); $('#scHint').classList.add('gone'); shine.hidden = true; $('#dateBox').classList.add('revealed');
    flakes(conf, 260);
  }
  foil.addEventListener('pointerdown', function (e) { drawing = true; last = null; foil.setPointerCapture(e.pointerId); scratch(e); });
  foil.addEventListener('pointermove', function (e) { if (drawing) scratch(e); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (t) { foil.addEventListener(t, function () { drawing = false; last = null; }); });
  foil.addEventListener('touchmove', function (e) { if (!done) e.preventDefault(); }, { passive: false });
  var lastW = 0; addEventListener('resize', function () { if (!done && foil.offsetWidth !== lastW) { lastW = foil.offsetWidth; paintFoil(); } });
  /* gold flakes, drawn as four-sided slivers so they read as foil */
  function flakes(cv, n) {
    var b = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2), c = cv.getContext('2d'), P = [], COL = ['#d4af37', '#f3e2b5', '#c9a45c', '#fff3c4', '#e8a3b8'];
    cv.width = b.width * d; cv.height = b.height * d;
    for (var i = 0; i < n; i++) P.push({ x: Math.random() * b.width, y: -Math.random() * b.height * .6, vx: Math.random() * 8 - 4, vy: 3 + Math.random() * 5, s: 2 + Math.random() * 5, col: COL[i % COL.length], a: .6 + Math.random() * .4, sp: Math.random() * 20 - 10, t: Math.random() * 360 });
    var time = 0;
    (function frame() {
      time += .016; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); var alive = false;
      P.forEach(function (p) {
        if (p.a <= 0) return; alive = true; p.x += p.vx + Math.sin(time * 5 + p.y * .01) * .5; p.y += p.vy; p.t += p.sp; if (p.y > b.height * .35) p.a -= .02;
        if (p.y < -p.s * 2) return; var a = p.t * Math.PI / 180, co = Math.cos(a) * d, si = Math.sin(a) * d;
        c.setTransform(co, si, -si, co, p.x * d, p.y * d); c.globalAlpha = Math.max(0, p.a); c.fillStyle = p.col;
        c.beginPath(); c.moveTo(-p.s, -p.s * .5); c.lineTo(p.s * .8, -p.s); c.lineTo(p.s, p.s * .8); c.lineTo(-p.s * .5, p.s); c.closePath(); c.fill();
      });
      if (alive) requestAnimationFrame(frame); else { cv.width = 0; cv.height = 0; }
    })();
  }
  /* sparks drifting up behind the arch */
  var sp = $('#sparks'); for (var q = 0; q < 26; q++) { var k2 = document.createElement('i'), z = 2 + Math.random() * 4; k2.style.cssText = 'left:' + Math.random() * 100 + '%;width:' + z + 'px;height:' + z + 'px;animation-duration:' + (8 + Math.random() * 10) + 's;animation-delay:' + (-Math.random() * 15) + 's'; sp.appendChild(k2); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(paintFoil); paintFoil();

  $('#rsvp').addEventListener('submit', function (e) {
    e.preventDefault(); var n = $('#rName');
    if (!n.value.trim()) { n.focus(); n.placeholder = 'Please write your name'; return; }
    var f = new FormData(this);
    var yes = f.get('attend') === 'Yes', msg = 'RSVP — ' + (D.n1 || '') + ' & ' + (D.n2 || '') + "'s wedding (" + dd.day + ' ' + dd.month + ' ' + dd.year + ')'
      + '\nName: ' + n.value.trim() + '\nAttending: ' + (yes ? 'Yes' : 'No') + '\nGuests: ' + (yes ? f.get('guests') : 0) + '\nNote: ' + (String(f.get('message') || '').trim() || '-');
    window.open('https://wa.me/917025423395' + '?text=' + encodeURIComponent(msg), '_blank');
    this.style.display = 'none'; $('#thanks').style.display = 'block';
  });
})();
