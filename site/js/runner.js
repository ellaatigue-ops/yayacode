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

  // Espace de code libre, ouvert depuis la page Programmer.
  function addPlayground(){
    if(document.getElementById('startCodingButton'))return;
    const title=document.querySelector('main h1');
    if(!title)return;
    const style=document.createElement('style');
    style.textContent='.playground-title-row{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap}.playground-title-row h1{flex:1 1 420px}.playground-launch{white-space:nowrap}.playground-backdrop{position:fixed;inset:0;z-index:20;background:rgba(15,23,42,.72);display:none;align-items:center;justify-content:center;padding:1rem}.playground-backdrop.open{display:flex}.playground-dialog{background:#f7f5ff;width:min(950px,100%);max-height:92vh;overflow:auto;border-radius:18px;padding:1rem 1.2rem;box-shadow:0 12px 50px #0006}.playground-dialog-head{display:flex;justify-content:space-between;align-items:center;gap:1rem}.playground-dialog-head h2{margin:.3rem 0}.playground-dialog textarea{min-height:42vh;resize:vertical}.playground-actions{display:flex;gap:.6rem;flex-wrap:wrap;margin:.7rem 0}.playground-dialog .output{min-height:5rem}.playground-close{font-size:1.35rem;padding:.1rem .7rem}@media(max-width:600px){.playground-dialog{padding:.8rem}.playground-title-row h1{flex-basis:100%}.playground-launch{width:100%}}';
    document.head.appendChild(style);
    const row=document.createElement('div');row.className='playground-title-row';
    title.parentNode.insertBefore(row,title);row.appendChild(title);
    const launch=document.createElement('button');launch.type='button';launch.id='startCodingButton';launch.className='btn teal playground-launch';row.appendChild(launch);

    const backdrop=document.createElement('div');backdrop.className='playground-backdrop';backdrop.id='playgroundBackdrop';
    backdrop.innerHTML='<section class="playground-dialog" role="dialog" aria-modal="true" aria-labelledby="playgroundTitle"><div class="playground-dialog-head"><h2 id="playgroundTitle"></h2><button type="button" class="btn ghost playground-close" aria-label="Fermer">×</button></div><p class="playground-description"></p><textarea class="editor playground-editor" spellcheck="false" aria-label="Éditeur JavaScript"></textarea><div class="playground-actions"><button type="button" class="btn teal playground-run"></button><button type="button" class="btn ghost playground-starter"></button><button type="button" class="btn ghost playground-clear"></button></div><pre class="output playground-output" aria-live="polite"></pre></section>';
    document.body.appendChild(backdrop);
    const editor=backdrop.querySelector('.playground-editor'),output=backdrop.querySelector('.playground-output');
    const starter='// Écris ton JavaScript ici\nconsole.log("Bonjour !");\n';
    try{editor.value=localStorage.getItem('yc-playground-code')||starter;}catch(error){editor.value=starter;}
    editor.addEventListener('input',()=>{try{localStorage.setItem('yc-playground-code',editor.value);}catch(error){}});
    function refreshLabels(){
      const ar=window.LANG==='ar';
      launch.textContent=ar?'ابدأ البرمجة':'Commencer à coder';
      backdrop.querySelector('#playgroundTitle').textContent=ar?'مساحة البرمجة':'Mon espace de code';
      backdrop.querySelector('.playground-description').textContent=ar?'اكتب JavaScript ثم اضغط على تشغيل لرؤية النتيجة.':'Écris du JavaScript puis clique sur « Exécuter » pour voir le résultat.';
      backdrop.querySelector('.playground-run').textContent=ar?'تشغيل ▶':'Exécuter ▶';
      backdrop.querySelector('.playground-starter').textContent=ar?'إعادة المثال':'Remettre le code de départ';
      backdrop.querySelector('.playground-clear').textContent=ar?'مسح النتيجة':'Effacer le résultat';
      backdrop.querySelector('.playground-close').setAttribute('aria-label',ar?'إغلاق':'Fermer');
      editor.setAttribute('aria-label',ar?'محرر JavaScript':'Éditeur JavaScript');
    }
    let previousFocus=null;
    function close(){backdrop.classList.remove('open');if(previousFocus)previousFocus.focus();}
    launch.addEventListener('click',()=>{previousFocus=launch;backdrop.classList.add('open');editor.focus();});
    backdrop.querySelector('.playground-close').addEventListener('click',close);
    backdrop.addEventListener('click',event=>{if(event.target===backdrop)close();});
    document.addEventListener('keydown',event=>{if(event.key==='Escape'&&backdrop.classList.contains('open'))close();});
    editor.addEventListener('keydown',event=>{if(event.key==='Tab'){event.preventDefault();editor.setRangeText('  ',editor.selectionStart,editor.selectionEnd,'end');}if(event.key==='Enter'&&(event.ctrlKey||event.metaKey)){event.preventDefault();backdrop.querySelector('.playground-run').click();}});
    backdrop.querySelector('.playground-run').addEventListener('click',()=>window.runCode(editor.value,(lines,error)=>window.showOutput(output,lines,error)));
    backdrop.querySelector('.playground-starter').addEventListener('click',()=>{editor.value=starter;output.textContent='';try{localStorage.setItem('yc-playground-code',starter);}catch(error){}editor.focus();});
    backdrop.querySelector('.playground-clear').addEventListener('click',()=>{output.textContent='';});
    refreshLabels();document.addEventListener('langchange',refreshLabels);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addPlayground);else addPlayground();
})();
