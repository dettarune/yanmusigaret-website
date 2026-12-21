(function () {
  'use strict';

  /* ===== Pengaturan cepat ===== */
  var SPLASH_ONCE = false;   // true = splash hanya tampil sekali per sesi browser
  var SMOOTH_SCROLL = true;  // false = scroll bawaan browser
  var PAGE_FLIP = true;      // true = tiap slide terasa seperti halaman terpisah (sekali gulir pindah)
  var SCROLL_RATIO = 1.25;   // makin besar = kartu bergerak makin lambat (butuh scroll lebih panjang)

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var body = document.body;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var easeOut = function (t) { return 1 - Math.pow(1 - t, 3); };
  var easeIO = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

  var gate = document.getElementById('gate');
  var splash = document.getElementById('splash');
  var video = $('.hero-video');
  var splashDone = false;
  var gateDone = false;
  var KEY = 'yanmu-age-ok';

  /* ===== Status: kunci scroll sampai splash selesai dan usia dikonfirmasi ===== */
  function playVideo() {
    if (!video || reduce) return;
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
  }
  function updateState() {
    var ready = splashDone && gateDone;
    body.style.overflow = ready ? '' : 'hidden';
    if (ready) {
      body.classList.add('ready');
      playVideo();
      if (typeof requestFrame === 'function') requestFrame();
    }
  }

  /* ===== Gerbang usia 21+ ===== */
  try { if (localStorage.getItem(KEY) === '1') gate.classList.add('hide'); } catch (e) {}
  gateDone = gate.classList.contains('hide');
  document.getElementById('yes').addEventListener('click', function () {
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
    gate.classList.add('hide');
    gateDone = true;
    updateState();
  });
  document.getElementById('no').addEventListener('click', function () {
    document.getElementById('deny').style.display = 'block';
  });

  /* ===== Splash screen ===== */
  function finishSplash() {
    if (splashDone) return;
    splashDone = true;
    if (splash && splash.parentNode) splash.parentNode.removeChild(splash);
    updateState();
  }
  if (!splash || reduce) {
    finishSplash();
  } else {
    var tag = document.getElementById('splashTag');
    if (tag) {
      var txt = tag.textContent;
      tag.setAttribute('aria-label', txt);
      tag.textContent = '';
      txt.split('').forEach(function (c, i) {
        var s = document.createElement('span');
        s.className = 'ch' + (c === ' ' ? ' sp' : '');
        s.style.setProperty('--i', i);
        s.setAttribute('aria-hidden', 'true');
        s.textContent = c === ' ' ? '\u00a0' : c;
        tag.appendChild(s);
      });
    }
    try {
      if (SPLASH_ONCE) {
        if (sessionStorage.getItem('yanmu-splash') === '1') finishSplash();
        else sessionStorage.setItem('yanmu-splash', '1');
      }
    } catch (e) {}
    splash.addEventListener('animationend', function (e) {
      if (e.target === splash && /splashOut/.test(e.animationName)) finishSplash();
    });
    splash.addEventListener('click', function () { splash.classList.add('skip'); });
    setTimeout(finishSplash, 5500); // jaga-jaga kalau animasi gagal
  }

  /* ===== Menu HP ===== */
  var header = document.getElementById('header');
  var nav = document.getElementById('nav');
  var menuBtn = document.getElementById('menuBtn');
  function closeMenu() { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    header.classList.remove('hide');
  });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') closeMenu(); });

  /* ===== Bahasa ID / EN ===== */
  var EN = {
    'gate.h': 'This site is for adult smokers only',
    'gate.p': 'You must be 21 years or older to continue.',
    'gate.yes': 'I am 21 or older',
    'gate.no': 'I am under 21',
    'gate.deny': 'Sorry, you cannot access this site yet.',
    'nav.about': 'About Us', 'nav.products': 'Products', 'nav.media': 'Media & Publications', 'nav.career': 'Careers',
    'btn.contact': 'Contact Us',
    'hero.title': 'Growing Together with Yanmu',
    'hero.sub1': 'Preserving the legendary heritage of Nusantara kretek',
    'hero.sub2': 'Since 2010, enjoy the taste of Nusantara cigarettes.',
    'scroll': 'Scroll to explore',
    'about.h': 'About Yanmu',
    'about.p1': "PT Arta Rinis Sejahtera's journey in the tobacco industry since 2010. Starting from supplying Nusantara tobacco, it now offers Kretek Cigarette products that carry on the taste of Nusantara cigarettes.",
    'j.next': 'See our journey', 'j.k': "Yanmu's Journey",
    's1.l': 'The beginning', 's1.t': "Yanmu's journey begins", 's1.d': 'From 2010, supplying tobacco from the hands of farmers to industry.',
    's2.l': 'Business expansion', 's2.t': 'PT Arta Rinis Sejahtera is founded', 's2.d': 'In 2026, to expand the business.',
    'now': 'Now', 's3.l': 'Yanmu products', 's3.t': 'Yanmu products released', 's3.d': 'Hand-rolled Kretek Cigarette (SKT), 12 sticks.',
    's4.l': 'Innovation', 's4.t': 'New kretek product innovation',
    'soon': 'Coming Soon',
    'prod.h': 'Products',
    't.product': 'Product', 't.type': 'Type', 't.pack': 'Contents',
    'type.skt': 'Hand-rolled Kretek Cigarette (SKT)',
    'n12': '12 sticks',
    'prod.note': 'All products are for ages 21 and over.',
    'career.h': 'Careers',
    'career.p': 'Send your CV and cover letter, stating the position you are applying for. The selection process is free of charge.',
    'career.warn': 'Beware of fraud. Yanmu never asks for money during recruitment.',
    'contact.h': 'Contact',
    'warn': 'WARNING: SMOKING CAUSES CANCER, HEART ATTACK, IMPOTENCE, AND PREGNANCY AND FETAL DISORDERS.',
    'rights': 'All rights reserved.'
  };
  var i18nNodes = $$('[data-i18n]');
  i18nNodes.forEach(function (el) { el.setAttribute('data-id', el.textContent); });
  var langBtns = $$('.lang button');
  var s2p = null;                       // paragraf Tentang Yanmu (dipecah per kata, diisi di bawah)
  function setLang(l) {
    i18nNodes.forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      el.textContent = (l === 'en' && EN[k]) ? EN[k] : el.getAttribute('data-id');
    });
    document.documentElement.lang = l;
    langBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === l ? 'true' : 'false'); });
    try { localStorage.setItem('yanmu-lang', l); } catch (e) {}
    if (s2p) { splitWords(s2p); }
  }
  langBtns.forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); requestFrame(); }); });
  try { if (localStorage.getItem('yanmu-lang') === 'en') setLang('en'); } catch (e) {}

  /* ===== Video latar ===== */
  if (video) {
    var vsrc = $('source', video);
    if (vsrc) vsrc.addEventListener('error', function () { video.style.display = 'none'; });
    video.addEventListener('error', function () { video.style.display = 'none'; });
    if (reduce) { video.removeAttribute('autoplay'); video.pause(); }
  }

  /* =====================================================================
     SLIDE: Home -> Tentang Yanmu -> Perjalanan Yanmu.
     Tiap slide ditahan di layar (sticky) selama di-scroll,
     lalu slide berikutnya naik menutupinya.
     ===================================================================== */
  var hero = $('.hero');
  var slides = $$('.slide').map(function (el) {
    return { el: el, pin: $('.slide-pin', el), kind: el.getAttribute('data-slide'), next: el.nextElementSibling };
  });
  var about = slides[0], journey = slides[1];
  var dots = document.getElementById('dots');
  var dotBtns = $$('#dots button');
  var stage = document.getElementById('stage');
  var cards = stage ? $$('.card', stage) : [];
  var M = { on: false };
  var zones = [];
  var lastW = 0, lastH = 0;

  cards.forEach(function (c, i) { c.style.setProperty('--k', i); });

  /* Paragraf dipecah per kata supaya bisa "menyala" satu per satu saat di-scroll */
  var words = [], lastLit = -1;
  function splitWords(el) {
    var t = el.textContent.trim().replace(/\s+/g, ' ');
    el.setAttribute('aria-label', t);
    el.textContent = '';
    words = [];
    t.split(' ').forEach(function (w) {
      var sp = document.createElement('span');
      sp.className = 'w';
      sp.setAttribute('aria-hidden', 'true');
      sp.textContent = w;
      el.appendChild(sp);
      el.appendChild(document.createTextNode(' '));
      words.push(sp);
    });
    lastLit = -1;
  }
  function setLit(n) {
    if (n === lastLit) return;
    for (var i = 0; i < words.length; i++) words[i].classList.toggle('lit', i < n);
    lastLit = n;
  }
  s2p = document.getElementById('s2p');
  if (s2p) splitWords(s2p);

  /* Ukuran & posisi: dihitung ulang saat resize / font selesai dimuat.
     Kartu mulai sebagai tumpukan di sisi kanan, lalu "dibagi" satu per satu ke kiri saat di-scroll. */
  function journeyGeom(s, vw) {
    var n = cards.length, cw = cards[0].offsetWidth;
    var pad = Math.max(clamp(vw * 0.06, 24, 96), (vw - 1310) / 2);   // sama dengan --gutter
    var stackX = vw - pad - cw;                 // posisi tumpukan (kartu paling kanan)
    var minGap = Math.max(18, cw * 0.1);
    s.cw = cw; s.pad = pad; s.stackX = stackX;
    s.step = Math.max(cw + minGap, (stackX - pad) / Math.max(1, n - 1));
    s.overflow = Math.max(0, (n - 1) * s.step - (stackX - pad));      // > 0 hanya di layar sempit: kamera ikut bergeser
    s.L = s.vh * 1.7 + s.overflow * SCROLL_RATIO;
  }

  function measure() {
    if (!slides.length) return;
    if (reduce) {
      slides.forEach(function (s) { s.el.classList.add('is-in'); });
      about.el.classList.add('done');
      return;
    }
    slides.forEach(function (s) { s.el.classList.add('pinned'); });
    var vw = about.pin.clientWidth;
    slides.forEach(function (s) {
      s.vh = s.pin.offsetHeight;
      s.h0 = s.vh * 0.1;                      // jeda sebelum animasi mulai
      s.h1 = s.vh * 0.25;                     // jeda setelah animasi selesai
      if (s.kind === 'about') s.L = s.vh * 1.5;
      else journeyGeom(s, vw);
      s.tot = s.h0 + s.L + s.h1;
      s.el.style.height = (s.vh + s.tot + s.vh) + 'px';           // + 1 layar untuk efek "ditutup"
      if (s.next) s.next.style.marginTop = (-s.vh) + 'px';         // slide berikutnya naik menutupi
    });
    slides.forEach(function (s) {
      s.top = s.el.getBoundingClientRect().top + window.scrollY;
      s.e = s.top + s.tot;                    // animasi selesai di sini
      s.cover = s.e + s.vh;                   // slide berikutnya menutupi penuh di sini
    });
    zones = [{ a: 0, b: slides[0].top }];
    slides.forEach(function (s) { zones.push({ a: s.e, b: s.cover }); });
    M.on = true;
    lastW = window.innerWidth; lastH = window.innerHeight;
  }

  function updateAbout(s, p) {
    var pr = easeIO(clamp(p / 0.5, 0, 1));
    s.pin.style.setProperty('--r', (pr * 82).toFixed(1) + '%');           // foto terbuka seperti iris
    s.pin.style.setProperty('--z', (1.3 - p * 0.25).toFixed(3));          // foto pelan-pelan mengecil
    var wp = clamp((p - 0.12) / 0.72, 0, 1);
    setLit(Math.round(wp * words.length));                                // kata menyala satu per satu
    s.el.classList.toggle('done', p > 0.92);
  }

  function updateJourney(s, p) {
    var n = cards.length;
    var t0 = 0.04, t1 = 0.9, dur = 0.36;                              // jendela waktu "bagi kartu"
    var slot = n > 1 ? (t1 - t0 - dur) / (n - 1) : 0;
    var cam = s.overflow * easeIO(clamp((p - t0) / (t1 - t0), 0, 1));
    cards.forEach(function (c, i) {
      var d = easeIO(clamp((p - (t0 + i * slot)) / dur, 0, 1));       // 0 = masih di tumpukan, 1 = sudah dibagi
      var pile = 1 - d;
      var x = s.stackX + (s.pad + i * s.step - cam - s.stackX) * d + i * 9 * pile;
      var y = -i * 6 * pile - Math.sin(Math.PI * d) * 36;             // sedikit melambung saat meluncur
      var r = i * 1.8 * pile - Math.sin(Math.PI * d) * 4;
      c.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + r.toFixed(2) + 'deg)';
      c.style.zIndex = 10 + (n - i);                                  // kartu pertama di paling atas tumpukan
    });
    s.pin.style.setProperty('--bx', (p * 110).toFixed(1));
  }

  function updateSlides(y) {
    if (!M.on) return;
    slides.forEach(function (s) {
      var sp = y - s.top;
      if (sp > -s.vh * 0.55) s.el.classList.add('is-in');
      if (sp < -s.vh || sp > s.tot + s.vh * 2) return;
      var p = clamp((sp - s.h0) / (s.L || 1), 0, 1);
      s.pin.style.setProperty('--c', clamp((y - s.e) / s.vh, 0, 1).toFixed(3));   // seberapa tertutup oleh slide berikutnya
      if (s.kind === 'about') updateAbout(s, p); else updateJourney(s, p);
    });
    if (dots) {
      var idx = y < about.top - about.vh * 0.5 ? 0 : (y < journey.top - journey.vh * 0.5 ? 1 : 2);
      dotBtns.forEach(function (b, i) { b.classList.toggle('on', i === idx); });
      dots.classList.toggle('off', y > journey.cover - journey.vh * 0.4 || !body.classList.contains('ready'));
    }
  }

  /* ===== Efek berdasarkan posisi scroll ===== */
  var lastY = 0, queued = false;

  function frame() {
    queued = false;
    var y = window.scrollY, vh = window.innerHeight;

    header.classList.toggle('solid', y > 60);
    var down = y > lastY + 2, up = y < lastY - 2;
    if (down && y > vh * 0.6 && !nav.classList.contains('open')) header.classList.add('hide');
    else if (up || y <= 60) header.classList.remove('hide');
    lastY = y;

    if (hero) {
      var p = clamp(y / vh, 0, 1);
      hero.style.setProperty('--p', p.toFixed(4));
      if (video && !reduce && body.classList.contains('ready')) {
        if (p >= 1 && !video.paused) video.pause();
        else if (p < 1 && video.paused) playVideo();
      }
    }
    updateSlides(y);
  }
  function requestFrame() { if (!queued) { queued = true; requestAnimationFrame(frame); } }

  measure();
  updateState();
  frame();
  window.addEventListener('load', function () { measure(); frame(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); frame(); });
  var rT;
  window.addEventListener('resize', function () {
    clearTimeout(rT);
    rT = setTimeout(function () {
      // bar alamat HP yang naik-turun hanya mengubah tinggi sedikit: abaikan
      if (window.innerWidth !== lastW || Math.abs(window.innerHeight - lastH) > 120) measure();
      frame();
    }, 150);
  });

  /* ===== Animasi muncul saat di-scroll (section di bawah slide) ===== */
  var revealSel = [
    '.block > h2', '.cols > *', '.prod > *', '.tbl tbody tr', '.note',
    '.foot-grid > div', '.foot .warn', '.foot small'
  ].join(',');
  var revealEls = $$(revealSel);
  revealEls.forEach(function (el) { el.classList.add('reveal'); });
  revealEls.forEach(function (el) {
    var sibs = [].filter.call(el.parentNode.children, function (c) { return c.classList.contains('reveal'); });
    el.style.setProperty('--d', Math.min(sibs.indexOf(el) * 0.1, 0.5).toFixed(2) + 's');
  });
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* =====================================================================
     SCROLL: roda mouse meluncur halus, dan tiap slide terasa seperti satu halaman
     ===================================================================== */
  var cur = window.scrollY, tgt = cur, anim = false;
  var tw = null, coolUntil = 0, touching = false, idleT = 0, dir = 1, prevY = cur;
  var maxScroll = function () { return Math.max(0, document.documentElement.scrollHeight - window.innerHeight); };
  var canSmooth = SMOOTH_SCROLL && !reduce;
  var canFlip = PAGE_FLIP && !reduce && slides.length > 0;

  // Pindah halus ke posisi y (menu, pindah halaman, titik navigasi)
  function tweenTo(y, dur) {
    y = clamp(y, 0, maxScroll());
    anim = false;
    var from = window.scrollY;
    tw = { from: from, to: y, t0: performance.now(), dur: dur || clamp(Math.abs(y - from) * 0.6, 700, 1600) };
    requestAnimationFrame(tweenStep);
  }
  function tweenStep(now) {
    if (!tw) return;
    var t = Math.min(1, (now - tw.t0) / tw.dur);
    var y = tw.from + (tw.to - tw.from) * easeIO(t);
    window.scrollTo(0, y);
    cur = tgt = y;
    if (t < 1) requestAnimationFrame(tweenStep);
    else { tw = null; coolUntil = performance.now() + 380; cur = tgt = window.scrollY; }
  }
  function goTo(y) {
    if (canSmooth) tweenTo(y);
    else window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
  }

  if (canSmooth) {
    var loop = function () {
      var d = tgt - cur;
      cur += d * 0.085;
      if (Math.abs(d) < 0.4) { cur = tgt; anim = false; }
      window.scrollTo(0, cur);   // tanpa CSS scroll-behavior, ini langsung (tidak bentrok)
      if (anim) requestAnimationFrame(loop);
    };
    var kick = function () { if (!anim) { anim = true; requestAnimationFrame(loop); } };

    window.addEventListener('wheel', function (e) {
      if (e.ctrlKey || e.defaultPrevented || body.style.overflow === 'hidden') return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      var dy = e.deltaMode === 1 ? e.deltaY * 34 : (e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY);
      e.preventDefault();
      if (tw || performance.now() < coolUntil) return;          // sedang pindah halaman

      var y = window.scrollY, i, z;
      if (canFlip) {
        // di zona peralihan antar slide: sekali gulir langsung pindah halaman
        for (i = 0; i < zones.length; i++) {
          z = zones[i];
          if (dy > 0 && y >= z.a - 2 && y < z.b - 2) { tweenTo(z.b, 1100); return; }
          if (dy < 0 && y > z.a + 6 && y <= z.b + 6) { tweenTo(z.a, 1100); return; }
        }
      }
      if (!anim) { cur = y; tgt = y; }
      tgt = clamp(tgt + dy, 0, maxScroll());
      if (canFlip) {
        // berhenti dulu di batas halaman, gulir berikutnya yang memindahkan
        zones.forEach(function (zz) {
          if (dy > 0 && y < zz.a - 2 && tgt > zz.a) tgt = Math.min(tgt, zz.a);
          if (dy < 0 && y > zz.b + 6 && tgt < zz.b) tgt = Math.max(tgt, zz.b);
        });
      }
      kick();
    }, { passive: false });

    window.addEventListener('keydown', function () { tw = null; });
  }

  window.addEventListener('touchstart', function () { touching = true; tw = null; }, { passive: true });
  function touchEnd() { touching = false; clearTimeout(idleT); idleT = setTimeout(settle, 160); }
  window.addEventListener('touchend', touchEnd, { passive: true });
  window.addEventListener('touchcancel', touchEnd, { passive: true });

  // Setelah scroll berhenti (HP, keyboard, scrollbar): kalau nyangkut di antara 2 slide, rapikan
  function settle() {
    if (!canFlip || touching || tw || anim) return;
    var y = window.scrollY;
    for (var i = 0; i < zones.length; i++) {
      var z = zones[i];
      if (y > z.a + 6 && y < z.b - 6) { tweenTo(dir > 0 ? z.b : z.a, 800); return; }
    }
  }

  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    dir = y >= prevY ? 1 : -1;
    prevY = y;
    if (canSmooth && !tw) {
      if (!anim) { cur = tgt = y; }
      else if (Math.abs(y - cur) > 4) { anim = false; cur = tgt = y; }   // user menyeret scrollbar
    }
    clearTimeout(idleT);
    idleT = setTimeout(settle, 160);
    requestFrame();
  }, { passive: true });

  // Klik menu / tombol anchor
  function slideTop(name) {
    if (name === 'tentang') return about.top;
    if (name === 'perjalanan') return journey.top;
    return 0;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href');
    if (id.length < 2) return;
    var el = id === '#top' ? null : document.querySelector(id);
    if (id !== '#top' && !el) return;
    e.preventDefault();
    var y;
    if (id === '#top') y = 0;
    else if (M.on && (id === '#tentang' || id === '#perjalanan')) y = slideTop(id.slice(1));
    else y = el.getBoundingClientRect().top + window.scrollY - 60;
    goTo(y);
  });

  // Titik navigasi halaman di kanan layar
  dotBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      if (!M.on) return;
      goTo(slideTop(b.getAttribute('data-go')));
    });
  });
})();
