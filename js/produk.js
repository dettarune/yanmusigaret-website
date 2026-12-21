(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var body = document.body;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ===== Gerbang usia 21+ (kunci yang sama dengan halaman utama) ===== */
  var gate = document.getElementById('gate');
  var KEY = 'yanmu-age-ok';
  try { if (localStorage.getItem(KEY) === '1') gate.classList.add('hide'); } catch (e) {}
  function enter() {
    body.style.overflow = '';
    requestAnimationFrame(function () {
      body.classList.add('in');
      car.classList.add('in');
      layout(true);
    });
  }
  document.getElementById('yes').addEventListener('click', function () {
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
    gate.classList.add('hide');
    enter();
  });
  document.getElementById('no').addEventListener('click', function () {
    document.getElementById('deny').style.display = 'block';
  });

  /* ===== Menu HP ===== */
  var nav = document.getElementById('nav');
  var menuBtn = document.getElementById('menuBtn');
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  });

  /* ===== Bahasa ID / EN ===== */
  var EN = {
    'gate.h': 'This site is for adult smokers only',
    'gate.p': 'You must be 21 years or older to continue.',
    'gate.yes': 'I am 21 or older',
    'gate.no': 'I am under 21',
    'gate.deny': 'Sorry, you cannot access this site yet.',
    'nav.about': 'About Us', 'nav.products': 'Products', 'nav.media': 'Media & Publications', 'nav.career': 'Careers',
    'btn.contact': 'Contact Us',
    'pr.h': 'A legacy that keeps growing',
    'pr.sub': 'From hand-rolled kretek made with care, to the innovation we are preparing.',
    'f.all': 'All', 'f.skt': 'Hand-rolled Kretek', 'f.soon': 'Coming Soon',
    'pr.unit': 'Products',
    'y.d': 'Hand-rolled kretek, 12 sticks.',
    'c.d': 'A new kretek product is on its way.',
    'soon': 'Coming Soon',
    'btn.detail': 'Details',
    'a.prev': 'Previous', 'a.next': 'Next', 'a.close': 'Close',
    'prod.note': 'All products are for ages 21 and over.',
    'contact.h': 'Contact',
    'warn': 'WARNING: SMOKING CAUSES CANCER, HEART ATTACK, IMPOTENCE, AND PREGNANCY AND FETAL DISORDERS.',
    'rights': 'All rights reserved.'
  };
  var DETAIL = {
    id: {
      yanmu: {
        kick: 'Sigaret Kretek Tangan (SKT)', title: 'Yanmu',
        desc: 'Sigaret kretek tangan isi 12 batang yang menghadirkan cita rasa rokok nusantara, dari PT Arta Rinis Sejahtera, Kudus.',
        facts: [['Jenis', 'Sigaret Kretek Tangan (SKT)'], ['Isi', '12 batang'], ['Produsen', 'PT Arta Rinis Sejahtera']]
      },
      soon: {
        kick: 'Inovasi', title: 'Coming Soon',
        desc: 'Produk kretek baru dari Yanmu sedang kami siapkan. Nantikan kehadirannya.',
        facts: [['Status', 'Segera hadir'], ['Produsen', 'PT Arta Rinis Sejahtera']]
      }
    },
    en: {
      yanmu: {
        kick: 'Hand-rolled Kretek Cigarette (SKT)', title: 'Yanmu',
        desc: 'A 12-stick hand-rolled kretek that carries the taste of Nusantara cigarettes, made by PT Arta Rinis Sejahtera in Kudus.',
        facts: [['Type', 'Hand-rolled Kretek Cigarette (SKT)'], ['Contents', '12 sticks'], ['Producer', 'PT Arta Rinis Sejahtera']]
      },
      soon: {
        kick: 'Innovation', title: 'Coming Soon',
        desc: 'A new kretek product from Yanmu is being prepared. Stay tuned.',
        facts: [['Status', 'Coming soon'], ['Producer', 'PT Arta Rinis Sejahtera']]
      }
    }
  };
  var lang = 'id';
  var i18nNodes = $$('[data-i18n]');
  i18nNodes.forEach(function (el) { el.setAttribute('data-id', el.textContent); });
  var ariaNodes = $$('[data-i18n-aria]');
  ariaNodes.forEach(function (el) { el.setAttribute('data-id-aria', el.getAttribute('aria-label')); });
  var langBtns = $$('.lang button');
  function setLang(l) {
    lang = l;
    i18nNodes.forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      el.textContent = (l === 'en' && EN[k]) ? EN[k] : el.getAttribute('data-id');
    });
    ariaNodes.forEach(function (el) {
      var k = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', (l === 'en' && EN[k]) ? EN[k] : el.getAttribute('data-id-aria'));
    });
    document.documentElement.lang = l;
    langBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === l ? 'true' : 'false'); });
    try { localStorage.setItem('yanmu-lang', l); } catch (e) {}
    layout(true);
  }
  langBtns.forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); }); });

  /* ===== Carousel ===== */
  var car = document.getElementById('car');
  var track = document.getElementById('track');
  var all = $$('.item', track);
  var chips = $$('.chip');
  var prev = document.getElementById('prev');
  var next = document.getElementById('next');
  var pdots = document.getElementById('pdots');
  var cNow = document.getElementById('cNow');
  var cAll = document.getElementById('cAll');
  var idx = 0;
  var dragX = 0;

  function visible() { return all.filter(function (it) { return !it.hidden; }); }

  function layout(instant) {
    var vis = visible();
    if (!vis.length) return;
    idx = Math.max(0, Math.min(idx, vis.length - 1));
    all.forEach(function (it) { it.classList.remove('on', 'is-prev', 'is-next'); });
    vis.forEach(function (it, i) {
      it.classList.toggle('on', i === idx);
      it.classList.toggle('is-prev', i < idx);
      it.classList.toggle('is-next', i > idx);
      it.setAttribute('aria-current', i === idx ? 'true' : 'false');
      $('.btn-detail', it).tabIndex = i === idx ? 0 : -1;
    });
    var a = vis[idx];
    var x = car.clientWidth / 2 - (a.offsetLeft + a.offsetWidth / 2);
    if (instant) {
      track.style.transition = 'none';
      track.style.transform = 'translate3d(' + x + 'px,0,0)';
      void track.offsetWidth;
      track.style.transition = '';
    } else {
      track.style.transform = 'translate3d(' + x + 'px,0,0)';
    }
    track._x = x;
    prev.disabled = idx === 0;
    next.disabled = idx === vis.length - 1;
    cNow.textContent = idx + 1;
    cAll.textContent = vis.length;
    pdots.innerHTML = '';
    vis.forEach(function (_, i) { var d = document.createElement('i'); if (i === idx) d.className = 'on'; pdots.appendChild(d); });
    pdots.style.display = vis.length > 1 ? '' : 'none';
  }
  function go(i) { idx = i; layout(false); }

  prev.addEventListener('click', function () { go(idx - 1); });
  next.addEventListener('click', function () { go(idx + 1); });
  car.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { go(idx - 1); e.preventDefault(); }
    if (e.key === 'ArrowRight') { go(idx + 1); e.preventDefault(); }
  });

  /* Klik kemasan di sisi => jadi aktif */
  var moved = false;
  track.addEventListener('click', function (e) {
    if (moved) { moved = false; return; }
    var it = e.target.closest('.item');
    if (!it || it.classList.contains('on')) return;
    go(visible().indexOf(it));
  });

  /* Geser (mouse / sentuh) */
  var sx = 0, sy = 0, down = false, startX = 0;
  car.addEventListener('pointerdown', function (e) {
    if (e.button !== 0 || e.target.closest('button')) return;
    down = true; moved = false; sx = e.clientX; sy = e.clientY; startX = track._x || 0; dragX = 0;
  });
  window.addEventListener('pointermove', function (e) {
    if (!down) return;
    var dx = e.clientX - sx;
    if (!moved && Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(e.clientY - sy)) {
      moved = true; car.classList.add('drag');
      try { car.setPointerCapture(e.pointerId); } catch (err) {}
    }
    if (moved) { dragX = dx; track.style.transform = 'translate3d(' + (startX + dx) + 'px,0,0)'; }
  });
  function endDrag() {
    if (!down) return;
    down = false;
    car.classList.remove('drag');
    if (moved) {
      if (dragX < -50) idx++; else if (dragX > 50) idx--;
      layout(false);
      setTimeout(function () { moved = false; }, 0);
    }
  }
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  /* Filter */
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      var f = c.dataset.f;
      chips.forEach(function (o) { var on = o === c; o.classList.toggle('on', on); o.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      all.forEach(function (it) { it.hidden = !(f === 'all' || it.dataset.cat === f); });
      idx = 0;
      layout(true);
    });
  });

  var rz;
  window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { layout(true); }, 80); });
  window.addEventListener('load', function () { layout(true); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { layout(true); });

  /* ===== Modal detail ===== */
  var modal = document.getElementById('modal');
  var lastFocus = null;
  function openModal(key) {
    var d = DETAIL[lang][key];
    var src = key === 'yanmu' ? 'assets/image/produk-yanmu.png' : 'assets/image/produk-segera.png';
    document.getElementById('mImg').src = src;
    document.getElementById('mImg').alt = d.title;
    document.getElementById('mKick').textContent = d.kick;
    document.getElementById('mTitle').textContent = d.title;
    document.getElementById('mDesc').textContent = d.desc;
    var dl = document.getElementById('mFacts');
    dl.innerHTML = '';
    d.facts.forEach(function (f) {
      var row = document.createElement('div');
      var dt = document.createElement('dt'); dt.textContent = f[0];
      var dd = document.createElement('dd'); dd.textContent = f[1];
      row.appendChild(dt); row.appendChild(dd); dl.appendChild(row);
    });
    lastFocus = document.activeElement;
    modal.hidden = false;
    body.style.overflow = 'hidden';
    $('.modal-x', modal).focus();
  }
  function closeModal() {
    modal.hidden = true;
    body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$('.btn-detail').forEach(function (b) {
    b.addEventListener('click', function () { openModal(b.dataset.open); });
  });
  modal.addEventListener('click', function (e) { if (e.target.hasAttribute('data-close')) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  /* ===== Mulai ===== */
  try { if (localStorage.getItem('yanmu-lang') === 'en') setLang('en'); } catch (e) {}
  if (gate.classList.contains('hide')) {
    enter();
  } else {
    body.style.overflow = 'hidden';
    layout(true);
  }
})();
