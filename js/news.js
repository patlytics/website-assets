/* Patlytics news post template scripts v1 - load with defer */

/* [news embed be5b1960] */
;(function(){try{
/* News locale link restore. Nov 15 2026. Some locale news bodies (NetDocuments partnership: demo link and two press emails) were saved with links as href="#". On /jp, /kr and /tw news posts with "#" links, fetch the English post once, line up the rich-text blocks, and copy each block's link targets in order (exact link-text match first). Internal links get the locale prefix; outside links open in a new tab; email links stay as is. Remove once the CMS bodies carry the real links. */
(function(){
var P=location.pathname.split('/'),L=P[1];if(['jp','kr','tw'].indexOf(L)<0||P[2]!=='news'||!P[3])return;
function main(d){var rs=[].slice.call(d.querySelectorAll('.w-richtext'));rs.sort(function(a,b){return b.querySelectorAll('a').length-a.querySelectorAll('a').length});return rs[0]}
function fix(href,a){if(/^(mailto|tel):/i.test(href)){a.setAttribute('href',href);return}var u;try{u=new URL(href,location.origin)}catch(e){return}var own=/(^|\.)patlytics\.ai$/.test(u.hostname)||u.hostname===location.hostname;if(own){var p=u.pathname;if(!/^\/(jp|kr|tw)(\/|$)/.test(p))p='/'+L+(p==='/'?'':p);a.setAttribute('href',p+u.search+u.hash)}else{a.setAttribute('href',u.href);a.setAttribute('target','_blank');a.setAttribute('rel','noopener')}}
function go(){var loc=main(document);if(!loc||!loc.querySelector('a[href="#"]'))return;fetch('/news/'+P[3],{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(h){var en=main(new DOMParser().parseFromString(h,'text/html'));if(!en)return;var eb=en.children,lb=loc.children,blocks=eb.length===lb.length;var pairs=blocks?[].map.call(lb,function(b,i){return [b,eb[i]]}):[[loc,en]];pairs.forEach(function(pr){var la=[].slice.call(pr[0].querySelectorAll('a')),ea=[].slice.call(pr[1].querySelectorAll('a'));if(!la.length||la.length!==ea.length)return;var used={},todo=[];la.forEach(function(a){if(a.getAttribute('href')!=='#')return;var t=a.textContent.trim(),k=-1;ea.forEach(function(e,m){if(k<0&&!used[m]&&e.textContent.trim()===t)k=m});if(k>=0){used[k]=1;fix(ea[k].getAttribute('href'),a)}else todo.push(a)});var rest=ea.filter(function(e,m){return !used[m]&&la[m].getAttribute('href')==='#'});todo.forEach(function(a,j){if(rest[j])fix(rest[j].getAttribute('href'),a)})})}).catch(function(){})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
}catch(err){console.error('news.js block be5b1960',err)}})();

/* [news embed d9a0fb2e] */
;(function(){try{
/* Product naming (Ken, Nov 15 2026): the product is "Agent", never "the Agent" or "Patlytics Agent", in every language. Older news bodies in the CMS still say "Patlytics Agent"; this rewrites the rendered text and image alt text after the locale scripts run. Remove it once those bodies are edited at the source. */
(function(){var R=[[/Patlytics(?:\s| )*(?:Agent|エージェント|에이전트)/g,'Agent']];function fx(s){R.forEach(function(r){s=s.replace(r[0],r[1])});return s}function W(root){var it=document.createTreeWalker(root,5),n;while(n=it.nextNode()){if(n.nodeType===3){var p=n.parentNode;if(p&&p.nodeName!=='SCRIPT'&&p.nodeName!=='STYLE'){var v=n.nodeValue,x=fx(v);if(x!==v)n.nodeValue=x}}else if(n.nodeName==='IMG'&&n.alt){var a=fx(n.alt);if(a!==n.alt)n.alt=a}}}function go(){setTimeout(function(){W(document.body)},0)}if(document.readyState==='complete')go();else window.addEventListener('load',go)})();
}catch(err){console.error('news.js block d9a0fb2e',err)}})();

/* [news embed 975faf5a] */
;(function(){try{
/* News post behaviour, Nov 16: path and date move into the hero; the body opens with one lead media; quotes are set apart; "About ..." boilerplates fold behind a tap; media contacts become a small block. Without this script the post reads as plain text, nothing is lost. */
(function(){var d=document;function run(){
  var meta=d.querySelector('[data-nw2="meta"]'),h1=d.querySelector('.main-wr h1');
  if(meta&&h1&&h1.parentNode){h1.parentNode.insertBefore(meta,h1);meta.classList.add('nw2-in-hero')}
  var rt=d.querySelector('.rich-text-blog');if(!rt||rt.getAttribute('data-nw2-done'))return;rt.setAttribute('data-nw2-done','1');
  var kids=Array.prototype.slice.call(rt.children);
  var txt=function(e){return e?(e.textContent||'').replace(/\s+/g,' ').trim():''};
  var isBlock=function(k){return /^(P|H[2-6])$/.test(k.tagName)};
  kids.forEach(function(k){if(k.tagName==='P'&&!txt(k)&&!k.querySelector('img,iframe,video'))k.classList.add('nw2-empty')});
  var live=kids.filter(function(k){return !k.classList.contains('nw2-empty')});
  if(live.slice(0,3).some(function(k){return k.querySelector&&k.querySelector('iframe,video')})){var c=d.querySelector('.card-image-wr');if(c)c.classList.add('nw2-hide')}
  var lead=live.filter(function(k){return k.tagName==='P'})[0];if(lead)lead.classList.add('nw2-lead');
  live.forEach(function(k){if(k.tagName==='P'&&/^[“"]/.test(txt(k)))k.classList.add('nw2-q')});
  var isAbout=function(k){var t=txt(k);if(!isBlock(k)||!/^About\s/.test(t)||t.length>80||/[.:]$/.test(t))return false;return k.tagName!=='P'||txt(k.querySelector('strong,b'))===t};
  var isMedia=function(k){return isBlock(k)&&/^(Media|Press) Contacts?:?$/i.test(txt(k))};
  for(var i=0;i<live.length;i++){var k=live[i];var about=isAbout(k),media=!about&&isMedia(k);if(!about&&!media)continue;
    var group=[],j=i+1;while(j<live.length&&!isAbout(live[j])&&!isMedia(live[j])&&!/^H[2-6]$/.test(live[j].tagName)){group.push(live[j]);j++}
    if(!group.length)continue;
    var box=d.createElement('div');rt.insertBefore(box,k);box.appendChild(k);
    if(media){box.className='nw2-media';k.classList.add('nw2-label');group.forEach(function(g){box.appendChild(g)})}
    else{box.className='nw2-fold';k.classList.add('nw2-head');
      var b=d.createElement('button');b.type='button';b.className='nw2-tog';b.setAttribute('aria-expanded','false');b.textContent=txt(k);k.textContent='';k.appendChild(b);
      var body=d.createElement('div');body.className='nw2-body';group.forEach(function(g){g.classList.remove('nw2-q');body.appendChild(g)});box.appendChild(body);
      (function(box,b){b.addEventListener('click',function(){var o=box.classList.toggle('is-open');b.setAttribute('aria-expanded',o?'true':'false')})})(box,b)}
    i=j-1}
}if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',run);else run()})();
}catch(err){console.error('news.js block 975faf5a',err)}})();
