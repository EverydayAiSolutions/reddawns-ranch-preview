(function(){
  var d=document,hdr=d.getElementById('hdr'),mbar=d.getElementById('mbar'),pv=d.getElementById('preview');
  try{if(sessionStorage.getItem('pvHide')){pv.hidden=true}}catch(e){}
  d.getElementById('previewClose').addEventListener('click',function(){pv.hidden=true;try{sessionStorage.setItem('pvHide',1)}catch(e){}});
  var nav=d.getElementById('nav'),mb=d.getElementById('menuBtn');
  function closeNav(){nav.classList.remove('open');mb.setAttribute('aria-expanded','false');d.body.style.overflow=''}
  mb.addEventListener('click',function(){nav.classList.add('open');mb.setAttribute('aria-expanded','true');d.body.style.overflow='hidden'});
  d.getElementById('navClose').addEventListener('click',closeNav);
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeNav)});
  d.addEventListener('keydown',function(e){if(e.key==='Escape')closeNav()});
  var par=d.querySelector('[data-parallax]'),tl=d.getElementById('timeline'),prog=tl&&tl.querySelector('.prog'),items=tl?tl.querySelectorAll('li'):[];
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches,ticking=false;
  function onScroll(){
    var y=window.scrollY,vh=window.innerHeight;
    hdr.classList.toggle('solid',y>vh*0.7);
    if(mbar)mbar.classList.toggle('show',y>vh*0.6);
    if(par&&!reduce){var r=par.parentNode.getBoundingClientRect();if(r.bottom>0&&r.top<vh){par.style.transform='translate3d(0,'+((r.top+r.height/2-vh/2)*-0.12)+'px,0)'}}
    if(tl){var tr=tl.getBoundingClientRect(),mid=vh*0.62,h=Math.max(0,Math.min(tr.height-16,mid-tr.top));prog.style.height=h+'px';
      items.forEach(function(li){li.classList.toggle('on',li.getBoundingClientRect().top+28<mid)})}
    ticking=false;
  }
  window.addEventListener('scroll',function(){if(!ticking){requestAnimationFrame(onScroll);ticking=true}},{passive:true});
  onScroll();
  var els=d.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
    els.forEach(function(el){io.observe(el)});
  }else{els.forEach(function(el){el.classList.add('in')})}
})();
