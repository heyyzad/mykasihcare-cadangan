// MyKasihCare mockup v3.1 — interaksi khusus setiap halaman dalam. Dimuat selepas site.js.
(function () {
  var page = document.body.dataset.page;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var smooth = reduce ? 'auto' : 'smooth';
  var icons = function () { if (window.lucide) lucide.createIcons(); };
  var money = function (n) { return 'RM ' + n.toLocaleString('en-MY'); };

  // ---------- BANTUAN: "Mohon bantuan ini" memilih jenis dalam borang ----------
  if (page === 'bantuan') {
    var form = $('#mohon form');
    $$('[data-apply]').forEach(function (b) {
      b.addEventListener('click', function () {
        form.classList.remove('sent'); $('.done', form).hidden = true;
        $$('input[name=jenis]', form).forEach(function (i) { i.checked = i.value === b.dataset.apply; });
        form.mkcCond(); form.mkcStep(0);
        $('#mohon').scrollIntoView({ behavior: smooth });
        mkcToast('Jenis bantuan dipilih: ' + b.dataset.label);
      });
    });
  }

  // ---------- PROGRAM: kad dibuka dalam modal ----------
  if (page === 'program') {
    var dlg = $('#prog-modal');
    $$('#arkib .prog').forEach(function (card) {
      card.tabIndex = 0; card.setAttribute('role', 'button');
      function open() {
        $('.m-grid .ph img', dlg).src = $('img', card).src;
        $('[data-m=meta]', dlg).textContent = $('.meta', card).textContent;
        $('[data-m=title]', dlg).textContent = $('h3', card).textContent;
        $('[data-m=body]', dlg).innerHTML = $('.detail', card).innerHTML;
        mkcOpen(dlg);
      }
      card.addEventListener('click', open);
      card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
  }

  // ---------- KEMPEN: impak derma, bayaran contoh, penderma "langsung" ----------
  if (page === 'kempen') {
    var give = $('#give'), inp = $('#jumlah'), note = $('#impact-note'), btn = $('#give-btn'), monthly = $('#bulanan');
    function upd() {
      var v = Math.max(0, Math.floor(+inp.value || 0)), t;
      if (v >= 900) t = Math.floor(v / 900) + ' katil hospital lengkap untuk pesakit terlantar.';
      else if (v >= 180) t = Math.floor(v / 180) + ' tilam angin untuk elak luka tekanan.';
      else if (v >= 50) t = 'bekalan lampin dewasa untuk ' + Math.floor(v / 50) + ' bulan.';
      else t = 'sebahagian kos menghantar dan memasang katil.';
      note.textContent = 'RM ' + v + ' = ' + t;
      btn.textContent = 'Sumbang RM ' + v + (monthly.checked ? ' sebulan' : '');
    }
    inp.addEventListener('input', upd); monthly.addEventListener('change', upd); upd();

    // DuitNow QR hiasan (bukan kod sebenar)
    var n = 25, cells = '';
    function finder(x, y) { return (x < 7 && y < 7) || (x > n - 8 && y < 7) || (x < 7 && y > n - 8); }
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
      var on;
      if (finder(x, y)) { var fx = x > n - 8 ? x - (n - 7) : x, fy = y > n - 8 ? y - (n - 7) : y; on = fx === 0 || fy === 0 || fx === 6 || fy === 6 || (fx > 1 && fx < 5 && fy > 1 && fy < 5); }
      else on = ((x * 7 + y * 13 + x * y) % 5) < 2;
      if (on) cells += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>';
    }
    $('#qr-box').innerHTML = '<svg class="qr" viewBox="-1 -1 ' + (n + 2) + ' ' + (n + 2) + '" fill="#0E2A33" aria-label="Contoh kod QR">' + cells + '</svg><p class="note" style="margin:8px 0 0">Kod QR contoh sahaja</p>';

    var pay = $('#pay'), payform = $('#payform');
    give.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!inp.reportValidity()) return;
      $('#pay-amt').textContent = 'RM ' + inp.value + (monthly.checked ? ' sebulan' : '');
      $('#pay-1').hidden = false; $('.done', payform).hidden = true;
      mkcOpen(pay);
    });
    payform.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!payform.reportValidity()) return;
      $('#pay-1').hidden = true; $('.done', payform).hidden = false;
      $('#pay-ref').textContent = 'TXN-' + Date.now().toString().slice(-8);
      addDonor('Anda', +inp.value, 'baru sahaja');
    });

    var raised = 12240, goal = 18000, donorN = 214, list = $('#donors');
    function addDonor(name, amt, when) {
      raised += amt; donorN++;
      $('#raised').textContent = money(raised);
      $('#raised-bar').parentNode.style.setProperty('--w', Math.min(100, raised / goal * 100).toFixed(1) + '%');
      $('#donor-n').textContent = donorN;
      var ini = name.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase();
      var li = document.createElement('li'); li.className = 'new';
      li.innerHTML = '<span class="av"></span><div><span></span><small></small></div><span class="amt"></span>';
      li.querySelector('.av').textContent = ini; li.querySelector('div > span').textContent = name;
      li.querySelector('small').textContent = when; li.querySelector('.amt').textContent = money(amt);
      list.insertBefore(li, list.firstChild);
      if (list.children.length > 8) list.removeChild(list.lastChild);
    }
    var fake = [['Hamba Allah', 50], ['Siti Z.', 30], ['Farid H.', 100], ['Keluarga Tan', 200], ['Hamba Allah', 10], ['Aiman', 50]], k = 0;
    if (!reduce) setInterval(function () {
      if (document.hidden || k >= fake.length) return;
      addDonor(fake[k][0], fake[k][1], 'baru sahaja'); mkcToast(fake[k][0] + ' baru menyumbang ' + money(fake[k][1])); k++;
    }, 9000);
  }

  // ---------- DIARI: muat lagi + suka ----------
  if (page === 'diari') {
    $('#more').addEventListener('click', function () {
      $$('#diari .later').forEach(function (el) { el.classList.remove('later'); el.classList.add('pop'); });
      $('#diari').mkcApply(); this.hidden = true; mkcToast('3 hantaran lagi dimuatkan');
    });
    $$('.like').forEach(function (b) {
      b.addEventListener('click', function () { var on = b.classList.toggle('on'), s = $('span', b); s.textContent = +s.textContent + (on ? 1 : -1); });
    });
  }

  // ---------- SUKARELAWAN: kad peranan <-> borang, sertai program ----------
  if (page === 'sukarelawan') {
    var roles = $$('.role');
    function box(r) { return $('#daftar input[value="' + r.dataset.role + '"]'); }
    function sync() {
      var c = 0;
      roles.forEach(function (r) { var on = box(r).checked; if (on) c++; r.classList.toggle('on', on); r.setAttribute('aria-pressed', on); });
      $('#role-n').textContent = c ? c + ' peranan dipilih' : '';
    }
    roles.forEach(function (r) {
      r.addEventListener('click', function () {
        var b = box(r); b.checked = !b.checked; sync();
        if (b.checked) mkcToast('Ditambah ke borang: ' + $('b', r).textContent);
      });
    });
    $('#daftar form').addEventListener('change', sync); sync();
    $$('[data-event]').forEach(function (b) {
      b.addEventListener('click', function () {
        $('#prog1').value = b.dataset.event;
        b.classList.add('joined'); b.textContent = 'Dipilih dalam borang';
        $('#daftar').scrollIntoView({ behavior: smooth });
        mkcToast('Lengkapkan borang untuk sahkan tempat anda');
      });
    });
  }

  // ---------- AGENSI: semak kelayakan pantas ----------
  if (page === 'agensi') {
    $$('#tags button').forEach(function (b) { b.addEventListener('click', function () { b.classList.toggle('on'); b.setAttribute('aria-pressed', b.classList.contains('on')); }); });
    $('#check').addEventListener('click', function () {
      var tags = $$('#tags .on').map(function (b) { return b.dataset.v; }), inc = $('#income').value;
      if (inc) tags.push(inc);
      if (!tags.length) { mkcToast('Pilih sekurang-kurangnya satu pilihan'); return; }
      var dir = $('#dir'), items = $$('.agc', dir), hits = [];
      items.forEach(function (it) {
        var m = it.dataset.for.split(' ').some(function (t) { return tags.indexOf(t) > -1; });
        it.classList.toggle('match', m); it.open = false; if (m) hits.push(it);
      });
      hits.slice().reverse().forEach(function (it) { dir.insertBefore(it, dir.firstChild); });
      if (hits[0]) hits[0].open = true;
      var g = $('.chips[data-target="#dir"]'); $$('.chip', g).forEach(function (c) { c.classList.toggle('on', c.dataset.filter === 'semua'); });
      $('[data-search="#dir"]').value = ''; dir.mkcApply();
      var out = $('#elig-out'); out.hidden = false;
      out.querySelector('span').innerHTML = hits.length
        ? 'Anda mungkin layak untuk <b>' + hits.length + ' bantuan</b>. Kami susun di atas senarai. <a href="#senarai" style="color:#FFC2B0">Lihat senarai</a>'
        : 'Tiada padanan jelas. WhatsApp kami untuk semakan bersama sukarelawan.';
    });
  }

  // ---------- ADUAN: tab ikut pautan, bintang, tanpa nama, semak status ----------
  if (page === 'aduan') {
    var tabsBox = $('#aduan-tabs');
    function hashTab() { var h = location.hash.slice(1); if (['aduan', 'ulasan', 'status'].indexOf(h) > -1) { tabsBox.mkcGo(h); setTimeout(function () { $('#borang').scrollIntoView(); }, 50); } }
    hashTab(); window.addEventListener('hashchange', hashTab);
    $('#write-rev').addEventListener('click', function () { tabsBox.mkcGo('ulasan'); });

    var stars = $('#stars'), sb = $$('button', stars), lbl = $('.rate-lbl', stars), rv = $('input', stars);
    var names = ['Sangat lemah', 'Lemah', 'Sederhana', 'Baik', 'Sangat baik'];
    function paint(n) { sb.forEach(function (b, i) { b.classList.toggle('on', i < n); }); lbl.textContent = n ? names[n - 1] : 'Pilih penilaian'; }
    sb.forEach(function (b, i) {
      b.addEventListener('mouseenter', function () { paint(i + 1); });
      b.addEventListener('click', function () { rv.value = i + 1; paint(i + 1); });
    });
    stars.addEventListener('mouseleave', function () { paint(+rv.value); });
    $('#review-form').addEventListener('submit', function (e) {
      if (+rv.value) return;
      e.preventDefault(); e.stopImmediatePropagation(); mkcToast('Sila pilih penilaian bintang dahulu');
    }, true);

    $('#anon').addEventListener('change', function () {
      ['#an', '#at'].forEach(function (s) { var el = $(s); el.disabled = $('#anon').checked; if (el.disabled) el.value = ''; });
    });

    $('#status-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = $('#ref-in').value.trim().toUpperCase(); if (!v) return;
      $('#status-ref').textContent = v; $('#status-out').hidden = false;
    });
  }
})();
