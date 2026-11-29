// Langue du site / لغة الموقع : français par défaut, arabe en option.
// Les textes des pages HTML sont dans des balises lang="fr" et lang="ar".
// النصوص موجودة في الوسوم lang="fr" و lang="ar".
(function(){
  var h=document.documentElement;
  var saved=null; try{saved=localStorage.getItem('yc-lang');}catch(e){}
  window.LANG=saved==='ar'?'ar':'fr';
  function apply(){
    h.lang=LANG; h.dir=LANG==='ar'?'rtl':'ltr';
    var tt=h.getAttribute('data-title-'+LANG); if(tt) document.title=tt+' · YayaCode';
    var bs=document.querySelectorAll('[data-setlang]');
    for(var i=0;i<bs.length;i++) bs[i].setAttribute('aria-pressed',bs[i].getAttribute('data-setlang')===LANG?'true':'false');
  }
  window.t=function(fr,ar){return LANG==='ar'?ar:fr;};
  window.setLang=function(l){
    LANG=l==='ar'?'ar':'fr'; try{localStorage.setItem('yc-lang',LANG);}catch(e){}
    apply(); document.dispatchEvent(new CustomEvent('langchange',{detail:LANG}));
  };
  apply();
  document.addEventListener('DOMContentLoaded',function(){
    apply();
    var bs=document.querySelectorAll('[data-setlang]');
    for(var i=0;i<bs.length;i++) bs[i].addEventListener('click',function(){setLang(this.getAttribute('data-setlang'));});
  });
})();
