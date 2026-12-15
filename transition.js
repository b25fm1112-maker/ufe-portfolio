/* UFE Portfolio — бүх хуудсанд ачаалагдах нийтлэг скрипт.
   1) Эрхийн хамгаалалт (оюутан / ажил олгогч)   2) Орох хөдөлгөөн — хуудас бүрт нэг удаа
   3) Доод цэсний гулсдаг идэвхтэй хэсэг           4) Товчны эффект, урьдчилан татах
   5) Эрхээр солигдох цэс, аккаунтын цэс           Загвар нь base.css-д. */
(function(){
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* Хуудас бүрийн орох хөдөлгөөн зөвхөн анх ороход нэг удаа */
  var PAGE = location.pathname.split('/').pop() || 'index.html', first = true;
  /* Эрхийн хамгаалалт: хуудас зурагдахаас өмнө буруу эрхтэй хүнийг зөв хуудас руу шилжүүлнэ */
  var ROLE = null; try{ ROLE = localStorage.getItem('ufe-role'); }catch(_){}
  /* Хуудсан дотор нээгдсэн портфолио (Суралцаж буй оюутнууд): толгой, цэсгүй; холбоос дарвал гадна цонх шилжинэ */
  var EMBED = false; try{ EMBED = /[?&]embed=1/.test(location.search) && window.top !== window; }catch(_){}
  if (EMBED){ root.classList.add('ufe-embed');
    var es = document.createElement('style'); es.textContent = 'html.ufe-embed .logo,html.ufe-embed .talk,html.ufe-embed .uacc,html.ufe-embed .sheet,html.ufe-embed .dock,html.ufe-embed .cmdk-btn,html.ufe-embed .tag,html.ufe-embed .ttl,html.ufe-embed .ufe-prog,html.ufe-embed .back,html.ufe-embed body::before{display:none!important}html.ufe-embed .wrap{padding-top:28px!important;padding-bottom:40px!important}';
    document.head.appendChild(es);
    document.addEventListener('click', function(e){ var a = e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented) return; var h = a.getAttribute('href'); if (!h || h.charAt(0) === '#') return; e.preventDefault(); var sm = /student\.html#(\d+)$/.exec(a.href); try{ if (sm && window.top.UFE_openStudent){ window.top.UFE_openStudent(+sm[1]); return; } window.top.location.href = a.href; }catch(_){ location.href = a.href; } });
  }
  if (ROLE !== 'employer' && PAGE === 'active.html'){ location.replace(ROLE === 'student' ? 'archive.html' : 'login.html'); return; }
  if (ROLE === 'employer' && /^(review|invites|upload)\.html$/.test(PAGE)){ location.replace('employer.html'); return; }
  /* Нэвтрээгүй зочин зөвхөн Архив, Төслүүдийг үзнэ: AI үнэлгээ, Урилга нэвтэрсний дараа */
  if (!ROLE && /^(review|invites|upload)\.html$/.test(PAGE)){ location.replace('login.html'); return; }
  if (ROLE !== 'employer' && PAGE === 'employer.html'){ location.replace(ROLE === 'student' ? 'review.html' : 'login.html'); return; }
  /* Сайтыг шинээр эхлүүлэх (шинэчлэх, эсвэл гаднаас орох) бүрт "үзсэн" жагсаалт арилна */
  try{
    /* Сайт дотроос шилжсэн эсэхийг referrer-ээр биш (iframe-д алга болж болно), дарахдаа үлдээсэн тэмдгээр шалгана */
    var nav = performance.getEntriesByType('navigation')[0], t = +sessionStorage.getItem('ufe-nav') || 0;
    sessionStorage.removeItem('ufe-nav');
    var inside = t && (Date.now() - t) < 15000;
    if ((nav && nav.type === 'reload') || !inside) sessionStorage.removeItem('ufe-seen');
  }catch(_){}
  try{ var seen = JSON.parse(sessionStorage.getItem('ufe-seen') || '[]'); first = seen.indexOf(PAGE) < 0; }catch(_){}
  window.UFE_FIRST = first;
  /* Мэдэгдэл (toast): үйлдлийн дараа гарна, "Буцаах" товчоор буцаана — 5 секунд */
  /* iOS маягийн сегмент сонголт: товш, хуруугаар чирж гулсуул, сумаар солино. items = [[утга, шошго], ...] */
  window.UFE_seg = function(el, items, value, onchange){
    el.classList.add('seg2'); el.setAttribute('role', 'radiogroup');
    el.innerHTML = '<i class="thumb" aria-hidden="true"></i>' + items.map(function(it){ return '<button type="button" role="radio" data-v="' + String(it[0]).replace(/"/g, '&quot;') + '">' + it[1] + '</button>'; }).join('');
    var th = el.firstChild, bs = [].slice.call(el.querySelectorAll('button')), cur = value, down = false, sx = 0, drag = false, over = null;
    function place(b, now){ if (!b || !b.offsetWidth) return; if (now) th.style.transition = 'none'; th.style.width = b.offsetWidth + 'px'; th.style.transform = 'translateX(' + b.offsetLeft + 'px)'; if (now){ th.offsetWidth; th.style.transition = ''; } }
    function paint(now){ var on = null; bs.forEach(function(b){ var s = b.dataset.v === String(cur); b.setAttribute('aria-checked', s); b.tabIndex = s ? 0 : -1; if (s) on = b; }); th.style.opacity = on ? 1 : 0; if (!on) bs[0].tabIndex = 0; else place(on, now); }
    function set(v, focus){ var same = String(v) === String(cur); cur = v; paint(); if (!same && window.UFE_tick) UFE_tick(); if (focus) bs.filter(function(b){ return b.dataset.v === String(v); })[0].focus(); if (!same && onchange) onchange(v); }
    el.addEventListener('click', function(e){ var b = e.target.closest('button'); if (b && !drag) set(b.dataset.v); });
    el.addEventListener('keydown', function(e){ var i = bs.findIndex(function(b){ return b.dataset.v === String(cur); }), n = bs.length, j = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % n; else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + n) % n; else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = n - 1;
      if (j >= 0){ e.preventDefault(); set(bs[j].dataset.v, true); } });
    el.addEventListener('pointerdown', function(e){ down = true; drag = false; sx = e.clientX; over = null; el.classList.add('press'); });
    el.addEventListener('pointermove', function(e){ if (!down) return;
      if (!drag && Math.abs(e.clientX - sx) > 6){ drag = true; el.classList.add('drag'); try{ el.setPointerCapture(e.pointerId); }catch(_){} }
      if (drag){ var x = e.clientX - el.getBoundingClientRect().left + el.scrollLeft; over = bs.filter(function(b){ return x >= b.offsetLeft && x < b.offsetLeft + b.offsetWidth; })[0] || (x < bs[0].offsetLeft ? bs[0] : bs[bs.length - 1]); place(over); } });
    function up(){ if (!down) return; down = false; el.classList.remove('press', 'drag'); if (drag && over) set(over.dataset.v); else paint(); setTimeout(function(){ drag = false; }, 0); }
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    addEventListener('resize', function(){ paint(true); }); if (document.fonts) document.fonts.ready.then(function(){ paint(true); });
    paint(true);
    return { set: set, get: function(){ return cur; }, refresh: function(){ paint(true); } };
  };
  /* Гар утсанд самбар sheet болно: бүрхүүл дарж эсвэл бариулаас доош татаж хаана */
  window.UFE_sheet = function(panel, close){
    var g = document.createElement('div'); g.className = 'grab'; g.setAttribute('aria-hidden', 'true'); panel.insertBefore(g, panel.firstChild);
    var sc = document.createElement('div'); sc.className = 'scrim'; document.body.appendChild(sc); sc.onclick = close;
    new MutationObserver(function(){ sc.classList.toggle('on', panel.classList.contains('on')); }).observe(panel, { attributes: true, attributeFilter: ['class'] });
    var y0 = 0, dy = 0, on = false;
    g.addEventListener('pointerdown', function(e){ on = true; y0 = e.clientY; dy = 0; try{ g.setPointerCapture(e.pointerId); }catch(_){} });
    g.addEventListener('pointermove', function(e){ if (!on) return; dy = Math.max(0, e.clientY - y0); panel.classList.add('drag'); panel.style.setProperty('transform', 'translateY(' + dy + 'px)', 'important'); });
    function end(){ if (!on) return; on = false; panel.classList.remove('drag'); panel.style.removeProperty('transform'); if (dy > 100){ if (window.UFE_tick) UFE_tick(); close(); } }
    g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end);
  };
  /* Дарах мэдрэмж: карт, мөр дарахад зөөлөн хорогдож, пүрш шиг буцна (хөдөлгөөн багасгасан бол үгүй) */
  document.addEventListener('pointerdown', function(e){
    var el = e.target.closest && e.target.closest('.lr,.item,.c.pj,.c.st,.card'); if (!el || e.button > 0 || !el.animate) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || document.getElementById('ufe-calm')) return;
    var a = el.animate([{ scale: 1 }, { scale: .975 }], { duration: 140, easing: 'ease-out', fill: 'forwards' });
    function rel(){ removeEventListener('pointerup', rel, true); removeEventListener('pointercancel', rel, true); a.cancel(); el.animate([{ scale: .975 }, { scale: 1.006 }, { scale: 1 }], { duration: 420, easing: 'cubic-bezier(.34,1.56,.64,1)' }); }
    addEventListener('pointerup', rel, true); addEventListener('pointercancel', rel, true);
  }, true);
  /* Мэдрэгч хариу (Android-д чичиргээ): сонголт солигдох, шудрах, хаах үед. Хөдөлгөөн багасгасан бол үгүй */
  window.UFE_tick = function(){ try{ if (navigator.vibrate && !document.getElementById('ufe-calm')) navigator.vibrate(8); }catch(_){} };
  /* iPhone-ий "том гарчиг": гүйлгэхэд гарчиг дээд мөрөнд жижгээр гарна */
  function bigTitle(){ var h = document.querySelector('main h1'); if (!h || !window.IntersectionObserver) return;
    var t = document.createElement('div'); t.className = 'ttl'; t.setAttribute('aria-hidden', 'true'); document.body.appendChild(t);
    new IntersectionObserver(function(es){ t.textContent = h.textContent; t.classList.toggle('on', !es[0].isIntersecting && es[0].boundingClientRect.top < 0); }, { rootMargin: '-70px 0px 0px 0px' }).observe(h); }
  window.UFE_toast = function(msg, undo){
    var t = document.getElementById('ufe-toast');
    if (!t){ t = document.createElement('div'); t.id = 'ufe-toast'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite'); document.body.appendChild(t); }
    clearTimeout(t._h); t.innerHTML = '<span></span>' + (undo ? '<button type="button">Буцаах</button>' : ''); t.firstChild.textContent = msg;
    if (undo) t.lastChild.onclick = function(){ t.classList.remove('on'); undo(); };
    t.offsetWidth; t.classList.add('on'); t._h = setTimeout(function(){ t.classList.remove('on'); }, 5000);
  };
  /* Хуудас зурагдахаас өмнө: орох хөдөлгөөнтэй контент болон эрхээр солигдох цэс/товчийг нууна (үсрэлтгүй) */
  var hasRole = false; try{ hasRole = !!localStorage.getItem('ufe-role'); }catch(_){}
  if (first && !reduce) root.classList.add('ufe-pre');
  if (hasRole) root.classList.add('ufe-role');
  var pre = document.createElement('style');
  pre.textContent = 'html.ufe-pre body>*:not(.logo):not(.dock):not(.talk):not(script){opacity:0}' +
    'html.ufe-role .talk,html.ufe-role .dock{visibility:hidden}';
  document.head.appendChild(pre);
  setTimeout(function(){ root.classList.remove('ufe-pre', 'ufe-role'); }, 2500); /* хамгаалалт */
  function markSeen(){ try{ var s2 = JSON.parse(sessionStorage.getItem('ufe-seen') || '[]'); if (s2.indexOf(PAGE) < 0){ s2.push(PAGE); sessionStorage.setItem('ufe-seen', JSON.stringify(s2)); } }catch(_){} }
  var css = document.createElement('style');
  css.textContent =
    'html{background:#050505;scrollbar-width:none}html::-webkit-scrollbar,body::-webkit-scrollbar{display:none;width:0;height:0}body{scrollbar-width:none}' +
    /* Phantom маягийн "барьж босгох": шугам зурагдах, гарчиг доороос гарах, контент дараалан */
    '.ufe-rule{position:absolute;left:24px;right:24px;height:1px;background:rgba(255,255,255,.14);z-index:3;pointer-events:none;transform-origin:left;transform:scaleX(0);animation:ufeRule .55s cubic-bezier(.65,0,.35,1) forwards}' +
    '@keyframes ufeRule{to{transform:scaleX(1)}}' +
    '.ufe-up{animation:ufeUp .45s cubic-bezier(.2,.8,.2,1) both}' +
    '@keyframes ufeUp{from{opacity:0;translate:0 18px}}' +
    '.ufe-in{animation:ufeIn .62s cubic-bezier(.22,1,.36,1) both}@keyframes ufeIn{from{opacity:0;translate:150px 100px}}' +
    'h1.ufe-mask{animation:ufeMask .5s cubic-bezier(.2,.8,.2,1) both}' +
    '@keyframes ufeMask{from{clip-path:inset(0 0 100% 0);transform:translateY(30px)}to{clip-path:inset(0 0 -20% 0)}}' +
    '.dock{isolation:isolate}.dock .ufe-pill{position:absolute;top:5px;bottom:5px;left:0;border-radius:99px;background:#320AFA;z-index:-1;transition:transform .15s cubic-bezier(.4,0,.2,1),width .15s cubic-bezier(.4,0,.2,1)}' +
    '.dock.has-pill a[aria-current]{background:none!important}' +
    /* товчнууд */
    '.btn,.cta,.dock a,.chips button,.vs button{position:relative}.btn,.cta,.talk,.uacc,.dock a,.chips button,.vs button,.seg button,.role{overflow:hidden}' +
    '.btn,.cta,.talk,.uacc,.dock a,.chips button,.vs button{transition:transform .18s cubic-bezier(.2,.8,.2,1),background .25s,color .25s,border-color .25s,box-shadow .3s}' +
    '.btn:active,.cta:active,.talk:active,.uacc:active,.dock a:active,.chips button:active,.vs button:active{transform:scale(.95)}' +
    '.btn.pri::after,.btn.acc::after,.cta::after,.talk::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.38) 50%,transparent 65%);transform:translateX(-130%);transition:transform .7s cubic-bezier(.2,.8,.2,1)}' +
    '.btn.pri:hover::after,.btn.acc:hover::after,.cta:hover::after,.talk:hover::after{transform:translateX(130%)}' +
    '.btn.acc:hover,.talk:hover{box-shadow:0 8px 28px rgba(50,10,250,.45)}.btn.pri:hover,.cta:hover{box-shadow:0 8px 28px rgba(255,255,255,.18)}' +
    '.ufe-rp{position:absolute;border-radius:50%;pointer-events:none;background:currentColor;opacity:.28;transform:scale(0);animation:ufeRp .6s ease-out forwards}' +
    '@keyframes ufeRp{to{transform:scale(1);opacity:0}}' +
    '@media (prefers-reduced-motion:reduce){.ufe-rule,.ufe-up,.ufe-in,h1.ufe-mask{animation:none;transform:none}.dock .ufe-pill{transition:none}}';
  document.head.appendChild(css);

  function build(){
    markSeen();
    if (reduce || !first){ root.classList.remove('ufe-pre'); return; }
    // 1) нимгэн шугамууд зүүнээс баруун тийш зурагдана
    /* Дээд, доод хүрээний зураас хассан: гүйлгэхэд контентын дунд үлдэж алдаа шиг харагддаг байв */
    // 2) гарчиг доороос тодорно, 3) бусад контент дараалан
    var n = 0;
    var CARD = '.card,.p,.c,.item,.layer', m = 0;
    function up(el){ if (el.matches(CARD) || el.querySelector(CARD)) return; el.classList.add('ufe-up'); el.style.animationDelay = Math.min(.04 + n++ * .03, .3) + 's'; }
    function slide(el){ el.classList.add('ufe-in'); el.style.animationDelay = Math.min(.1 + m++ * .12, 1.6) + 's'; }
    var h = document.querySelector('h1'); if (h){ h.classList.add('ufe-mask'); h.style.animationDelay = '0s'; }
    [].forEach.call(document.body.children, function(e){
      if (e.tagName === 'SCRIPT' || /\b(logo|dock|talk|uacc|ufe-rule|sheet|skip)\b/.test(e.className) || /^(tip|panel|dlg|stage)$/.test(e.id) || e.tagName === 'DIALOG') return;
      var kids = e.matches('main,.wrap,.side,.head,.hero,.box') ? e.querySelectorAll(':scope > *, :scope > .in > *, :scope .grid > *') : null;
      if (kids && kids.length) [].forEach.call(kids, function(k){ if (k.tagName !== 'H1' && !k.contains(h)) up(k); });
      else if (!e.contains(h)) up(e);
    });
    // карт, мөр, самбарууд Архив шиг баруун доороос нэг нэгээрээ гулсаж орно (Архивын картууд өөрийн хөдөлгөөнтэй)
    // дэлгэц дээрх байрлалаар нь эрэмбэлнэ: дээрээс доош, зүүнээс баруун тийш — нэг нэгээрээ
    var L = [].filter.call(document.querySelectorAll('.p,.c,.item,.layer'), function(el){ return !el.closest('#panel,.sheet,dialog'); })
      .map(function(el){ var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, hit = null;
        if (cx > 0 && cx < innerWidth && cy > 0 && cy < innerHeight){ var h = document.elementFromPoint(cx, cy); hit = h && (h === el || el.contains(h)); }
        return { el: el, y: Math.round(r.top / 60), x: r.left, vis: hit !== false && cx > -r.width / 2 && cx < innerWidth + r.width / 2 }; });
    L.sort(function(a, b){ return (b.vis - a.vis) || a.y - b.y || a.x - b.x; });
    L.forEach(function(o){ if (o.vis) slide(o.el); else { o.el.classList.add('ufe-in'); o.el.style.animationDelay = '0s'; } });
    root.classList.remove('ufe-pre');
  }
  // 4) доод цэсний идэвхтэй хэсэг: дармагц шинэ товч руу гулсаж, дараа нь хуудас солигдоно
  var pillEl = null;
  function place(el){ pillEl.style.width = el.offsetWidth + 'px'; pillEl.style.transform = 'translateX(' + el.offsetLeft + 'px)'; }
  function pill(){
    var dock = document.querySelector('.dock'); if (!dock) return;
    pillEl = document.createElement('span'); pillEl.className = 'ufe-pill'; dock.appendChild(pillEl); dock.classList.add('has-pill');
    var on = dock.querySelector('a[aria-current]');
    pillEl.style.transition = 'none';
    if (on) place(on); else pillEl.style.opacity = '0';
    pillEl.offsetWidth; pillEl.style.transition = '';
    function re(){ var o = dock.querySelector('a[aria-current]'); if (o){ pillEl.style.transition = 'none'; place(o); pillEl.offsetWidth; pillEl.style.transition = ''; } }
    addEventListener('resize', re); if (document.fonts && document.fonts.ready) document.fonts.ready.then(re);
  }
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('.dock a[href]'); if (!a || !pillEl || e.metaKey || e.ctrlKey) return;
    if (a.getAttribute('aria-current')) { e.preventDefault(); return; }
    e.preventDefault();
    var dock = a.parentNode, old = dock.querySelector('a[aria-current]');
    if (old) old.removeAttribute('aria-current');
    a.setAttribute('aria-current', 'page');
    if (pillEl.style.opacity === '0'){ pillEl.style.transition = 'none'; pillEl.style.width = '0px'; pillEl.style.transform = 'translateX(' + (a.offsetLeft + a.offsetWidth / 2) + 'px)'; pillEl.offsetWidth; pillEl.style.transition = ''; pillEl.style.opacity = '1'; }
    place(a);
    setTimeout(function(){ location.href = a.href; }, reduce ? 0 : 160);
  });

  /* Хурдан шилжилт: товч дээр хулгана очмогц дараагийн хуудсыг урьдчилан ачаална */
  try{
    if (HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')){
      var sr = document.createElement('script'); sr.type = 'speculationrules';
      sr.textContent = JSON.stringify({ prefetch: [{ where: { selector_matches: 'a[href*=".html"]' }, eagerness: 'moderate' }] });
      document.head.appendChild(sr);
    } else {
      var seen = {};
      document.addEventListener('pointerover', function(e){ var a = e.target.closest && e.target.closest('a[href*=".html"]'); if (!a || seen[a.href]) return; seen[a.href] = 1;
        var l = document.createElement('link'); l.rel = 'prefetch'; l.href = a.href; document.head.appendChild(l); });
    }
  }catch(_){}
  function ready(f){ if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f(); }
  function go(){ setTimeout(function(){ build(); pill(); }, 0); }
  // урьдчилан ачаалсан хуудсанд орох хөдөлгөөнийг харагдах мөчид нь эхлүүлнэ
  /* Гараар ажиллагчдад: "Үндсэн агуулга руу алгасах" холбоос (Tab дармагц гарна) */
  function addSkip(){ var m = document.querySelector('main'); if (!m || document.querySelector('.skip')) return; if (!m.id) m.id = 'main'; m.tabIndex = -1;
    var a = document.createElement('a'); a.className = 'skip'; a.href = '#' + m.id; a.textContent = 'Үндсэн агуулга руу алгасах'; document.body.insertBefore(a, document.body.firstChild); }
  ready(function(){ addSkip(); bigTitle(); if (document.prerendering) document.addEventListener('prerenderingchange', go, { once: true }); else go(); });

  /* Дарсан цэгээс долгио */
  var SEL = '.btn,.cta,.talk,.uacc,.dock a,.chips button,.vs button,.seg button,.role';
  document.addEventListener('pointerdown', function(e){
    if (reduce) return;
    var b = e.target.closest && e.target.closest(SEL); if (!b) return;
    if (getComputedStyle(b).position === 'static') b.style.position = 'relative';
    var r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.2, s = document.createElement('span');
    s.className = 'ufe-rp'; s.style.width = s.style.height = d + 'px';
    s.style.left = (e.clientX - r.left - d / 2) + 'px'; s.style.top = (e.clientY - r.top - d / 2) + 'px';
    b.appendChild(s); setTimeout(function(){ s.remove(); }, 650);
  });

  /* Эрхээр цэс солих: ажил олгогч → Архив · Төслүүд · Самбар; оюутан → Архив · Төслүүд · AI үнэлгээ · Урилга */
  function role(){ try{ return localStorage.getItem('ufe-role'); }catch(e){ return null; } }
  function fixNav(){
    try{ fixNav2(); } finally { root.classList.remove('ufe-role'); }
  }
  function fixNav2(){
    var page = (location.pathname.split('/').pop() || 'index.html');
    if (page === 'login.html') return;
    var r = role(), dock = document.querySelector('.dock');
    /* Цэс: компьютерт текстэн капсул, гар утсанд дүрс + шошготой tab bar. Оюутанд "Портфолио" таб */
    var IC = { 'archive.html': '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>', 'projects.html': '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
      'student.html#0': '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>', 'review.html': '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
      'invites.html': '<path d="M3 6h18v12H3z"/><path d="M3 7l9 6 9-6"/>', 'employer.html': '<path d="M3 8h18v11H3z"/><path d="M9 8V5h6v3"/>', 'active.html': '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5 6.5-5s5.5 1.5 6.5 5"/><circle cx="18" cy="7" r="2.5"/><path d="M17 13.5c2.5 0 4 1.3 4.6 4"/>' };
    if (dock){
      var L = r === 'employer' ? [['archive.html','Архив'],['active.html','Оюутнууд'],['projects.html','Төслүүд'],['employer.html','Самбар']]
        : r === 'student' ? [['archive.html','Архив'],['projects.html','Төслүүд'],['student.html#0','Портфолио'],['review.html','AI үнэлгээ'],['invites.html','Урилга']]
        : [['archive.html','Архив'],['projects.html','Төслүүд']];
      var here = function(h){ return h === page || (h === 'student.html#0' && page === 'student.html' && (!location.hash || location.hash === '#0')); };
      dock.innerHTML = L.map(function(l){ return '<a href="'+l[0]+'"'+(here(l[0])?' aria-current="page"':'')+'><svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">'+IC[l[0]]+'</svg><span>'+l[1]+'</span></a>'; }).join('');
    }
    /* Урилга дээр шинэ урилгын тоо (оюутан, зочин) — систем юу болж байгааг харуулна */
    var inv = dock && dock.querySelector('a[href="invites.html"]');
    if (inv && window.UFE && UFE.newInvites && r !== 'employer'){ var n = UFE.newInvites(); if (n) inv.insertAdjacentHTML('beforeend', '<span class="bdg" aria-label="' + n + ' шинэ">' + n + '</span>'); }
    var emp = dock && dock.querySelector('a[href="employer.html"]');
    if (emp && window.UFE && UFE.newReplies && r === 'employer'){ var k = UFE.newReplies().length; if (k) emp.insertAdjacentHTML('beforeend', '<span class="bdg" aria-label="' + k + ' шинэ хариу">' + k + '</span>'); }
    var t = document.querySelector('.talk');
    if (t && r) account(t, r);
  }

  /* Аккаунтын цэс: профайл, мэдэгдэл, нууцлал, хэл, харагдац, гарах */
  function ld(){ try{ return JSON.parse(localStorage.getItem('ufe-set')) || {}; }catch(e){ return {}; } }
  function sv(o){ try{ localStorage.setItem('ufe-set', JSON.stringify(o)); }catch(e){} }
  function account(t, r){
    var emp = r === 'employer', S = ld();
    var D = { n: emp ? 'Жишээ Tech' : 'Б. Анужин', m: emp ? 'hr@company.mn' : 'b25xx0000@ufe.edu.mn', ini: emp ? 'ЖT' : 'БА' };
    var st = document.createElement('style');
    st.textContent =
      '.uacc{position:fixed;right:24px;top:20px;z-index:8;display:flex;align-items:center;gap:10px;border:0;border-radius:99px;padding:5px 16px 5px 5px;background:rgba(255,255,255,.14);backdrop-filter:blur(14px);color:#fff;font:500 14px "Inter Tight",sans-serif;cursor:pointer;transition:background .25s}' +
      '.uacc:hover{background:rgba(255,255,255,.24)}.uacc i{width:34px;height:34px;border-radius:50%;background:#320AFA;display:grid;place-items:center;font:800 12px Onest,sans-serif;font-style:normal}' +
      '.sheet{position:fixed;right:20px;top:72px;z-index:8;width:min(340px,calc(100vw - 40px));max-height:calc(100vh - 100px);overflow:auto;background:#0E0E10;border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:8px;box-shadow:0 30px 80px rgba(0,0,0,.6);transform-origin:top right;transform:scale(.96) translateY(-6px);opacity:0;visibility:hidden;transition:opacity .25s,transform .3s cubic-bezier(.2,.8,.2,1),visibility .3s}' +
      '.sheet.on{opacity:1;visibility:visible;transform:none}' +
      '.sh-h{display:flex;gap:12px;align-items:center;padding:12px}.sh-h i{width:44px;height:44px;border-radius:50%;background:#320AFA;display:grid;place-items:center;font:800 14px Onest,sans-serif;font-style:normal}' +
      '.sh-h b{display:block;font:500 17px "Inter Tight",sans-serif}.sh-h span{font-size:12px;opacity:.55}' +
      '.sh-s{border-top:1px solid rgba(255,255,255,.08);padding:8px 4px}.sh-s>p{font:500 10px "JetBrains Mono",monospace;text-transform:uppercase;opacity:.45;padding:6px 8px}' +
      '.sh-r{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;padding:10px 8px;border:0;border-radius:10px;background:none;color:#fff;font:500 14px "Inter Tight",sans-serif;text-decoration:none;cursor:pointer;text-align:left}' +
      'a.sh-r:hover,button.sh-r:hover{background:rgba(255,255,255,.07)}.sh-r small{opacity:.5;font-size:12px}' +
      '.sheet .tg{position:relative;width:40px;height:24px;border-radius:12px;background:rgba(255,255,255,.2);flex:none;transition:background .25s}.sheet .tg::after{content:"";position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .25s cubic-bezier(.2,.8,.2,1)}' +
      '.sheet [aria-checked="true"] .tg{background:#320AFA}.sheet [aria-checked="true"] .tg::after{transform:translateX(16px)}' +
      '.lg{display:flex;padding:3px;border-radius:99px;background:rgba(255,255,255,.1)}.lg button{border:0;background:none;color:#fff;border-radius:99px;padding:5px 12px;font:500 12px "Inter Tight",sans-serif;cursor:pointer}.lg button[aria-pressed="true"]{background:#fff;color:#050505}' +
      '.sh-out{color:#FF7A75}';
    document.head.appendChild(st);
    var b = document.createElement('button'); b.className = 'uacc'; b.setAttribute('aria-haspopup','true'); b.setAttribute('aria-expanded','false');
    b.innerHTML = '<i>' + D.ini + '</i>' + D.n.split(' ').pop();
    t.replaceWith(b);
    function tog(k, label, def){ var v = S[k] === undefined ? def : S[k];
      return '<button class="sh-r" role="switch" data-k="' + k + '" aria-checked="' + v + '"><span>' + label + '</span><span class="tg"></span></button>'; }
    var sh = document.createElement('div'); sh.className = 'sheet'; sh.setAttribute('role','menu');
    sh.innerHTML =
      '<div class="sh-h"><i>' + D.ini + '</i><div><b>' + D.n + '</b><span>' + D.m + ' · ' + (emp ? 'Ажил олгогч' : 'Оюутан') + '</span></div></div>' +
      '<div class="sh-s"><p>Бүртгэл</p>' +
        (emp ? '<a class="sh-r" href="active.html"><span>Суралцаж буй оюутнууд</span><small>→</small></a><a class="sh-r" href="employer.html"><span>Самбар</span><small>→</small></a><div class="sh-r" aria-disabled="true" style="opacity:.55;cursor:default"><span>Байгууллагын мэдээлэл</span><small>Удахгүй</small></div>'
             : '<a class="sh-r" href="student.html#0"><span>Миний портфолио</span><small>→</small></a><a class="sh-r" href="upload.html"><span>Портфолио байршуулах, засах</span><small>→</small></a><a class="sh-r" href="review.html"><span>Миний CV, AI үнэлгээ</span><small>→</small></a><a class="sh-r" href="invites.html"><span>Миний урилгууд</span><small>→</small></a>') + '</div>' +
      '<div class="sh-s"><p>Мэдэгдэл</p>' +
        (emp ? tog('nReply','Урилгын хариу ирэхэд',true) + tog('nNew','Шинэ портфолио нэмэгдэхэд',false)
             : tog('nInv','Шинэ урилга ирэхэд',true) + tog('nAi','AI үнэлгээ бэлэн болоход',true)) + '</div>' +
      '<div class="sh-s"><p>Нууцлал</p>' +
        (emp ? tog('pCo','Компанийн нэрийг оюутанд харуулах',true)
             : tog('pPub','Портфолио ажил олгогчдод харагдах',true) + tog('pScore','AI оноог ажил олгогчид харуулах',false)) + '</div>' +
      '<div class="sh-s"><p>Харагдац</p>' + tog('calm','Хөдөлгөөн багасгах',false) +
        '<div class="sh-r"><span>Хэл <small style="opacity:.5">· EN удахгүй</small></span><span class="lg"><button aria-pressed="' + (S.lang !== 'en') + '" data-l="mn">MN</button><button aria-pressed="' + (S.lang === 'en') + '" data-l="en">EN</button></span></div></div>' +
      '<div class="sh-s"><a class="sh-r sh-out" href="login.html" data-logout><span>Гарах</span><small>→</small></a></div>' +
      '<p class="mono" style="opacity:.35;padding:6px 12px 10px;font-size:10px">Жишээ тохиргоо · зөвхөн энэ хөтөч дээр хадгалагдана</p>';
    document.body.appendChild(sh);
    function open(o){ sh.classList.toggle('on', o); b.setAttribute('aria-expanded', o); }
    b.onclick = function(e){ e.stopPropagation(); open(!sh.classList.contains('on')); };
    document.addEventListener('click', function(e){ if (!sh.contains(e.target)) open(false); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape') open(false); });
    sh.querySelectorAll('[role=switch]').forEach(function(x){ x.onclick = function(){ var v = x.getAttribute('aria-checked') !== 'true'; x.setAttribute('aria-checked', v); S[x.dataset.k] = v; sv(S); if (x.dataset.k === 'calm') calm(v); }; });
    sh.querySelectorAll('.lg button').forEach(function(x){ x.onclick = function(){ S.lang = x.dataset.l; sv(S); sh.querySelectorAll('.lg button').forEach(function(y){ y.setAttribute('aria-pressed', y === x); }); }; });
  }
  function calm(on){ var id = 'ufe-calm', el = document.getElementById(id);
    if (on && !el){ el = document.createElement('style'); el.id = id; el.textContent = '*,*::before,*::after{transition-duration:.01ms!important;animation-duration:.01ms!important}'; document.head.appendChild(el); }
    if (!on && el) el.remove(); }
  if (ld().calm) calm(true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fixNav); else fixNav();
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('[data-logout]');
    if (a) try{ localStorage.removeItem('ufe-role'); }catch(_){}
  }, true);

  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var h = a.getAttribute('href') || ''; if (!/\.html(#.*)?$/.test(h) || /^[a-z]+:/i.test(h)) return;
    try{ sessionStorage.setItem('ufe-nav', String(Date.now())); }catch(_){}
  }, true);
  addEventListener('pageshow', function(ev){ if (ev.persisted) root.classList.remove('ufe-pre'); });
})();
/* Бүх хуудсанд: алгасах холбоос, эвдэрсэн зургийн орлуулга, сүлжээ тасрах мэдэгдэл */
(function(){
  function ready(f){ if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f(); }
  ready(function(){
    if (document.documentElement.classList.contains('ufe-embed') || document.querySelector('.skip')) return;
    var t = document.querySelector('main') || document.getElementById('stack') || document.querySelector('h1');
    if (!t) return;
    if (!t.id) t.id = 'ufe-main';
    if (!t.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) t.setAttribute('tabindex', '-1');
    var a = document.createElement('a'); a.className = 'skip'; a.href = '#' + t.id; a.textContent = 'Үндсэн агуулга руу алгасах';
    a.addEventListener('click', function(e){ e.preventDefault(); t.focus({ preventScroll: false }); });
    document.body.insertBefore(a, document.body.firstChild);
  });
  var PH = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100"><rect width="160" height="100" fill="#17171C"/><path d="M58 64l14-16 10 11 8-8 14 13z" fill="#2E2E3A"/><circle cx="68" cy="40" r="5" fill="#2E2E3A"/></svg>');
  document.addEventListener('error', function(e){ var im = e.target;
    if (!im || im.tagName !== 'IMG' || im.dataset.ufeErr) return;
    im.dataset.ufeErr = '1'; if (im.closest('.logo')) return; im.src = PH; if (!im.alt) im.alt = ''; }, true);
  function net(on){ if (window.UFE_toast) window.UFE_toast(on ? 'Сүлжээ сэргэлээ' : 'Сүлжээ тасарлаа. Таны өөрчлөлт энэ төхөөрөмжид хадгалагдсаар байна.'); }
  addEventListener('offline', function(){ net(false); }); addEventListener('online', function(){ net(true); });
})();
/* Оюутны өөрийн портфолио сайтыг UFE дотор ачаалах цонх. Явцыг алхмаар харуулна:
   1) холбоос шалгах 2) сайттай холбогдох 3) харуулах. Сайт өөр сайт дотор нээгдэхийг хаасан бол тайлбар, "Шинэ цонхонд нээх" гаргана. */
(function(){
  var css = '.sf{border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.14);background:#050505;box-shadow:0 30px 80px rgba(0,0,0,.5)}'+
  '.sf-bar{display:flex;align-items:center;gap:8px;height:44px;padding:0 10px;background:#141418;border-bottom:1px solid rgba(255,255,255,.08)}'+
  '.sf-bar>i{flex:none;width:11px;height:11px;border-radius:50%;background:#3a3a44}.sf-bar>i:nth-child(1){background:#FF5F57}.sf-bar>i:nth-child(2){background:#FEBC2E}.sf-bar>i:nth-child(3){background:#28C840}'+
  '.sf-url{flex:1;min-width:0;height:30px;border-radius:8px;background:rgba(255,255,255,.07);display:flex;align-items:center;gap:7px;padding:0 10px;font:500 13px "JetBrains Mono",monospace;white-space:nowrap;overflow:hidden}'+
  '.sf-url b{font-weight:700;color:#fff}.sf-url span{opacity:.55;overflow:hidden;text-overflow:ellipsis}.sf-url svg{flex:none;width:13px;height:13px;fill:none;stroke:#7BE3A0;stroke-width:2.2}'+
  '.sf-pill{flex:none;display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:99px;font:600 12px "Inter Tight",sans-serif;background:rgba(255,255,255,.08)}'+
  '.sf-pill i{width:8px;height:8px;border-radius:50%;background:#FFB020}.sf[data-s=load] .sf-pill i{animation:sfp 1s ease-in-out infinite}.sf[data-s=ok] .sf-pill i{background:#28C840}.sf[data-s=blocked] .sf-pill i,.sf[data-s=bad] .sf-pill i{background:#FF5F57}'+
  '@keyframes sfp{50%{opacity:.25}}'+
  '.sf-btn{flex:none;display:inline-flex;align-items:center;justify-content:center;min-width:36px;height:32px;padding:0 10px;border-radius:99px;border:1px solid rgba(255,255,255,.2);background:none;color:#fff;font:500 13px "Inter Tight",sans-serif;cursor:pointer;text-decoration:none}.sf-btn:hover{background:rgba(255,255,255,.1)}'+
  '.sf-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;margin:0;padding:0;list-style:none;border-bottom:1px solid rgba(255,255,255,.08);background:#0B0B0E}'+
  '.sf-steps li{position:relative;display:flex;align-items:center;gap:8px;padding:10px 12px;font:500 13px "Inter Tight",sans-serif;opacity:.45;transition:opacity .3s}'+
  '.sf-steps li+li{border-left:1px solid rgba(255,255,255,.06)}.sf-steps li b{flex:none;display:grid;place-items:center;width:22px;height:22px;border-radius:50%;border:1.5px solid rgba(255,255,255,.35);font:700 11px Onest,sans-serif}'+
  '.sf-steps li.on{opacity:1}.sf-steps li.on b{border-color:#9B87FF;color:#9B87FF}.sf-steps li.ok{opacity:.9}.sf-steps li.ok b{background:#1FA34A;border-color:#1FA34A;color:#fff}.sf-steps li.no{opacity:1}.sf-steps li.no b{background:#E5322D;border-color:#E5322D;color:#fff}'+
  '.sf-steps li::after{content:"";position:absolute;left:0;bottom:0;height:2px;width:0;background:#9B87FF}.sf-steps li.on::after{animation:sfl 2.4s cubic-bezier(.3,.6,.3,1) forwards}@keyframes sfl{to{width:92%}}'+
  '.sf-body{position:relative;height:var(--sfh,70vh);background:#fff}.sf-body iframe{width:100%;height:100%;border:0;display:block;background:#fff}'+
  '.sf-ov{position:absolute;inset:0;display:grid;place-items:center;padding:24px;text-align:center;background:#0B0B0E;color:#fff;transition:opacity .35s}.sf-ov[hidden]{display:none}'+
  '.sf-ov .ic{width:56px;height:56px;margin:0 auto 14px;border-radius:16px;display:grid;place-items:center;background:rgba(255,255,255,.07);font:700 22px Onest,sans-serif}'+
  '.sf-ov h4{font:500 20px "Inter Tight",sans-serif;margin:0 0 8px}.sf-ov p{margin:0 auto 16px;max-width:440px;opacity:.7;font-size:14px;line-height:1.5}'+
  '.sf-ov .row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.sf-ov .big{min-height:44px;padding:0 18px;border-radius:99px;display:inline-flex;align-items:center;gap:8px;font:600 15px "Inter Tight",sans-serif;text-decoration:none;cursor:pointer;border:1px solid rgba(255,255,255,.25);background:none;color:#fff}'+
  '.sf-ov .big.pri{background:#fff;color:#050505;border-color:#fff}'+
  '.sf-spin{width:44px;height:44px;margin:0 auto 14px;border-radius:50%;border:3px solid rgba(255,255,255,.12);border-top-color:#9B87FF;animation:sfr .9s linear infinite}@keyframes sfr{to{transform:rotate(360deg)}}'+
  '.sf-note{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;padding:9px 12px;font-size:12.5px;line-height:1.4;background:#0B0B0E;border-top:1px solid rgba(255,255,255,.08);color:rgba(255,255,255,.7)}.sf-note a{color:#fff}'+
  '@media(max-width:700px){.sf-steps li{padding:9px 8px;font-size:11.5px;gap:6px}.sf-steps li b{width:20px;height:20px}.sf-bar .sf-hide{display:none}.sf-url{font-size:12px}}'+
  '@media(prefers-reduced-motion:reduce){.sf-spin,.sf-steps li.on::after,.sf-pill i{animation:none!important}}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]; }); }
  function parse(u){ try{ var x = new URL(String(u).trim()); return /^https?:$/.test(x.protocol) && x.hostname.indexOf('.') > 0 ? x : null; }catch(_){ return null; } }
  var LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  /* host: элемент, url: холбоос, o.h: өндөр (css) */
  window.UFE_siteFrame = function(host, url, o){ o = o || {};
    var x = parse(url), tm = null, s = '', fr = null;
    host.innerHTML = '<div class="sf" data-s="" style="--sfh:' + (o.h || '70vh') + '">' +
      '<div class="sf-bar"><i></i><i></i><i></i><div class="sf-url" title="' + esc(url || '') + '"></div><span class="sf-pill" role="status" aria-live="polite"><i></i><em style="font-style:normal"></em></span>' +
      '<button type="button" class="sf-btn sf-re" aria-label="Дахин ачаалах">↻</button><a class="sf-btn sf-out sf-hide" target="_blank" rel="noopener noreferrer">Шинэ цонхонд ↗</a></div>' +
      '<ol class="sf-steps" aria-label="Ачаалах явц"><li data-k="0"><b>1</b>Холбоос шалгах</li><li data-k="1"><b>2</b>Сайттай холбогдох</li><li data-k="2"><b>3</b>Энд харуулах</li></ol>' +
      '<div class="sf-body"><div class="sf-ov"></div></div><div class="sf-note" hidden></div></div>';
    var root = host.firstChild, $ = function(c){ return root.querySelector(c); }, ov = $('.sf-ov'), body = $('.sf-body'), note = $('.sf-note');
    $('.sf-url').innerHTML = x ? LOCK + '<b>' + esc(x.hostname.replace(/^www\./, '')) + '</b><span>' + esc((x.pathname === '/' ? '' : x.pathname) + x.search) + '</span>' : '<span>' + esc(url || 'Холбоос оруулаагүй') + '</span>';
    if (x){ $('.sf-out').href = x.href; } else $('.sf-out').removeAttribute('href');
    function step(k, cls){ [].forEach.call(root.querySelectorAll('.sf-steps li'), function(li){ var n = +li.dataset.k; li.className = n < k ? 'ok' : n === k ? cls : ''; }); }
    function pill(t){ $('.sf-pill em').textContent = t; }
    function set(n){ s = n; root.dataset.s = n; if (o.onstate) o.onstate(n); }
    var dom = x ? esc(x.hostname.replace(/^www\./, '')) : '';
    var OPEN = x ? '<a class="big pri" href="' + esc(x.href) + '" target="_blank" rel="noopener noreferrer">' + dom + '-г нээх ↗</a>' : '';
    function copyBtn(){ return x ? '<button type="button" class="big sf-cp">Холбоос хуулах</button>' : ''; }
    function wireCp(){ var b = ov.querySelector('.sf-cp'); if (b) b.onclick = function(){ try{ navigator.clipboard.writeText(x.href).then(function(){ b.textContent = 'Хуулагдлаа ✓'; }, function(){ b.textContent = x.href; }); }catch(_){ b.textContent = x.href; } }; }
    function blocked(why){ if (s === 'blocked') return; clearTimeout(tm); set('blocked'); step(2, 'no'); pill('Энд нээгдэхгүй');
      if (fr){ fr.remove(); fr = null; }
      ov.hidden = false; ov.innerHTML = '<div><div class="ic" aria-hidden="true">↗</div><h4>' + dom + ' энд шууд харагдахгүй байна</h4><p>' + why + ' Сайт өөрөө бүрэн ажиллаж байгаа, зүгээр л шинэ цонхонд нээгдэнэ.</p><div class="row">' + OPEN + copyBtn() + '</div></div>'; wireCp();
      note.hidden = true; }
    function go(){ clearTimeout(tm); if (fr){ fr.remove(); fr = null; } note.hidden = true;
      if (!x){ set('bad'); step(0, 'no'); pill('Холбоос алдаатай'); ov.hidden = false;
        ov.innerHTML = '<div><div class="ic" aria-hidden="true">!</div><h4>' + (url ? 'Холбоос буруу байна' : 'Портфолио сайт оруулаагүй') + '</h4><p>' + (url ? 'https:// гэж эхэлсэн бүтэн хаяг байх ёстой. Жишээ: https://myname.vercel.app' : 'Оюутан өөрийн портфолио сайтын холбоосоо оруулбал энд ачаалагдана.') + '</p></div>'; return; }
      set('load'); step(1, 'on'); pill('Ачаалж байна…'); ov.hidden = false;
      ov.innerHTML = '<div><div class="sf-spin" aria-hidden="true"></div><h4>' + dom + '-тэй холбогдож байна</h4><p>Оюутны өөрийн сайтыг UFE Portfolio дотор нээж байна. Хуудсыг орхилгүйгээр үзэх боломжтой.</p></div>';
      if (o.noFrame){ setTimeout(function(){ blocked(o.noFrame); }, 900); return; }
      fr = document.createElement('iframe'); fr.title = dom + ' портфолио сайт'; fr.setAttribute('referrerpolicy', 'no-referrer');
      fr.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups allow-forms');
      fr.addEventListener('load', function(){ if (s !== 'load') return; setTimeout(shown, 600); });
      function shown(){ if (s !== 'load') return; clearTimeout(tm); set('ok'); step(3, ''); pill('Нээгдлээ');
        ov.style.opacity = 0; setTimeout(function(){ if (s === 'ok'){ ov.hidden = true; ov.style.opacity = ''; } }, 350);
        note.hidden = false; note.innerHTML = '<span>Энэ бол ' + dom + ' сайт өөрөө, UFE дотор ажиллаж байна.</span><span>Цагаан эсвэл хоосон харагдвал <a href="' + esc(x.href) + '" target="_blank" rel="noopener noreferrer">шинэ цонхонд нээгээрэй ↗</a></span>'; }
      fr.src = x.href; body.insertBefore(fr, ov);
      tm = setTimeout(function(){ if (s === 'load') blocked('Сайт удаан хариу өгч байна, эсвэл өөр сайт дотор харагдахыг хаасан байна.'); }, 9000);
    }
    function onCsp(e){ if (!fr || (s !== 'load' && s !== 'ok') || !x) return; var d = (e.violatedDirective || e.effectiveDirective || '');
      if (/frame|child/.test(d) && (!e.blockedURI || e.blockedURI.indexOf(x.hostname) >= 0 || e.blockedURI === x.origin)) blocked('Энэ хуудас аюулгүй байдлын тохиргоогоор гадны сайтыг дотроо харуулахгүй байна.'); }
    document.addEventListener('securitypolicyviolation', onCsp);
    $('.sf-re').onclick = go;
    go();
    return { reload: go, destroy: function(){ clearTimeout(tm); document.removeEventListener('securitypolicyviolation', onCsp); host.innerHTML = ''; }, state: function(){ return s; } };
  };
})();

/* Микро хөдөлгөөн (micro.css, micro.js) — бүх хуудсанд */
(function(){var h=document.head||document.documentElement;if(h.querySelector('link[href="micro.css"]'))return;
 var l=document.createElement('link');l.rel='stylesheet';l.href='micro.css';h.appendChild(l);
 var s=document.createElement('script');s.src='micro.js';s.defer=true;h.appendChild(s);})();
