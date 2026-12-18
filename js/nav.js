/* Patlytics nav-scoped scripts v1 - load with defer. Scripts that run immediately at the nav stay inline in Webflow. */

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

/* [qu881l] nav embed 273eb7d9 */
;(function(){try{
/* Smooth folds (Irene, Ken, Nov 16 2026): every fold-out on the site (Solutions cards, customer story sections, Careers reasons, values and benefits, news boilerplates, event speakers and topics) used to snap open and shut. Now the fold grows or shrinks to its new height in about 0.3s and the revealed text fades in. Each page's own script still decides what opens; this only animates the change. Reduced motion keeps the instant switch. */
(function(){var SEL='.c2fo,.cr2-acc,[data-story="sec"],.nw2-fold,.ev2-fold,.ev2-fold-sm,.ev2-pt',RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)'),pend=new Map();if(!window.Element||!Element.prototype.animate)return;function rec(e){if(RM&&RM.matches)return;var f=e.target.closest&&e.target.closest(SEL);if(!f)return;pend.set(f,{h:f.getBoundingClientRect().height,t:e.target})}document.addEventListener('click',rec,true);document.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' ')rec(e)},true);function run(){new MutationObserver(function(ms){ms.forEach(function(m){var f=m.target,p=pend.get(f);if(!p)return;pend.delete(f);var h1=f.getBoundingClientRect().height,d=h1-p.h;if(Math.abs(d)<2)return;f.getAnimations().forEach(function(a){if(a.id==='pf-fold')a.cancel()});var ov=f.style.overflow;f.style.overflow='clip';var a=f.animate([{height:p.h+'px'},{height:h1+'px'}],{duration:Math.round(Math.min(420,Math.max(240,Math.abs(d)*.7))),easing:'cubic-bezier(.2,.7,.2,1)'});a.id='pf-fold';a.onfinish=a.oncancel=function(){f.style.overflow=ov};if(d>0)[].forEach.call(f.children,function(c){if(c.contains(p.t)||!c.getClientRects().length)return;c.animate([{opacity:0,transform:'translateY(-4px)'},{opacity:1,transform:'none'}],{duration:300,delay:60,easing:'ease-out',fill:'backwards'})})})}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class']})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run()})();
}catch(e){console.error('nav.js block qu881l',e)}})();
