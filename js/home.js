/* Patlytics home page scripts v1 - load with defer */

/* [home embed e2059667] */
;(function(){try{
!function(){var h=document.querySelector('.hp-hero'),s=document.querySelector('.hp-stage'),c=document.getElementById('hf-chip');if(h){['hf-gr','hf-vg'].forEach(function(k){var d=document.createElement('div');d.className='hf-lay '+k;d.setAttribute('aria-hidden','true');h.insertBefore(d,h.firstChild)})}if(s&&c){if(getComputedStyle(s).position==='static')s.style.position='relative';s.appendChild(c)}}();
!function(){var ag=document.querySelector('.hf-ag');if(!ag)return;var i=ag.querySelector('.hf-cl i');if(!i||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;var full=null,tm=[],on=false;function T(f,d){tm.push(setTimeout(f,d))}function reset(){tm.forEach(clearTimeout);tm=[];ag.classList.remove('s1','s2','s3','s4');if(full!==null)i.textContent=full}ag.classList.add('hf-anim');function play(){reset();full=i.textContent;i.textContent='';T(function(){ag.classList.add('s1')},350);T(function(){ag.classList.add('s2')},1250);T(function(){ag.classList.add('s3');var n=0,t=setInterval(function(){n+=1;i.textContent=full.slice(0,n);if(n>=full.length){clearInterval(t);T(function(){ag.classList.add('s4')},450)}},32);tm.push(t)},1900)}new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&e.intersectionRatio>=.45){if(!on){on=true;play()}}else if(!e.isIntersecting&&on){on=false;reset();tm.forEach(clearInterval)}})},{threshold:[0,.45]}).observe(ag);}();
}catch(err){console.error('home.js block e2059667',err)}})();

/* [home embed 3043675c] */
;(function(){try{
!function(){var s=document.querySelector('.hp-stage'),c=document.getElementById('hf-chip2');if(s&&c)s.appendChild(c)}();
}catch(err){console.error('home.js block 3043675c',err)}})();

/* [home embed 89353815] */
;(function(){try{
(function(){
  var B='https://cdn.prod.website-files.com/6799236636ce53b60c8d8ba8/';
  var R1=[['6af9216621cc6f4929ecccc3_logo-mofo.svg','Morrison Foerster',30],['6af92139a66569d3020e720a_logo-google.svg','Google',24],['6af9cd99aa174c0513232cf1_team-paul-hastings.svg','Paul Hastings',28],['6af921674ca5b69116423e1d_logo-baker-botts.png','Baker Botts',24],['6af921677991d4c19926a64a_logo-king-spalding.svg','King & Spalding',15],['6af9222134f03761c4e070c6_logo-goodwin.svg','Goodwin',24],['6af92221e9e88cb2a81afb09_logo-mckool-smith.svg','McKool Smith',17],['6af921e0dfc6d6e60693583c_logo-husch-blackwell.svg','Husch Blackwell',14]];
  var R2=[['6af927f5994d262a711c60d6_logo-shook-hardy.png','Shook, Hardy & Bacon',26],['6af9286a8404c0eff4c02867_logo-steptoe.svg','Steptoe',26],['6af9d5183ef5bfb6e054303f_logo-kasowitz-llp.svg','Kasowitz',17],['6af9216734f03761c4e012e5_logo-siemens-healthineers.svg','Siemens Healthineers',30],['6af9cd9afc062d08a7357d68_team-tencent.svg','Tencent',20],['6af921671f1d028f3cc86ed7_logo-halliburton.svg','Halliburton',14],['6af92221b4fe0aaa37d79bc2_logo-xencor.png','Xencor',24]];
  function set(list,hidden){return '<div class="hfm-set"'+(hidden?' aria-hidden="true"':'')+'>'+list.map(function(l){return '<img src="'+B+l[0]+'" alt="'+(hidden?'':l[1].replace(/&/g,'&amp;'))+'" style="height:'+l[2]+'px" decoding="async">'}).join('')+'</div>'}
  function row(list,cls){return '<div class="hfm-row'+(cls?' '+cls:'')+'">'+set(list,false)+set(list,true)+'</div>'}
  function go(){
    var box=document.querySelector('.hp-firms');if(!box||box.querySelector('.hfm'))return;
    var l=box.querySelector('.hp-firms-l');if(!l)return;
    l.classList.add('hfm-sr');
    box.insertAdjacentHTML('beforeend','<div class="hfm">'+row(R1,'')+row(R2,'r')+'</div>');
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
}catch(err){console.error('home.js block 89353815',err)}})();

/* [home embed 1dd59f55] */
;(function(){try{
(function(){var D=document,W=window,P='<path d="M12 0C12.75 7.4 16.6 11.25 24 12C16.6 12.75 12.75 16.6 12 24C11.25 16.6 7.4 12.75 0 12C7.4 11.25 11.25 7.4 12 0Z"/>';
if(!/^en/i.test(D.documentElement.lang||"en"))return;
function M(h){try{var c=getComputedStyle(h),f=parseFloat(c.fontSize),S=4,w=Math.ceil(f*1.2*S),H=Math.ceil(f*1.6*S),by=Math.round(f*1.25*S),ox=Math.round(f*.2*S),k=D.createElement("canvas"),x,a,y,i,r,t=-1,g=-1,s=-1,sx=0,sy=0,n=0;k.width=w;k.height=H;x=k.getContext("2d",{willReadFrequently:true});x.scale(S,S);x.font=c.fontStyle+" "+c.fontWeight+" "+f+"px "+c.fontFamily;x.fillText("i",ox/S,by/S);a=x.getImageData(0,0,w,H).data;
for(y=0;y<H;y++){r=0;for(i=0;i<w;i++)if(a[(y*w+i)*4+3]>110){r=1;if(g<0){sx+=i;sy+=y;n++}}if(r){if(t<0)t=y;else if(g>=0){s=y;break}}else if(t>=0&&g<0)g=y}
if(n<4||s<0)return null;return{f:f,cx:(sx/n-ox)/S,cy:(by-sy/n)/S,cut:(by-(g+s)/2)/S,stem:(by-s)/S}}catch(e){return null}}
function wrap(h){var w=D.createTreeWalker(h,4),L=[],n;while(n=w.nextNode())if(n.nodeValue.indexOf("i")>=0&&!n.parentElement.closest(".hs-i"))L.push(n);
L.forEach(function(n){var F=D.createDocumentFragment();n.nodeValue.split(/(i)/).forEach(function(p){if(p!=="i"){p&&F.appendChild(D.createTextNode(p));return}var e=D.createElement("span");e.className="hs-i";e.innerHTML='<span class="hs-g"><i class="hs-b"></i>i</span><svg class="hs-s" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+P+"</svg>";F.appendChild(e)});n.parentNode.replaceChild(F,n)})}
function place(){var h=D.querySelector("h1.hp-h1"),m,k;if(!h)return;m=M(h);if(!m)return;wrap(h);k=parseFloat(getComputedStyle(h).getPropertyValue("--hs"))||.24;
h.querySelectorAll(".hs-i").forEach(function(e){var b=e.querySelector(".hs-b").offsetTop,s=k*m.f,v=e.querySelector(".hs-s"),up=Math.max(m.cy,m.stem+.04*m.f+s/2),t=b-m.cut;e.firstChild.style.clipPath="polygon(-50% "+t+"px,150% "+t+"px,150% 300%,-50% 300%)";v.style.width=v.style.height=s+"px";v.style.top=b-up-s/2+"px";v.style.left=m.cx-s/2+"px"})}
function go(){var h=D.querySelector("h1.hp-h1");if(!h)return;var c=getComputedStyle(h);(D.fonts?D.fonts.load(c.fontWeight+" "+c.fontSize+" "+c.fontFamily,"i"):Promise.resolve()).then(place,place);setTimeout(place,1200)}
var T;W.addEventListener("resize",function(){clearTimeout(T);T=setTimeout(place,120)});D.readyState=="complete"?go():W.addEventListener("load",go)})();
}catch(err){console.error('home.js block 1dd59f55',err)}})();
