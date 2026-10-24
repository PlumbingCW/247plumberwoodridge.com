(function(){
  var d=document, root=d.documentElement;
  var btn=d.querySelector('.menu-btn'), drawer=d.getElementById('mob-drawer'), ov=d.getElementById('mob-overlay');
  var close=d.querySelector('.mob-close');
  function setMenu(open){
    if(!drawer||!btn) return;
    drawer.classList.toggle('open',open);
    if(ov) ov.classList.toggle('open',open);
    drawer.setAttribute('aria-hidden',open?'false':'true');
    btn.setAttribute('aria-expanded',open?'true':'false');
    root.style.overflow=open?'hidden':'';
    if(open&&close) close.focus(); else if(!open&&btn) btn.focus();
  }
  if(btn) btn.addEventListener('click',function(){setMenu(true);});
  if(close) close.addEventListener('click',function(){setMenu(false);});
  if(ov) ov.addEventListener('click',function(){setMenu(false);});
  if(drawer) drawer.addEventListener('click',function(e){if(e.target.closest('a')) setMenu(false);});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&drawer&&drawer.classList.contains('open')) setMenu(false);});
  var mq=window.matchMedia('(min-width:769px)');
  var onMq=function(){if(mq.matches&&drawer&&drawer.classList.contains('open')) setMenu(false);};
  if(mq.addEventListener) mq.addEventListener('change',onMq);
  d.querySelectorAll('.faq-q').forEach(function(q){
    q.addEventListener('click',function(){
      var item=q.parentNode, panel=item.querySelector('.faq-a'), open=!item.classList.contains('open');
      item.classList.toggle('open',open);
      q.setAttribute('aria-expanded',open?'true':'false');
      panel.style.maxHeight=open?panel.scrollHeight+'px':'0px';
    });
  });
  window.addEventListener('resize',function(){
    d.querySelectorAll('.faq-item.open .faq-a').forEach(function(p){p.style.maxHeight=p.scrollHeight+'px';});
  });
})();
