(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var gate = document.getElementById('gate');
  var splash = document.getElementById('splash');
  var lenis = null, ready = false, splashDone = !splash || reduce;

  if (reduce && splash) splash.remove();

  /* ---------- Smooth scroll (Lenis). Kalau CDN gagal, pakai smooth bawaan CSS ---------- */
  if (!reduce && typeof Lenis === 'function') {
    lenis = new Lenis({
      duration: 1.2,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      touchMultiplier: 1.5
    });
    lenis.stop();
    (function raf(time) { lenis.raf(time); requestAnimationFrame(raf); })(0);
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      var target = id === '#top' ? 0 : (id.length > 1 ? document.querySelector(id) : null);
      if (target === null || !lenis) return;
      e.preventDefault();
      lenis.scrollTo(target, {
        offset: target === 0 ? 0 : -62,
        duration: 1.5,
        easing: function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
      });
    });
  });

  /* ---------- Splash -> gerbang usia -> situs ---------- */
  function gateOpen() { return gate && !gate.classList.contains('hide'); }
  function check() {
    if (ready) return;
    if (splashDone && !gateOpen()) {
      ready = true;
      root.classList.add('ready');
      document.body.style.overflow = '';
      if (lenis) lenis.start();
    }
  }
  if (!ready) document.body.style.overflow = 'hidden';
  if (gate) new MutationObserver(check).observe(gate, { attributes: true, attributeFilter: ['class'] });

  if (splash && !reduce) {
    splash.addEventListener('animationstart', function (e) {
      if (e.target === splash && e.animationName === 'splashOut') setTimeout(function () { splashDone = true; check(); }, 350);
    });
    splash.addEventListener('animationend', function (e) {
      if (e.target === splash && e.animationName === 'splashOut') splash.remove();
    });
    setTimeout(function () { if (splash.parentNode) splash.remove(); splashDone = true; check(); }, 5000);
  }
  check();

  /* ---------- Parallax hero + highlight menu ---------- */
  var heroC = document.querySelector('.hero-content');
  var heroV = document.querySelector('.hero-video');
  var links = {};
  document.querySelectorAll('nav a[href^="#"]').forEach(function (a) { links[a.getAttribute('href')] = a; });
  function clearCurrent() { Object.keys(links).forEach(function (k) { links[k].removeAttribute('aria-current'); }); }

  function onScroll() {
    var y = window.scrollY, vh = window.innerHeight;
    if (y < vh * .5) clearCurrent();
    if (reduce || y > vh * 1.2) return;
    var p = Math.min(1, y / (vh * .8));
    if (heroC) { heroC.style.transform = 'translate3d(0,' + (y * .28) + 'px,0)'; heroC.style.opacity = Math.max(0, 1 - p * 1.2); }
    if (heroV) heroV.style.transform = 'translate3d(0,' + (y * .18) + 'px,0) scale(' + (1 + p * .06) + ')';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    var secObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        clearCurrent();
        var a = links['#' + e.target.id];
        if (a) a.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('.block[id]').forEach(function (s) { secObs.observe(s); });
  }

  /* ---------- Reveal saat digulir + hitung naik angka ---------- */
  function countUp(dd) {
    var raw = dd.textContent.trim();
    var num = parseInt(raw.replace(/\D/g, ''), 10);
    if (isNaN(num)) return;
    var dots = raw.indexOf('.') > -1, t0 = null;
    (function step(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / 1600);
      var v = Math.round(num * (1 - Math.pow(1 - k, 3)));
      dd.textContent = dots ? v.toLocaleString('id-ID') : String(v);
      if (k < 1) requestAnimationFrame(step);
    })(performance.now());
  }

  if (!('IntersectionObserver' in window) || reduce) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      el.classList.add('in');
      io.unobserve(el);
      if (el.matches('.facts > div')) { var dd = el.querySelector('dd'); if (dd) countUp(dd); }
    });
  }, { threshold: .15, rootMargin: '0px 0px -6% 0px' });

  ['.block h2', '.cols > :not(.facts)', '.facts > div', '.prod > img', '.tbl thead tr', '.tbl tbody tr', '.note', '.foot-grid > *', '.warn', '.foot small']
    .forEach(function (sel) {
      var count = new Map();
      document.querySelectorAll(sel).forEach(function (el) {
        var i = count.get(el.parentNode) || 0;
        count.set(el.parentNode, i + 1);
        el.classList.add('rv');
        if (el.matches('.prod > img')) el.classList.add('rv-img');
        el.style.setProperty('--d', (Math.min(i, 6) * .1) + 's');
        io.observe(el);
      });
    });
})();