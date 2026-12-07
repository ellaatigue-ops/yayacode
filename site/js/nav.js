// Menu hamburger du site / قائمة الهاتف : bouton accessible (aria-expanded), se ferme au clic sur un lien, avec Échap ou en cliquant ailleurs.
(function(){
  var d=document,h=d.documentElement;
  h.classList.add('js-nav');
  function init(){
    var top=d.querySelector('header.top'),inn=top&&top.querySelector('.in'),nav=inn&&inn.querySelector('nav');
    if(!nav||top.querySelector('.burger'))return;
    nav.id=nav.id||'siteNav';
    var b=d.createElement('button');b.type='button';b.className='burger';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',nav.id);
    b.innerHTML='<span class="bars" aria-hidden="true"></span><span lang="fr">Menu</span><span lang="ar">القائمة</span>';
    inn.appendChild(b);
    function set(o){top.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');}
    b.addEventListener('click',function(){set(!top.classList.contains('open'));});
    nav.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('a'))set(false);});
    d.addEventListener('keydown',function(e){if((e.key==='Escape'||e.key==='Esc')&&top.classList.contains('open')){set(false);b.focus();}});
    d.addEventListener('click',function(e){if(top.classList.contains('open')&&!top.contains(e.target))set(false);});
    if(window.matchMedia){var m=window.matchMedia('(min-width:761px)'),f=function(){if(m.matches)set(false);};if(m.addEventListener)m.addEventListener('change',f);else if(m.addListener)m.addListener(f);}
  }
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',init);else init();
})();
