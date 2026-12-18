/* Patlytics nav-scoped scripts v1 - load with defer */

/* [of7d3c] nav embed 23e07995 */
;(function(){try{
/* News and blog posts, shared: topic chips, related list (drop the current post, rank by shared topics, keep three), share links. */
(function(){var d=document;function run(){
  if(!d.querySelector('[data-post]'))return;
  var q=function(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))};
  var split=function(t){return (t||'').split(',').map(function(s){return s.trim()}).filter(Boolean)};
  var mine=[];
  q('[data-post="tags"]').forEach(function(el){
    if(el.querySelector('.post-chip'))return;
    var t=split(el.textContent);mine=t;if(!t.length){el.style.display='none';return}
    el.textContent='';t.forEach(function(s){var c=d.createElement('span');c.className='post-chip';c.textContent=s;el.appendChild(c)});
  });
  var here=location.pathname.replace(/\/$/,'');
  q('[data-post="rel"]').forEach(function(wrap){
    var list=wrap.querySelector('.w-dyn-items');if(!list||wrap.classList.contains('is-ranked'))return;
    var items=q('.w-dyn-item',list).map(function(it,i){
      var a=it.querySelector('[data-post="rel-row"]'),p='';
      try{p=new URL(a.getAttribute('href'),location.href).pathname.replace(/\/$/,'')}catch(e){}
      var tags=it.querySelector('[data-post="rel-tags"]'),sc=0;
      split(tags?tags.textContent:'').forEach(function(t){if(mine.indexOf(t)>-1)sc++});
      return {it:it,i:i,cur:p===here,sc:sc};
    });
    items.filter(function(x){return !x.cur}).sort(function(a,b){return b.sc-a.sc||a.i-b.i}).slice(0,3)
      .forEach(function(x){x.it.classList.add('is-rel');list.appendChild(x.it)});
    wrap.classList.add('is-ranked');
  });
  var can=d.querySelector('link[rel="canonical"]');
  var url=(can&&can.href)||(location.origin+location.pathname);
  var h1=d.querySelector('h1');var title=((h1&&h1.textContent)||d.title).replace(/\s+/g,' ').trim();
  var lang=(d.documentElement.lang||'en').toLowerCase();
  var word=lang.indexOf('ja')===0?'コピーしました':lang.indexOf('ko')===0?'복사됨':lang.indexOf('zh')===0?'已複製':'Copied';
  q('[data-post-share]').forEach(function(a){
    var k=a.getAttribute('data-post-share');
    if(k==='linkedin')a.href='https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(url);
    else if(k==='x')a.href='https://x.com/intent/post?url='+encodeURIComponent(url)+'&text='+encodeURIComponent(title);
    else if(k==='copy'&&!a.getAttribute('data-ready')){a.setAttribute('data-ready','1');a.addEventListener('click',function(e){
      e.preventDefault();if(!(navigator.clipboard&&navigator.clipboard.writeText))return;
      navigator.clipboard.writeText(url).then(function(){var o=a.textContent;a.textContent=word;setTimeout(function(){a.textContent=o},1800)},function(){});
    })}
  });
}if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',run);else run()})();
}catch(e){console.error('nav.js block of7d3c',e)}})();

/* [5hn1hk] nav embed 1e527bab */
;(function(){try{
(function(){var d=document;function run(){var prose=d.querySelector('[data-story="prose"]');if(!prose||prose.getAttribute('data-ready'))return;prose.setAttribute('data-ready','1');var q=function(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))};var mq=window.matchMedia('(max-width:991px)');var secs=q('[data-story="sec"]',prose);d.documentElement.classList.add('story-js');function set(s,o){s.classList.toggle('is-open',o);var h=s.querySelector('h2');if(h&&mq.matches)h.setAttribute('aria-expanded',o?'true':'false')}function roles(){secs.forEach(function(s){var h=s.querySelector('h2');if(!h)return;if(mq.matches){h.setAttribute('role','button');h.setAttribute('tabindex','0');h.setAttribute('aria-expanded',s.classList.contains('is-open')?'true':'false')}else{h.removeAttribute('role');h.removeAttribute('tabindex');h.removeAttribute('aria-expanded')}})}secs.forEach(function(s){var h=s.querySelector('h2');if(!h)return;set(s,s.id==='results');h.addEventListener('click',function(){if(mq.matches)set(s,!s.classList.contains('is-open'))});h.addEventListener('keydown',function(e){if(mq.matches&&(e.key==='Enter'||e.key===' ')){e.preventDefault();set(s,!s.classList.contains('is-open'))}})});roles();if(mq.addEventListener)mq.addEventListener('change',roles);function hash(){var id=location.hash.slice(1);if(!id)return;var s=d.getElementById(id);if(s&&secs.indexOf(s)>-1){set(s,true)}}hash();window.addEventListener('hashchange',hash);var links=q('[data-story="toc"] a');if(links.length&&'IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;links.forEach(function(a){a.classList.toggle('is-on',(a.getAttribute('href')||'').split('#')[1]===e.target.id)})})},{rootMargin:'-30% 0px -60% 0px'});secs.forEach(function(s){io.observe(s)})}var can=d.querySelector('link[rel="canonical"]');var url=(can&&can.href)||(location.origin+location.pathname);q('[data-story-share="linkedin"]').forEach(function(a){a.href='https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(url)});var loc=(location.pathname.match(/^\/(jp|kr|tw)(?=\/)/)||[''])[0];var here=location.pathname.replace(/\/$/,'');q('[data-story="mrow"]').forEach(function(a){var art=a.getAttribute('data-article');var it=a.closest('.w-dyn-item');if(art&&art.charAt(0)==='/'){a.setAttribute('href',loc+art);a.removeAttribute('target');if(loc+art===here&&it)it.classList.add('is-self')}else{a.setAttribute('target','_blank');a.setAttribute('rel','noopener')}});}if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',run);else run()})();
}catch(e){console.error('nav.js block 5hn1hk',e)}})();

/* [qqa5pb] nav embed 208fa10e */
;(function(){try{
(function(){var D=document;if(D.getElementById("c2sg"))return;D.body.insertAdjacentHTML("afterbegin",'<svg id="c2sg" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><linearGradient id="c2s0" x1="0" y1="0" x2="1" y2="1"><stop offset=".12" stop-color="#16A864"/><stop offset=".5" stop-color="#0E9A6E"/><stop offset=".9" stop-color="#1475B0"/></linearGradient><linearGradient id="c2s1" x1="0" y1="0" x2="1" y2="1"><stop offset=".12" stop-color="#B4F9CF"/><stop offset=".5" stop-color="#2FCB8B"/><stop offset=".9" stop-color="#1690C0"/></linearGradient></svg>');
function dots(){D.querySelectorAll(".py-dot:not(.c2sd)").forEach(function(e){e.classList.add("c2sd");e.innerHTML='<svg class="c2st" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.5l2.4 7.1 7.1 2.4-7.1 2.4-2.4 7.1-2.4-7.1L2.5 12l7.1-2.4z"/></svg>'})}
D.readyState=="loading"?D.addEventListener("DOMContentLoaded",dots):dots();window.addEventListener("load",dots)})();
}catch(e){console.error('nav.js block qqa5pb',e)}})();

/* [1712lh7] nav embed 273eb7d9 */
;(function(){try{
/* Tags every white Book a Demo pill outside the nav (any language: the link goes to /demo) and hides the arrow, icon or circle its page drew, so the shared arrow above is the only one. A pill whose right padding was cut short for an arrow circle gets even padding. */
(function(){var AR=/^[←-⇿➔➜⟶›>\s︎️]*$/,TR=/\s*[←-⇿➔➜⟶›][︎️]?\s*$/;function white(c){var m=(c||'').match(/rgba?\(([^)]+)\)/);if(!m)return false;var v=m[1].split(/[\s,\/]+/).map(parseFloat);return v[0]>=238&&v[1]>=238&&v[2]>=232&&(v.length<4||isNaN(v[3])||v[3]>.85)}function tag(a){if(a.hasAttribute('data-pf-cta')||a.closest('[class*="navbar"],.w-nav,nav,[data-pf-nocta]'))return;var p;try{p=new URL(a.getAttribute('href'),location.href).pathname}catch(e){return}if(!/\/demo\/?$/.test(p))return;var cs=getComputedStyle(a);if(!white(cs.backgroundColor)||parseFloat(cs.borderTopLeftRadius)<14)return;[].forEach.call(a.querySelectorAll('*'),function(c){if(c.closest('[data-pf-arw]'))return;var t=c.tagName.toLowerCase();if(t==='svg'||t==='img'||(c.textContent!==''&&AR.test(c.textContent))||(c.textContent.trim()===''&&c.querySelector('svg,img')))c.setAttribute('data-pf-arw','')});[].forEach.call(a.childNodes,function(n){if(n.nodeType===3)n.nodeValue=n.nodeValue.replace(TR,'')});var pl=parseFloat(cs.paddingLeft),pr=parseFloat(cs.paddingRight);if(pr<pl-2)a.style.setProperty('padding-right',cs.paddingLeft,'important');a.setAttribute('data-pf-cta','')}function run(){[].forEach.call(document.querySelectorAll('a[href*="demo"]'),tag)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();window.addEventListener('load',run)})();
}catch(e){console.error('nav.js block 1712lh7',e)}})();

/* [1x5fa0y] nav embed 273eb7d9 */
;(function(){try{
/* Finds every arrow a page wrote (a lone arrow character, or an arrow in a ::before or ::after) outside product windows, and marks it so the drawn arrow above replaces it. */
(function(){var D=document,X='[role="img"],script,style,.navbar2_dropdown-arrow,[data-pf-arw],.c2eb';function kind(s){return /↗|⬈/.test(s)?'ne':/[→⟶➔➜]/.test(s)?'e':/←/.test(s)?'w':''}function arw(){[].forEach.call(D.querySelectorAll('body *'),function(e){if(e.closest(X))return;if(!e.children.length&&!e.classList.contains('pf-arr')){var t=(e.textContent||'').replace(/[\s︎️]/g,'');if(t.length===1){var k=kind(t);if(k){e.classList.add('pf-arr');if(k!=='ne')e.classList.add('pf-arr-'+k)}}}['::before','::after'].forEach(function(p,i){var a=i?'data-pf-a':'data-pf-b';if(e.hasAttribute(a))return;var c=getComputedStyle(e,p).content;if(!c||c==='none'||c==='normal'||c.length>8)return;var k=kind(c);if(!k)return;e.setAttribute(a,k);if(/^["']\s/.test(c))e.setAttribute(a+'s','');if(/\s["']$/.test(c))e.setAttribute(a+'e','')})})}if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',arw);else arw();addEventListener('load',function(){arw();setTimeout(arw,1500)})})();
}catch(e){console.error('nav.js block 1x5fa0y',e)}})();

/* [qu881l] nav embed 273eb7d9 */
;(function(){try{
/* Smooth folds (Irene, Ken, Nov 16 2026): every fold-out on the site (Solutions cards, customer story sections, Careers reasons, values and benefits, news boilerplates, event speakers and topics) used to snap open and shut. Now the fold grows or shrinks to its new height in about 0.3s and the revealed text fades in. Each page's own script still decides what opens; this only animates the change. Reduced motion keeps the instant switch. */
(function(){var SEL='.c2fo,.cr2-acc,[data-story="sec"],.nw2-fold,.ev2-fold,.ev2-fold-sm,.ev2-pt',RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)'),pend=new Map();if(!window.Element||!Element.prototype.animate)return;function rec(e){if(RM&&RM.matches)return;var f=e.target.closest&&e.target.closest(SEL);if(!f)return;pend.set(f,{h:f.getBoundingClientRect().height,t:e.target})}document.addEventListener('click',rec,true);document.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' ')rec(e)},true);function run(){new MutationObserver(function(ms){ms.forEach(function(m){var f=m.target,p=pend.get(f);if(!p)return;pend.delete(f);var h1=f.getBoundingClientRect().height,d=h1-p.h;if(Math.abs(d)<2)return;f.getAnimations().forEach(function(a){if(a.id==='pf-fold')a.cancel()});var ov=f.style.overflow;f.style.overflow='clip';var a=f.animate([{height:p.h+'px'},{height:h1+'px'}],{duration:Math.round(Math.min(420,Math.max(240,Math.abs(d)*.7))),easing:'cubic-bezier(.2,.7,.2,1)'});a.id='pf-fold';a.onfinish=a.oncancel=function(){f.style.overflow=ov};if(d>0)[].forEach.call(f.children,function(c){if(c.contains(p.t)||!c.getClientRects().length)return;c.animate([{opacity:0,transform:'translateY(-4px)'},{opacity:1,transform:'none'}],{duration:300,delay:60,easing:'ease-out',fill:'backwards'})})})}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class']})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run()})();
}catch(e){console.error('nav.js block qu881l',e)}})();

/* [13hpivp] nav embed aff28a49 */
;(function(){try{
/* In-page anchors (Ken, Nov 16 2026): a link to #section lands with that section's heading just under the header (32px clear), not hidden behind the header or below the section's top padding. Works for table-of-contents links (customer stories, blog contents) and for pages opened with a #hash. The skip link (#main) and bare # links are left alone. After the scroll settles, one correction absorbs the header shrinking and late-loading images.
   Controls are left alone too (Ken, Nov 16: tapping a leader face on Careers did nothing): links that act as tabs or switchers (role=tab, Webflow tab links, anything inside a tab list, links with data-leader or data-no-anchor) keep their own click handlers. */
(function(){var GAP=32,RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,tok=0,CTRL='[role=tab],[role=tablist] a,.w-tab-link,.w-tab-menu a,[data-leader],[data-no-anchor],.cr-lx-tab';function hdr(){var n=document.querySelector('.navigation-v2-wrapper,.navbar-wrapper,header');if(!n)return 0;var b=n.getBoundingClientRect().bottom;return b>0?b:0}function head(t){if(/^H[1-6]$/.test(t.tagName))return t;var h=t.querySelector('h1,h2,h3,h4');if(h&&h.getBoundingClientRect().top-t.getBoundingClientRect().top<240)return h;return t}function go(id,smooth){var t=document.getElementById(id);if(!t)return false;var h=head(t),my=++tok;smooth=smooth&&!RM;window.scrollTo({top:Math.max(0,h.getBoundingClientRect().top+scrollY-hdr()-GAP),behavior:smooth?'smooth':'auto'});var last=-1,still=0,n=0;(function wait(){if(my!==tok)return;var y=scrollY;still=Math.abs(y-last)<1?still+1:0;last=y;if(still<6&&n++<240){requestAnimationFrame(wait);return}var d=h.getBoundingClientRect().top-(hdr()+GAP);if(Math.abs(d)>2)window.scrollBy({top:d,behavior:'auto'})})();return true}addEventListener('click',function(e){if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;var a=e.target.closest&&e.target.closest('a[href*="#"]');if(!a||a.closest(CTRL))return;var u=new URL(a.href,location.href);if(u.pathname!==location.pathname||u.origin!==location.origin)return;var id=decodeURIComponent(u.hash.slice(1));if(!id||id==='main'||!document.getElementById(id))return;e.preventDefault();e.stopImmediatePropagation();if(history.pushState)history.pushState(null,'','#'+id);go(id,true)},true);addEventListener('wheel',function(){tok++},{passive:true});addEventListener('touchstart',function(){tok++},{passive:true});function onLoad(){var id=decodeURIComponent(location.hash.slice(1));if(!id||id==='main')return;setTimeout(function(){go(id,false)},150)}if(document.readyState==='complete')onLoad();else addEventListener('load',onLoad)})();
}catch(e){console.error('nav.js block 13hpivp',e)}})();

/* [17bhrl7] nav embed ec6cdd74 */
;(function(){try{
(function(){function isBr(n){return n&&n.nodeType===1&&n.tagName==='BR'}function blank(n){return n&&n.nodeType===3&&!n.nodeValue.trim()}function trim(el){while(isBr(el.firstChild)||blank(el.firstChild))el.removeChild(el.firstChild);while(isBr(el.lastChild)||blank(el.lastChild))el.removeChild(el.lastChild);var f=el.firstElementChild;if(f&&el.firstChild===f&&/^(SPAN|STRONG|EM|B|I)$/.test(f.tagName))trim(f)}function split(p){var kids=[].slice.call(p.childNodes),groups=[[]],i=0;while(i<kids.length){var n=kids[i];if(isBr(n)){var j=i+1,brs=1;while(j<kids.length&&(isBr(kids[j])||blank(kids[j]))){if(isBr(kids[j]))brs++;j++}if(brs>=2){groups.push([]);i=j;continue}}groups[groups.length-1].push(n);i++}groups=groups.filter(function(g){return g.some(function(n){return !(blank(n)||isBr(n))})});if(groups.length<2){trim(p);return}var after=p;groups.forEach(function(g,k){var el=k===0?p:p.cloneNode(false);if(k>0){el.removeAttribute('id');after.parentNode.insertBefore(el,after.nextSibling);after=el}else{while(p.firstChild)p.removeChild(p.firstChild)}g.forEach(function(n){el.appendChild(n)});trim(el);el.setAttribute('data-pf-split','');if(k===0)el.setAttribute('data-pf-split-first','');if(k===groups.length-1)el.setAttribute('data-pf-split-last','')})}function go(){[].forEach.call(document.querySelectorAll('p'),function(p){if(p.hasAttribute('data-pf-split')||p.closest('nav,footer,form,.w-embed,.navigation-v2-wrapper'))return;if(/<br[^>]*>\s*<br/i.test(p.innerHTML))split(p);else if(p.querySelector('br'))trim(p)})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
}catch(e){console.error('nav.js block 17bhrl7',e)}})();

/* [42ih3m] nav embed fccb1193 */
;(function(){try{
(function(){
  function run(){
    document.querySelectorAll('.event-status-wrap[data-recording-url]').forEach(function(w){
      var url=(w.getAttribute('data-recording-url')||'').trim();if(!url)return;
      var m=location.pathname.match(/^\/(jp|kr|tw)(\/|$)/);
      if(m&&url.charAt(0)==='/'&&!/^\/(jp|kr|tw)(\/|$)/.test(url))url='/'+m[1]+url;
      w.querySelectorAll('[data-ev-rec="link"]').forEach(function(a){
        a.setAttribute('href',url);
        if(!a.querySelector('.ev-ar')){var s=document.createElement('span');s.className='ev-ar';s.setAttribute('aria-hidden','true');s.textContent='↗︎';a.appendChild(s);}
      });
      w.setAttribute('data-ev-has-rec','');
    });
  }
  if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run);
})();
}catch(e){console.error('nav.js block 42ih3m',e)}})();
