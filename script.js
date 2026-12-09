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

/* ===== showcase effects ===== */
(function(){
  var d=document, reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine=window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* intro */
  var intro=d.getElementById('intro');
  if(intro && !d.documentElement.classList.contains('no-intro')){
    try{sessionStorage.setItem('rrIntro',1)}catch(e){}
    d.body.style.overflow='hidden';
    setTimeout(function(){intro.classList.add('reveal')},1300);
    setTimeout(function(){intro.classList.add('done');d.body.style.overflow=''},2150);
    setTimeout(function(){intro.remove()},2900);
  } else if(intro){intro.remove()}

  /* scroll progress + hero depth parallax */
  var bar=d.getElementById('scrollbar'), hm=d.querySelector('.hero-media'), hi=d.querySelector('.hero-inner'), hero=d.querySelector('.hero');
  var tick=false;
  function fx(){
    var y=window.scrollY, max=d.documentElement.scrollHeight-window.innerHeight;
    if(bar)bar.style.transform='scaleX('+(max>0?Math.min(1,y/max):0)+')';
    if(!reduce && hero && y<hero.offsetHeight*1.1){
      if(hm)hm.style.transform='translate3d(0,'+(y*0.28)+'px,0)';
      if(hi){hi.style.transform='translate3d(0,'+(y*-0.08)+'px,0)';hi.style.opacity=String(Math.max(0,1-y/(hero.offsetHeight*0.75)))}
    }
    tick=false;
  }
  window.addEventListener('scroll',function(){if(!tick){requestAnimationFrame(fx);tick=true}},{passive:true});
  fx();

  /* text reveal on scroll (story quote) */
  var q=d.querySelector('.story .quote');
  if(q && !reduce){
    var walk=function(node,inEm){
      Array.prototype.slice.call(node.childNodes).forEach(function(n){
        if(n.nodeType===3){
          var frag=d.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function(p){
            if(!p)return;
            if(/^\s+$/.test(p)){frag.appendChild(d.createTextNode(p));return}
            var s=d.createElement('span');s.className='w';
            if(inEm){var e=d.createElement('em');e.textContent=p;s.appendChild(e)}else{s.textContent=p}
            frag.appendChild(s);
          });
          node.replaceChild(frag,n);
        } else if(n.nodeType===1){walk(n,inEm||n.tagName==='EM')}
      });
    };
    walk(q,false); q.classList.add('tr');
    var words=q.querySelectorAll('.w');
    var wt=false;
    function paint(){
      var r=q.getBoundingClientRect(), vh=window.innerHeight;
      var p=(vh*0.92-r.top)/(vh*0.42); p=Math.max(0,Math.min(1,p));
      var n=p*words.length;
      words.forEach(function(w,i){
        var k=Math.max(0,Math.min(1,n-i));
        w.style.color=k>=1?'':'rgba(43,30,20,'+(0.32+0.68*k).toFixed(2)+')';
        var em=w.firstElementChild;
        if(em){em.style.backgroundImage=k>=1?'':'linear-gradient(transparent 62%,rgba(244,179,33,'+(0.45*k).toFixed(2)+') 62%)'}
      });
      wt=false;
    }
    window.addEventListener('scroll',function(){if(!wt){requestAnimationFrame(paint);wt=true}},{passive:true});
    paint();
  }

  /* count-up quick facts */
  var cus=d.querySelectorAll('.cu');
  if(cus.length && 'IntersectionObserver' in window && !reduce){
    var cio=new IntersectionObserver(function(es){es.forEach(function(e){
      if(!e.isIntersecting)return; cio.unobserve(e.target);
      var el=e.target,to=+el.dataset.to,st=null,dur=1100;
      function step(t){if(!st)st=t;var k=Math.min(1,(t-st)/dur);k=1-Math.pow(1-k,3);el.textContent=Math.round(to*k);if(k<1)requestAnimationFrame(step)}
      el.textContent='0';requestAnimationFrame(step);
    })},{threshold:.6});
    cus.forEach(function(c){cio.observe(c)});
  }

  /* magnetic buttons (desktop pointer) */
  if(fine && !reduce){
    d.querySelectorAll('.btn').forEach(function(b){
      b.classList.add('mag');
      b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();var x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;b.style.transform='translate('+(x*0.18)+'px,'+(y*0.28)+'px)'});
      b.addEventListener('pointerleave',function(){b.style.transform=''});
    });
    /* gallery tilt */
    d.querySelectorAll('.g-item').forEach(function(g){
      g.classList.add('tilt');
      g.addEventListener('pointermove',function(e){var r=g.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;g.style.transform='perspective(900px) rotateX('+(-y*6)+'deg) rotateY('+(x*6)+'deg) translateY(-4px)'});
      g.addEventListener('pointerleave',function(){g.style.transform=''});
    });
  }

  /* hoofprint burst on the Pony Party button */
  var hoofSvg='<svg viewBox="0 0 64 64"><path fill="#F4B321" fill-rule="evenodd" d="M32 4C17 4 7 16 7 32c0 10 3.5 19 8 26h11c-3.5-7-6-15-6-24 0-9.5 5-16.5 12-16.5S44 24.5 44 34c0 9-2.5 17-6 24h11c4.5-7 8-16 8-26C57 16 47 4 32 4z"/><g fill="#8A4B22"><circle cx="13.5" cy="25" r="2"/><circle cx="12.5" cy="36" r="2"/><circle cx="16" cy="47" r="2"/><circle cx="50.5" cy="25" r="2"/><circle cx="51.5" cy="36" r="2"/><circle cx="48" cy="47" r="2"/></g></svg>';
  function burst(x,y){
    if(reduce)return;
    var n=14;
    for(var i=0;i<n;i++){
      var h=d.createElement('span');h.className='hoof';h.innerHTML=hoofSvg;
      var a=(Math.PI*2*i)/n+(Math.random()-.5)*.4, dist=70+Math.random()*110;
      h.style.left=x+'px';h.style.top=y+'px';
      h.style.setProperty('--dx',(Math.cos(a)*dist)+'px');
      h.style.setProperty('--dy',(Math.sin(a)*dist-30)+'px');
      h.style.setProperty('--r',(Math.random()*360)+'deg');
      h.style.setProperty('--rr',((Math.random()-.5)*240)+'deg');
      h.style.setProperty('--sc',(.6+Math.random()*.7).toFixed(2));
      h.style.setProperty('--t',(.9+Math.random()*.5).toFixed(2)+'s');
      if(i%3===0)h.querySelector('path').setAttribute('fill','#FFD65A');else if(i%3===1)h.querySelector('path').setAttribute('fill','#E8912A');
      d.body.appendChild(h);
      (function(el){setTimeout(function(){el.remove()},1600)})(h);
    }
  }
  d.querySelectorAll('#parties .btn-sun').forEach(function(b){
    b.addEventListener('pointerdown',function(e){burst(e.clientX,e.clientY)});
    b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){var r=b.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2)}});
  });

  /* lightbox */
  var items=Array.prototype.slice.call(d.querySelectorAll('.g-item')), lb=d.getElementById('lb');
  if(items.length && lb){
    var img=lb.querySelector('img'), cap=lb.querySelector('.lb-cap'), cnt=lb.querySelector('.lb-count'), idx=0, last=null;
    function show(i){
      idx=(i+items.length)%items.length;
      var it=items[idx];
      img.src=it.dataset.full; img.alt=it.querySelector('img').alt;
      cap.textContent=it.dataset.cap; cnt.textContent=(idx+1)+' / '+items.length;
    }
    function open(i){last=d.activeElement;show(i);lb.hidden=false;requestAnimationFrame(function(){lb.classList.add('open')});d.body.style.overflow='hidden';lb.querySelector('.lb-x').focus()}
    function close(){lb.classList.remove('open');d.body.style.overflow='';setTimeout(function(){lb.hidden=true},300);if(last)last.focus()}
    items.forEach(function(it,i){it.addEventListener('click',function(){open(i)})});
    lb.querySelector('.lb-x').addEventListener('click',close);
    lb.querySelector('.lb-prev').addEventListener('click',function(){show(idx-1)});
    lb.querySelector('.lb-next').addEventListener('click',function(){show(idx+1)});
    lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-fig'))close()});
    d.addEventListener('keydown',function(e){
      if(lb.hidden)return;
      if(e.key==='Escape')close();
      if(e.key==='ArrowRight')show(idx+1);
      if(e.key==='ArrowLeft')show(idx-1);
    });
    var sx=null;
    lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
    lb.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)show(idx+(dx<0?1:-1));sx=null},{passive:true});
  }
})();
