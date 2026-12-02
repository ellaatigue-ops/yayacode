// Charge les exercices guidés après le runner et les leçons existantes.
(()=>{
  const script=document.createElement('script');
  script.src='js/lesson-practice.js';
  document.body.appendChild(script);
})();

// Exécute le code JavaScript dans une iframe isolée (sandbox) et récupère les console.log.
(function(){
  // Limite les boucles simples afin qu'un exercice ne bloque pas la page.
  function guard(code){
    const msg=JSON.stringify(t('Boucle trop longue ! As-tu oublié de changer le compteur ?','حلقة طويلة جدًا! هل نسيت أن تغيّر العدّاد؟'));
    return code
      .replace(/\b(for|while)\s*\(((?:[^()]|\([^()]*\))*)\)\s*\{/g,(m,k,c)=>k+'('+c+'){if(++__loops>200000)throw new Error('+msg+');')
      .replace(/\bdo\s*\{/g,'do{if(++__loops>200000)throw new Error('+msg+');');
  }
  window.runCode=function(code,done){
    const id='r'+Math.random().toString(36).slice(2);
    const frame=document.createElement('iframe');
    frame.setAttribute('sandbox','allow-scripts');
    frame.style.display='none';
    const src=JSON.stringify(guard(code)).replace(/<\//g,'<\\/');
    frame.srcdoc='<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\' \'unsafe-eval\'"><script>'+
      'var __loops=0,__out=[];function __fmt(v){if(typeof v==="string")return v;try{return JSON.stringify(v)??String(v)}catch(e){return String(v)}}'+
      'console.log=function(){__out.push(Array.prototype.map.call(arguments,__fmt).join(" "))};var print=console.log;'+
      'var __err=null;try{(new Function('+src+'))()}catch(e){__err=(e&&e.name?e.name+": ":"")+(e&&e.message||e)}'+
      'parent.postMessage({id:"'+id+'",out:__out,err:__err},"*");<\/script>';
    let finished=false;
    function onMsg(e){if(e.source!==frame.contentWindow||!e.data||e.data.id!==id)return;finish(e.data.out,e.data.err);}
    function finish(out,err){if(finished)return;finished=true;window.removeEventListener('message',onMsg);frame.remove();done(out,err);}
    window.addEventListener('message',onMsg);
    document.body.appendChild(frame);
    setTimeout(()=>finish([],t('Temps écoulé : le programme a mis trop longtemps.','انتهى الوقت: البرنامج أخذ وقتًا طويلًا.')),4000);
  };
  window.showOutput=function(box,out,err){
    box.textContent=out.join('\n');
    if(err){const s=document.createElement('span');s.className='err';s.textContent=(out.length?'\n':'')+'⚠ '+err;box.appendChild(s);}
  };
})();
