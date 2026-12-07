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
