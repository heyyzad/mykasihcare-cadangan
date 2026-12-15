// Interaksi halaman utama reka bentuk 3. Semua bahagian selamat jika elemen tiada.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function swap(list, i) { list.forEach(function (el, k) { el.classList.toggle('on', k === i); }); }

  // header lutsinar -> putih, bar kemajuan skrol, bar bawah telefon
  var hdr = $('.hdr'), sp = $('.sp'), mbar = $('#mbar'), nav = $('.nav'), hero = $('#hero');
  function onScroll() {
    var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    if (hdr) hdr.classList.toggle('solid', y > 40 || (nav && nav.classList.contains('open')));
    if (sp) sp.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    if (mbar && hero) mbar.classList.toggle('show', y > hero.offsetHeight * 0.6);
    journey();
  }
  var burger = $('.burger');
  if (burger) burger.addEventListener('click', function () { setTimeout(onScroll, 0); });

  // HERO: perkataan + gambar bertukar
  var tabs = $$('.hero-tabs button'), bgs = $$('.hero3 .bg img'), rot = $('.hero3 .rot'), cur = 0, timer;
  function heroGo(i) {
    cur = i; swap(bgs, i);
    tabs.forEach(function (t, k) { t.classList.remove('on'); if (k === i) { void t.offsetWidth; t.classList.add('on'); } });
    if (rot) {
      rot.classList.add('out');
      setTimeout(function () { rot.textContent = tabs[i].dataset.word; rot.classList.remove('out'); }, reduce ? 0 : 320);
    }
  }
  function heroAuto() { clearInterval(timer); if (!reduce && tabs.length) timer = setInterval(function () { heroGo((cur + 1) % tabs.length); }, 4500); }
  tabs.forEach(function (t, i) { t.addEventListener('click', function () { heroGo(i); heroAuto(); }); });
  heroAuto();

  // BANTUAN: senarai menukar gambar
  var needs = $$('#needs .need'), needPh = $$('#needs-ph img');
  needs.forEach(function (n, i) {
    function go() { swap(needs, i); swap(needPh, i); }
    n.addEventListener('mouseenter', go); n.addEventListener('focus', go); n.addEventListener('click', go);
  });

  // PERJALANAN: langkah aktif ikut skrol
  var steps = $$('#j-steps .j-step'), jPh = $$('#j-ph img'), jCount = $('#j-count'), jLine = $('.j-line'), jWrap = $('#j-steps'), jCur = -1;
  function journey() {
    if (!steps.length) return;
    var mid = window.innerHeight * 0.55, active = 0;
    steps.forEach(function (s, i) { if (s.getBoundingClientRect().top < mid) active = i; });
    var r = jWrap.getBoundingClientRect();
    jLine.style.height = Math.max(0, Math.min(1, (mid - r.top) / r.height)) * 100 + '%';
    if (active !== jCur) { jCur = active; swap(steps, active); swap(jPh, active); jCount.textContent = '0' + (active + 1); }
  }

  // KALKULATOR IMPAK
  var range = $('#range'), amt = $('#amt'), result = $('#result'), give = $('#give'), presets = $$('#presets button'), impPh = $$('#impact-ph img');
  function impact() {
    var v = +range.value, txt, ph;
    if (v < 30) { txt = '<b>' + Math.round(v / 5) + ' hidangan panas</b> untuk keluarga asnaf.'; ph = 0; }
    else if (v < 100) { var m = Math.floor(v / 30); txt = 'Kelengkapan sekolah untuk <b>' + m + ' murid</b>.'; ph = 1; }
    else if (v < 900) { var k = Math.floor(v / 100); txt = 'Bakul makanan dua minggu untuk <b>' + k + ' keluarga</b>.'; ph = 2; }
    else { txt = '<b>Sebuah katil hospital</b> untuk pesakit terlantar di rumah.'; ph = 3; }
    amt.textContent = 'RM ' + v; result.innerHTML = txt; give.textContent = 'Sumbang RM ' + v; swap(impPh, ph);
    presets.forEach(function (b) { b.classList.toggle('on', +b.dataset.v === v); });
  }
  if (range) {
    range.addEventListener('input', impact);
    presets.forEach(function (b) { b.addEventListener('click', function () { range.value = b.dataset.v; impact(); }); });
    impact();
  }

  // KEMPEN: anak panah + seret dengan tetikus
  var rail = $('#rail');
  if (rail) {
    var step = function (d) { rail.scrollBy({ left: d * Math.min(394, rail.clientWidth * 0.85), behavior: reduce ? 'auto' : 'smooth' }); };
    $('#rail-prev').addEventListener('click', function () { step(-1); });
    $('#rail-next').addEventListener('click', function () { step(1); });
    var down = false, sx = 0, sl = 0, moved = false;
    rail.addEventListener('mousedown', function (e) { down = true; moved = false; sx = e.pageX; sl = rail.scrollLeft; });
    window.addEventListener('mousemove', function (e) {
      if (!down) return; var dx = e.pageX - sx;
      if (Math.abs(dx) > 5) { moved = true; rail.classList.add('drag'); }
      if (moved) rail.scrollLeft = sl - dx;
    });
    window.addEventListener('mouseup', function () { down = false; rail.classList.remove('drag'); });
    rail.addEventListener('click', function (e) { if (moved) { e.preventDefault(); moved = false; } }, true);
  }

  // ULASAN: bertukar setiap 6 saat, atau tekan titik (muncul + kiraan angka diurus oleh site.js)
  var revs = [
    ['"Tiga hari lepas mohon, katil sampai ke rumah. Mak saya dah boleh tidur selesa."', 'Penerima bantuan, Lukut'],
    ['"Saya suka sebab ada laporan. Nampak duit saya jadi apa."', 'Penderma bulanan, Seremban'],
    ['"Pasukan yang tersusun. Setiap agihan ada taklimat dan senarai rumah yang jelas."', 'Sukarelawan, Port Dickson'],
    ['"Anak-anak dapat kasut dan beg baru. Terima kasih MyKasihCare."', 'Ibu tunggal, Chuah']
  ];
  var rq = $('#rev-q'), rc = $('#rev-c'), rd = $('#rev-dots'), ri = 0, rt;
  if (rq) {
    rd.innerHTML = revs.map(function (r, i) { return '<button type="button" aria-label="Ulasan ' + (i + 1) + '"' + (i ? '' : ' class="on"') + '></button>'; }).join('');
    var dots = $$('button', rd);
    var revGo = function (i) {
      ri = i; swap(dots, i); rq.classList.add('out');
      setTimeout(function () { rq.textContent = revs[i][0]; rc.textContent = revs[i][1]; rq.classList.remove('out'); }, reduce ? 0 : 350);
    };
    var revAuto = function () { clearInterval(rt); if (!reduce) rt = setInterval(function () { revGo((ri + 1) % revs.length); }, 6000); };
    dots.forEach(function (d, i) { d.addEventListener('click', function () { revGo(i); revAuto(); }); });
    revAuto();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
})();
