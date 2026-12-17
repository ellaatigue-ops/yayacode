// Vidéo d'accueil : bouton pause/lecture ; respecte « réduire les animations » (la vidéo démarre alors en pause).
(function(){
  var v=document.querySelector('.hero-intro video');if(!v)return;
  var b=document.createElement('button');b.type='button';b.className='vbtn';
  b.innerHTML='<span class="vi" aria-hidden="true"></span><span lang="fr" class="vt-fr"></span><span lang="ar" class="vt-ar"></span>';
  v.parentNode.appendChild(b);
  function sync(){
    var p=v.paused;
    b.querySelector('.vi').textContent=p?'▶':'⏸';
    b.querySelector('.vt-fr').textContent=p?'Lecture':'Pause';
    b.querySelector('.vt-ar').textContent=p?'تشغيل':'إيقاف';
    b.setAttribute('aria-label',window.LANG==='ar'?(p?'تشغيل الفيديو':'إيقاف الفيديو مؤقتًا'):(p?'Lire la vidéo':'Mettre la vidéo en pause'));
  }
  var r=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)');
  if(r&&r.matches){v.removeAttribute('autoplay');v.pause();}
  b.addEventListener('click',function(){if(v.paused){var q=v.play();if(q&&q.catch)q.catch(function(){});}else v.pause();});
  v.addEventListener('play',sync);v.addEventListener('pause',sync);
  document.addEventListener('langchange',sync);sync();
})();


// Apparition des blocs de l'accueil quand ils entrent dans l'écran (aucune dépendance).
(function(){
  var d=document.documentElement;
  if(!('IntersectionObserver' in window))return;
  var r=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)');
  if(r&&r.matches)return;
  var els=document.querySelectorAll('#main > section, #main > .grid');
  if(!els.length)return;
  d.classList.add('rv');
  var t=setTimeout(function(){d.classList.remove('rv')},2500);
  var io=new IntersectionObserver(function(es){
    for(var i=0;i<es.length;i++){
      if(es[i].isIntersecting){es[i].target.classList.add('rv-in');io.unobserve(es[i].target);}
    }
  },{rootMargin:'0px 0px -25% 0px',threshold:0});
  for(var i=0;i<els.length;i++)io.observe(els[i]);
  setTimeout(function(){clearTimeout(t);if(!document.querySelector('.rv-in'))d.classList.remove('rv');},1200);
})();
