(function () {
  'use strict';

  /* ---------- Gerbang usia 21+ ---------- */
  var gate = document.getElementById('gate');
  var KEY = 'yanmu-age-ok';
  try { if (localStorage.getItem(KEY) === '1') gate.classList.add('hide'); } catch (e) {}
  if (!gate.classList.contains('hide')) document.body.style.overflow = 'hidden';

  document.getElementById('yes').addEventListener('click', function () {
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
    gate.classList.add('hide');
    document.body.style.overflow = '';
    playVideo();
  });
  document.getElementById('no').addEventListener('click', function () {
    document.getElementById('deny').style.display = 'block';
  });

  /* ---------- Header: transparan di atas, solid saat digulir ---------- */
  var header = document.getElementById('header');
  function onScroll() { header.classList.toggle('solid', window.scrollY > 60); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Menu HP ---------- */
  var nav = document.getElementById('nav');
  var menuBtn = document.getElementById('menuBtn');
  function closeMenu() { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') closeMenu(); });

  /* ---------- Bahasa ID / EN ---------- */
  var EN = {
    'gate.h': 'This site is for adult smokers only',
    'gate.p': 'You must be 21 years or older to continue.',
    'gate.yes': 'I am 21 or older',
    'gate.no': 'I am under 21',
    'gate.deny': 'Sorry, you cannot access this site yet.',
    'nav.about': 'About Us', 'nav.products': 'Products', 'nav.media': 'Media & Publications', 'nav.career': 'Careers',
    'btn.contact': 'Contact Us',
    'hero.title': 'Growing Together with Yanmu',
    'hero.sub1': 'Keeping the blend, rolling each one by hand',
    'hero.sub2': 'Since 1978, working with honesty and patience.',
    'scroll': 'Scroll to explore',
    'about.h': 'About Yanmu',
    'about.p1': 'PT Yanmu Kretek Nusantara has made kretek in Kudus since 1978. From a home business with ten rollers, more than a thousand people now work with us, most of them from Kudus and the surrounding area.',
    'about.p2': 'Our tobacco comes from partner farmers in Temanggung, Kendal, and Lombok, and every batch of raw material is tested in our laboratory before processing.',
    'f.founded': 'Founded', 'f.staff': 'Employees', 'f.products': 'Products',
    'prod.h': 'Products',
    't.product': 'Product', 't.type': 'Type', 't.pack': 'Contents',
    'type.skt': 'Hand-rolled kretek, unfiltered', 'type.skm': 'Machine-made kretek, filtered',
    'n12': '12 sticks', 'n16': '16 sticks', 'n20': '20 sticks',
    'prod.note': 'All products are intended for adult smokers aged 21 and over.',
    'media.h': 'Media & Publications',
    'c.award': 'Award', 'c.partner': 'Partnership',
    'n1': 'Yanmu maintains its testing laboratory accreditation',
    'n2': 'Yanmu scholarships for 100 students in Kudus Regency',
    'n3': 'Partner tobacco farmers in Temanggung complete a good harvest',
    'career.h': 'Careers',
    'career.p': 'Send your CV and cover letter, stating the position you are applying for. The selection process is free of charge.',
    'career.warn': 'Beware of fraud. Yanmu never asks for money during recruitment.',
    'contact.h': 'Contact',
    'warn': 'WARNING: SMOKING CAUSES CANCER, HEART ATTACK, IMPOTENCE, AND PREGNANCY AND FETAL DISORDERS.',
    'rights': 'All rights reserved.'
  };
  var nodes = document.querySelectorAll('[data-i18n]');
  nodes.forEach(function (el) { el.setAttribute('data-id', el.textContent); });
  var langBtns = document.querySelectorAll('.lang button');

  function setLang(l) {
    nodes.forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      el.textContent = (l === 'en' && EN[k]) ? EN[k] : el.getAttribute('data-id');
    });
    document.documentElement.lang = l;
    langBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === l ? 'true' : 'false'); });
    try { localStorage.setItem('yanmu-lang', l); } catch (e) {}
  }
  langBtns.forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); }); });
  try { var saved = localStorage.getItem('yanmu-lang'); if (saved === 'en') setLang('en'); } catch (e) {}

  /* ---------- Video latar ---------- */
  var video = document.querySelector('.hero-video');
  function playVideo() {
    if (!video) return;
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
  }
  if (video) {
    // Kalau file video belum ada / gagal dimuat, sembunyikan supaya latar gradien tampil.
    var src = video.querySelector('source');
    if (src) src.addEventListener('error', function () { video.style.display = 'none'; });
    video.addEventListener('error', function () { video.style.display = 'none'; });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { video.removeAttribute('autoplay'); video.pause(); }
  }
})();
