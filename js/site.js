/* Patlytics global scripts v1 - load with defer */

/* [1pcakdy] head 866B */
;(function(){try{
document.addEventListener('DOMContentLoaded',function(){
  var B=/^\s*•\s+/;
  document.querySelectorAll('p').forEach(function(p){
    var h=p.innerHTML;if(h.indexOf('•')===-1)return;
    var lines=h.split(/<br\s*\/?>/i);if(!lines.some(function(l){return B.test(l)}))return;
    var frag=document.createDocumentFragment(),buf=[],ul=null;
    function flush(){if(buf.length){var np=document.createElement('p');np.className=p.className+' pt-split';np.innerHTML=buf.join('<br>');frag.appendChild(np);buf=[]}}
    lines.forEach(function(l){
      if(B.test(l)){flush();if(!ul){ul=document.createElement('ul');ul.className=p.className+' pt-bullets';frag.appendChild(ul)}var li=document.createElement('li');li.innerHTML=l.replace(B,'');ul.appendChild(li)}
      else{ul=null;if(l.trim()===''){flush()}else{buf.push(l)}}
    });
    flush();p.replaceWith(frag);
  });
});
}catch(e){console.error('site.js block 1pcakdy',e)}})();

/* [km3q4a] head 610B */
;(function(){try{
document.addEventListener('DOMContentLoaded',function(){
  var WB='https://docs.google.com/forms/d/e/1FAIpQLSdXOwfNJAipo7eB1d9ybGmGbhy8JWX6D4wpQoQKJvBahCIl_Q/viewform?usp=header';
  document.querySelectorAll('a[href*="1FAIpQLSe3BzA3F3o8P_7v99Z999RfbdfRYuHlyVqGn2hq607C9808ZA"]').forEach(function(a){a.setAttribute('href',WB)});
  var m=location.pathname.match(/^\/(jp|kr|tw)(\/|$)/);if(!m)return;
  document.querySelectorAll('.footer-links a.footer-link').forEach(function(a){var h=a.getAttribute('href')||'';if(/DPA/.test(a.textContent)&&/\/terms\/?$/.test(h)){a.setAttribute('href','/'+m[1]+'/dpa')}});
});
}catch(e){console.error('site.js block km3q4a',e)}})();

/* [3ypn7b] body 449B */
;(function(){try{
(function(){if(document.getElementById("c2look"))return;var D=window.devicePixelRatio||1,n=256,a=document.createElement("canvas"),x,m,i,s;a.width=a.height=n;x=a.getContext("2d");m=x.createImageData(n,n);for(i=3;i<n*n*4;i+=4)m.data[i]=(Math.random()+Math.random())*(D>2.5?46:39);x.putImageData(m,0,0);s=document.createElement("style");s.id="c2look";s.textContent=":root{--c2z:"+n/D+"px;--c2n:url("+a.toDataURL()+")}";document.head.appendChild(s)})();
}catch(e){console.error('site.js block 3ypn7b',e)}})();

/* [y6djhc] body 1665B */
;(function(){try{
/* Refresh layer: carries the same rules into the product mock components, which render in shadow DOM.
   The lasting fix is in the component source; remove this once the components are updated. */
(function () {
  var css = '[style*="Besley"]{font-family:Newsreader,Georgia,serif!important}[style*="Mono"],[class*="font-mono"]{font-family:Inter,sans-serif!important}[class*="rounded-"]:not([class*="rounded-full"]),[style*="border-radius"]:not([style*="999"]):not([style*="50%"]),.pac-card,.pac-bubble,.pac-input{border-radius:4px!important}[style*="solid #e0dacb" i]{border-color:transparent!important;background-color:#F5F6F5!important}[class*="bg-[#e8e2d8]" i],[style*="#e8e2d8" i]{background-color:#E1E4E1!important}[class*="bg-[#f5f0e8]" i],.pac-bubble{background-color:#ECEEEC!important}[class*="text-[#6b5e4b]" i]{color:#3D4A41!important}[class*="border-[#e8e2d8]" i]{border-color:transparent!important}.pac-header{border-bottom-color:#E1E4E1!important}.pac-input{border-color:#E1E4E1!important}*:not([class*="marquee"]):not([class*="track"]){animation-iteration-count:1!important}';
  function patch() {
    var n = document.querySelectorAll('code-island');
    for (var i = 0; i < n.length; i++) {
      var r = n[i].shadowRoot;
      if (r && !r.querySelector('style[data-rl]')) {
        var s = document.createElement('style');
        s.setAttribute('data-rl', '1');
        s.textContent = css;
        r.appendChild(s);
      }
    }
  }
  patch();
  document.addEventListener('DOMContentLoaded', patch);
  window.addEventListener('load', patch);
  var t = 0, iv = setInterval(function () { patch(); if (++t > 60) clearInterval(iv); }, 250);
})();
}catch(e){console.error('site.js block y6djhc',e)}})();

/* [10w2f0w] body 1542B */
;(function(){try{
/* Event pages behaviour, shared, Nov 16: bios behind a tap (always on phones; on desktop when there are more than two people), and the points fold on phones. Does nothing on pages without an event register card. */
(function(){var d=document;function run(){
  if(!d.querySelector('.event-status-wrap'))return;
  var q=function(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))};
  var lang=(d.documentElement.lang||'en').toLowerCase();
  var word=lang.indexOf('ja')===0?'経歴':lang.indexOf('ko')===0?'약력':lang.indexOf('zh')===0?'簡介':'Bio';
  q('.event-representing-list').forEach(function(list){
    var cards=q('.event-participant-card.with-bio',list);
    cards.forEach(function(c){
      if(c.querySelector('.ev2-tog'))return;var bio=c.querySelector('.rich-text');if(!bio)return;
      c.classList.add(cards.length>2?'ev2-fold':'ev2-fold-sm');
      var b=d.createElement('button');b.type='button';b.className='ev2-tog';b.setAttribute('aria-expanded','false');b.textContent=word;
      b.addEventListener('click',function(){var o=c.classList.toggle('is-open');b.setAttribute('aria-expanded',o?'true':'false')});
      c.insertBefore(b,bio);
    });
  });
  var mq=window.matchMedia('(max-width:767px)');
  q('.flip-card').forEach(function(c,i){if(c.classList.contains('ev2-pt'))return;c.classList.add('ev2-pt');if(i===0)c.classList.add('is-open');c.addEventListener('click',function(){if(mq.matches)c.classList.toggle('is-open')})});
}if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',run);else run()})();
}catch(e){console.error('site.js block 10w2f0w',e)}})();

/* [1jzrims] body 1211B */
;(function(){try{
/* Event pages: speakers written as open profiles get the same Bio control as the other event pages. */
(function(){var d=document;function run(){
  if(!d.querySelector('.event-status-wrap'))return;
  var q=function(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))};
  var lang=(d.documentElement.lang||'en').toLowerCase();
  var word=lang.indexOf('ja')===0?'経歴':lang.indexOf('ko')===0?'약력':lang.indexOf('zh')===0?'簡介':'Bio';
  q('.event-speakers-wr').forEach(function(wr){
    var people=q('.quote-author.event',wr);
    people.forEach(function(p){
      var box=p.querySelector('.gap-tiny');if(!box||box.querySelector('.ev2-tog'))return;
      var bio=box.querySelector('p');if(!bio)return;
      bio.classList.add('ev2-bio');box.classList.add(people.length>2?'ev2-fold':'ev2-fold-sm');
      var b=d.createElement('button');b.type='button';b.className='ev2-tog';b.setAttribute('aria-expanded','false');b.textContent=word;
      b.addEventListener('click',function(){var o=box.classList.toggle('is-open');b.setAttribute('aria-expanded',o?'true':'false')});
      box.insertBefore(b,bio);
    });
  });
}if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',run);else run()})();
}catch(e){console.error('site.js block 1jzrims',e)}})();

/* [s8vnob] body 1811B */
;(function(){try{
!function(){if(window.pfNotchInit)return;window.pfNotchInit=1;function q(){return document.querySelector(".w-nav.nav-2-background")}function u(){var n=q();if(!n)return;var b=n.querySelector(".w-nav-button");if(!b||!b.offsetWidth){n.style.removeProperty("--pfnotch");return}var R=n.getBoundingClientRect(),B=b.getBoundingClientRect(),W=Math.round(R.width),S=Math.round(R.height),T=Math.max(4,Math.round(B.top-R.top-8)),L=Math.round(B.left-R.left-10),r=16;if(L<2*r||S-T<2*r){n.style.removeProperty("--pfnotch");return}var d="M0 "+(S+r)+"A"+r+" "+r+" 0 0 1 "+r+" "+S+"L"+(L-r)+" "+S+"A"+r+" "+r+" 0 0 0 "+L+" "+(S-r)+"L"+L+" "+(T+r)+"A"+r+" "+r+" 0 0 1 "+(L+r)+" "+T+"L"+W+" "+T+"L"+W+" 6000L0 6000Z";n.style.setProperty("--pfnotch",'path("'+d+'")')}function w(){if((document.documentElement.lang||"en").slice(0,2)!=="en")return;var m=document.querySelector(".w-nav .navbar_menu");if(!m||m.querySelector(".pf-news"))return;var a=document.createElement("a");a.className="pf-news";a.href="/news/patlytics-brings-patent-intelligence-into-claude-for-legal";a.innerHTML='<span><span class="k">What’s new</span><span class="t">Patlytics brings patent intelligence into Claude for Legal</span></span><span class="a" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg></span>';m.insertBefore(a,m.querySelector(".navbar_button-wrapper.show-mobile-landscape"))}function i(){w();u();var n=q(),b=n&&n.querySelector(".w-nav-button");if(b&&window.MutationObserver)new MutationObserver(function(){requestAnimationFrame(u)}).observe(b,{attributes:!0,attributeFilter:["class"]});window.addEventListener("resize",u)}"loading"===document.readyState?document.addEventListener("DOMContentLoaded",i):i()}();
}catch(e){console.error('site.js block s8vnob',e)}})();

/* [jr01ti] body 973B */
;(function(){try{
/* No emoji (Ken, Nov 15 2026): add the text-style marker (U+FE0E) after every diagonal arrow, including ones other scripts add later, so iOS draws a plain arrow instead of the blue emoji tile. */
!function(){if(window.pfNoEmoji)return;window.pfNoEmoji=1;var A='↗',RX=/↗(?!︎)/g;
function t(n){var v=n.nodeValue;if(v&&v.indexOf(A)>-1){var x=v.replace(RX,A+'︎');if(x!==v)n.nodeValue=x}}
function s(r){if(!r)return;if(r.nodeType===3){t(r);return}if(r.nodeType!==1||/^(SCRIPT|STYLE)$/.test(r.tagName))return;var w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT,null),n;while(n=w.nextNode())t(n)}
function go(){s(document.body);if(window.MutationObserver)new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='characterData')t(m.target);else for(var k=0;k<m.addedNodes.length;k++)s(m.addedNodes[k])})}).observe(document.body,{childList:!0,subtree:!0,characterData:!0})}
'loading'===document.readyState?document.addEventListener('DOMContentLoaded',go):go()}();
}catch(e){console.error('site.js block jr01ti',e)}})();

/* [1i949co] body 652B */
;(function(){try{
/* Locale demo links (Nov 15 2026): in Japanese, Korean, and Chinese the nav's Book a Demo buttons still point at the old explore.patlytics.ai/demo-request page, which redirects to the English demo page. This points them at the locale's own demo page. Remove once the links are fixed per locale in the Designer. */
!function(){var m=location.pathname.match(/^\/(jp|kr|tw)(\/|$)/);if(!m)return;function f(){var a=document.querySelectorAll('.w-nav a[href*="explore.patlytics.ai/demo-request"]');for(var i=0;i<a.length;i++)a[i].setAttribute('href','/'+m[1]+'/demo')}'loading'===document.readyState?document.addEventListener('DOMContentLoaded',f):f()}();
}catch(e){console.error('site.js block 1i949co',e)}})();

/* [1u8268g] body 1594B */
;(function(){try{
!function(){if(window.pfArrowsInit)return;window.pfArrowsInit=1;
var SKIP='.hpa,.hpu,.pf-mock,.w-pagination-next,.w-pagination-previous,[data-pf-keep-arrow]';
function isDemo(a){var h=a.getAttribute('href')||'';return /\/demo(\b|$|\?|#)|demo-request/.test(h)}
function fix(root){var links=(root||document).querySelectorAll('a');for(var i=0;i<links.length;i++){var a=links[i];if(isDemo(a)||a.closest(SKIP))continue;
var w=document.createTreeWalker(a,NodeFilter.SHOW_TEXT,null),n,hits=[];while(n=w.nextNode()){if(/→\s*$/.test(n.nodeValue))hits.push(n)}
hits.forEach(function(t){if(t.parentNode&&t.parentNode.classList&&t.parentNode.classList.contains('pf-arr'))return;var v=t.nodeValue,m=v.match(/^([\s\S]*?)\s*→\s*$/);if(!m)return;
if(/→/.test(m[1]))return;var p=t.parentNode;
if(!m[1].trim()&&p&&p!==a&&p.childNodes.length===1){t.nodeValue='↗';p.classList.add('pf-arr');return}
var s=document.createElement('span');s.className='pf-arr';s.setAttribute('aria-hidden','true');s.textContent='↗';t.nodeValue=m[1]+(m[1]?' ':'');p.insertBefore(s,t.nextSibling)})}}
fix();document.readyState==='loading'?document.addEventListener('DOMContentLoaded',function(){fix()}):fix();
if(window.MutationObserver){var mo=new MutationObserver(function(ms){for(var i=0;i<ms.length;i++)for(var j=0;j<ms[i].addedNodes.length;j++){var x=ms[i].addedNodes[j];if(x.nodeType===1){var r=x.closest?x.closest('a'):null;fix(r&&r.parentNode?r.parentNode:(x.parentNode||x))}}});var go=function(){mo.observe(document.body,{childList:true,subtree:true})};document.body?go():document.addEventListener('DOMContentLoaded',go)}
}();
}catch(e){console.error('site.js block 1u8268g',e)}})();

/* [138t6m1] body 892B */
;(function(){try{
!function(){var m={ja:'JP',ko:'KR',zh:'TC'}[(document.documentElement.lang||'').slice(0,2).toLowerCase()];if(!m||!window.fetch)return;
fetch('https://fonts.googleapis.com/css2?family=Noto+Sans+'+m+':wght@100..900&family=Noto+Serif+'+m+':wght@200..800&display=swap').then(function(r){return r.ok?r.text():''}).then(function(c){if(!c)return;var sans='',serif='';
c.replace(/\/\*[^*]*\*\/\s*@font-face\s*\{[^}]*\}/g,'').replace(/@font-face\s*\{[^}]*\}/g,function(b){if(/Serif/.test(b))serif+=b.replace(/font-family:[^;]+;/,"font-family:'Newsreader';");else sans+=b.replace(/font-family:[^;]+;/,"font-family:'Inter';");return''});
var s=document.createElement('style');s.setAttribute('data-pf-cjk',m);s.textContent=serif+sans+sans.replace(/font-weight: 100 900/g,'font-weight: 500')+sans.replace(/font-weight: 100 900/g,'font-weight: 600');document.head.appendChild(s)}).catch(function(){})}();
}catch(e){console.error('site.js block 138t6m1',e)}})();

/* [g428ha] body 2887B */
;(function(){try{
!function(){if(!window.IntersectionObserver||!window.matchMedia||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
function go(){var main=document.querySelector('main,.main-wr,.main-wrapper');if(!main||document.documentElement.getAttribute('data-pf-motion')=='off')return;
var vh=window.innerHeight,items=[],GS=function(e){return getComputedStyle(e)};
function vis(e){var r=e.getBoundingClientRect();return r.width>40&&r.height>8}
function leaf(e){return/^(H[1-6]|P|A|SPAN|UL|OL|BLOCKQUOTE|IMG|svg|PICTURE|VIDEO|BUTTON|FORM|TABLE|IFRAME)$/i.test(e.tagName)}
function kids(e){return[].filter.call(e.children,function(k){return!/^(STYLE|SCRIPT|LINK|NOSCRIPT|TEMPLATE)$/.test(k.tagName)&&vis(k)&&!/absolute|fixed|sticky/.test(GS(k).position)})}
function blocks(el,d){var ks=kids(el);if(ks.length==1&&!leaf(ks[0])&&d<7)return blocks(ks[0],d+1);var out=[];ks.forEach(function(k){var kk=leaf(k)?[]:kids(k);if(kk.length>=2&&kk.length<=12&&/grid|flex/.test(GS(k).display))kk.forEach(function(x){out.push(x)});else out.push(k)});return out}
var secs=[];[].forEach.call(main.children,function(c){if(c.classList.contains('w-embed'))[].forEach.call(c.children,function(x){secs.push(x)});else secs.push(c)});
secs.forEach(function(s){if(/^(STYLE|SCRIPT)$/.test(s.tagName)||!vis(s))return;blocks(s,0).forEach(function(b){if(b.getBoundingClientRect().top<vh*.92)return;if(b.closest('[data-pf-still],.w-slider,.w-tab-content')||b.hasAttribute('data-w-id')||GS(b).animationName!='none')return;b.classList.add('pf-rv');if(/^H[1-3]$/.test(b.tagName))b.classList.add('pf-h');items.push(b)})});
function lines(b){var c=[b],out=[];[].forEach.call(b.children,function(k){c.push(k);[].forEach.call(k.children,function(g){if(c.length<48)c.push(g)})});c.forEach(function(e){var s=GS(e),t=parseFloat(s.borderTopWidth);if(t>=.5&&t<=2&&s.borderTopStyle=='solid'&&!parseFloat(s.borderLeftWidth)&&!parseFloat(s.borderRightWidth)&&!parseFloat(s.borderBottomWidth)&&s.borderImageSource=='none'&&!parseFloat(s.borderTopLeftRadius)){e.style.setProperty('--pf-lc',s.borderTopColor);e.classList.add('pf-ln');out.push(e)}});return out}
var io=new IntersectionObserver(function(es){var n=0;es.forEach(function(en){if(!en.isIntersecting)return;var b=en.target,d=Math.min(n,5)*70;n++;io.unobserve(b);var ls=lines(b);b.style.setProperty('--pf-d',d+'ms');ls.forEach(function(e){if(e!==b)e.style.setProperty('--pf-d',d+'ms')});void b.offsetWidth;b.classList.add('pf-in');ls.forEach(function(e){e.classList.add('pf-ln-in')});setTimeout(function(){b.classList.remove('pf-rv','pf-in','pf-h');ls.concat([b]).forEach(function(e){e.classList.remove('pf-ln','pf-ln-in');e.style.removeProperty('--pf-lc');e.style.removeProperty('--pf-d')})},1500+d)})},{rootMargin:'0px 0px -8% 0px'});
items.forEach(function(b){io.observe(b)})}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',go);else go()}();
}catch(e){console.error('site.js block g428ha',e)}})();

/* [15nydhw] body 1441B */
;(function(){try{
(function(){
  /* a paragraph set entirely in bold acts as a heading: tag it so it reads and announces as one (text unchanged). Annexes and numbered sections are level 2, numbered parts inside an annexed document level 3, other bold labels level 4 */
  function lg(){[].slice.call(document.querySelectorAll('.section_simple-page-copy .text-rich-text')).forEach(function(rt){if(rt.getAttribute('data-lg'))return;rt.setAttribute('data-lg','1');
    var T=function(e){return e.textContent.replace(/[\s‍ ]+/g,' ').trim()},ps=[].slice.call(rt.children).filter(function(e){return e.tagName==='P'});
    ps.forEach(function(p){if(!T(p)&&!p.querySelector('img,iframe,video,svg'))p.classList.add('lg-empty')});
    var f=ps.filter(function(p){return T(p)})[0];if(f&&/^last updated/i.test(T(f)))f.classList.add('lg-meta');
    var B=ps.filter(function(p){var t=T(p),b=[].slice.call(p.querySelectorAll('strong,b')).map(T).join(' ');return t&&b.trim()&&t.replace(/\s/g,'')===b.replace(/\s/g,'')}),ax=B.some(function(p){return /^annex\b/i.test(T(p))});
    B.forEach(function(p){var t=T(p),c=/^annex\b/i.test(t)?'a':/^(\d+|[A-Z])\.\s/.test(t)?(ax?'b':'a'):'c';p.classList.add('lg-'+c);if(t===t.toUpperCase()&&/[A-Z]{3}/.test(t))p.classList.add('lg-caps');p.setAttribute('role','heading');p.setAttribute('aria-level',c==='a'?'2':c==='b'?'3':'4')})})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',lg);else lg();
})();
}catch(e){console.error('site.js block 15nydhw',e)}})();

/* [rtu7xi] body 1996B */
;(function(){try{
/* Skills count-up (Ken, Nov 16 2026): the "245" in any large heading or stat counts up from 0 once when it scrolls into view. About 1.5s, eased, fixed-width digits so nothing shifts. Off under reduced motion. Change the figure here if the approved Skills number changes. */
(function(){
if(window.__pfSkC)return;window.__pfSkC=1;
var N=245,RE=/(^|[^\d.,])245(?!\d)/;
function run(sp){var t0=performance.now(),D=1500;(function f(t){var p=Math.min(1,(t-t0)/D),e=1-Math.pow(1-p,3);sp.textContent=String(Math.round(N*e));if(p<1)requestAnimationFrame(f);else sp.textContent=String(N);})(t0);}
function setup(){
 var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 var list=[];
 document.querySelectorAll('h1,h2,h3,[class*="heading"],[class*="stat"],[class*="display"]').forEach(function(el){
  if(el.closest('nav,footer,.w-nav,[data-pf-still]'))return;
  if(parseFloat(getComputedStyle(el).fontSize)<28)return;
  var tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),n,hits=[];
  while((n=tw.nextNode())){if(RE.test(n.nodeValue)&&!n.parentElement.closest('.pf-sk'))hits.push(n);}
  hits.forEach(function(n){
   var m=n.nodeValue.match(RE),i=m.index+m[1].length,mid=n.splitText(i);mid.splitText(3);
   var sp=document.createElement('span');sp.className='pf-sk';sp.textContent=String(N);
   sp.style.cssText='display:inline-block;text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap';
   mid.parentNode.replaceChild(sp,mid);
   sp.style.minWidth=Math.ceil(sp.getBoundingClientRect().width)+'px';
   if(!rm)list.push(sp);
  });
 });
 if(!list.length||!('IntersectionObserver' in window))return;
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);run(e.target);}});},{threshold:0.6});
 list.forEach(function(sp){sp.textContent='0';io.observe(sp);});
}
if(document.readyState==='complete')setTimeout(setup,300);else window.addEventListener('load',function(){setTimeout(setup,300);});
})();
}catch(e){console.error('site.js block rtu7xi',e)}})();

/* [qpw06f] body 839B */
;(function(){try{
(function(){function go(){var n=document.querySelectorAll('.cr-lx-nav');n.forEach(function(el){function u(){el.classList.toggle('pf-end',el.scrollLeft+el.clientWidth>=el.scrollWidth-4)}el.addEventListener('scroll',u,{passive:true});u();el.addEventListener('click',function(e){var t=e.target.closest('.cr-lx-tab');if(t&&window.innerWidth<768)t.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'})})});document.querySelectorAll('.cr-role').forEach(function(r){var c=r.querySelector('.cr-comp'),m=r.querySelector('.cr-meta');if(!c||!m||m.querySelector('.pf-comp-m'))return;var t=c.textContent.replace(/ /g,' ').trim();if(!t)return;var x=document.createElement('span');x.className='pf-comp-m';x.textContent=t;m.appendChild(x)})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
}catch(e){console.error('site.js block qpw06f',e)}})();

/* [vhztzv] body 1011B */
;(function(){try{
/* Arrow glyphs (Ken, Nov 16 2026): iPhones draw the diagonal arrow as a blue emoji unless it carries the text-style marker (U+FE0E). Add it to every arrow in stylesheets and text, on every page. */
(function(){var A=/([↖-↙])(?!︎)/g,T=/[↖-↙](?!︎)/;function walk(l){for(var i=0;i<l.length;i++){var r=l[i];if(r.cssRules)walk(r.cssRules);if(r.style){var c=r.style.getPropertyValue('content');if(c&&T.test(c))r.style.setProperty('content',c.replace(A,'$1︎'),r.style.getPropertyPriority('content'))}}}function fix(x){var ss=document.styleSheets;for(var i=0;i<ss.length;i++){var l;try{l=ss[i].cssRules}catch(e){continue}if(l)walk(l)}if(!x)return;var w=document.createTreeWalker(document.body,4),n;while((n=w.nextNode())){if(T.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(A,'$1︎')}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){fix()});else fix();window.addEventListener('load',function(){setTimeout(function(){fix(1)},300);setTimeout(function(){fix(1)},1800)})})();
}catch(e){console.error('site.js block vhztzv',e)}})();

/* [1ydef3a] body 769B */
;(function(){try{
(function(){/* Logo strips load together, and only when the strip is about to scroll into view (lazy, Dec 18 2026) */function prep(l){if(l.getAttribute('data-pf-lz'))return;l.setAttribute('data-pf-lz','1');var im=[].slice.call(l.querySelectorAll('img'));if(!im.length)return;im.forEach(function(i){if(i.loading==='lazy')i.loading='eager'});var p=im.filter(function(i){return!i.complete});if(!p.length)return;l.classList.add('pf-wait','pf-in');var d=0;function show(){if(d)return;d=1;l.classList.remove('pf-wait')}Promise.all(p.map(function(i){return new Promise(function(r){if(i.complete)return r();i.addEventListener('load',r,{once:true});i.addEventListener('error',r,{once:true})}).then(function(){return i.decode?i.decode().catch(function(){}):0})})).then(show);setTimeout(show,2500)}function box(l){return l.closest('.marquee-horizontal,.logo-list-wr')||l}function go(){var ls=[].slice.call(document.querySelectorAll('.logo-list'));if(!('IntersectionObserver' in window)){ls.forEach(prep);return}var bs=[];ls.forEach(function(l){var b=box(l);if(bs.indexOf(b)<0)bs.push(b)});var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);ls.forEach(function(l){if(box(l)===e.target)prep(l)})}})},{rootMargin:'400px 0px 400px 0px'});bs.forEach(function(b){io.observe(b)})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
}catch(e){console.error('site.js block 1ydef3a',e)}})();

/* [10slmc7] body 1121B */
;(function(){try{
/* Middot separators become a thin rule (kickers, bylines, event and role meta, figure tags). Product windows keep their own UI text. */
(function(){var S='.hp-kicker,.pp-kick,.kk,.pp-eyebrow,.pf-kicker,.skills-byline,.c2tb,.cap,.eyebrow.event,.c2em,.cr-meta';function sep(){var s=document.createElement('span');s.className='pf-sep';var t=document.createElement('span');t.textContent=', ';s.appendChild(t);return s}function fix(){document.querySelectorAll(S).forEach(function(el){var w=document.createTreeWalker(el,4),n,a=[];while((n=w.nextNode()))if(n.nodeValue.indexOf('·')>-1)a.push(n);a.forEach(function(n){var p=n.nodeValue.split(/[\s ]*·[\s ]*/),f=document.createDocumentFragment();p.forEach(function(x,i){if(i)f.appendChild(sep());if(x)f.appendChild(document.createTextNode(x))});n.parentNode.replaceChild(f,n)})})}var q=0;function later(){if(q)return;q=1;setTimeout(function(){q=0;fix()},120)}function go(){fix();new MutationObserver(later).observe(document.body,{childList:true,subtree:true,characterData:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
}catch(e){console.error('site.js block 10slmc7',e)}})();

/* [16ssgt3] body 740B */
;(function(){try{
(function(){var r=document.querySelector('[data-ask-ai="row"]');if(!r)return;
var p=location.pathname.replace(/^\/(jp|kr|tw)(?=\/|$)/,"");
if(/^\/(demo|bookademo|aob-meeting|outbound-meeting)\/?$|^\/(lp|book-a-meeting)(\/|$)/.test(p)){r.style.display="none";return}
var c=document.querySelector('link[rel="canonical"]'),u=(c&&c.href)||"https://www.patlytics.ai"+location.pathname,
g=(document.documentElement.lang||"en").slice(0,2),
T={ja:"次のページの要点を要約し、分析してください: ",ko:"다음 페이지의 핵심 내용을 요약하고 분석해 주세요: ",zh:"請摘要並分析這個頁面的重點："},
q=encodeURIComponent((T[g]||"Summarize and analyze the key insights from ")+u);
[].forEach.call(r.querySelectorAll("a[data-ask-ai-link]"),function(a){a.href=a.getAttribute("href").replace(/([?&]q=).*$/,"$1"+q)})})();
}catch(e){console.error('site.js block 16ssgt3',e)}})();

/* [1xcx29q] body 25752B */
;(function(){try{
/* Site look: behaviour (single source). Edit here only.
   Each numbered job below is self-contained and runs in this order when the page has been parsed.
   Jobs marked 0 only add classes and run at once (no flash); jobs marked 1 run a moment later, once Webflow
   and the site locale scripts have set up the page, as they did before. A job that fails is skipped and
   reported in the console; the others still run.
   Stands down if the older script loader (c2lookload) is still on the page, so the two never run together.
   Styles live in "Site look styles" in the navigation component. Page-only code lives on its page. */
(function(){if(window.c2bh)return;window.c2bh=1;var J=[];

/* 1. Grounds: mark heroes (c2g0), feature bands (c2g1, c2g2) and the footer (c2g3) so the stylesheet can paint them */
J.push(["grounds",0,function(){(function(){function go(){var n=0;document.querySelectorAll(".animated-bg,.animated-bg-section,.pp>section,.pfs>section,.sol-hero,.sol-sec-dark,.pd2-hero,.pd2-proof,.hp-hero,.hf-d,.hp-band-d,.cr-hero,.cr-sec-dark,.cr-cta,.section_cta,.quote-wr").forEach(function(e){var L=e.classList,p=e.parentElement;if(e.className.indexOf("c2g")>=0){if(!L.contains("animated-bg")&&!L.contains("c2g3"))n++;return}if(L.contains("animated-bg")){L.add("c2g0");return}if(L.contains("animated-bg-section")){var h=e.querySelector("h1");L.add("c2g"+(h?0:e.tagName=="FOOTER"?3:2));if(h)n=Math.max(n,1);return}if(p&&p.matches(".pp,.pfs")&&getComputedStyle(e).backgroundColor!="rgba(0, 0, 0, 0)")return;L.add("c2g"+(n==0?0:n%2?1:2));n++});document.querySelector(".animated-bg")&&document.querySelectorAll(".animated-bg-section.c2g0").forEach(function(a){var G=[a],m=a.nextElementSibling||a.parentElement.nextElementSibling,c;function D(x){c=getComputedStyle(x);return c.backgroundColor=="rgba(0, 0, 0, 0)"&&c.backgroundImage=="none"}while(m&&m.offsetHeight>60&&!/c2g/.test(m.className)&&D(m)&&![].some.call(m.querySelectorAll("*"),function(x){return x.offsetWidth>innerWidth*.6&&!D(x)})){G.push(m);m=m.nextElementSibling}if(G.length<2)return;function f(){var t=0,y=0;G.forEach(function(x){t+=x.offsetHeight});G.forEach(function(x){x.style.setProperty("--c2h",t+"px");x.style.setProperty("--c2y",-y+"px");y+=x.offsetHeight})}G.forEach(function(x,i){if(i)x.classList.add("c2g0");new ResizeObserver(f).observe(x)});f()})}if(document.readyState=="loading")document.addEventListener("DOMContentLoaded",go);else go()})();}]);

/* 2. Hero accent phrase on Blog, Security, Customers and About, per language */
J.push(["accent",1,function(){(function(){var M={"/blog":"people who do it","/security":"privileged patent work","/customer-testimonials":"leading IP teams","/about":"how patent work gets done","/jp/blog":"実務家が書く","/kr/blog":"실무자가 직접 쓰는","/tw/blog":"由實務工作者執筆","/jp/security":"秘匿性の高い特許業務","/kr/security":"기밀성이 높은 특허 업무","/tw/security":"高度機密的專利工作","/jp/customer-testimonials":"業界をリードする知財チーム","/kr/customer-testimonials":"선도적인 IP 팀","/tw/customer-testimonials":"頂尖智財團隊"},B={"/jp/security":"秘匿性の高い","/tw/blog":"由實務工作者執筆的","/tw/security":"為高度機密的","/jp/customer-testimonials":"業界をリードする"},p=location.pathname.replace(/\/$/,""),a=M[p],b=B[p],h=document.querySelector("h1"),t,i,j,k,e,c,S,o="";if(!a||!h||h.children.length)return;t=h.textContent;i=t.indexOf(a);if(i<0)return;e=i+a.length;j=b?t.indexOf(b):-1;if(j>=0)j+=b.length;c=getComputedStyle(h).color.match(/\d+/g);S='<span class="c2acc" style="color:'+(c&&c[0]>128?"#9FE0AC":"#047A48")+'">';for(k=0;k<=t.length;k++){if(k==j)o+=k>i&&k<e?"</span><br class=c2br>"+S:"<br class=c2br>";if(k==i)o+=S;if(k==e)o+="</span>";if(k<t.length)o+=t[k].replace(/&/g,"&amp;").replace(/</g,"&lt;")}h.innerHTML=o})();}]);

/* 3. Figure sheets: mark product panels (c2sh) and add the FIG. tag */
J.push(["figures",1,function(){(function(){function go(){var N=["Patent Drafting","Office Actions","Portfolio Analysis","Infringement"],en=/^en/.test(document.documentElement.lang||"en"),T=document.querySelectorAll(".hp-tab");document.querySelectorAll(".hpu-panel,.pfy,.pd2 .pan:not(.fg),.pp-panel").forEach(function(e,i){if(e.classList.contains("c2sh"))return;var H=e.classList.contains("hpu-panel"),t,b;e.classList.add("c2sh");if(H)t=en?N[i]:T[i]&&T[i].innerText.split("\n")[0];else{b=e.querySelector("b,strong,.pp-ui-h span");t=b&&b.textContent.split("·")[0]}b=document.createElement("span");b.className="c2tb";b.textContent="FIG. "+(i+1)+(t?" · "+t.trim():"");e.appendChild(b)})}if(document.readyState=="loading")document.addEventListener("DOMContentLoaded",go);else go()})();}]);

/* 4. Home: reference numerals in the stage text and leader lines to the product window */
J.push(["leads",1,function(){(function(){var S=[[[10,0,.277,-24],[12,1,.312,28],[14,0,.73,-28]],[[20,0,.254,-24],[22,0,.49,26],[24,1,.905,-28]],[[30,0,.294,-24],[32,1,.6,26]],[[40,0,.372,26],[42,1,.079,28]]],K={en:"changes|spec|reject/rejection|cited art|jurisdictions/pass|due/hundreds|construction",ja:"完成させます|連動し|選べます/解析し|うえで|作成します/評価|見極めます/収集し|作成します",ko:"완성합니다|일치하고|있습니다/분석하고|비교한 뒤|생성합니다/평가합니다|파악하세요/수집하고|작성합니다",zh:"申請文件|同步|拒絕/核駁理由|回應策略|答辯書/進行評分|專利/使用證據|對照表"},g=(document.documentElement.lang||"en").slice(0,2),A=(K[g]||K.en).split("/"),sp=/ja|zh/.test(g)?"":" ",P=document.querySelectorAll(".hp-panel");function D(e,L){var o=e.querySelector(".c2ld"),w=e.querySelector(".hpu"),r=e.getBoundingClientRect(),q=w.getBoundingClientRect(),W=r.width,l=q.left-r.left,t=q.top-r.top,h="";o&&o.remove();if(!q.width||l<60)return;L.forEach(function(k){var Y=t+q.height*k[2],y=Y+k[3],a=k[1]?W-52:52,b=k[1]?l+q.width:l,m=(a+b)/2;h+='<text x="'+(k[1]?W-24:24)+'" y="'+(y+5)+'"'+(k[1]?' text-anchor="end"':"")+">"+k[0]+'</text><path pathLength="1" d="M'+a+" "+y+"C"+m+" "+y+","+m+" "+Y+","+b+" "+Y+'"/><circle cx="'+b+'" cy="'+Y+'" r="2.8"/>'});e.insertAdjacentHTML("beforeend",'<svg class="c2ld" aria-hidden="true">'+h+"</svg>")}P.forEach(function(p,i){var e=p.querySelector(".hpu-panel"),c=p.querySelector(".hp-p"),x,j=0,L=[];if(!e||!c||!S[i]||c.querySelector(".c2num"))return;x=c.textContent;A[i].split("|").forEach(function(a,n){var k=x.indexOf(a,j),m;if(k<0||!S[i][n])return;k+=a.length;m=sp+"("+S[i][n][0]+")";x=x.slice(0,k)+"\u0001"+m+"\u0002"+x.slice(k);j=k+m.length+2;L.push(S[i][n])});c.innerHTML=x.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/\u0001/g,'<span class="c2num">').replace(/\u0002/g,"</span>");new ResizeObserver(function(){D(e,L)}).observe(e)})})();}]);

/* 5. Home: Agent band rows work as tabs over one window */
J.push(["agent",1,function(){(function(){function go(){var g=document.querySelector(".hf-ag"),w=g&&g.querySelector(".hf-win"),R=document.querySelectorAll(".hf-hr"),H=document.querySelector(".hpa"),t,T,c,a,h;if(!w||R.length!=3||!H||g.hasAttribute("data-a"))return;function C(s){var n=H.querySelector(s).cloneNode(true);n.classList.add("is-on","is-done");n.querySelectorAll("*").forEach(function(x){x.classList.add("is-on","is-done")});return n}function B(k,p,h){var d=document.createElement("div");d.className=(p?"c2pop":"c2ab")+" c2a"+k;h.forEach(function(x){d.appendChild(x)});(p?g:w).appendChild(d)}t=w.querySelector(".hf-wh span");T=[0,t.innerHTML];T[0]=T[2]=T[1];function K(){var n=C(".hpa-chart"),c=n.querySelector(".hpa-ch");if(c&&c.firstChild){T[0]=T[2]='<b style="font-weight:600">'+c.firstChild.nodeValue.trim()+"</b>"+(c.children[0]?" · "+c.children[0].textContent:"");c.remove()}return n}[].slice.call(w.children,1).forEach(function(x){x.classList.add("c2a1")});g.querySelector(".hf-fr").classList.add("c2a1");B(0,0,[K()]);B(2,0,[C(".hpa-ag"),C(".hpa-steps"),K()]);B(0,1,[C(".hpa-card")]);a=["Word (.docx)","Excel (.xlsx)","PDF"].map(function(x){var p=document.createElement("p");p.textContent=x;return p});B(2,1,a);function S(k){g.setAttribute("data-a",k);t.innerHTML=T[k];R.forEach(function(r,i){r.classList.toggle("c2on",i==k);r.setAttribute("aria-pressed",i==k)})}R.forEach(function(r,i){r.setAttribute("role","button");r.tabIndex=0;r.onclick=function(){S(i)};r.onkeydown=function(e){if(e.key=="Enter"||e.key==" "){e.preventDefault();S(i)}}});S(0)}document.readyState=="loading"?document.addEventListener("DOMContentLoaded",go):go()})();}]);

/* 6. Solutions pages: reference numerals and leader lines on the product sheet */
J.push(["solutions",1,function(){(function(){var y=document.querySelector(".pfy"),M={"in-house":[0,"forms"],"law-firms":[0,"claim charts"],"ip-boutiques":[1,"combine"],"prep-and-prosecution":[2,"cited art"],litigation:[2,"citations"],"portfolio-management":[0,"at once"],"licensing-and-transactions":[1,"invalidity reads"],"innovation-and-km":[1,"NetDocuments"],"life-sciences":[0,"CDR detection"],semiconductors:[1,"product documents"],telecom:[0,"standards materials"],automotive:[1,"STEP file"],"chemicals-and-materials":[0,"claim charts"],"consumer-products":[0,"drawings"]},k=M[location.pathname.replace(/\/$/,"").split("/").pop()],g=document.documentElement.lang||"en",sp=/ja|zh/.test(g)?"":" ",c,x,a,b,n;if(!y||!k)return;c=document.querySelectorAll(".sol-card")[k[0]];c=c&&c.querySelector(".sol-card-p");if(!c||c.querySelector(".c2num"))return;x=c.textContent.trim();b=x.length-1;if(!/[.。]/.test(x[b]))b++;a=/^en/.test(g)?x.indexOf(k[1]):-1;a=a<0?x.search(/[.。]/):a+k[1].length;if(a<0||a>b)a=b;function N(v){return'<span class="c2num">'+sp+"("+v+")</span>"}function E(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;")}n=a<b?2:1;c.innerHTML=n>1?E(x.slice(0,a))+N(10)+E(x.slice(a,b))+N(12)+E(x.slice(b)):E(x.slice(0,b))+N(10)+E(x.slice(b));function D(){var o=y.querySelector(".c2ld"),w=y.querySelector(".py-win"),r=y.getBoundingClientRect(),q=w.getBoundingClientRect(),W=r.width,l=q.left-r.left,t=q.top-r.top,h="",ok=q.width&&l>=60;o&&o.remove();c.classList.toggle("c2off",!ok);if(!ok)return;[[10,0,.29,-26],[12,1,.2,30]].slice(0,n).forEach(function(k){var Y=t+q.height*k[2],v=Y+k[3],a=k[1]?W-52:52,b=k[1]?l+q.width:l,m=(a+b)/2;h+='<text x="'+(k[1]?W-24:24)+'" y="'+(v+5)+'"'+(k[1]?' text-anchor="end"':"")+">"+k[0]+'</text><path pathLength="1" d="M'+a+" "+v+"C"+m+" "+v+","+m+" "+Y+","+b+" "+Y+'"/><circle cx="'+b+'" cy="'+Y+'" r="2.8"/>'});y.insertAdjacentHTML("beforeend",'<svg class="c2ld" aria-hidden="true">'+h+"</svg>")}new ResizeObserver(D).observe(y)})();}]);

/* 7. Patent Drafting: reference numerals and leader lines on the two product sheets */
J.push(["drafting",1,function(){(function(){var C=[[["slides",0],[1,.08,30],[0,.42,-26]],[["literature","closest prior art"],[1,.1,30],[0,.36,-26]]],g=document.documentElement.lang||"en",en=/^en/.test(g),sp=/ja|zh/.test(g)?"":" ";function N(v){return'<span class="c2num">'+sp+"("+v+")</span>"}function E(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;")}document.querySelectorAll(".pd2 .pan:not(.fg)").forEach(function(y,i){var k=C[i],c=y.closest(".g"),x,a,b,e,n,T;c=c&&c.querySelector("p");if(!k||!c||c.querySelector(".c2num"))return;x=c.textContent.trim();e=x.length-1;if(!/[.。]/.test(x[e]))e++;b=e;if(en){a=x.indexOf(k[0][0]);if(a>=0)a+=k[0][0].length;if(k[0][1]){b=x.indexOf(k[0][1],a);b=b<0?e:b+k[0][1].length}}else a=x.search(/[.。]/);n=a<0||a>=b?1:2;c.innerHTML=n>1?E(x.slice(0,a))+N(10)+E(x.slice(a,b))+N(12)+E(x.slice(b)):E(x.slice(0,b))+N(10)+E(x.slice(b));T=n>1?[[10].concat(k[1]),[12].concat(k[2])]:[[10].concat(k[2])];function D(){var o=y.querySelector(".c2ld"),w=y.querySelector(".ui"),r=y.getBoundingClientRect(),q=w.getBoundingClientRect(),W=r.width,l=q.left-r.left,t=q.top-r.top,h="",ok=q.width&&l>=60;o&&o.remove();c.classList.toggle("c2off",!ok);if(!ok)return;T.forEach(function(k){var Y=t+q.height*k[2],v=Y+k[3],a=k[1]?W-52:52,b=k[1]?l+q.width:l,m=(a+b)/2;h+='<text x="'+(k[1]?W-24:24)+'" y="'+(v+5)+'"'+(k[1]?' text-anchor="end"':"")+">"+k[0]+'</text><path pathLength="1" d="M'+a+" "+v+"C"+m+" "+v+","+m+" "+Y+","+b+" "+Y+'"/><circle cx="'+b+'" cy="'+Y+'" r="2.8"/>'});y.insertAdjacentHTML("beforeend",'<svg class="c2ld" aria-hidden="true">'+h+"</svg>")}new ResizeObserver(D).observe(y)})})();}]);

/* 8. Hovering a numeral highlights its leader line */
J.push(["hover",1,function(){(function(){function F(e,on){var n=e.target,p,s,t;if(!n.classList||!n.classList.contains("c2num"))return;p=n;while(p&&!(s=p.querySelector(".c2ld")))p=p.parentElement;if(!s)return;t=[].filter.call(s.querySelectorAll("text"),function(x){return"("+x.textContent+")"==n.textContent.trim()})[0];if(!t)return;t=t.nextElementSibling;t.classList.toggle("c2hi",on);t.nextElementSibling.classList.toggle("c2hi",on)}document.addEventListener("mouseover",function(e){F(e,1)});document.addEventListener("mouseout",function(e){F(e,0)})})();}]);

/* 9. Figure sheets draw their leader lines once, when scrolled into view */
J.push(["in view",1,function(){(function(){function go(){var o=new IntersectionObserver(function(a){a.forEach(function(x){if(x.isIntersecting){x.target.classList.add("c2in");o.unobserve(x.target)}})},{threshold:.25});document.querySelectorAll(".c2sh").forEach(function(e){o.observe(e)})}if(document.readyState=="loading")document.addEventListener("DOMContentLoaded",go);else go()})();}]);

/* 10. Events: button labels per language, separator dots */
J.push(["events labels",1,function(){(function(){var D=document,L={"":["Next In Practice session","Register"],ja:["次回の In Practice セッション","登録する","ミーティングを予約"],ko:["다음 In Practice 세션","등록하기","미팅 예약"],zh:["下一場 In Practice 講座","立即報名","預約會議"]},q;function go(){var M=L[D.documentElement.lang.slice(0,2)];D.querySelectorAll(".eyebrow.event").forEach(function(e){/•/.test(e.textContent)&&(e.textContent=e.textContent.replace(/[\s ]*•[\s ]*/," · "))});M&&D.querySelectorAll(".w-dyn-item").forEach(function(i){var y=i.querySelector('[fs-list-field="type"]'),b=i.querySelector('.card-wr .margin-top-auto>.button-primary:not([data-ev-cta="past"])'),t,v;if(y&&b){b.setAttribute("data-ev-cta","primary");t=b.querySelector("div:not([class*=icon])")||b.firstElementChild;v=M[y.textContent.trim()=="Conference"?2:1];if(t.textContent!=v&&(b.c2=(b.c2||0)+1)<9)t.textContent=v}})}function R(){go();D.querySelector('[fs-list-field="type"]')&&new MutationObserver(function(){q||(q=setTimeout(function(){q=0;go()},200))}).observe(D.body,{childList:true,subtree:true})}D.readyState=="loading"?D.addEventListener("DOMContentLoaded",R):R()})();}]);

/* 11. Events: next In Practice session block in the hero */
J.push(["events hero",1,function(){(function(){var D=document;function go(){var P=D.querySelector("h2.heading-lg:not(.margin-bot-lg)"),H=D.querySelector(".animated-bg-section"),R=D.querySelectorAll(".card-wr:has(.pf-dateblock)"),X;function G(u){return fetch(u).then(function(r){return r.text()}).then(function(h){return new DOMParser().parseFromString(h,"text/html")})}if(!H||!P||!R[0]||D.querySelector(".c2ev"))return;G("/events").then(function(d){var S={};d.querySelectorAll(".card-wr").forEach(function(a){/^\s*In Practice/i.test((a.querySelector("h3")||0).textContent)&&(S[a.getAttribute("href")]=1)});R=[].filter.call(R,function(a){return P.compareDocumentPosition(a)&2&&S[a.getAttribute("href").replace(/^\/(jp|kr|tw)(?=\/)/,"")]}).slice(0,2);if(!R.length)return;X=D.createElement("div");X.className="w-layout-blockcontainer container-wr w-container c2ev";R.forEach(function(a,i){var e=a.querySelectorAll(".eyebrow.event"),x=D.createElement("a"),q=function(s,t){s=x.querySelector(s);if(t)s.textContent=t;return s};x.href=a.href;x.innerHTML="<div>"+(i?"":'<p class="c2ek"></p>')+'<p class="c2ed"></p><p class="c2em"></p></div><div><p class="c2et"></p><div class="c2sp"></div></div><span class="c2eb">↗</span>';q(".c2ed",e[0].textContent);q(".c2em",e[2].textContent);q(".c2et",a.querySelector("h3").textContent);X.appendChild(x);G(a.href).then(function(d){var t=d.body.textContent.match(/\d{1,2}:\d\d\s?[AP]M(\s[A-Z]{2,4}(?![a-z]))?/);t&&q(".c2em",t[0]+" · "+e[2].textContent);d.querySelectorAll(".event-content-wr .quote-author").forEach(function(s){var n=s.querySelector(".heading-xs"),r=s.querySelector(".paragraph-sm"),v=D.createElement("div");v.innerHTML="<b></b>";v.firstChild.textContent=n?n.textContent:"";v.appendChild(D.createTextNode(r?r.textContent:""));q(".c2sp").appendChild(v)})}).catch(function(){})});H.querySelectorAll(".logo-wr").forEach(function(l){l.style.display="none"});H.appendChild(X)}).catch(function(){})}D.readyState=="loading"?D.addEventListener("DOMContentLoaded",go):go()})();}]);

/* 12. Four-point star beside the word Agent in running text */
J.push(["agent star",1,function(){(function(){function go(){if(window.c2sx)return;c2sx=1;var G='<linearGradient id="c2s',E="</linearGradient>",w,n,L=[],r=/\bAgent\b/,X="nav,footer,a,button,[role=button],[role=img],.w-richtext,.hpa,.hpu,.hf-win,.c2pop,.c2ab,.py-win,.pp-ui,.pp-glass,.pp-win,.ui,svg,.c2sh,.c2ev";document.body.insertAdjacentHTML("beforeend",'<svg width="0" height="0" style="position:absolute" aria-hidden="true">'+G+'0" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#12A05C"/><stop offset="1" stop-color="#1B7FA6"/>'+E+G+'1" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#9FE0AC"/><stop offset="1" stop-color="#7CCBE6"/>'+E+"</svg>");w=document.createTreeWalker(document.body,4);while(n=w.nextNode())r.test(n.nodeValue)&&n.parentElement.closest("p,h1,h2,h3,li")&&!n.parentElement.closest(X)&&L.push(n);L.forEach(function(n){var c=getComputedStyle(n.parentElement).color.match(/\d+/g),d=+c[0]+ +c[1]+ +c[2]>450,k,p,t,x;while((k=n.nodeValue.search(r))>=0){p=n;t=p.splitText(k);n=t.splitText(5);if(/patent\s$/i.test(p.nodeValue))continue;x=document.createElementNS("http://www.w3.org/2000/svg","svg");x.setAttribute("viewBox","0 0 24 24");x.setAttribute("aria-hidden","true");x.setAttribute("class","c2st"+(d?" d":""));x.innerHTML='<path d="M12 2.5l2.4 7.1 7.1 2.4-7.1 2.4-2.4 7.1-2.4-7.1L2.5 12l7.1-2.4z"/>';t.parentNode.insertBefore(x,t)}})}document.readyState=="loading"?document.addEventListener("DOMContentLoaded",go):go()})();}]);

/* 13. Colorway: black-green closing band (c2gk) with the footer under it (c2gf), paper quote bands (c2gp), logos to ink (c2lk) */
J.push(["band roles",0,function(){(function(){var D=document,F=D.querySelector("footer.c2g3"),ft=F?F.getBoundingClientRect().top:-9e9;[].forEach.call(D.querySelectorAll(".c2g1,.c2g2"),function(e){if(e.offsetHeight<60)return;var r=e.getBoundingClientRect(),h=e.querySelector("h2");if(h&&e.querySelector("a")&&r.height<700&&Math.abs(r.bottom-ft)<40){e.classList.add("c2gk");F.classList.add("c2gf")}else if([].some.call(e.querySelectorAll("blockquote,p,div,span,h3"),function(x){return(x.tagName=="BLOCKQUOTE"||/^[“"「『]/.test(x.textContent.trim()))&&parseFloat(getComputedStyle(x).fontSize)>=30})){e.classList.add("c2gp");[].forEach.call(e.querySelectorAll("img,svg"),function(x){function M(){var b=x.getBoundingClientRect();b.width>b.height*1.8&&x.classList.add("c2lk")}x.tagName=="IMG"&&!x.complete?x.addEventListener("load",M):M()})}})})();}]);

/* 14. Lanes line motif with the tilted star: window.c2L(band, colour, strength, left side, room at top) */
J.push(["lanes builder",1,function(){(function(){var W=window,n=0,O=[.28,.42,.58,.95,.58,.42,.28];W.c2L=function(e,c,m,l,t){var g="c2lg"+n++,s='<svg class="c2ln" viewBox="0 0 820 240" aria-hidden="true" style="'+(l?"left":"right")+":0;top:"+Math.min(0,t-225)+'px"><defs><linearGradient id="'+g+'" gradientUnits="userSpaceOnUse" x1="820" x2="40"><stop stop-color="'+c+'"/><stop offset=".5" stop-color="'+c+'"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></linearGradient></defs><g'+(l?' transform="translate(820,0) scale(-1,1)"':"")+'><g stroke="url(#'+g+')">',i,d,v;for(i=0;i<7;i++){d=(i-3)*13;s+='<path pathLength="1" style="--i:'+Math.abs(i-3)+'" opacity="'+O[i]*m+'" d="M820 '+(150+d)+"C540 "+(150+d)+",420 "+(26+d)+",40 "+(26+d)+'"/>'}e.insertAdjacentHTML("afterbegin",s+'</g><polygon transform="rotate(14.7 426.4 76.9)" points="426.4,69.9 428.2,75.1 433.4,76.9 428.2,78.7 426.4,83.9 424.6,78.7 419.4,76.9 424.6,75.1" fill="'+c+'"/></g></svg>');v=e.firstElementChild;W.IntersectionObserver?new IntersectionObserver(function(x,o){x[0].isIntersecting&&(v.classList.add("c2go"),o.disconnect())},{threshold:.5}).observe(v):v.classList.add("c2go")}})();}]);

/* 15. Lanes on closing and quote bands, placed once the page has loaded; Y() ignores a reveal animation that is still mid-move */
J.push(["lanes",1,function(){(function(){var D=document,W=window;function Y(x){return new DOMMatrix(getComputedStyle(x).transform).m42}function go(){if(innerWidth<992||!W.c2L)return;[].forEach.call(D.querySelectorAll(".c2gk"),function(e){var h=e.querySelector("h2"),r,t;if(e.c2l||!h)return;e.c2l=1;if(getComputedStyle(h.parentElement).display=="grid")h.style.alignSelf="end";r=e.getBoundingClientRect();t=h.getBoundingClientRect().top-r.top-Y(h);if(t<205){e.style.paddingTop=parseFloat(getComputedStyle(e).paddingTop)+205-t+"px";t=205}W.c2L(e,"#D5E2D9",.62,1,t)});[].forEach.call(D.querySelectorAll(".c2gp"),function(e){var r=e.getBoundingClientRect(),t=0;if(e.c2l)return;e.c2l=1;[].forEach.call(e.querySelectorAll("p,blockquote,img,svg,a,span,h3"),function(x){var b=x.getBoundingClientRect(),u;if(!b.width)return;u=Math.max(0,Math.min(1,1-(r.right-b.right)/780));if(u)t=Math.min(t,b.top-Y(x)-r.top-89-124*u*u*(3-2*u))});t>-50&&W.c2L(e,"#047A48",.8,0,t+225)})}D.readyState=="complete"?go():W.addEventListener("load",go)})();}]);

/* 16. Motion: hairlines draw once on view (below the fold only, off for reduced motion) */
J.push(["motion hairlines",1,function(){(function(){var D=document,W=window;if(W.c2ma||W.matchMedia("(prefers-reduced-motion:reduce)").matches||!W.IntersectionObserver)return;W.c2ma=1;function go(){var X="nav,footer,.w-nav,table,[role=img],.hpa,.hpu,.hf-win,.py-win,.pp-ui,.pp-glass,.pp-win,.ui,.c2sh,.c2ev,.marquee-horizontal",vh=innerHeight,n=0,io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);e.target.classList.add("c2go")}})},{rootMargin:"0px 0px -12% 0px"});D.querySelectorAll(".main-wr section *,.main-wr .pp *,.main-wr .pd2 *").forEach(function(e){if(n>90||e.offsetWidth<240||!e.children.length)return;var c=getComputedStyle(e),p,k=0;if(c.borderTopWidth!="1px"||c.borderTopStyle!="solid"||c.borderLeftWidth!="0px"||c.borderRightWidth!="0px"||/, 0\)$/.test(c.borderTopColor)||c.backgroundImage!="none"||c.animationName!="none"||e.getBoundingClientRect().top<vh||e.closest(X))return;for(p=e.previousElementSibling;p;p=p.previousElementSibling)p.classList.contains("c2hl")&&k++;e.style.setProperty("--c2c",c.borderTopColor);e.style.setProperty("--c2d",k*.08+"s");e.classList.add("c2hl");if(getComputedStyle(e).backgroundSize!="0px 1px"){e.classList.remove("c2hl");return}n++;e.addEventListener("animationend",function(v){v.target==e&&e.classList.remove("c2hl","c2go")});io.observe(e)})}D.readyState=="complete"?go():W.addEventListener("load",go)})();}]);

/* 17. Motion: product window rows reveal once on view */
J.push(["motion rows",1,function(){(function(){var D=document,W=window;if(W.c2mb||W.matchMedia("(prefers-reduced-motion:reduce)").matches||!W.IntersectionObserver)return;W.c2mb=1;function go(){var vh=innerHeight,io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var w=e.target;io.unobserve(w);w.classList.add("c2go");setTimeout(function(){w.classList.remove("c2sq","c2go");w.c2r.forEach(function(x){x.removeAttribute("data-c2r");x.style.removeProperty("--c2d")})},2400)}})},{threshold:.2});D.querySelectorAll(".pp-glass,.pp-win,.pp-ui,.py-win,.pd2 .ui,.hpu").forEach(function(w){if(w.getBoundingClientRect().top<vh||!w.offsetWidth||w.closest(".c2sq"))return;var r=w.querySelectorAll("[class*=row],tr,li");if(r.length<w.children.length)r=w.children;if(r.length<2)return;w.c2r=[].slice.call(r,0,14);w.c2r.forEach(function(x,i){x.setAttribute("data-c2r","");x.style.setProperty("--c2d",i*.07+"s")});w.classList.add("c2sq");io.observe(w)})}D.readyState=="complete"?go():W.addEventListener("load",go)})();}]);

/* 18. Motion: big stats count up once on view */
J.push(["motion counts",1,function(){(function(){var D=document,W=window;if(W.c2mc||W.matchMedia("(prefers-reduced-motion:reduce)").matches||!W.IntersectionObserver)return;W.c2mc=1;function go(){var X="nav,footer,.w-nav,a,button,[role=img],.hpa,.hpu,.hf-win,.py-win,.pp-ui,.ui,.c2ev,.pf-dateblock,.c2sh,.pp-glass,.pp-win,.w-richtext",N="[~$]?[1-9][\\d,]*\\.?\\d*[%+KMBx]*",R=new RegExp("^"+N+"([-–]"+N+")?$"),vh=innerHeight,io=new IntersectionObserver(function(es){es.forEach(function(v){if(v.isIntersecting){var e=v.target,t=e.c2t,a=performance.now();io.unobserve(e);e.style.minWidth=e.getBoundingClientRect().width+"px";(function f(n){var k=Math.min(1,(n-a)/900);k=1-Math.pow(1-k,3);if(k<1){e.textContent=t.replace(/\d[\d,]*\.?\d*/g,function(x){var d=(x.split(".")[1]||"").length;return(parseFloat(x.replace(/,/g,""))*k).toLocaleString("en",{minimumFractionDigits:d,maximumFractionDigits:d,useGrouping:/,/.test(x)})});requestAnimationFrame(f)}else{e.textContent=t;e.style.minWidth=""}})(a)}})},{threshold:.6}),Q=[],P=[];D.querySelectorAll(".main-wr *").forEach(function(e){if(e.children.length)return;var t=e.textContent.trim();if(!R.test(t)||e.hasAttribute("data-count")||e.closest(X)||parseFloat(getComputedStyle(e).fontSize)<28||e.getBoundingClientRect().top<vh||!e.offsetWidth)return;e.c2t=t;(/[~$%+KMBx]/.test(t)?Q:P).push(e)});P.forEach(function(e){e.className&&!/^(19|20)\d\d$/.test(e.c2t)&&Q.some(function(q){return q.className==e.className})?Q.push(e):e.c2t=0});Q.forEach(function(e){io.observe(e)})}D.readyState=="complete"?go():W.addEventListener("load",go)})();}]);

function pass(k){J.forEach(function(j){if(j[1]==k)try{j[2]()}catch(e){window.console&&console.warn("Site look: "+j[0],e)}})}
function later(){setTimeout(function(){pass(1)},0)}
function run(){if(window.c2ld)return;pass(0);window.jQuery?jQuery(later):later()}
document.readyState=="loading"?document.addEventListener("DOMContentLoaded",run):run()})();
}catch(e){console.error('site.js block 1xcx29q',e)}})();

/* [jd34sg] body 1000B */
;(function(){try{
document.addEventListener("DOMContentLoaded", function () {
    const highlightColor = "#57dc30";
    const defaultColor = "#2c4f3c";
    const dotsToHighlight = 3;
    document.querySelectorAll("#dotsWrapper").forEach(wrapper => {
        const dots = Array.from(wrapper.querySelectorAll("rect"));
        let previousDots = [];
        dots.forEach(dot => { dot.style.transition = "fill 0.2s ease"; });
        function highlightRandomDots() {
            previousDots.forEach(dot => dot.setAttribute("fill", defaultColor));
            let newDots = [];
            while (newDots.length < dotsToHighlight) {
                let randomDot = dots[Math.floor(Math.random() * dots.length)];
                if (!newDots.includes(randomDot)) { newDots.push(randomDot); }
            }
            newDots.forEach(dot => dot.setAttribute("fill", highlightColor));
            previousDots = newDots;
        }
        highlightRandomDots();
        setInterval(highlightRandomDots, 2000);
    });
});
}catch(e){console.error('site.js block jd34sg',e)}})();

/* [1b04o1v] body 933B */
;(function(){try{
(function(){
  function init(){
    document.querySelectorAll('.feature-tabs').forEach(function(el){
      var isDown=false,moved=false,startX,scrollLeft;
      el.addEventListener('dragstart',function(e){e.preventDefault()});
      el.addEventListener('mousedown',function(e){isDown=true;moved=false;startX=e.pageX-el.offsetLeft;scrollLeft=el.scrollLeft;el.classList.add('is-dragging')});
      ['mouseup','mouseleave'].forEach(function(ev){el.addEventListener(ev,function(){isDown=false;el.classList.remove('is-dragging')})});
      el.addEventListener('mousemove',function(e){if(!isDown)return;e.preventDefault();var w=e.pageX-el.offsetLeft-startX;if(Math.abs(w)>3)moved=true;el.scrollLeft=scrollLeft-w});
      el.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation()}},true);
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
}catch(e){console.error('site.js block 1b04o1v',e)}})();

/* [1eop5ea] body 268B */
;(function(){try{
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector(".navbar2-container.nav-2-background");
  if (!nav) return;
  window.addEventListener("scroll", () => {
    nav.classList.toggle("is-scrolled", window.scrollY > 20);
  });
});
}catch(e){console.error('site.js block 1eop5ea',e)}})();

/* [1tfsuzb] body 146B */
;(function(){try{
document.querySelectorAll('.flip-card').forEach(function(card){card.addEventListener('click',function(){card.classList.toggle('is-flipped')})});
}catch(e){console.error('site.js block 1tfsuzb',e)}})();

/* [d94moz] body 2339B */
;(function(){try{
(function(){
  var SEL='svg.pf-cover,.ph>svg,.glassph>svg,svg.pf-art';
  var D='M12 2.5l2.4 7.1 7.1 2.4-7.1 2.4-2.4 7.1-2.4-7.1L2.5 12l7.1-2.4z';
  var NS='http://www.w3.org/2000/svg';
  function star(x,y,R,fill,op){
    var k=R/9.5,p=document.createElementNS(NS,'path');
    p.setAttribute('d',D);p.setAttribute('class','pf-star');
    p.setAttribute('transform','translate('+(x-12*k).toFixed(2)+' '+(y-12*k).toFixed(2)+') scale('+k.toFixed(3)+')');
    p.setAttribute('fill',fill);p.setAttribute('stroke','none');
    if(op&&op!=='1')p.setAttribute('opacity',op);
    return p;
  }
  function dress(svg){
    if(svg.getAttribute('data-pf-star'))return;
    var dots=[].slice.call(svg.querySelectorAll('circle')).filter(function(c){
      if(c.closest('pattern,defs,clipPath,mask'))return false;
      var f=c.getAttribute('fill')||'',s=c.getAttribute('stroke')||'',r=+c.getAttribute('r');
      return s==='none'&&f&&f!=='none'&&f.indexOf('url(')<0&&r>=2.5&&r<=7;
    });
    var g=svg.querySelector('g[transform]')||svg.querySelector('g');
    if(!dots.length&&!g)return;
    svg.setAttribute('data-pf-star','1');
    if(dots.length){
      var m=Math.max.apply(null,dots.map(function(c){return +c.getAttribute('r');}));
      var big=dots.filter(function(c){return +c.getAttribute('r')===m;});
      (big.length>2?big.slice(0,1):big).forEach(function(d){
        d.parentNode.replaceChild(star(+d.getAttribute('cx'),+d.getAttribute('cy'),m*2,d.getAttribute('fill'),d.getAttribute('opacity')),d);
      });
      return;
    }
    var sc=((svg.querySelector('g[stroke]')||g).getAttribute('stroke')||'').replace('#',''),lt=sc.length===6&&(parseInt(sc.slice(0,2),16)+parseInt(sc.slice(2,4),16)+parseInt(sc.slice(4,6),16))>540;
    var fill=(lt||svg.closest('.glassph'))?'#FFFFFF':'#13251A',sw=+(g.getAttribute('stroke-width')||1),R=7*Math.max(1,sw);
    g.appendChild(star(0,0,R,fill));
  }
  function run(){document.querySelectorAll(SEL).forEach(dress);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  window.addEventListener('load',run);
  var q=0;new MutationObserver(function(m){if(q)return;for(var i=0;i<m.length;i++){if(m[i].addedNodes.length){q=1;requestAnimationFrame(function(){q=0;run();});return;}}}).observe(document.documentElement,{childList:true,subtree:true});
})();
}catch(e){console.error('site.js block d94moz',e)}})();
