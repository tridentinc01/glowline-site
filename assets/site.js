(function(){
  var burger=document.querySelector('.burger'),menu=document.querySelector('.nav ul');
  if(burger&&menu){
    burger.addEventListener('click',function(){
      var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o);
    });
    menu.addEventListener('click',function(e){if(e.target.tagName==='A'){menu.classList.remove('open');burger.setAttribute('aria-expanded','false');}});
  }
  var els=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});}
  else{
    var io=new IntersectionObserver(function(es){
      es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});
    },{threshold:.15});
    els.forEach(function(e){io.observe(e)});
  }
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-count]').forEach(function(el){
    var target=parseInt(el.getAttribute('data-count'),10),suffix=el.getAttribute('data-suffix')||'';
    if(reduce||isNaN(target)){el.textContent=target+suffix;return;}
    var done=false;
    var o=new IntersectionObserver(function(es){
      es.forEach(function(x){
        if(x.isIntersecting&&!done){done=true;var t0=performance.now(),dur=1200;
          (function tick(t){var k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);
            el.textContent=Math.round(target*e)+suffix;if(k<1)requestAnimationFrame(tick);})(t0);
          o.disconnect();}
      });
    },{threshold:.6});
    o.observe(el);
  });
})();
