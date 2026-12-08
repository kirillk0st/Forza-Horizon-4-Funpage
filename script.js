(function(){
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var header=$('header'),burger=$('.burger'),nav=$('#menu');

  /* шапка и меню */
  function onScroll(){header.classList.toggle('solid',window.scrollY>30)}
  onScroll();window.addEventListener('scroll',onScroll,{passive:true});
  burger.addEventListener('click',function(){
    var o=nav.classList.toggle('open');
    burger.setAttribute('aria-expanded',o);
  });
  $$('nav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');burger.setAttribute('aria-expanded','false')})});

  /* подсветка пункта меню */
  var links=$$('nav a'),secs=links.map(function(a){
    var href=a.getAttribute('href');
    return href&&href.indexOf('#')===0?$(href):null;
  });
  if('IntersectionObserver' in window){
    var so=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting){links.forEach(function(l){l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id)})}
      });
    },{rootMargin:'-45% 0px -50% 0px'});
    secs.forEach(function(s){s&&so.observe(s)});
  }

  /* появление блоков */
  var rv=$$('.rv');
  if('IntersectionObserver' in window){
    var ro=new IntersectionObserver(function(es,o){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}});
    },{threshold:.15});
    rv.forEach(function(el){ro.observe(el)});
  }else{rv.forEach(function(el){el.classList.add('in')})}

  /* счётчики */
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function count(el){
    var n=+el.dataset.n,s=el.dataset.s||'',t0=null,dur=1600;
    if(reduce){el.textContent=n+s;return}
    function step(t){
      if(!t0)t0=t;var p=Math.min((t-t0)/dur,1),v=Math.round(n*(1-Math.pow(1-p,3)));
      el.textContent=v+(p===1?s:'');
      if(p<1)requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if('IntersectionObserver' in window){
    var co=new IntersectionObserver(function(es,o){
      es.forEach(function(e){if(e.isIntersecting){count(e.target);o.unobserve(e.target)}});
    },{threshold:.6});
    $$('[data-n]').forEach(function(el){co.observe(el)});
  }else{$$('[data-n]').forEach(count)}

  /* сезоны */
  var seasons=[
    {n:'Весна',a:'#b6ff2e',t:'Дороги после дождя блестят, а вокруг распускается зелень. Лужи и грязь делают повороты коварнее — выбирай резину с умом.'},
    {n:'Лето',a:'#ffb02e',t:'Сухой асфальт, яркое солнце и максимум сцепления. Лучшее время для скоростных заездов и долгих поездок по побережью.'},
    {n:'Осень',a:'#ff6a2b',t:'Листва покрывает дороги, а туман прячет повороты. Трассы скользкие, а пейзажи завораживают.'},
    {n:'Зима',a:'#00f0ff',t:'Снег и лёд меняют всё: замёрзшие озёра становятся трассами, а дрифт превращается в искусство.'}
  ];
  var root=document.documentElement,txt=$('#stxt'),tabs=$$('.tab');
  function setSeason(i){
    if(!txt||!tabs.length)return;
    var s=seasons[i];
    root.style.setProperty('--accent',s.a);
    tabs.forEach(function(b,k){b.setAttribute('aria-selected',k===i)});
    txt.style.animation='none';void txt.offsetWidth;txt.style.animation='';
    txt.innerHTML='<h3></h3><p></p>';
    $('h3',txt).textContent=s.n;$('p',txt).textContent=s.t;
  }
  tabs.forEach(function(b,k){
    b.addEventListener('click',function(){setSeason(k)});
    b.addEventListener('keydown',function(e){
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        var j=(k+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length;
        tabs[j].focus();setSeason(j);
      }
    });
  });
  setSeason(0);

  /* галерея */
  var lightbox=$('#lightbox'),lightImg=lightbox?$('img',lightbox):null,lightClose=lightbox?$('button',lightbox):null;
  function closeLightbox(){
    if(lightbox)lightbox.classList.remove('open');
    document.body.style.overflow='';
  }
  $$('.photo').forEach(function(photo){
    function openPhoto(){
      var img=$('img',photo);
      lightImg.src=img.dataset.full||img.src;
      lightImg.alt=img.alt;
      lightbox.classList.add('open');
      document.body.style.overflow='hidden';
      lightClose.focus();
    }
    photo.addEventListener('click',openPhoto);
    photo.addEventListener('keydown',function(e){
      if(e.key==='Enter'||e.key===' ') {e.preventDefault();openPhoto()}
    });
  });
  if(lightClose)lightClose.addEventListener('click',closeLightbox);
  if(lightbox)lightbox.addEventListener('click',function(e){if(e.target===lightbox)closeLightbox()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&lightbox&&lightbox.classList.contains('open'))closeLightbox()});

  /* неоновый свет следует за курсором в герое */
})();
