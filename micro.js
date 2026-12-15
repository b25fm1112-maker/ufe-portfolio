/* ===== Микро хөдөлгөөн (micro.css-тэй хамт). Хуудас бүрийн кодыг өөрчлөхгүй:
   DOM-ын өөрчлөлтийг ажиглаад тохирох хөдөлгөөнийг нэмнэ. Хөдөлгөөн багасгах тохиргоонд ажиллахгүй. */
(function(){
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var BRAND=['#320AFA','#9B87FF','#B9ABFF','#FFC861','#7BE3A0','#ffffff'];
function once(el,cls){el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);el.addEventListener('animationend',function f(){el.classList.remove(cls);el.removeEventListener('animationend',f)})}
function txt(el){return (el.textContent||'').replace(/\s+/g,' ').trim()}

/* 4 · Конфетти: window.UFE_confetti(x,y) */
function confetti(x,y,n){if(reduce)return;n=n||70;for(var i=0;i<n;i++){var d=document.createElement('i');d.className='ufe-cf';d.style.left=x+'px';d.style.top=y+'px';d.style.background=BRAND[i%BRAND.length];document.body.appendChild(d);
  var a=Math.random()*Math.PI*2,v=160+Math.random()*260,dx=Math.cos(a)*v,dy=Math.sin(a)*v-220,r=(Math.random()*720-360)|0;
  d.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate('+dx+'px,'+(dy+420)+'px) rotate('+r+'deg)',opacity:0}],{duration:1100+Math.random()*700,easing:'cubic-bezier(.2,.6,.4,1)',fill:'forwards'}).onfinish=function(){this.effect.target.remove()}}}
window.UFE_confetti=confetti;

/* 18 · Од цацрал */
function sparks(el){if(reduce)return;var r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
 for(var i=0;i<10;i++){var s=document.createElement('i');s.className='ufe-spark';s.style.left=cx-3+'px';s.style.top=cy-3+'px';s.style.background=i%2?'#FFC861':'#9B87FF';document.body.appendChild(s);
  var a=i/10*Math.PI*2,d=22+Math.random()*10;s.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+Math.cos(a)*d+'px,'+Math.sin(a)*d+'px) scale(.2)',opacity:0}],{duration:520,easing:'cubic-bezier(.2,.7,.3,1)',fill:'forwards'}).onfinish=function(){this.effect.target.remove()}}}

/* 13 · Гарчиг үг үгээр */
function words(h){if(reduce||h.dataset.ufeW)return;h.dataset.ufeW=1;var n=0,walk=function(node){[].slice.call(node.childNodes).forEach(function(c){
  if(c.nodeType===3){if(!c.nodeValue.trim())return;var f=document.createDocumentFragment();c.nodeValue.split(/(\s+)/).forEach(function(w){if(!w)return;if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(w));return}
    var s=document.createElement('span');s.className='ufe-w';s.textContent=w;s.style.animationDelay=(.08+n++*.07)+'s';f.appendChild(s)});c.parentNode.replaceChild(f,c)}
  else if(c.nodeType===1&&c.tagName!=='BR')walk(c)})};walk(h)}

/* 2 · Тоо үсрэх */
var NUMS='.stats b,.kpi b',lastNum={},numT=new WeakMap();
function numKey(b){return(b.id||'')+'|'+(b.nextElementSibling?txt(b.nextElementSibling):'')+'|'+(b.closest('.c,.stats')||{}).className}
function popNum(b){var t=b.firstChild;if(!t||t.nodeType!==3)return;var v=t.nodeValue.trim();if(!/^\d[\d.,]*$/.test(v))return;var k=numKey(b);if(lastNum[k]===v)return;lastNum[k]=v;if(reduce)return;
 var w=document.createElement('span');w.className='ufe-num';w.setAttribute('aria-hidden','true');v.split('').forEach(function(ch,j){var s=document.createElement('span');s.textContent=ch;s.style.animationDelay=j*.06+'s';w.appendChild(s)});
 var sr=document.createElement('span');sr.className='vh';sr.textContent=v;sr.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)';
 b.replaceChild(w,t);b.insertBefore(sr,w)}
function queueNum(b){clearTimeout(numT.get(b));numT.set(b,setTimeout(function(){popNum(b)},160))}

/* 3 · 6 · 18 · Товчны бичиг/дүрс солигдох */
var lastTxt=new WeakMap();
function remember(root){if(root.nodeType!==1)return;if(root.matches('button,.btn'))lastTxt.set(root,txt(root));[].forEach.call(root.querySelectorAll('button,.btn'),function(b){lastTxt.set(b,txt(b))})}
function swapped(b){var now=txt(b),old=lastTxt.get(b);lastTxt.set(b,now);if(old===undefined||old===now||!now||reduce)return;
 if(b.disabled&&/…$/.test(now))return;
 if(now.indexOf('★')>=0&&old.indexOf('★')<0){once(b,'ufe-like');sparks(b);return}
 if(now.length<=2||old.length<=2){once(b,'ufe-icon');return}
 once(b,'ufe-swap')}

/* 14 · Ачааллын бичиг */
var SHIM=/(байна|Ачаалж[^…]*)…$/;
function shim(root){if(root.nodeType!==1)return;var L=[].slice.call(root.querySelectorAll('h4,em,.mono,p,b,span'));if(root.matches('h4,em,.mono,p,b,span'))L.push(root);
 L.forEach(function(e){if(e.children.length>1)return;var on=SHIM.test(txt(e));e.classList.toggle('ufe-shim',on)})}

/* 19 · "→" сум */
function arrows(root){if(root.nodeType!==1)return;var L=[].slice.call(root.querySelectorAll('a,button'));if(root.matches('a,button'))L.push(root);
 L.forEach(function(a){if(a.querySelector('.ufe-ar'))return;var t=a.lastChild;while(t&&t.nodeType===1&&t.tagName!=='SPAN'&&t.tagName!=='SMALL'&&!t.children.length)t=t.previousSibling;
  if(!t)return;if(t.nodeType===1){if(t.children.length||!/[→↗]\s*$/.test(t.textContent)||t.closest('.ufe-ar'))return;if(t.textContent.trim().length===1){t.classList.add('ufe-ar');if(/↗/.test(t.textContent))t.classList.add('ne');return}t=t.lastChild;if(!t||t.nodeType!==3)return}
  if(t.nodeType!==3)return;var m=/^([\s\S]*?)([→↗])(\s*)$/.exec(t.nodeValue);if(!m||!m[1].trim()&&t===a.firstChild)return;
  var s=document.createElement('span');s.className='ufe-ar'+(m[2]==='↗'?' ne':'');s.setAttribute('aria-hidden','true');s.textContent=m[2];
  t.nodeValue=m[1];t.parentNode.insertBefore(s,t.nextSibling);if(m[3])t.parentNode.insertBefore(document.createTextNode(m[3]),s.nextSibling);lastTxt.set(a,txt(a))})}

/* 11 · Хайлт цэвэрлэхэд бичиг уусах */
document.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('.clr');if(!c||reduce)return;var box=c.closest('label,.srch,.q,div'),inp=box&&box.querySelector('input');if(!inp||!inp.value)return;
 var r=inp.getBoundingClientRect(),cs=getComputedStyle(inp),g=document.createElement('div');g.className='ufe-ghost';g.textContent=inp.value;
 g.style.cssText+=';left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;line-height:'+r.height+'px;font:'+cs.font+';color:'+cs.color+';padding-left:'+cs.paddingLeft;
 document.body.appendChild(g);setTimeout(function(){g.remove()},520)},true);

/* Нэгдсэн ажиглагч */
function scan(root){remember(root);arrows(root);shim(root);
 if(root.nodeType===1){if(root.matches(NUMS))queueNum(root);[].forEach.call(root.querySelectorAll(NUMS),queueNum);
  var fin=root.matches('.fin')?root:root.querySelector('.fin');if(fin)setTimeout(function(){var r=fin.getBoundingClientRect();confetti(r.left+r.width/2,r.top+60)},650)}}
function start(){
 [].forEach.call(document.querySelectorAll('main h1,.wrap h1,.pw h1,.side h1'),function(h){if(!h.closest('.hero'))words(h)});
 scan(document.body);
 var pend=[],tm=0;
 new MutationObserver(function(ms){ms.forEach(function(m){
  if(m.type==='attributes'){var el=m.target;if(el.getAttribute('aria-invalid')==='true'&&m.oldValue!=='true'&&!reduce)once(el.closest('.drop')||el,'ufe-shake');return}
  var t=m.target.nodeType===3?m.target.parentNode:m.target;if(!t||t.nodeType!==1)return;
  if(t.closest('.ufe-num,.ufe-w'))return;
  var b=t.closest('button,.btn');if(b)swapped(b);
  var nb=t.closest(NUMS);if(nb)queueNum(nb);
  if(m.type==='characterData'){shim(t);return}
  [].forEach.call(m.addedNodes,function(n){if(n.nodeType===1&&!n.classList.contains('ufe-cf')&&!n.classList.contains('ufe-spark')&&!n.classList.contains('ufe-ghost'))pend.push(n)});
  if(pend.length&&!tm)tm=requestAnimationFrame(function(){tm=0;var L=pend;pend=[];L.forEach(function(n){if(document.contains(n))scan(n)})})
 })}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-invalid'],attributeOldValue:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
