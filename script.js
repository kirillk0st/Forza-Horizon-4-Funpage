(function(){
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var header=$('header'),burger=$('.burger'),nav=$('#menu');

  /* ÑˆÐ°Ð¿ÐºÐ° Ð¸ Ð¼ÐµÐ½ÑŽ */
  function onScroll(){header.classList.toggle('solid',window.scrollY>30)}
  onScroll();window.addEventListener('scroll',onScroll,{passive:true});
  burger.addEventListener('click',function(){
    var o=nav.classList.toggle('open');
    burger.setAttribute('aria-expanded',o);
  });
  $$('nav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');burger.setAttribute('aria-expanded','false')})});

  /* Ð¿Ð¾Ð´ÑÐ²ÐµÑ‚ÐºÐ° Ð¿ÑƒÐ½ÐºÑ‚Ð° Ð¼ÐµÐ½ÑŽ */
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

  /* Ð¿Ð¾ÑÐ²Ð»ÐµÐ½Ð¸Ðµ Ð±Ð»Ð¾ÐºÐ¾Ð² */
  var rv=$$('.rv');
  if('IntersectionObserver' in window){
    var ro=new IntersectionObserver(function(es,o){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}});
    },{threshold:.15});
    rv.forEach(function(el){ro.observe(el)});
  }else{rv.forEach(function(el){el.classList.add('in')})}

  /* ÑÑ‡Ñ‘Ñ‚Ñ‡Ð¸ÐºÐ¸ */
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

  /* ÑÐµÐ·Ð¾Ð½Ñ‹ */
  var seasons=[
    {n:'Ð’ÐµÑÐ½Ð°',a:'#b6ff2e',t:'Ð”Ð¾Ñ€Ð¾Ð³Ð¸ Ð¿Ð¾ÑÐ»Ðµ Ð´Ð¾Ð¶Ð´Ñ Ð±Ð»ÐµÑÑ‚ÑÑ‚, Ð° Ð²Ð¾ÐºÑ€ÑƒÐ³ Ñ€Ð°ÑÐ¿ÑƒÑÐºÐ°ÐµÑ‚ÑÑ Ð·ÐµÐ»ÐµÐ½ÑŒ. Ð›ÑƒÐ¶Ð¸ Ð¸ Ð³Ñ€ÑÐ·ÑŒ Ð´ÐµÐ»Ð°ÑŽÑ‚ Ð¿Ð¾Ð²Ð¾Ñ€Ð¾Ñ‚Ñ‹ ÐºÐ¾Ð²Ð°Ñ€Ð½ÐµÐµ â€” Ð²Ñ‹Ð±Ð¸Ñ€Ð°Ð¹ Ñ€ÐµÐ·Ð¸Ð½Ñƒ Ñ ÑƒÐ¼Ð¾Ð¼.'},
    {n:'Ð›ÐµÑ‚Ð¾',a:'#ffb02e',t:'Ð¡ÑƒÑ…Ð¾Ð¹ Ð°ÑÑ„Ð°Ð»ÑŒÑ‚, ÑÑ€ÐºÐ¾Ðµ ÑÐ¾Ð»Ð½Ñ†Ðµ Ð¸ Ð¼Ð°ÐºÑÐ¸Ð¼ÑƒÐ¼ ÑÑ†ÐµÐ¿Ð»ÐµÐ½Ð¸Ñ. Ð›ÑƒÑ‡ÑˆÐµÐµ Ð²Ñ€ÐµÐ¼Ñ Ð´Ð»Ñ ÑÐºÐ¾Ñ€Ð¾ÑÑ‚Ð½Ñ‹Ñ… Ð·Ð°ÐµÐ·Ð´Ð¾Ð² Ð¸ Ð´Ð¾Ð»Ð³Ð¸Ñ… Ð¿Ð¾ÐµÐ·Ð´Ð¾Ðº Ð¿Ð¾ Ð¿Ð¾Ð±ÐµÑ€ÐµÐ¶ÑŒÑŽ.'},
    {n:'ÐžÑÐµÐ½ÑŒ',a:'#ff6a2b',t:'Ð›Ð¸ÑÑ‚Ð²Ð° Ð¿Ð¾ÐºÑ€Ñ‹Ð²Ð°ÐµÑ‚ Ð´Ð¾Ñ€Ð¾Ð³Ð¸, Ð° Ñ‚ÑƒÐ¼Ð°Ð½ Ð¿Ñ€ÑÑ‡ÐµÑ‚ Ð¿Ð¾Ð²Ð¾Ñ€Ð¾Ñ‚Ñ‹. Ð¢Ñ€Ð°ÑÑÑ‹ ÑÐºÐ¾Ð»ÑŒÐ·ÐºÐ¸Ðµ, Ð° Ð¿ÐµÐ¹Ð·Ð°Ð¶Ð¸ Ð·Ð°Ð²Ð¾Ñ€Ð°Ð¶Ð¸Ð²Ð°ÑŽÑ‚.'},
    {n:'Ð—Ð¸Ð¼Ð°',a:'#00f0ff',t:'Ð¡Ð½ÐµÐ³ Ð¸ Ð»Ñ‘Ð´ Ð¼ÐµÐ½ÑÑŽÑ‚ Ð²ÑÑ‘: Ð·Ð°Ð¼Ñ‘Ñ€Ð·ÑˆÐ¸Ðµ Ð¾Ð·Ñ‘Ñ€Ð° ÑÑ‚Ð°Ð½Ð¾Ð²ÑÑ‚ÑÑ Ñ‚Ñ€Ð°ÑÑÐ°Ð¼Ð¸, Ð° Ð´Ñ€Ð¸Ñ„Ñ‚ Ð¿Ñ€ÐµÐ²Ñ€Ð°Ñ‰Ð°ÐµÑ‚ÑÑ Ð² Ð¸ÑÐºÑƒÑÑÑ‚Ð²Ð¾.'}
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

  /* Ð³Ð°Ð»ÐµÑ€ÐµÑ */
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

  /* Ð½ÐµÐ¾Ð½Ð¾Ð²Ñ‹Ð¹ ÑÐ²ÐµÑ‚ ÑÐ»ÐµÐ´ÑƒÐµÑ‚ Ð·Ð° ÐºÑƒÑ€ÑÐ¾Ñ€Ð¾Ð¼ Ð² Ð³ÐµÑ€Ð¾Ðµ */
  var hero=$('.hero');
  if(hero&&!reduce&&window.matchMedia('(hover:hover)').matches){
    hero.addEventListener('pointermove',function(e){
      var r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;
      hero.style.background='radial-gradient(520px circle at '+x+'% '+y+'%,rgba(255,43,214,.22),transparent 60%),radial-gradient(70% 55% at 50% 0%,rgba(255,43,214,.2),transparent 70%),#07060f';
    });
  }
})();
