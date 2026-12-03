// Exécute du JavaScript dans une iframe isolée et récupère console.log.
(function(){
  function guard(code){
    return code
      .replace(/\b(for|while)\s*\(((?:[^()]|\([^()]*\))*)\)\s*\{/g,(m,k,c)=>k+'('+c+'){if(++__loops>200000)throw new Error("Boucle trop longue ! Vérifie ton compteur.");')
      .replace(/\bdo\s*\{/g,'do{if(++__loops>200000)throw new Error("Boucle trop longue !");');
  }
  window.runCode=function(code,done){
    const id='r'+Math.random().toString(36).slice(2);
    const frame=document.createElement('iframe');
    frame.setAttribute('sandbox','allow-scripts');
    frame.style.display='none';
    const src=JSON.stringify(guard(code)).replace(/<\//g,'<\\/');
    frame.srcdoc='<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\' \'unsafe-eval\'"><script>'+
      'var __loops=0,__out=[];function __fmt(v){if(typeof v==="string")return v;try{return JSON.stringify(v)??String(v)}catch(e){return String(v)}}'+
      'var console={log:function(){__out.push(Array.prototype.map.call(arguments,__fmt).join(" "))},info:function(){},warn:function(){},error:function(){},clear:function(){}};var print=console.log;'+
      'var __err=null;try{(new Function('+src+'))()}catch(e){__err=(e&&e.name?e.name+": ":"")+(e&&e.message||e)}'+
      'parent.postMessage({id:"'+id+'",out:__out,err:__err},"*");<\\/script>';
    let finished=false;
    function finish(out,err){if(finished)return;finished=true;window.removeEventListener('message',onMsg);frame.remove();done(out,err);}
    function onMsg(e){if(e.source!==frame.contentWindow||!e.data||e.data.id!==id)return;finish(e.data.out,e.data.err);}
    window.addEventListener('message',onMsg);
    document.body.appendChild(frame);
    setTimeout(()=>finish([], 'Temps écoulé : le programme a mis trop longtemps.'),4000);
  };
  window.showOutput=function(box,out,err){
    box.textContent=out.join('\n');
    if(err){const span=document.createElement('span');span.className='err';span.textContent=(out.length?'\n':'')+'⚠ '+err;box.appendChild(span);}
  };

  function addPlayground(){
    if(document.getElementById('startCodingButton'))return;
    const title=document.querySelector('main h1');if(!title)return;
    const style=document.createElement('style');
    style.textContent=`.playground-title-row{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap}.playground-title-row h1{flex:1 1 420px}.playground-launch{white-space:nowrap}.playground-backdrop{position:fixed;inset:0;z-index:20;background:rgba(8,12,22,.78);display:none;align-items:center;justify-content:center;padding:1rem}.playground-backdrop.open{display:flex}.playground-dialog{background:#1e1e1e;color:#d4d4d4;width:min(1100px,100%);height:min(760px,94vh);overflow:hidden;border:1px solid #383838;border-radius:10px;box-shadow:0 18px 60px #0009;display:flex;flex-direction:column;font:14px/1.5 'Segoe UI',sans-serif}.playground-dialog *{box-sizing:border-box}.playground-topbar{height:44px;background:#252526;display:flex;align-items:center;justify-content:space-between;padding:0 12px;border-bottom:1px solid #171717;flex:none}.playground-brand{display:flex;align-items:center;gap:9px;color:#ddd;font-size:13px}.playground-brand-icon{color:#4fc1ff;font-size:18px}.playground-controls{display:flex;gap:7px;align-items:center}.playground-controls button{font:inherit}.playground-icon-btn{border:0;background:transparent;color:#bbb;font-size:20px;cursor:pointer;padding:2px 8px;border-radius:4px}.playground-icon-btn:hover{background:#3c3c3c;color:#fff}.playground-workspace{display:flex;flex:1;min-height:0}.playground-activity{width:48px;flex:none;background:#333;border-right:1px solid #252526;display:flex;flex-direction:column;align-items:center;padding-top:12px;gap:18px;color:#858585;font-size:21px}.playground-activity span:first-child{color:#fff;border-left:2px solid #fff;padding-left:9px}.playground-main{display:flex;flex-direction:column;flex:1;min-width:0}.playground-tabbar{height:36px;background:#252526;display:flex;align-items:stretch;flex:none}.playground-tab{background:#1e1e1e;border-top:1px solid #007acc;padding:7px 16px;color:#ddd;font-size:13px}.playground-tab em{color:#e8bf6a;font-style:normal;margin-right:7px}.playground-description{margin:0;padding:7px 14px;color:#aaa;background:#1e1e1e;font-size:12px}.playground-editor-wrap{display:flex;flex:1;min-height:150px;overflow:hidden;background:#1e1e1e}.playground-gutter{width:48px;flex:none;overflow:hidden;padding:12px 10px 12px 0;text-align:right;color:#858585;background:#1e1e1e;font:14px/1.65 Consolas,monospace;user-select:none;white-space:pre}.playground-editor{flex:1;min-width:0;resize:none;border:0!important;border-radius:0!important;outline:none!important;padding:12px 14px!important;margin:0!important;background:#1e1e1e!important;color:#d4d4d4!important;caret-color:#fff;font:14px/1.65 Consolas,'Courier New',monospace!important;white-space:pre;overflow:auto;tab-size:2}.playground-panel{height:190px;min-height:100px;resize:vertical;overflow:auto;background:#1e1e1e;border-top:1px solid #383838;flex:none;padding:0 14px 12px}.playground-panel-head{height:38px;display:flex;align-items:center;gap:22px;border-bottom:1px solid #383838;color:#bbb;font-size:12px;text-transform:uppercase;letter-spacing:.04em}.playground-panel-head strong{height:100%;display:flex;align-items:center;border-bottom:1px solid #e7e7e7;color:#eee;font-weight:500}.playground-output{margin:10px 0 0;min-height:40px;white-space:pre-wrap;overflow-wrap:anywhere;color:#d4d4d4;font:13px/1.6 Consolas,monospace}.playground-output:empty:before{content:'La sortie de console apparaîtra ici';color:#858585}.playground-status{height:23px;background:#007acc;color:white;display:flex;align-items:center;justify-content:space-between;padding:0 10px;font-size:11px;flex:none}.playground-status span+span{margin-left:12px}.playground-status-right{display:flex;gap:14px}.playground-run{border:0;border-radius:4px;background:#16825d;color:#fff;padding:6px 12px;cursor:pointer;font-weight:600}.playground-run:hover{background:#1b9a6d}.playground-reset{border:0;background:transparent;color:#ccc;padding:5px 8px;cursor:pointer}.playground-reset:hover{color:white;background:#3c3c3c}.playground-dialog .err{color:#f48771}@media(max-width:600px){.playground-backdrop{padding:0}.playground-dialog{width:100%;height:100%;max-height:100vh;border-radius:0}.playground-activity{width:38px}.playground-description{font-size:11px}.playground-panel{height:165px}.playground-controls .playground-reset{display:none}}`;
    document.head.appendChild(style);
    const row=document.createElement('div');row.className='playground-title-row';title.parentNode.insertBefore(row,title);row.appendChild(title);
    const launch=document.createElement('button');launch.type='button';launch.id='startCodingButton';launch.className='btn teal playground-launch';row.appendChild(launch);
    const backdrop=document.createElement('div');backdrop.className='playground-backdrop';backdrop.id='playgroundBackdrop';
    backdrop.innerHTML='<section class="playground-dialog" role="dialog" aria-modal="true" aria-labelledby="playgroundTitle"><header class="playground-topbar"><div class="playground-brand"><span class="playground-brand-icon">◈</span><span id="playgroundTitle">Mon espace de code</span></div><div class="playground-controls"><button type="button" class="playground-run">▶ Exécuter</button><button type="button" class="playground-reset">Réinitialiser</button><button type="button" class="playground-icon-btn playground-close" aria-label="Fermer">×</button></div></header><div class="playground-workspace"><aside class="playground-activity" aria-hidden="true"><span>▤</span><span>⌕</span><span>⑂</span></aside><div class="playground-main"><div class="playground-tabbar"><div class="playground-tab"><em>JS</em>main.js</div></div><p class="playground-description"></p><div class="playground-editor-wrap"><div class="playground-gutter" aria-hidden="true"></div><textarea class="playground-editor" spellcheck="false" aria-label="Éditeur JavaScript" autocapitalize="off" autocomplete="off"></textarea></div><section class="playground-panel"><div class="playground-panel-head"><strong>Terminal</strong><span>Console</span></div><pre class="playground-output" aria-live="polite"></pre></section></div></div><footer class="playground-status"><span class="playground-status-left">● <span>Prêt</span></span><span class="playground-status-right"><span>JavaScript</span><span>UTF-8</span></span></footer></section>';
    document.body.appendChild(backdrop);
    const editor=backdrop.querySelector('.playground-editor'),output=backdrop.querySelector('.playground-output'),gutter=backdrop.querySelector('.playground-gutter');
    const starter='// Écris ton JavaScript ici\nconsole.log("Bonjour !");\n';
    try{editor.value=localStorage.getItem('yc-playground-code')||starter;}catch(error){editor.value=starter;}
    function updateGutter(){gutter.textContent=Array.from({length:Math.max(1,editor.value.split('\n').length)},(_,i)=>i+1).join('\n');gutter.scrollTop=editor.scrollTop;}
    editor.addEventListener('input',()=>{updateGutter();try{localStorage.setItem('yc-playground-code',editor.value);}catch(error){}});
    editor.addEventListener('scroll',()=>{gutter.scrollTop=editor.scrollTop;});
    function refreshLabels(){
      const ar=window.LANG==='ar';
      launch.textContent=ar?'ابدأ البرمجة':'Commencer à coder';
      backdrop.querySelector('#playgroundTitle').textContent=ar?'مساحة البرمجة':'Mon espace de code';
      backdrop.querySelector('.playground-description').textContent=ar?'اكتب JavaScript ثم اضغط على تشغيل لرؤية النتيجة.':'Écris ton code dans main.js. Clique sur Exécuter pour lancer le programme.';
      backdrop.querySelector('.playground-run').textContent=ar?'▶ تشغيل':'▶ Exécuter';
      backdrop.querySelector('.playground-reset').textContent=ar?'إعادة المثال':'Réinitialiser';
      backdrop.querySelector('.playground-panel-head strong').textContent=ar?'الطرفية':'Terminal';
      backdrop.querySelector('.playground-panel-head span').textContent=ar?'وحدة التحكم':'Console';
      backdrop.querySelector('.playground-output').dataset.empty=ar?'ستظهر نتائج الكود هنا':'La sortie de console apparaîtra ici';
      backdrop.querySelector('.playground-close').setAttribute('aria-label',ar?'إغلاق':'Fermer');
      editor.setAttribute('aria-label',ar?'محرر JavaScript':'Éditeur JavaScript');
    }
    let previousFocus=null;
    function close(){backdrop.classList.remove('open');if(previousFocus)previousFocus.focus();}
    launch.addEventListener('click',()=>{previousFocus=launch;backdrop.classList.add('open');editor.focus();});
    backdrop.querySelector('.playground-close').addEventListener('click',close);
    backdrop.addEventListener('click',event=>{if(event.target===backdrop)close();});
    document.addEventListener('keydown',event=>{if(event.key==='Escape'&&backdrop.classList.contains('open'))close();});
    editor.addEventListener('keydown',event=>{if(event.key==='Tab'){event.preventDefault();editor.setRangeText('  ',editor.selectionStart,editor.selectionEnd,'end');editor.dispatchEvent(new Event('input'));}if(event.key==='Enter'&&(event.ctrlKey||event.metaKey)){event.preventDefault();backdrop.querySelector('.playground-run').click();}});
    backdrop.querySelector('.playground-run').addEventListener('click',()=>window.runCode(editor.value,(lines,error)=>window.showOutput(output,lines,error)));
    backdrop.querySelector('.playground-reset').addEventListener('click',()=>{editor.value=starter;output.textContent='';updateGutter();try{localStorage.setItem('yc-playground-code',starter);}catch(error){}editor.focus();});
    updateGutter();refreshLabels();document.addEventListener('langchange',refreshLabels);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addPlayground);else addPlayground();
})();
