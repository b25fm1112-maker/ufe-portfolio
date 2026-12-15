/* Хуучин хадгалсан өгөгдөлд үлдсэн жишээ нэрийг шинэ нэрээр солино */
(function(){try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf('ufe-')===0){var v=localStorage.getItem(k);if(v&&v.indexOf('Б. Анужин')>=0)localStorage.setItem(k,v.split('Б. Анужин').join('Ууганбаяр'))}}}catch(e){}})();
/* UFE Portfolio — жишээ өгөгдөл (бүгд зохиомол: бодит хүн, бодит төсөл биш).
   Архив, Төслүүд, ажил олгогчийн самбар энэ ганц эх сурвалжийг хуваалцана. */
window.UFE = (function(){
  /* Оюутан: [нэр, чиглэл, курс, [ур чадвар], AI жишээ оноо, AI зөвлөгөө, товч танилцуулга] */
  var S = [
    ["Ууганбаяр","UI/UX","1-р курс",["Figma","Прототип","JavaScript"],84,"Кейс бүрт асуудал → шийдэл → үр дүнг тодорхой бич.","Цэвэр дизайныг гөлгөр хөдөлгөөнтэй хослуулдаг creative developer, дизайнер. 2023 оноос HTML, CSS, JavaScript-ийг бие даан сурсан."],
    ["Т. Тэмүүлэн","Програм","2-р курс",["Python","Git","SQL"],78,"README-д демо линк, ажиллуулах заавар нэм.","Python, SQL-ээр өдөр тутмын ажлыг автоматжуулах дуртай."],
    ["Г. Номин","Өгөгдөл","3-р курс",["Excel","Power BI","Python"],82,"Дашбоардын гол дүгнэлтийг эхэнд нь гарга.","Өгөгдлөөс ойлгомжтой дүгнэлт гаргаж, дашбоард бүтээдэг."],
    ["Э. Билгүүн","Програм","4-р курс",["Linux","Сүлжээ","Cloud"],74,"Гэрчилгээ, лабораторийн ажлаа хавсарга.","Сүлжээ, cloud, IoT төхөөрөмж дээр ажилладаг."],
    ["С. Мишээл","Дизайн","2-р курс",["Брэнд","Illustrator","Motion"],88,"Брэндийн хэрэглээний жишээ нэмбэл илүү итгэлтэй.","Брэнд айдентити, хөдөлгөөнт график хийдэг."],
    ["Д. Хүслэн","Програм","1-р курс",["HTML/CSS","JS","React"],69,"Гар утсанд тохирсон хувилбар үзүүл.","React дээр гар утсанд тохирсон вэб хийж сурч байна."],
    ["О. Энхжин","Маркетинг","3-р курс",["Контент","SEO","Судалгаа"],80,"Кампанит ажлын тоон үр дүнг дурд.","Зах зээлийн судалгаа, контент төлөвлөлт хийдэг."],
    ["Ц. Ариунболд","AI","4-р курс",["PyTorch","NLP","Статистик"],84,"Моделийн хязгаарлалт, нарийвчлалаа тайлбарла.","Монгол хэлний NLP загвар туршдаг."],
    ["Н. Сарнай","UI/UX","2-р курс",["Flutter","UI","API"],76,"Онбординг урсгалаа богиносгож харуул.","Flutter дээр мобайл интерфэйс зохиодог."],
    ["Ж. Төгөлдөр","Өгөгдөл","3-р курс",["Модел","Excel","Python"],79,"Таамаглалаа хэрхэн шалгасныг нэм.","Статистик загвараар таамаглал шалгадаг."],
    ["А. Мөнх-Эрдэнэ","Дизайн","3-р курс",["Typography","Poster","Print"],83,"Процессын ноорог зургуудаа оруул.","Хэвлэл, постер, үсгийн дизайн хийдэг."],
    ["Л. Ганзориг","AI","3-р курс",["CV","OpenCV","Python"],77,"Өгөгдлийн цуглуулгаа хэрхэн бэлдсэнээ бич.","Компьютер харааны туршилт хийдэг."]
  ];
  /* Төсөл: [нэр, чиглэл, тайлбар, [шошго], [[багийн гишүүн, чиглэл]]] — зураг: img/p01…p12.jpg */
  var P = [["Bair.mn","UI/UX","Улаанбаатарын орон сууцны зарын сайт: хайлт, зээлийн тооцоолуур, үзлэгийн цаг захиалга.",["JavaScript","Figma","Прототип"],[["Ууганбаяр","UI/UX"]]],
["Номын сангийн систем","Програм","Ном захиалах, буцаах хугацааг автоматаар сануулдаг веб систем.",["Python","SQL","Django"],[["Т. Тэмүүлэн","Програм"]]],
["Оюутны зардлын дашбоард","Өгөгдөл","120 оюутны сарын зардлыг ангилж харуулсан Power BI дашбоард.",["Power BI","Excel"],[["Г. Номин","Өгөгдөл"],["Ж. Төгөлдөр","Өгөгдөл"]]],
["UFE клубын брэнд","Дизайн","Оюутны клубт зориулсан лого, өнгө, постер бүхий брэнд айдентити.",["Брэнд","Illustrator"],[["С. Мишээл","Дизайн"]]],
["Монгол хэлний чатбот","AI","Сургалтын журмын талаарх асуултад хариулдаг туршилтын чатбот.",["NLP","PyTorch"],[["Ц. Ариунболд","AI"]]],
["Хүлэмжийн IoT","Програм","Чийг, температурыг хэмжиж утас руу мэдэгдэл илгээдэг төхөөрөмж.",["Arduino","Cloud"],[["Э. Билгүүн","Програм"]]],
["Кофе шопын судалгаа","Маркетинг","Кампусын ойролцоох кофе шопуудын үнэ, хэрэглээний харьцуулсан судалгаа.",["Судалгаа","SEO"],[["О. Энхжин","Маркетинг"]]],
["Хөдөлгөөнт постер цуврал","Дизайн","Сургуулийн арга хэмжээнд зориулсан 6 хөдөлгөөнт постер.",["Motion","Poster"],[["А. Мөнх-Эрдэнэ","Дизайн"]]],
["Оюутны карт апп","UI/UX","Оюутны үнэмлэх, хичээлийн хуваарийг нэг дор харуулах мобайл апп.",["Flutter","UI"],[["Н. Сарнай","UI/UX"],["Д. Хүслэн","Програм"]]],
["Ангийн ирц таних","AI","Камераар ирц бүртгэх компьютер харааны туршилт (зөвшөөрөлтэй өгөгдлөөр).",["OpenCV","Python"],[["Л. Ганзориг","AI"]]],
["Портфолио вебсайт","Програм","React дээр хийсэн хувийн портфолио, гар утсанд тохирсон.",["React","CSS"],[["Д. Хүслэн","Програм"]]],
["Зах зээлийн таамаг","Өгөгдөл","Хувьцааны өгөгдөл дээр энгийн регрессийн загвар туршсан ажил.",["Python","Модел"],[["Ж. Төгөлдөр","Өгөгдөл"]]]];
  function projectsOf(name){ return P.filter(function(p){ return p[4].some(function(m){ return m[0] === name; }); }).map(function(p){ return p[0]; }); }
  /* Ажил олгогчийн самбарын эхний жишээ: хадгалсан оюутнууд, илгээсэн урилгууд */
  var SAVED0 = [["Ууганбаяр","UI/UX","1-р курс"],["Г. Номин","Өгөгдөл","3-р курс"],["С. Мишээл","Дизайн","2-р курс"],["Ц. Ариунболд","AI","4-р курс"]];
  var SENT0 = [{id:1,c:"Жишээ Tech",n:"Т. Тэмүүлэн",r:"Junior хөгжүүлэгч",d:"12.10 · 11:00 · Онлайн",s:"ok"},{id:2,c:"Жишээ Tech",n:"О. Энхжин",r:"Маркетингийн дадлага",d:"12.16 · 15:00 · Оффист",s:"wait"},{id:3,c:"Жишээ Tech",n:"Д. Хүслэн",r:"Веб дадлага",d:"12.09 · 10:00 · Онлайн",s:"no"}];
  var ME = "Ууганбаяр";
  /* localStorage-ийн жижиг туслахууд — хуудас бүрт давхар бичихгүйн тулд */
  function ld(k, d){ try{ var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; }catch(e){ return d; } }
  function sv(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
  function role(){ try{ return localStorage.getItem('ufe-role'); }catch(e){ return null; } }
  function settings(){ return ld('ufe-set', {}) || {}; }
  function idx(n){ for (var i = 0; i < S.length; i++) if (S[i][0] === n) return i; return -1; }
  /* Оюутан портфолиогоо нууцалсан бол ажил олгогчид харагдахгүй */
  function visibleTo(s, r){ return !(r === 'employer' && s[0] === ME && settings().pPub === false); }
  function isSaved(n){ return ld('ufe-saved', SAVED0).some(function(x){ return x[0] === n; }); }
  function save(s){ var L = ld('ufe-saved', SAVED0.slice()); if (!L.some(function(x){ return x[0] === s[0]; })){ L.push([s[0], s[1], s[2]]); sv('ufe-saved', L); } }
  function unsave(n){ sv('ufe-saved', ld('ufe-saved', SAVED0.slice()).filter(function(x){ return x[0] !== n; })); }
  function invite(s){ var L = ld('ufe-sent', null) || SENT0.slice(), id = Date.now(); L.push({ id: id, c: 'Жишээ Tech', n: s[0], r: s[1] + ' ярилцлага', d: 'Огноо тохиролцоно · Онлайн', s: 'wait' }); sv('ufe-sent', L); return id; }
  function uninvite(id){ sv('ufe-sent', ld('ufe-sent', []).filter(function(x){ return x.id !== id; })); }
  function esc(t){ return String(t == null ? '' : t).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* Ярилцлагад урих цонх: ажлын байр, огноо (өнгөрсөн өдөр сонгохгүй), цаг, хэлбэр, мессеж */
  function inviteDialog(s, done){
    var d = document.getElementById('ufe-inv');
    if (!d){ d = document.createElement('dialog'); d.id = 'ufe-inv'; d.setAttribute('aria-labelledby', 'ufe-inv-t'); document.body.appendChild(d); }
    d.innerHTML = '<form method="dialog"><span class="mono" style="opacity:.6">Ярилцлагад урих</span><h2 id="ufe-inv-t"></h2>' +
      '<label class="f"><span class="mono">Ажлын байр</span><input name="r" required maxlength="60" autocomplete="off"></label>' +
      '<div class="two"><label class="f"><span class="mono">Огноо</span><input name="dd" type="date" required></label><label class="f"><span class="mono">Цаг</span><input name="tt" type="time" value="14:00" required></label></div>' +
      '<div class="f"><span class="mono" id="ufe-kl">Хэлбэр</span><div id="ufe-k" aria-labelledby="ufe-kl"></div><input type="hidden" name="k" value="Онлайн"></div>' +
      '<label class="f"><span class="mono">Мессеж</span><textarea name="m" maxlength="300">Таны портфолио бидэнд таалагдлаа. Ярилцлагад урьж байна.</textarea></label>' +
      '<p class="mono" style="opacity:.6;margin:4px 0 8px">Жишээ: урилга бодитоор илгээгдэхгүй</p>' +
      '<div class="da"><button class="btn" value="cancel" formnovalidate>Болих</button><button class="btn pri" value="ok">Урилга илгээх</button></div></form>';
    var f = d.querySelector('form'), day = function(n){ var t = new Date(Date.now() + n * 864e5); return t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2); };
    d.querySelector('h2').textContent = s[0]; f.r.value = s[1] + ' дадлагажигч'; f.dd.min = day(0); f.dd.value = day(3);
    d.onclose = function(){ if (d.returnValue !== 'ok') return;
      var L = ld('ufe-sent', null) || SENT0.slice(), id = Date.now();
      L.push({ id: id, c: 'Жишээ Tech', n: s[0], r: f.r.value.trim() || 'Ярилцлага', d: f.dd.value.slice(5).replace('-', '.') + ' · ' + f.tt.value + ' · ' + f.k.value, m: f.m.value.trim(), s: 'wait' });
      sv('ufe-sent', L); if (done) done(id); };
    var sg = window.UFE_seg ? UFE_seg(d.querySelector('#ufe-k'), [['Онлайн', 'Онлайн'], ['Оффист', 'Оффист']], 'Онлайн', function(v){ f.k.value = v; }) : null;
    d.returnValue = ''; d.showModal(); if (sg) sg.refresh(); f.r.focus();
  }
  /* Хадгалах (дахин дарвал хасна), Ярилцлагад урих товч — хоёулаа "Буцаах"-тай мэдэгдэлтэй */
  function wire(saveBtn, invBtn, get, note){
    function toast(m, u){ if (window.UFE_toast) window.UFE_toast(m, u); }
    function paint(){ var on = isSaved(get()[0]); saveBtn.textContent = on ? 'Хадгалсан ✓' : 'Хадгалах'; saveBtn.setAttribute('aria-pressed', on); }
    saveBtn.onclick = function(){ var s = get();
      if (isSaved(s[0])){ unsave(s[0]); paint(); toast(s[0] + ' самбараас хасагдлаа', function(){ save(s); paint(); }); }
      else { save(s); paint(); toast(s[0] + ' самбарт хадгалагдлаа', function(){ unsave(s[0]); paint(); }); } };
    invBtn.onclick = function(){ var s = get(); inviteDialog(s, function(id){
      invBtn.textContent = 'Урилга илгээгдлээ ✓'; invBtn.disabled = true;
      if (note) note.innerHTML = 'Жишээ: бодитоор илгээгдэхгүй. <a href="employer.html">Самбарт</a> харагдана.';
      toast(s[0] + '-д урилга илгээгдлээ', function(){ uninvite(id); invBtn.textContent = 'Ярилцлагад урих'; invBtn.disabled = false; if (note) note.textContent = ''; }); }); };
    return function reset(){ paint(); invBtn.textContent = 'Ярилцлагад урих'; invBtn.disabled = false; if (note) note.textContent = ''; };
  }
  /* Оюутны ирсэн урилгууд: жишээ 4 + ажил олгогчийн самбараас илгээсэн; цуцлагдсан нь хасагдана */
  var INV0 = [{c:"Жишээ Tech",k:"#320AFA",r:"UI/UX дадлагажигч",d:"12.15 · 14:00 · Онлайн",s:"new"},
    {c:"Жишээ Банк",k:"#1FA34A",r:"Өгөгдлийн шинжээч (дадлага)",d:"12.17 · 10:00 · Төв оффис",s:"new"},
    {c:"Жишээ Студи",k:"#E5322D",r:"График дизайнер",d:"12.19 · 16:30 · Онлайн",s:"new"},
    {c:"Жишээ Стартап",k:"#5A3BFF",r:"Junior веб хөгжүүлэгч",d:"12.10 · 11:00 · Онлайн",s:"ok"}];
  function inbox(){
    var I = ld('ufe-inv', null) || INV0.slice(), sent = ld('ufe-sent', []), ids = {};
    sent.forEach(function(x){ if (x.n === ME && x.id){ ids[x.id] = 1; if (!I.some(function(y){ return y.id === x.id; })) I.unshift({ id: x.id, c: x.c || 'Жишээ Tech', k: '#320AFA', r: x.r, d: x.d, m: x.m, s: x.s === 'wait' ? 'new' : x.s }); } });
    return I.filter(function(y){ return !y.id || ids[y.id]; });
  }
  var WANTS = ['Дадлага', 'Хагас цагийн ажил', 'Бүтэн цагийн ажил'];
  function want(n){ var o = n === ME ? ld('ufe-me', null) : null; return o && o.want ? o.want : ''; }
  /* Оюутны өөрийн портфолио сайт (оюутан Байршуулах хэсэгт оруулна). Жишээ оюутнуудад зохиомол сайт өгөхгүй. */
  var SITE0 = 'https://stormv7.netlify.app/'; /* Ууганбаярын бодит портфолио сайт: ME-д анхдагчаар */
  function site(n){ if (n !== ME) return ''; var o = ld('ufe-me', null), u = o && 'site' in o ? String(o.site || '') : SITE0; return /^https?:\/\/[^\s]+\.[^\s]+/.test(u) ? u : ''; }
  /* Ур чадвар бүр аль төслөөр нотлогдсон (Портфолио, Харьцуулалт хуваалцана) */
  function has(a, b){ a = a.toLowerCase(); b = b.toLowerCase(); return a.indexOf(b) >= 0 || b.indexOf(a) >= 0; }
  function evidence(s){ var pj = P.filter(function(p){ return p[4].some(function(m){ return m[0] === s[0]; }); }), map = {}, got = 0;
    s[3].forEach(function(k){ map[k] = pj.filter(function(p){ return p[3].some(function(t){ return has(t, k); }); }).map(function(p){ return p[0]; }); if (map[k].length) got++; });
    return { projects: pj, map: map, got: got, total: s[3].length }; }
  /* Ажил олгогч: оюутнуудын хариу (хүлээж авсан / татгалзсан) — хараагүй нь цэсэнд тоогоор */
  function replies(){ return (ld('ufe-sent', null) || SENT0).filter(function(x){ return x.id && x.s !== 'wait'; }).map(function(x){ return x.id; }); }
  function newReplies(){ var seen = ld('ufe-resp', []); return replies().filter(function(id){ return seen.indexOf(id) < 0; }); }
  function markReplies(){ sv('ufe-resp', replies()); }
  function newInvites(){ return inbox().filter(function(x){ return x.s === 'new'; }).length; }
  /* Оюутны өөрийн засвар (танилцуулга, ур чадвар) — бүх хуудсанд тусна */
  var ov = ld('ufe-me', null), mi = idx(ME);
  if (ov && mi >= 0){ if (ov.about) S[mi][6] = ov.about; if (ov.skills && ov.skills.length) S[mi][3] = ov.skills; }
  /* Оюутны өөрөө байршуулсан төслүүд (upload.html): энэ хөтөч дээр хадгалагдаж, бүх хуудсанд жинхэнэ төсөл шиг харагдана */
  var BASEP = P.length, MYIMG = {};
  (ld('ufe-mypj', []) || []).forEach(function(o){ if (!o || !o.name) return; var dir = o.dir || (mi >= 0 ? S[mi][1] : 'UI/UX');
    P.push([o.name, dir, o.desc || '', (o.tags || []).slice(0, 5), [[ME, mi >= 0 ? S[mi][1] : dir]]]); if (o.img) MYIMG[P.length - 1] = o.img; });
  function pad(n){ return ('0' + n).slice(-2); }
  /* Төслийн зураг: жишээ төсөлд img/pNN.jpg, өөрийн төсөлд байршуулсан зураг, зураггүй бол өнгөт хавтас */
  function cover(t){ var c = ['#320AFA','#0E8A6B','#C42B26','#5B2BD6','#E2611B','#1565C0'][t.length % 6], l = String(t).trim().slice(0, 2);
    return 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><defs><radialGradient id="g" cx=".75" cy=".2" r="1"><stop offset="0" stop-color="' + c + '"/><stop offset="1" stop-color="#08080c"/></radialGradient></defs><rect width="640" height="400" fill="url(#g)"/><text x="40" y="350" font-family="Inter Tight,Arial,sans-serif" font-size="150" font-weight="700" fill="#fff" fill-opacity=".9">' + esc(l) + '</text></svg>'); }
  function pimg(i){ if (i < BASEP) return 'img/p' + pad(i + 1) + '.jpg?v=3'; return MYIMG[i] || cover(P[i] ? P[i][0] : ''); }
  function mine(i){ return i >= BASEP; }
  /* ===== Санал болгох систем: ажлын байр ↔ оюутан, ур чадвараар тааруулна (бүгд энэ хөтөч дотор, тайлбартай) ===== */
  var JOBS = [
    { id: 'ux', t: 'UI/UX дадлагажигч', dir: 'UI/UX', k: ['Figma', 'Прототип', 'Судалгаа', 'UI'], type: 'Дадлага' },
    { id: 'py', t: 'Junior Python хөгжүүлэгч', dir: 'Програм', k: ['Python', 'SQL', 'Git'], type: 'Бүтэн цагийн ажил' },
    { id: 'da', t: 'Өгөгдлийн шинжээч (дадлага)', dir: 'Өгөгдөл', k: ['Python', 'Excel', 'Power BI', 'Статистик'], type: 'Дадлага' },
    { id: 'gd', t: 'График дизайнер', dir: 'Дизайн', k: ['Брэнд', 'Illustrator', 'Typography'], type: 'Хагас цагийн ажил' },
    { id: 'ai', t: 'AI судлаач туслах', dir: 'AI', k: ['Python', 'PyTorch', 'NLP', 'Статистик'], type: 'Хагас цагийн ажил' },
    { id: 'mk', t: 'Маркетингийн туслах', dir: 'Маркетинг', k: ['Контент', 'SEO', 'Судалгаа'], type: 'Дадлага' }
  ];
  /* Жишээ идэвх: сүүлд портфолиогоо шинэчилсэн цаг (минутаар). Өөрийн портфолио шинэчилсэн бол "дөнгөж сая" */
  var ACT = [180, 1500, 45, 4300, 300, 90, 2900, 700, 20, 5800, 11000, 2200];
  function active(i){ var n = S[i] && S[i][0] === ME && (ld('ufe-me', null) || ld('ufe-mypj', null)) ? 1 : (ACT[i] == null ? 9000 : ACT[i]); return n; }
  function ago(m){ return m < 5 ? 'дөнгөж сая' : m < 60 ? m + ' мин өмнө' : m < 1440 ? Math.round(m / 60) + ' цагийн өмнө' : Math.round(m / 1440) + ' өдрийн өмнө'; }
  /* Тааруулалт (0–100): ур чадвар 55, төслөөр нотлогдсон 20, чиглэл 10, хайж буй ажлын төрөл 8, сүүлийн идэвх 7.
     Буцаах утга нь оноо бүр яагаас бүрдсэнийг тайлбарлана — "хар хайрцаг" биш. */
  function match(s, job){ var i = idx(s[0]), req = job.k || [], E = evidence(s), hit = [], miss = [], proven = [];
    req.forEach(function(k){ var h = s[3].filter(function(x){ return has(x, k); })[0]; if (h){ hit.push(k); if (E.map[h] && E.map[h].length) proven.push(k); } else miss.push(k); });
    var n = req.length || 1, sk = Math.round(55 * hit.length / n), pr = Math.round(20 * proven.length / n),
      dr = s[1] === job.dir ? 10 : 0, w = want(s[0]), ty = job.type && w ? (w === job.type ? 8 : 3) : 4,
      a = active(i), ac = a < 1440 ? 7 : a < 4320 ? 4 : 1, sc = Math.min(100, sk + pr + dr + ty + ac);
    var why = [];
    if (hit.length) why.push(hit.length + '/' + req.length + ' ур чадвар таарсан');
    if (proven.length) why.push(proven.length + ' нь төслөөр нотлогдсон');
    if (dr) why.push('ижил чиглэл');
    if (w && w === job.type) why.push(w + ' хайж байна');
    if (ac === 7) why.push('сүүлийн 24 цагт идэвхтэй');
    return { score: sc, hit: hit, miss: miss, proven: proven, why: why, parts: [['Ур чадвар', sk, 55], ['Төслөөр нотлогдсон', pr, 20], ['Чиглэл', dr, 10], ['Ажлын төрөл', ty, 8], ['Идэвх', ac, 7]] }; }
  /* Оюутанд: аль ажлын байр хамгийн тохирох вэ, юуг нэмбэл оноо өснө */
  function jobsFor(s){ return JOBS.map(function(j){ var m = match(s, j); m.job = j; return m; }).sort(function(a, b){ return b.score - a.score; }); }
  return { JOBS: JOBS, match: match, jobsFor: jobsFor, active: active, ago: ago, pimg: pimg, mine: mine, BASEP: BASEP, evidence: evidence, newReplies: newReplies, markReplies: markReplies, WANTS: WANTS, want: want, site: site, inbox: inbox, newInvites: newInvites, esc: esc, inviteDialog: inviteDialog, wire: wire, S: S, P: P, ME: ME, SAVED0: SAVED0, SENT0: SENT0, projectsOf: projectsOf, ld: ld, sv: sv, role: role, settings: settings, idx: idx, visibleTo: visibleTo, isSaved: isSaved, save: save, unsave: unsave, invite: invite, uninvite: uninvite };
})();
