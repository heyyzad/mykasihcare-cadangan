// MyKasihCare mockup v3.1 — header/footer dikongsi + komponen interaktif umum.
// Tiada data dihantar ke mana-mana: semua borang hanya memaparkan pengesahan.
(function () {
  var page = document.body.dataset.page || '';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ic = function (n) { return '<i class="ic"><svg data-lucide="' + n + '"></svg></i>'; };

  // ---------- header ----------
  var menu = [
    { id: 'tentang', label: 'Tentang', pages: ['tentang', 'program'], sub: [
      ['tentang.html', 'Tentang kami', 'Cerita, visi dan jawatankuasa', 'info'],
      ['program.html', 'Program & projek', 'Arkib program sejak 2019', 'calendar-days']] },
    { id: 'bantuan', label: 'Bantuan', pages: ['bantuan', 'agensi'], sub: [
      ['bantuan.html', 'Jenis bantuan', 'Lima kategori bantuan kami', 'heart-handshake'],
      ['bantuan.html#mohon', 'Mohon bantuan', 'Borang dalam talian, 5 minit', 'file-text'],
      ['agensi.html', 'Agensi kerajaan', 'Semak bantuan yang anda layak', 'landmark']] },
    { id: 'kempen', label: 'Kempen', href: 'kempen.html' },
    { id: 'diari', label: 'Berita', href: 'diari.html' },
    { id: 'sukarelawan', label: 'Sukarelawan', href: 'sukarelawan.html' },
    { id: 'aduan', label: 'Aduan & Ulasan', href: 'aduan.html' }
  ];
  var nav = menu.map(function (m) {
    if (m.href) return '<a href="' + m.href + '"' + (m.id === page ? ' class="on" aria-current="page"' : '') + '>' + m.label + '</a>';
    return '<div class="dd' + (m.pages.indexOf(page) > -1 ? ' on' : '') + '"><button class="dd-btn" type="button" aria-expanded="false">' + m.label +
      ' <svg data-lucide="chevron-down"></svg></button><div class="dd-menu">' +
      m.sub.map(function (s) { return '<a href="' + s[0] + '">' + ic(s[3]) + '<b>' + s[1] + '</b><small>' + s[2] + '</small></a>'; }).join('') +
      '</div></div>';
  }).join('');
  var logo = '<a class="logo" href="index.html" aria-label="MyKasihCare, laman utama"><i><svg data-lucide="heart-handshake"></svg></i><b>MyKasih<span>Care</span></b></a>';

  var h = $('#header');
  if (h) h.outerHTML = '<header class="hdr"><div class="wrap">' + logo +
    '<button class="burger" aria-label="Buka menu" aria-expanded="false"><svg data-lucide="menu"></svg></button>' +
    '<nav class="nav" aria-label="Utama">' + nav + '<a class="btn bata sm" href="kempen.html">Sumbang</a></nav></div></header>';

  var f = $('#footer');
  if (f) f.outerHTML =
    '<footer class="ftr"><div class="wrap"><div class="cols">' +
    '<div>' + logo + '<p>Pertubuhan Kebajikan Ikhlas Al Mawaddah (MyKasihCare) membantu asnaf, ibu tunggal, anak yatim dan pesakit di Negeri Sembilan sejak 2019.</p>' +
    '<div class="soc"><a href="https://www.instagram.com/mykasihcare" target="_blank" rel="noopener" aria-label="Instagram"><svg data-lucide="instagram"></svg></a><a href="https://www.facebook.com/MyKasehCareAmalTeam/" target="_blank" rel="noopener" aria-label="Facebook"><svg data-lucide="facebook"></svg></a><a href="https://wa.me/60172787585" target="_blank" rel="noopener" aria-label="WhatsApp"><svg data-lucide="message-circle"></svg></a></div></div>' +
    '<div><h4>Perlukan bantuan</h4><a href="bantuan.html">Jenis bantuan</a><a href="bantuan.html#mohon">Borang permohonan</a><a href="agensi.html">Agensi kerajaan</a><a href="aduan.html">Aduan & ulasan</a></div>' +
    '<div><h4>Bantu kami</h4><a href="kempen.html">Kempen semasa</a><a href="sukarelawan.html">Jadi sukarelawan</a><a href="program.html">Program & projek</a><a href="diari.html">Berita harian</a></div>' +
    '<div><h4>Hubungi kami</h4><a href="https://wa.me/60172787585">WhatsApp 017-278 7585</a><a href="mailto:mykasihcare@gmail.com">mykasihcare@gmail.com</a><p style="margin:8px 0 0">Port Dickson, Negeri Sembilan</p><p style="margin:8px 0 0">No. Pendaftaran: PPM-000-00-00000000</p></div>' +
    '</div><div class="base"><span>© 2026 Pertubuhan Kebajikan Ikhlas Al Mawaddah (MyKasihCare)</span><span>Prototaip cadangan reka bentuk · kandungan dan gambar contoh</span></div></div></footer>';

  // butang terapung, lencana prototaip, toast, bar kemajuan skrol
  document.body.insertAdjacentHTML('beforeend',
    '<div class="fabs"><button class="fab top" aria-label="Kembali ke atas"><svg data-lucide="arrow-up"></svg></button>' +
    '<a class="fab wa" href="https://wa.me/60172787585" target="_blank" rel="noopener" aria-label="WhatsApp MyKasihCare"><svg data-lucide="message-circle"></svg></a></div>' +
    (sessionStorage.getItem('mkc-proto') ? '' : '<div class="proto" role="note">Prototaip cadangan · bukan laman rasmi<button aria-label="Tutup">×</button></div>') +
    '<div class="toast" role="status" aria-live="polite"></div>');
  if (!$('.sp')) document.body.insertAdjacentHTML('afterbegin', '<div class="sp" aria-hidden="true"></div>');

  if (window.lucide) lucide.createIcons();

  var toastEl = $('.toast'), toastT;
  window.mkcToast = function (msg) {
    toastEl.innerHTML = '<svg data-lucide="check-circle-2"></svg>' + msg;
    if (window.lucide) lucide.createIcons();
    toastEl.classList.add('show'); clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  };
  var proto = $('.proto');
  if (proto) proto.querySelector('button').addEventListener('click', function () { proto.remove(); sessionStorage.setItem('mkc-proto', '1'); });

  // ---------- menu ----------
  var burger = $('.burger'), navEl = $('.nav');
  function setMenu(open) {
    navEl.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.innerHTML = '<svg data-lucide="' + (open ? 'x' : 'menu') + '"></svg>';
    if (window.lucide) lucide.createIcons();
  }
  if (burger) burger.addEventListener('click', function () { setMenu(!navEl.classList.contains('open')); });
  $$('.dd').forEach(function (dd) {
    var b = dd.querySelector('.dd-btn');
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !dd.classList.contains('open');
      $$('.dd.open').forEach(function (o) { o.classList.remove('open'); o.querySelector('.dd-btn').setAttribute('aria-expanded', 'false'); });
      dd.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
    });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.dd') && window.innerWidth > 960) $$('.dd.open').forEach(function (o) { o.classList.remove('open'); }); });
  $$('.nav a').forEach(function (a) { a.addEventListener('click', function () { if (navEl.classList.contains('open')) setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { $$('.dd.open').forEach(function (o) { o.classList.remove('open'); }); if (navEl.classList.contains('open')) setMenu(false); } });

  // ---------- skrol: bar kemajuan + kembali ke atas ----------
  var sp = $('.sp'), top = $('.fab.top');
  function onScroll() {
    var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    if (sp && page !== 'home') sp.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    top.classList.toggle('show', y > 700);
  }
  top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // ---------- muncul bila diskrol + kiraan angka ----------
  if (page !== 'home') {
    $$('main > section:not(.phead) > .wrap > *').forEach(function (el, i) {
      if (!el.hasAttribute('data-panel') && !el.closest('[data-reveal]') && !el.querySelector('[data-reveal]')) el.setAttribute('data-reveal', '');
    });
  }
  function count(el) {
    var to = +el.dataset.count, pre = el.dataset.pre || '', suf = el.dataset.suf || '', t0 = null, dur = 1400;
    if (reduce || el.dataset.done) return; el.dataset.done = 1;
    function tick(t) {
      if (!t0) t0 = t; var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + Math.round(to * e).toLocaleString('en-MY') + suf;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  window.mkcCount = count;
  var revealEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in'); $$('[data-count]', en.target).forEach(count); io.unobserve(en.target);
      });
    }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
    if (page !== 'home') $$('.phead [data-count]').forEach(count);
  } else { revealEls.forEach(function (el) { el.classList.add('in'); }); }

  // ---------- tab: [data-tabs] > [data-tab] + [data-panel] ----------
  $$('[data-tabs]').forEach(function (box) {
    var tabs = $$('[data-tab]', box), panels = $$('[data-panel]', box);
    function go(id, focus) {
      tabs.forEach(function (t) { var on = t.dataset.tab === id; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); });
      panels.forEach(function (p) { p.hidden = p.dataset.panel !== id; });
      box.dispatchEvent(new CustomEvent('tab', { detail: id }));
    }
    tabs.forEach(function (t, i) {
      t.setAttribute('role', 'tab');
      t.addEventListener('click', function () { go(t.dataset.tab); });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
        if (d) { e.preventDefault(); go(tabs[(i + d + tabs.length) % tabs.length].dataset.tab, true); }
      });
    });
    box.mkcGo = go;
    var first = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0] || tabs[0];
    if (first) go(first.dataset.tab);
  });

  // ---------- penapis: .chips[data-target] (+ input[data-search]) ----------
  var targets = {};
  $$('.chips[data-target], [data-search]').forEach(function (el) { var t = el.dataset.target || el.dataset.search; targets[t] = targets[t] || 1; });
  Object.keys(targets).forEach(function (sel) {
    var scope = $(sel); if (!scope) return;
    var items = $$('[data-cat]', scope), groups = $$('.chips[data-target="' + sel + '"]'), search = $('[data-search="' + sel + '"]');
    var out = $('[data-result="' + sel + '"]'), empty = $('[data-empty="' + sel + '"]');
    groups.forEach(function (g) {
      if (g.hasAttribute('data-counts')) $$('.chip', g).forEach(function (c) {
        var v = c.dataset.filter, n = v === 'semua' ? items.length : items.filter(function (it) { return it.dataset.cat.split(' ').indexOf(v) > -1; }).length;
        c.insertAdjacentHTML('beforeend', '<span class="ct">' + n + '</span>');
      });
      g.addEventListener('click', function (e) {
        var b = e.target.closest('.chip'); if (!b) return;
        $$('.chip', g).forEach(function (c) { c.classList.toggle('on', c === b); c.setAttribute('aria-pressed', c === b); });
        apply();
      });
    });
    if (search) search.addEventListener('input', apply);
    function apply() {
      var q = search ? search.value.trim().toLowerCase() : '', n = 0;
      items.forEach(function (it) {
        var ok = groups.every(function (g) { var on = $('.chip.on', g), v = on ? on.dataset.filter : 'semua'; return v === 'semua' || it.dataset.cat.split(' ').indexOf(v) > -1; });
        if (ok && q) ok = it.textContent.toLowerCase().indexOf(q) > -1;
        var was = it.hidden; it.hidden = !ok;
        if (ok && was) { it.classList.remove('pop'); void it.offsetWidth; it.classList.add('pop'); }
        if (ok && !it.classList.contains('later')) n++;
      });
      if (out) out.textContent = n + ' ' + (out.dataset.unit || 'item') + ' dipaparkan';
      if (empty) empty.hidden = n > 0;
    }
    scope.mkcApply = apply; apply();
  });

  // ---------- pilihan jumlah derma ----------
  $$('.amts').forEach(function (a) {
    var input = a.parentNode.querySelector('input[name=jumlah]');
    a.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      $$('button', a).forEach(function (x) { x.classList.toggle('on', x === b); });
      if (input) { input.value = b.dataset.v; input.dispatchEvent(new Event('input')); }
    });
    if (input) input.addEventListener('input', function () {
      $$('button', a).forEach(function (x) { x.classList.toggle('on', x.dataset.v === input.value); });
    });
  });

  // ---------- ruang muat naik fail ----------
  $$('.drop').forEach(function (d) {
    var inp = d.querySelector('input[type=file]'), list = d.querySelector('.files'); if (!inp) return;
    function show() {
      list.innerHTML = Array.prototype.map.call(inp.files, function (fl) { return '<li><svg data-lucide="paperclip"></svg>' + fl.name.replace(/</g, '&lt;') + '</li>'; }).join('');
      if (window.lucide) lucide.createIcons();
    }
    inp.addEventListener('change', show);
    ['dragenter', 'dragover'].forEach(function (ev) { d.addEventListener(ev, function (e) { e.preventDefault(); d.classList.add('over'); }); });
    ['dragleave', 'drop'].forEach(function (ev) { d.addEventListener(ev, function (e) { e.preventDefault(); d.classList.remove('over'); }); });
    d.addEventListener('drop', function (e) { if (e.dataTransfer && e.dataTransfer.files.length) { inp.files = e.dataTransfer.files; show(); } });
  });

  // ---------- soalan bersyarat: [data-when="nilai1 nilai2"] ikut kotak yang ditanda dalam borang ----------
  $$('form').forEach(function (form) {
    var conds = $$('[data-when]', form); if (!conds.length) return;
    function upd() {
      var picked = $$('input:checked', form).map(function (i) { return i.value; });
      conds.forEach(function (c) {
        var on = c.dataset.when.split(' ').some(function (v) { return picked.indexOf(v) > -1; });
        c.hidden = !on; $$('input,select,textarea', c).forEach(function (el) { el.disabled = !on; });
      });
      var none = $('[data-when-none]', form); if (none) none.hidden = conds.some(function (c) { return !c.hidden; });
    }
    form.addEventListener('change', upd); form.mkcCond = upd; upd();
  });

  // ---------- borang berlangkah ----------
  $$('form[data-steps]').forEach(function (form) {
    var panes = $$('[data-step]', form), marks = $$('.prog-steps span', form), i = 0;
    function show(n, scroll) {
      i = n;
      panes.forEach(function (p, k) { p.hidden = k !== i; });
      marks.forEach(function (m, k) { m.classList.toggle('on', k <= i); });
      $('[data-prev]', form).style.visibility = i ? 'visible' : 'hidden';
      $('[data-next]', form).hidden = i === panes.length - 1;
      $('[type=submit]', form).hidden = i !== panes.length - 1;
      if (scroll) form.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
    }
    function valid() {
      var p = panes[i], groups = $$('[data-need]', p);
      for (var g = 0; g < groups.length; g++) if (!$('input:checked', groups[g])) { mkcToast(groups[g].dataset.need); return false; }
      var ok = true;
      $$('input,select,textarea', p).forEach(function (el) { if (ok && !el.disabled && !el.reportValidity()) ok = false; });
      return ok;
    }
    $('[data-next]', form).addEventListener('click', function () { if (valid()) show(i + 1, true); });
    $('[data-prev]', form).addEventListener('click', function () { show(i - 1, true); });
    form.mkcStep = show; show(0);
  });

  // ---------- semua borang: papar pengesahan sahaja ----------
  $$('form').forEach(function (form) {
    if (form.hasAttribute('data-custom')) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var d = $('.done', form); if (!d) return;
      var ref = $('[data-ref]', d);
      if (ref) ref.textContent = ref.dataset.ref + '-2612-' + String(Math.floor(1000 + Math.random() * 9000));
      d.hidden = false; form.classList.add('sent');
      form.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  // ---------- modal ----------
  window.mkcOpen = function (dlg) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); };
  $$('dialog.modal').forEach(function (dlg) {
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
  });

  // ---------- salin & kongsi ----------
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var txt = b.dataset.copy === 'url' ? location.href : b.dataset.copy;
      var done = function () { mkcToast(b.dataset.msg || 'Disalin ke papan klip'); };
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, done); else done();
    });
  });
  $$('[data-share=wa]').forEach(function (a) { a.href = 'https://wa.me/?text=' + encodeURIComponent((a.dataset.text || document.title) + ' ' + location.href); });
})();
