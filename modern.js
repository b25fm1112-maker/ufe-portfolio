/* UFE Portfolio — "Aurora glass": карт дээрх гэрэл (spotlight), хулганы араас дагах зөөлөн гэрэл.
   Зөвхөн хулганатай төхөөрөмжид, хөдөлгөөн багасгах тохиргоонд ажиллахгүй. */
(function(){
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var SEL = '.steps .st,.c,.own,.ai,.box .card', root = document.documentElement, ev = null, raf = 0, last = null;
  function tick(){
    raf = 0; if (!ev) return;
    var b = document.body; if (b){ b.style.setProperty('--cx', ev.clientX + 'px'); b.style.setProperty('--cy', ev.clientY + 'px'); }
    var el = ev.target && ev.target.closest ? ev.target.closest(SEL) : null;
    if (last && last !== el){ last.style.removeProperty('--mx'); last.style.removeProperty('--my'); }
    if (el){ var r = el.getBoundingClientRect(); el.style.setProperty('--mx', (ev.clientX - r.left) + 'px'); el.style.setProperty('--my', (ev.clientY - r.top) + 'px'); }
    last = el;
  }
  addEventListener('pointermove', function(e){ ev = e; if (!raf) raf = requestAnimationFrame(tick); }, {passive:true});
  document.addEventListener('pointerleave', function(){ if (last){ last.style.removeProperty('--mx'); last.style.removeProperty('--my'); last = null; } });
})();

/* ⌘K / Ctrl+K хайлт: хуудас, оюутан, төслийг нэг цонхноос олно (бүх хуудсанд) */
(function(){
  var ROLE = null; try{ ROLE = localStorage.getItem('ufe-role'); }catch(e){}
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, mac = /Mac|iP(hone|ad)/.test(navigator.platform || '');
  function esc(t){ return String(t == null ? '' : t).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function items(){
    var A = [['Нүүр', 'index.html', 'Хуудас'], ['Архив', 'archive.html', 'Хуудас'], ['Төслүүд', 'projects.html', 'Хуудас']];
    if (ROLE === 'employer') A.push(['Ажил олгогчийн самбар', 'employer.html', 'Хуудас']);
    else if (ROLE === 'student') A.push(['Миний портфолио', 'student.html#0', 'Хуудас'], ['AI үнэлгээ', 'review.html', 'Хуудас'], ['Урилга', 'invites.html', 'Хуудас']);
    if (!ROLE) A.push(['Нэвтрэх', 'login.html', 'Хуудас']);
    var U = window.UFE;
    if (U && U.S) U.S.forEach(function(s, i){ if (!U.visibleTo || U.visibleTo(s, ROLE)) A.push([s[0], 'student.html#' + i, 'Оюутан', s[1] + ' · ' + s[2], (s[3] || []).join(' ')]); });
    if (U && U.P) U.P.forEach(function(p){ A.push([p[0], 'projects.html', 'Төсөл', p[1], (p[3] || []).join(' '), p[0]]); });
    return A;
  }
  var box, inp, list, btn, open = false, sel = 0, shown = [], back = null, ALL = null;
  function build(){
    btn = document.createElement('button'); btn.type = 'button'; btn.className = 'cmdk-btn';
    btn.setAttribute('aria-label', 'Хайх (' + (mac ? '⌘' : 'Ctrl+') + 'K)');
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Хайх</span><kbd>' + (mac ? '⌘K' : 'Ctrl K') + '</kbd>';
    btn.onclick = function(){ show(true); };
    box = document.createElement('div'); box.className = 'cmdk'; box.hidden = true;
    box.innerHTML = '<div class="cmdk-box" role="dialog" aria-modal="true" aria-label="Хайх"><div class="cmdk-in"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
      '<input type="text" role="combobox" aria-expanded="true" aria-controls="cmdkL" aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="Оюутан, төсөл, ур чадвар, хуудас…"><kbd>Esc</kbd></div>' +
      '<div class="cmdk-l" id="cmdkL" role="listbox" aria-label="Илэрц"></div><div class="cmdk-f mono"><span>↑↓ сонгох</span><span>Enter нээх</span><span>Esc хаах</span></div></div>';
    document.body.appendChild(btn); document.body.appendChild(box);
    inp = box.querySelector('input'); list = box.querySelector('.cmdk-l');
    inp.addEventListener('input', function(){ sel = 0; render(); });
    inp.addEventListener('keydown', function(e){
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp'){ e.preventDefault(); if (!shown.length) return; sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) % shown.length; mark(); }
      else if (e.key === 'Enter'){ e.preventDefault(); go(shown[sel]); }
      else if (e.key === 'Tab'){ e.preventDefault(); }
    });
    box.addEventListener('mousedown', function(e){ if (e.target === box) show(false); });
    list.addEventListener('click', function(e){ var o = e.target.closest('[data-x]'); if (o) go(shown[+o.dataset.x]); });
    list.addEventListener('mousemove', function(e){ var o = e.target.closest('[data-x]'); if (o && +o.dataset.x !== sel){ sel = +o.dataset.x; mark(); } });
  }
  function render(){
    if (!ALL) ALL = items();
    var q = inp.value.trim().toLowerCase(), G = {}, order = ['Хуудас', 'Оюутан', 'Төсөл'];
    ALL.forEach(function(it){
      var hay = (it[0] + ' ' + (it[3] || '') + ' ' + (it[4] || '')).toLowerCase();
      if (q && hay.indexOf(q) < 0) return;
      (G[it[2]] = G[it[2]] || []).push(it);
    });
    shown = []; var h = '';
    order.forEach(function(g){ var a = G[g]; if (!a) return; a = a.slice(0, q ? 8 : (g === 'Хуудас' ? 8 : 4));
      h += '<div class="cmdk-g mono">' + g + '</div>';
      a.forEach(function(it){ var i = shown.length; shown.push(it);
        var ini = it[2] === 'Оюутан' ? it[0].split(' ').map(function(w){ return w[0]; }).join('') : (it[2] === 'Төсөл' ? '◆' : '→');
        h += '<div class="cmdk-o" role="option" id="cmdkO' + i + '" data-x="' + i + '"><i>' + esc(ini) + '</i><span><b>' + esc(it[0]) + '</b>' + (it[3] ? '<small>' + esc(it[3]) + '</small>' : '') + '</span><em>↵</em></div>'; });
    });
    list.innerHTML = h || '<p class="cmdk-e">"' + esc(inp.value) + '" гэсэн илэрц олдсонгүй.</p>';
    mark();
  }
  function mark(){
    [].forEach.call(list.querySelectorAll('.cmdk-o'), function(o){ var on = +o.dataset.x === sel; o.setAttribute('aria-selected', on); if (on && o.scrollIntoView) o.scrollIntoView({block:'nearest'}); });
    inp.setAttribute('aria-activedescendant', shown.length ? 'cmdkO' + sel : '');
  }
  function go(it){
    if (!it) return;
    if (it[5]) try{ sessionStorage.setItem('ufe-proj', it[5]); }catch(e){}
    try{ sessionStorage.setItem('ufe-nav', String(Date.now())); }catch(e){}
    show(false);
    var here = location.pathname.split('/').pop() || 'index.html', tgt = it[1].split('#');
    if (tgt[0] === here && tgt[1] != null){ location.hash = tgt[1]; location.reload(); return; }
    location.href = it[1];
  }
  function show(v){
    if (v === open) return; open = v;
    if (v){ back = document.activeElement; box.hidden = false; inp.value = ''; sel = 0; render(); requestAnimationFrame(function(){ box.classList.add('on'); inp.focus(); }); document.documentElement.classList.add('cmdk-lock'); }
    else { box.classList.remove('on'); document.documentElement.classList.remove('cmdk-lock'); setTimeout(function(){ if (!open) box.hidden = true; }, reduce ? 0 : 200); if (back && back.focus) back.focus({preventScroll:true}); }
  }
  addEventListener('keydown', function(e){
    if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')){ e.preventDefault(); show(!open); return; }
    if (e.key === 'Escape' && open){ e.preventDefault(); e.stopPropagation(); show(false); return; }
    if (e.key === '/' && !open){ var t = e.target, tg = t && t.tagName; if (tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT' || (t && t.isContentEditable)) return; e.preventDefault(); show(true); }
  }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();

/* Дээд талын гүйлгэлтийн явц (бүх хуудсанд, body эсвэл цонх аль нь гүйлгэгдэж байгаагаас үл хамаарна) */
(function(){
  var bar = document.createElement('div'); bar.className = 'ufe-prog'; bar.setAttribute('aria-hidden', 'true');
  var raf = 0;
  function upd(){ raf = 0; var b = document.body, d = document.documentElement, el = b.scrollHeight > b.clientHeight + 2 && getComputedStyle(b).overflowY !== 'visible' ? b : d,
    m = el.scrollHeight - el.clientHeight, y = el === d ? (scrollY || d.scrollTop) : el.scrollTop; bar.style.transform = 'scaleX(' + (m > 0 ? Math.min(1, y / m) : 0) + ')'; }
  function req(){ if (!raf) raf = requestAnimationFrame(upd); }
  function init(){ document.body.appendChild(bar); upd(); }
  addEventListener('scroll', req, {capture:true, passive:true}); addEventListener('resize', req);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* Татагддаг (magnetic) товчнууд: хулгана ойртоход товч бага зэрэг дагаж хөдөлнө */
(function(){
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var SEL = '.cmdk-btn', cur = null;
  /* Орох хөдөлгөөн (fill:both) дууссаны дараа ангийг нь авна: эс тэгвээс translate түгжигдэж товч хөдлөхгүй */
  document.addEventListener('animationend', function(e){ var el = e.target; if (/^ufe(Up|In)$/.test(e.animationName) && el.classList){ el.classList.remove('ufe-up', 'ufe-in'); el.style.animationDelay = ''; } }, true);
  function reset(el){ el.style.removeProperty('translate'); el.classList.remove('mag-on'); }
  document.addEventListener('pointermove', function(e){
    var el = e.target.closest ? e.target.closest(SEL) : null;
    if (cur && cur !== el){ reset(cur); cur = null; }
    if (!el) return; cur = el;
    var r = el.getBoundingClientRect(), k = el.matches('.dock a,.k3') ? .14 : .3;
    var dx = (e.clientX - (r.left + r.width / 2)) * k, dy = (e.clientY - (r.top + r.height / 2)) * k;
    el.classList.add('mag-on'); el.style.setProperty('translate', dx.toFixed(1) + 'px ' + dy.toFixed(1) + 'px', 'important');
  }, {passive:true});
  document.addEventListener('pointerleave', function(){ if (cur){ reset(cur); cur = null; } });
})();
