// Atelier de jeux : éditeur local avec ouverture du jeu dans un onglet séparé.
(function () {
  'use strict';
  const KEY = 'yc-game-projects-v1';
  const STARTERS = {
    'index.html': '!',
    'style.css': 'body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #dbeafe; font-family: system-ui, sans-serif; }\n.game { padding: 2rem; background: white; border-radius: 1rem; text-align: center; }\nbutton { padding: .8rem 1.2rem; cursor: pointer; }',
    'game.js': 'let score = 0;\ndocument.querySelector("#play").addEventListener("click", () => {\n  score++;\n  document.querySelector("#score").textContent = score;\n});'
  };
  const read = () => { try { const data=JSON.parse(localStorage.getItem(KEY)||'[]'); return Array.isArray(data)?data:[]; } catch (_) { return []; } };
  const write = data => { try { localStorage.setItem(KEY,JSON.stringify(data)); return true; } catch (_) { return false; } };
  const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function validPath(raw){const path=String(raw||'').trim().replace(/\\/g,'/').replace(/^\/+|\/+$/g,'');if(!path||path.length>120||path.split('/').some(part=>!part||part==='.'||part==='..'))return '';return /^[\p{L}\p{N}_. -]+(?:\/[\p{L}\p{N}_. -]+)*\.(html|css|js)$/iu.test(path)?path:'';}
  function normalizePath(path,from){path=String(path||'').split(/[?#]/,1)[0];const parts=path.startsWith('/')?[]:String(from||'index.html').split('/').slice(0,-1);for(const part of path.replace(/^\//,'').split('/')){if(!part||part==='.')continue;if(part==='..'){if(parts.length)parts.pop();else return '';}else parts.push(part);}return parts.join('/');}
  const tr=(fr,ar)=>window.LANG==='ar'?ar:fr;
  function setup(){
    const oldLaunch=document.getElementById('startCodingButton');if(!oldLaunch||document.getElementById('ycWorkspaceLaunch'))return;
    document.getElementById('playgroundBackdrop')?.remove();
    const launch=document.createElement('button');launch.type='button';launch.id='ycWorkspaceLaunch';launch.className=oldLaunch.className;oldLaunch.replaceWith(launch);
    const style=document.createElement('style');style.textContent=`
      .ycw{position:fixed!important;inset:0!important;z-index:10000!important;display:none!important;grid-template-rows:auto minmax(0,1fr) auto!important;width:100vw!important;height:100vh!important;height:100dvh!important;max-width:none!important;margin:0!important;padding:0!important;overflow:hidden!important;background:#111318!important;color:#e5e7eb!important;font:15px/1.5 system-ui,sans-serif!important}
      .ycw.open{display:grid!important}.ycw *{box-sizing:border-box!important}.ycw [hidden]{display:none!important}.ycw button,.ycw input{font:inherit!important}.ycw button{padding:8px 12px!important;background:#292d35!important;color:#f3f4f6!important;border:1px solid #454a54!important;border-radius:6px!important;cursor:pointer!important}.ycw button:hover{background:#393f49!important}.ycw .primary{background:#087c58!important;border-color:#087c58!important}.ycw .danger{border-color:#87404a!important}
      .ycw>header,.ycw>footer{position:relative!important;display:flex!important;align-items:center!important;justify-content:space-between!important;flex-wrap:wrap!important;gap:6px 8px!important;width:100%!important;min-width:0!important;max-width:none!important;min-height:48px!important;height:auto!important;margin:0!important;padding:6px 12px!important;background:#20232a!important;flex:none!important}.ycw .actions{display:flex!important;align-items:center!important;gap:7px!important;flex-wrap:wrap!important}
      .ycw .home{grid-row:2!important;width:min(100%,1000px)!important;max-width:1000px!important;min-height:0!important;margin:0 auto!important;padding:24px!important;overflow:auto!important}.ycw .workspace{grid-row:2!important;display:grid!important;grid-template-columns:minmax(170px,230px) minmax(0,1fr)!important;grid-template-rows:minmax(0,1fr)!important;width:100%!important;height:100%!important;min-width:0!important;min-height:0!important;max-width:none!important;margin:0!important;padding:0!important;overflow:hidden!important}
      .ycw aside{grid-column:1!important;grid-row:1!important;display:block!important;width:100%!important;min-width:0!important;height:100%!important;margin:0!important;padding:12px 9px!important;overflow:auto!important;background:#191b20!important;border-inline-end:1px solid #393d46!important}.ycw main{grid-column:2!important;grid-row:1!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;width:100%!important;min-width:0!important;min-height:0!important;height:100%!important;margin:0!important;padding:0!important;overflow:hidden!important;background:#111318!important}
      .ycw .file-list{display:grid!important;gap:5px!important;width:100%!important;margin:10px 0!important}.ycw .file{width:100%!important;direction:ltr!important;text-align:left!important;overflow-wrap:anywhere!important}.ycw .selected{outline:2px solid #1689d4!important}.ycw .editor-head{display:flex!important;align-items:center!important;justify-content:space-between!important;flex-wrap:wrap!important;gap:6px 8px!important;width:100%!important;min-height:48px!important;margin:0!important;padding:7px 12px!important;background:#23262d!important;flex:none!important}.ycw .filename{min-width:0!important;direction:ltr!important;text-align:left!important;overflow-wrap:anywhere!important;color:#cbd5e1!important}.ycw .editor-meta{color:#8b929e!important;font:12px ui-monospace,Consolas,monospace!important;white-space:nowrap!important;margin-inline-start:auto!important}
      .ycw textarea{display:block!important;flex:1 1 0!important;width:100%!important;min-width:0!important;min-height:0!important;height:auto!important;max-width:none!important;resize:none!important;margin:0!important;padding:clamp(16px,2.4vw,32px)!important;border:0!important;border-radius:0!important;outline:0!important;background:#17191f!important;color:#f1f5f9!important;font:clamp(14px,1.3vw,17px)/1.8 ui-monospace,Consolas,monospace!important;direction:ltr!important;text-align:left!important;tab-size:2!important;white-space:pre-wrap!important;overflow-wrap:break-word!important;word-break:normal!important;overflow:auto!important}
      .ycw .hint{color:#a7abb4!important;font-size:12px!important;margin:10px 0!important}.ycw .create{display:flex!important;gap:6px!important}.ycw input{min-width:0!important;width:100%!important;padding:9px!important;background:#111318!important;color:white!important;border:1px solid #454a54!important;border-radius:6px!important}.ycw .file-name{direction:ltr!important;text-align:left!important}.ycw .notice{min-width:0!important;padding:4px 10px!important;color:#cbd5e1!important;font-size:12px!important}.ycw .cards{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(210px,1fr))!important;gap:12px!important;margin:18px 0!important}.ycw .card{padding:14px!important;background:#1c1e23!important;border:1px solid #373b44!important;border-radius:9px!important;overflow-wrap:anywhere!important}.ycw .card .actions{margin-top:12px!important}.ycw code{background:#0b0d11!important;color:#a7f3d0!important;border-radius:4px!important;padding:1px 5px!important;direction:ltr!important;unicode-bidi:isolate!important}.ycw .home[hidden],.ycw .workspace[hidden]{display:none!important}
      .ycw .backdrop{position:fixed!important;inset:0!important;z-index:3!important;display:none!important;align-items:center!important;justify-content:center!important;padding:16px!important;background:#000a!important}.ycw .backdrop.show{display:flex!important}.ycw .dialog{width:min(480px,100%)!important;padding:20px!important;background:#22252c!important;border:1px solid #454a54!important;border-radius:10px!important}.ycw .dialog h2{margin-top:0!important}.ycw .dialog .actions{justify-content:flex-end!important;margin-top:12px!important}
      @media(max-width:600px){.ycw{grid-template-rows:auto minmax(0,1fr) auto!important}.ycw>header,.ycw>footer{min-height:44px!important;padding:6px 8px!important;gap:6px!important}.ycw .ycw-brand{font-size:14px!important}.ycw .workspace{grid-template-columns:112px minmax(0,1fr)!important}.ycw aside{padding:9px 5px!important}.ycw textarea{padding:14px 9px!important;font-size:15px!important}.ycw .notice{display:none!important}.ycw .home{padding:14px!important}.ycw .create{flex-direction:column!important}.ycw .actions{gap:5px!important}.ycw button{padding:7px 9px!important;font-size:13px!important}}
    `;document.head.appendChild(style);
    const app=document.createElement('section');app.className='ycw';app.setAttribute('role','dialog');app.setAttribute('aria-modal','true');
    app.innerHTML=`<header><strong class="ycw-brand"></strong><div class="actions"><button class="new"></button><button class="full"></button></div></header>
      <section class="home"><h1 class="home-title"></h1><p class="home-intro"></p><form class="create project-form"><input class="project-name" maxlength="50" required><button class="primary create-btn"></button></form><div class="cards"></div></section>
      <section class="workspace" hidden><aside><strong class="project-title"></strong><p class="hint files-hint"></p><div class="file-list"></div><p class="hint add-hint"></p><form class="create add-file"><input class="file-name" required><button class="primary add-btn">＋</button></form></aside><main><div class="editor-head"><span class="filename"></span><span class="editor-meta" aria-live="polite">Ln 1, Col 1</span><button class="open-game primary"></button></div><textarea spellcheck="false"></textarea></main></section>
      <footer><span class="notice"></span><div class="actions"><button class="back" hidden></button><button class="exit"></button></div></footer>
      <div class="backdrop"><form class="dialog rename"><h2 class="rename-title"></h2><input class="rename-value" maxlength="50" required><div class="actions"><button type="button" class="cancel"></button><button class="primary save-btn"></button></div></form></div>`;
    document.body.appendChild(app);
    const home=app.querySelector('.home'),work=app.querySelector('.workspace'),cards=app.querySelector('.cards'),fileList=app.querySelector('.file-list'),area=app.querySelector('textarea');
    // Yaya AI : assistant de code et générateur d'images (clé API conservée côté serveur).
    const aiEndpointKey='yc-ai-endpoint-v1',aiCodeKey='yc-ai-code-v1';
    let aiMode='chat',aiHistory=[];
    const aiOpen=document.createElement('button');aiOpen.type='button';aiOpen.className='ai-open';aiOpen.textContent='✨ Yaya AI';
    app.querySelector('.editor-head').append(aiOpen);
    const aiPanel=document.createElement('section');aiPanel.className='yc-ai-panel';aiPanel.setAttribute('aria-label','Yaya AI');
    aiPanel.innerHTML='<header class="yc-ai-head"><strong>✨ Yaya AI</strong><div class="actions"><button type="button" class="ai-settings">⚙</button><button type="button" class="ai-close" aria-label="Close">✕</button></div></header><div class="yc-ai-settings" hidden><label for="ycAiEndpoint">Adresse du serveur sécurisé</label><input id="ycAiEndpoint" type="url" placeholder="https://ton-agent.workers.dev"><label for="ycAiCode">Code d’accès (optionnel / رمز الدخول)</label><input id="ycAiCode" type="password" autocomplete="off" placeholder="Code privé du Worker"><button type="button" class="ai-save-endpoint">Enregistrer</button><p class="yc-ai-small">La clé et les modèles restent sur Cloudflare Workers AI, jamais dans le navigateur.</p></div><div class="yc-ai-modes"><button type="button" class="ai-chat-mode primary">💬 Discussion / Code</button><button type="button" class="ai-image-mode">🎨 Créer une image</button></div><div class="yc-ai-messages" aria-live="polite"></div><form class="yc-ai-form"><textarea class="yc-ai-prompt" rows="3" maxlength="4000" placeholder="Demande quelque chose à Yaya AI…"></textarea><div class="yc-ai-actions"><span class="yc-ai-status"></span><button type="submit" class="primary ai-send">Envoyer ➤</button></div></form>';
    app.append(aiPanel);
    const aiMessages=aiPanel.querySelector('.yc-ai-messages'),aiPrompt=aiPanel.querySelector('.yc-ai-prompt'),aiStatus=aiPanel.querySelector('.yc-ai-status');
    const aiStyle=document.createElement('style');aiStyle.textContent=`
      .ycw .ai-open{background:#6045d8!important;border-color:#8b78ff!important;white-space:nowrap!important}
      .ycw .yc-ai-panel{position:absolute!important;z-index:20!important;inset-inline-end:12px!important;bottom:54px!important;display:none!important;flex-direction:column!important;width:min(440px,calc(100vw - 24px))!important;height:min(720px,calc(100dvh - 125px))!important;min-height:300px!important;background:#1b1e26!important;border:1px solid #6254a6!important;border-radius:14px!important;box-shadow:0 16px 60px #0009!important;overflow:hidden!important}
      .ycw .yc-ai-panel.show{display:flex!important}.ycw .yc-ai-head{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;padding:10px 12px!important;background:#28243d!important;flex:none!important}
      .ycw .yc-ai-head .actions{display:flex!important;gap:6px!important}.ycw .yc-ai-modes{display:flex!important;gap:6px!important;padding:9px!important;border-bottom:1px solid #373b44!important;flex:none!important}.ycw .yc-ai-modes button{flex:1!important;font-size:12px!important}
      .ycw .yc-ai-messages{flex:1 1 auto!important;min-height:0!important;overflow:auto!important;padding:12px!important;display:flex!important;flex-direction:column!important;gap:10px!important}
      .ycw .yc-ai-msg{max-width:95%!important;white-space:pre-wrap!important;overflow-wrap:anywhere!important;padding:9px 11px!important;border-radius:10px!important;background:#292d37!important;color:#edf0f7!important;font-size:13px!important;line-height:1.55!important;direction:auto!important;text-align:start!important}
      .ycw .yc-ai-msg.user{align-self:flex-end!important;background:#44377e!important}.ycw .yc-ai-msg.assistant{align-self:flex-start!important}
      .ycw .yc-ai-msg pre{white-space:pre-wrap!important;overflow-wrap:anywhere!important;direction:ltr!important;text-align:left!important;background:#111318!important;padding:8px!important;border-radius:7px!important}
      .ycw .yc-ai-msg button{margin:7px 5px 0 0!important;background:#087c58!important;border-color:#087c58!important;font-size:12px!important}
      .ycw .yc-ai-msg img{display:block!important;max-width:100%!important;height:auto!important;border-radius:8px!important;margin-top:8px!important}
      .ycw .yc-ai-form{padding:9px!important;border-top:1px solid #373b44!important;flex:none!important}.ycw .yc-ai-prompt{display:block!important;width:100%!important;min-height:66px!important;max-height:130px!important;resize:vertical!important;padding:9px!important;background:#111318!important;color:#fff!important;border:1px solid #505563!important;border-radius:8px!important;font:13px/1.5 system-ui,sans-serif!important}
      .ycw .yc-ai-actions{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;margin-top:7px!important}.ycw .yc-ai-status{font-size:11px!important;color:#aeb4c2!important}
      .ycw .yc-ai-settings{padding:10px!important;background:#242731!important;border-bottom:1px solid #373b44!important}.ycw .yc-ai-settings label{display:block!important;font-size:12px!important;margin-bottom:5px!important}.ycw .yc-ai-settings input{margin-bottom:7px!important}.ycw .yc-ai-small{font-size:11px!important;color:#b6bac5!important;margin:5px 0 0!important}
    `;app.append(aiStyle);
    function aiText(fr,ar){return tr(fr,ar);}
    function aiAddMessage(text,who='assistant'){const el=document.createElement('div');el.className='yc-ai-msg '+who;el.textContent=text;aiMessages.append(el);aiMessages.scrollTop=aiMessages.scrollHeight;return el;}
    function aiBaseUrl(){return (localStorage.getItem(aiEndpointKey)||'').trim().replace(/\/+$/,'');}
    function aiAccessCode(){return (localStorage.getItem(aiCodeKey)||'').trim();}
    function aiSetMode(mode){aiMode=mode;aiPanel.querySelector('.ai-chat-mode').classList.toggle('primary',mode==='chat');aiPanel.querySelector('.ai-image-mode').classList.toggle('primary',mode==='image');aiPrompt.placeholder=mode==='image'?aiText('Décris l’image que tu veux créer…','صف الصورة التي تريد إنشاءها…'):aiText('Demande quelque chose à Yaya AI…','اطلب شيئًا من يايـا AI…');aiPanel.querySelector('.ai-send').textContent=mode==='image'?aiText('Créer l’image ✨','أنشئ الصورة ✨'):aiText('Envoyer ➤','إرسال ➤');}
    async function aiRequest(path,payload){const base=aiBaseUrl();if(!base)throw new Error(aiText('Configure d’abord l’adresse du serveur dans ⚙.','أدخل عنوان الخادم أولًا من ⚙.'));if(!/^https:\/\//i.test(base)&&!/^http:\/\/localhost(?::\d+)?$/i.test(base))throw new Error(aiText('Adresse invalide : utilise HTTPS.','العنوان غير صالح: استخدم HTTPS.'));const reqHeaders={'Content-Type':'application/json'};const code=aiAccessCode();if(code)reqHeaders['X-Yaya-Code']=code;const response=await fetch(base+path,{method:'POST',headers:reqHeaders,body:JSON.stringify(payload)});let data={};try{data=await response.json();}catch(_){}if(!response.ok)throw new Error(data.error||('HTTP '+response.status));return data;}
    function aiProjectContext(){if(!current)return null;const files={};Object.keys(current.files||{}).slice(0,10).forEach(path=>{files[path]=String(current.files[path]||'').slice(0,9000);});return {name:current.name,activeFile,files};}
    function aiApplyChange(change){if(!current||!change||typeof change.content!=='string')return;const path=validPath(change.path);if(!path){aiAddMessage(aiText('Yaya AI a proposé un nom de fichier invalide.','اقترح يايـا AI اسم ملف غير صالح.'));return;}current.files[path]=change.content;current.updated=Date.now();persist();renderFiles();selectFile(path);aiAddMessage(aiText('✓ Modifications appliquées dans '+path,'✓ تم تطبيق التعديلات في '+path));}
    async function aiSend(e){e?.preventDefault();const prompt=aiPrompt.value.trim();if(!prompt)return;aiPrompt.value='';aiAddMessage(prompt,'user');aiStatus.textContent=aiText('Yaya AI réfléchit…','يايا AI يفكر…');aiPanel.querySelector('.ai-send').disabled=true;
      try{
        if(aiMode==='image'){
          const result=await aiRequest('/api/image',{prompt});
          if(!result.image)throw new Error(aiText('Aucune image reçue.','لم يتم استلام صورة.'));
          const box=document.createElement('div');box.className='yc-ai-msg assistant';box.append(document.createTextNode(aiText('Voici ton image :','هذه هي صورتك:')));
          const img=document.createElement('img');img.alt='Image générée par Yaya AI';img.src='data:image/png;base64,'+result.image;box.append(img);
          const download=document.createElement('a');download.href=img.src;download.download='yaya-ai-image.png';download.textContent=aiText('Télécharger l’image','تنزيل الصورة');download.style.cssText='display:inline-block;margin:8px 6px 0 0;color:#b9aaff';box.append(download);
          const insert=document.createElement('button');insert.type='button';insert.textContent=aiText('Insérer dans le fichier ouvert','أدرجها في الملف المفتوح');insert.onclick=()=>{if(!current){aiAddMessage(aiText('Ouvre un projet avant d’insérer une image.','افتح مشروعًا قبل إدراج الصورة.'));return;}insertAtCursor('<img alt="Image créée avec Yaya AI" src="data:image/png;base64,'+result.image+'">');save();aiAddMessage(aiText('✓ Image insérée dans le code.','✓ تم إدراج الصورة في الكود.'));};box.append(insert);aiMessages.append(box);aiMessages.scrollTop=aiMessages.scrollHeight;
        }else{
          const result=await aiRequest('/api/chat',{message:prompt,history:aiHistory.slice(-10),project:aiProjectContext(),language:window.LANG==='ar'?'ar':'fr'});
          const reply=String(result.reply||aiText('Je n’ai pas reçu de réponse.','لم أتلقّ ردًا.'));
          aiAddMessage(reply);
          aiHistory.push({role:'user',content:prompt},{role:'assistant',content:reply});
          (Array.isArray(result.changes)?result.changes:[]).slice(0,5).forEach(change=>{const card=document.createElement('div');card.className='yc-ai-msg assistant';const title=document.createElement('strong');title.textContent=aiText('Fichier proposé : ','الملف المقترح: ')+String(change.path||'');const preview=document.createElement('pre');preview.textContent=String(change.content||'').slice(0,1400);const apply=document.createElement('button');apply.type='button';apply.textContent=aiText('Appliquer ce fichier','تطبيق هذا الملف');apply.onclick=()=>aiApplyChange(change);card.append(title,preview,apply);aiMessages.append(card);});
          aiMessages.scrollTop=aiMessages.scrollHeight;
        }
      }catch(err){aiAddMessage(aiText('Erreur : ','خطأ: ')+(err?.message||String(err)));}finally{aiStatus.textContent='';aiPanel.querySelector('.ai-send').disabled=false;}
    }
    aiOpen.onclick=()=>{aiPanel.classList.toggle('show');if(aiPanel.classList.contains('show'))aiPrompt.focus();};
    aiPanel.querySelector('.ai-close').onclick=()=>aiPanel.classList.remove('show');
    aiPanel.querySelector('.ai-settings').onclick=()=>{const box=aiPanel.querySelector('.yc-ai-settings');box.hidden=!box.hidden;aiPanel.querySelector('#ycAiEndpoint').value=aiBaseUrl();aiPanel.querySelector('#ycAiCode').value=aiAccessCode();};
    aiPanel.querySelector('.ai-save-endpoint').onclick=()=>{localStorage.setItem(aiEndpointKey,aiPanel.querySelector('#ycAiEndpoint').value.trim());localStorage.setItem(aiCodeKey,aiPanel.querySelector('#ycAiCode').value.trim());aiAddMessage(aiText('Paramètres enregistrés sur cet appareil.','تم حفظ الإعدادات على هذا الجهاز.'));aiPanel.querySelector('.yc-ai-settings').hidden=true;};
    aiPanel.querySelector('.ai-chat-mode').onclick=()=>aiSetMode('chat');aiPanel.querySelector('.ai-image-mode').onclick=()=>aiSetMode('image');aiPanel.querySelector('.yc-ai-form').addEventListener('submit',aiSend);
    aiAddMessage(aiText('Salut ! Je suis Yaya AI. Je peux t’aider à coder, corriger ton projet et créer des images. Configure le serveur sécurisé avec ⚙ pour commencer.','مرحبًا! أنا يايـا AI. أستطيع مساعدتك في البرمجة وإصلاح مشروعك وإنشاء الصور. ابدأ بإعداد الخادم الآمن من ⚙.'));
    aiSetMode('chat');

    let projects=read(),current=null,activeFile='index.html',renameProject=null,popup=null,popupFrame=null,navToken='';
    function notify(text){app.querySelector('.notice').textContent=text;}
    function persist(){if(!write(projects))notify(tr('Stockage plein : impossible d’enregistrer.','مساحة التخزين ممتلئة: تعذّر الحفظ.'));}
    let loadedKey='';/* identifie le fichier actuellement affiché dans l'éditeur : évite d'écraser un autre fichier/projet avec un éditeur vide ou périmé */
    function save(){if(!current||loadedKey!==current.id+'|'+activeFile)return;current.files[activeFile]=area.value;current.updated=Date.now();persist();}
    function renderFiles(){fileList.replaceChildren();Object.keys(current.files).sort((a,b)=>a.localeCompare(b)).forEach(path=>{const b=document.createElement('button');b.className='file'+(path===activeFile?' selected':'');b.textContent='📄 '+path;b.onclick=()=>selectFile(path);fileList.append(b);});}
    function selectFile(path){save();if(typeof current.files[path]!=='string')return;activeFile=path;area.value=current.files[path];loadedKey=current.id+'|'+path;app.querySelector('.filename').textContent=path;renderFiles();if(typeof updateEditorMeta==='function')updateEditorMeta();}
    function renderHome(){cards.replaceChildren();if(!projects.length){const p=document.createElement('p');p.className='hint';p.textContent=tr('Aucun dossier pour le moment.','لا توجد مجلدات بعد.');cards.append(p);return;}[...projects].sort((a,b)=>(b.updated||0)-(a.updated||0)).forEach(project=>{const card=document.createElement('article');card.className='card';const title=document.createElement('strong');title.textContent='📁 '+project.name;const info=document.createElement('p');info.className='hint';const count=Object.keys(project.files||{}).length;info.textContent=tr(count+(count>1?' fichiers':' fichier'),count+' ملفات');const actions=document.createElement('div');actions.className='actions';const open=document.createElement('button');open.className='primary';open.textContent=tr('Ouvrir','فتح');open.onclick=()=>openProject(project.id);const rename=document.createElement('button');rename.textContent=tr('Renommer','إعادة تسمية');rename.onclick=()=>{renameProject=project;app.querySelector('.rename-value').value=project.name;app.querySelector('.backdrop').classList.add('show');};const del=document.createElement('button');del.className='danger';del.textContent=tr('Supprimer','حذف');del.onclick=()=>{if(confirm(tr('Supprimer ce dossier et ses fichiers de ce navigateur ?','هل تريد حذف هذا المجلد وملفاته من هذا المتصفح؟'))){projects=projects.filter(p=>p.id!==project.id);persist();renderHome();}};actions.append(open,rename,del);card.append(title,info,actions);cards.append(card);});}
    function refreshLang(){
      launch.textContent=tr('Créer un jeu','إنشاء لعبة');
      app.setAttribute('aria-label',tr('Atelier de jeux','ورشة الألعاب'));
      app.querySelector('.ycw-brand').textContent=tr('🎮 Atelier de jeux','🎮 ورشة الألعاب');
      app.querySelector('.new').textContent=tr('＋ Nouveau dossier','＋ مجلد جديد');
      app.querySelector('.full').textContent=tr('⛶ Plein écran','⛶ ملء الشاشة');
      app.querySelector('.home-title').textContent=tr('Mes projets','مشاريعي');
      app.querySelector('.home-intro').innerHTML=tr('Crée un dossier puis ajoute tes fichiers. Exemple : <code>pages/aide.html</code>.','أنشئ مجلدًا ثم أضف ملفاتك. مثال: <code>pages/aide.html</code>.');
      app.querySelector('.project-name').placeholder=tr('Nom du dossier','اسم المجلد');
      app.querySelector('.create-btn').textContent=tr('Créer le dossier','إنشاء المجلد');
      app.querySelector('.files-hint').textContent=tr('Fichiers du dossier','ملفات المجلد');
      app.querySelector('.add-hint').textContent=tr('Ajoute un fichier .html, .css ou .js','أضف ملف .html أو .css أو .js');
      app.querySelector('.file-name').placeholder=tr('ex. pages/aide.html','pages/aide.html');
      app.querySelector('.add-btn').setAttribute('aria-label',tr('Ajouter','إضافة'));
      app.querySelector('.open-game').textContent=tr('↗ Ouvrir le jeu','↗ فتح اللعبة');
      area.setAttribute('aria-label',tr('Écris ton code ici','اكتب الكود هنا'));
      app.querySelector('.notice').textContent=tr('Les dossiers sont enregistrés dans ce navigateur.','تُحفظ المجلدات في هذا المتصفح فقط.');
      app.querySelector('.back').textContent=tr('← Mes dossiers','→ مجلداتي');
      app.querySelector('.exit').textContent=tr('Quitter l’atelier','إغلاق الورشة');
      app.querySelector('.rename-title').textContent=tr('Renommer le dossier','إعادة تسمية المجلد');
      app.querySelector('.cancel').textContent=tr('Annuler','إلغاء');
      app.querySelector('.save-btn').textContent=tr('Enregistrer','حفظ');
      renderHome();
    }
    function openProject(id){current=projects.find(p=>p.id===id);if(!current)return;current.files=current.files||{};Object.keys(STARTERS).forEach(name=>{if(typeof current.files[name]!=='string')current.files[name]=STARTERS[name];});activeFile='index.html';home.hidden=true;work.hidden=false;app.querySelector('.back').hidden=false;app.querySelector('.project-title').textContent='📁 '+current.name;selectFile(activeFile);}
    function addFile(raw){const path=validPath(raw);if(!path){notify(tr('Nom invalide : utilise un chemin finissant par .html, .css ou .js.','اسم غير صالح: استخدم مسارًا ينتهي بـ .html أو .css أو .js.'));return false;}if(Object.hasOwn(current.files,path)){notify(tr('Ce fichier existe déjà.','هذا الملف موجود بالفعل.'));return false;}const ext=path.split('.').pop().toLowerCase(),homeHref='../'.repeat(path.split('/').length-1)+'index.html';current.files[path]=ext==='html'?'<!doctype html>\n<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nouvelle page</title></head><body>\n  <h1>Ma nouvelle page</h1>\n  <a href="'+homeHref+'">Retour au jeu</a>\n</body></html>':'/* Nouveau fichier : '+path+' */\n';persist();renderFiles();selectFile(path);return true;}
    function makeDocument(path,token){const source=current.files[path];if(typeof source!=='string')return {title:tr('Page introuvable','الصفحة غير موجودة'),html:'<!doctype html><meta charset="utf-8"><h1>'+tr('Page introuvable','الصفحة غير موجودة')+'</h1><p>'+esc(path)+'</p>'};const doc=new DOMParser().parseFromString(source,'text/html');doc.querySelectorAll('base').forEach(el=>el.remove());if(path==='index.html'){if(typeof current.files['style.css']==='string'&&!doc.querySelector('link[rel~="stylesheet"],style')){const l=doc.createElement('link');l.rel='stylesheet';l.setAttribute('href','style.css');doc.head.append(l);}if(typeof current.files['game.js']==='string'&&!doc.querySelector('script')){const sc=doc.createElement('script');sc.setAttribute('src','game.js');doc.body.append(sc);}}doc.querySelectorAll('link[rel~="stylesheet"][href]').forEach(link=>{const href=link.getAttribute('href');if(!href||/^(?:[a-z]+:|\/\/|#|data:)/i.test(href))return;const asset=normalizePath(href,path);if(typeof current.files[asset]!=='string')return;const style=doc.createElement('style');style.textContent=current.files[asset];link.replaceWith(style);});doc.querySelectorAll('script[src]').forEach(script=>{const src=script.getAttribute('src');if(!src||/^(?:[a-z]+:|\/\/|#|data:)/i.test(src)){script.remove();return;}const asset=normalizePath(src,path);if(typeof current.files[asset]!=='string'){script.remove();return;}const inline=doc.createElement('script');inline.textContent=current.files[asset].replace(/<\/script/gi,'<\\/script');script.replaceWith(inline);});const csp=doc.createElement('meta');csp.httpEquiv='Content-Security-Policy';csp.content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'";doc.head.prepend(csp);const router=doc.createElement('script');router.textContent=`document.addEventListener('click',function(e){var a=e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');if(!h||h[0]==='#'||/^(?:[a-z]+:|\\/\\/|mailto:|tel:)/i.test(h))return;e.preventDefault();window.parent.postMessage({type:'yc-game-nav',token:${JSON.stringify(token)},path:h,from:${JSON.stringify(path)}},'*')});`;doc.body.append(router);return {title:doc.title||current.name,html:'<!doctype html>\n'+doc.documentElement.outerHTML};}
    function onPopupMessage(event){if(!popupFrame||event.source!==popupFrame.contentWindow||!current||event.data?.type!=='yc-game-nav'||event.data?.token!==navToken)return;const next=normalizePath(event.data.path,event.data.from||'index.html');if(next&&typeof current.files[next]==='string')openGame(next);else notify(tr('Page introuvable : ','الصفحة غير موجودة: ')+(next||event.data.path));}
    function ensurePopup(){if(popup&&!popup.closed&&popupFrame&&popupFrame.isConnected)return true;popup=window.open('about:blank','yc-game-preview');if(!popup){notify(tr('Autorise les fenêtres pop-up pour ouvrir le jeu.','اسمح بالنوافذ المنبثقة لفتح اللعبة.'));return false;}navToken='t'+Math.random().toString(36).slice(2)+Date.now().toString(36);const d=popup.document;d.title=current?.name||'YayaCode';d.head.replaceChildren();d.body.replaceChildren();d.documentElement.style.cssText='margin:0;height:100%';d.body.style.cssText='margin:0;height:100%;overflow:hidden;background:#111318';const frame=d.createElement('iframe');frame.setAttribute('sandbox','allow-scripts');frame.setAttribute('referrerpolicy','no-referrer');frame.setAttribute('title',tr('Aperçu isolé du jeu','معاينة معزولة للعبة'));frame.style.cssText='display:block;width:100%;height:100%;border:0;background:#fff';d.body.append(frame);popupFrame=frame;popup.addEventListener('message',onPopupMessage);return true;}
    function openGame(path){save();const target=normalizePath(path||'index.html','index.html')||'index.html';if(!ensurePopup())return;const built=makeDocument(target,navToken);popup.document.title=built.title;popupFrame.srcdoc=built.html;popup.focus();}
    const editorMeta=app.querySelector('.editor-meta');
    function updateEditorMeta(){const before=area.value.slice(0,area.selectionStart),lines=before.split('\n');editorMeta.textContent='Ln '+lines.length+', Col '+(lines[lines.length-1].length+1);}
    function insertAtCursor(value,back=0){const start=area.selectionStart,end=area.selectionEnd;area.setRangeText(value,start,end,'end');if(back)area.setSelectionRange(start+value.length-back,start+value.length-back);area.dispatchEvent(new Event('input',{bubbles:true}));}
    area.addEventListener('input',()=>{save();updateEditorMeta();});
    ['click','keyup','select'].forEach(type=>area.addEventListener(type,updateEditorMeta));
    area.addEventListener('keydown',e=>{
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){e.preventDefault();save();notify(tr('✓ Projet enregistré dans ce navigateur.','✓ تم حفظ المشروع في هذا المتصفح.'));return;}
      if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();openGame('index.html');return;}
      if(e.key==='Enter'&&/\.html$/i.test(activeFile)&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
        const start=area.selectionStart,end=area.selectionEnd;
        const lineStart=area.value.lastIndexOf('\n',start-1)+1;
        const lineEnd=area.value.indexOf('\n',end)===-1?area.value.length:area.value.indexOf('\n',end);
        const line=area.value.slice(lineStart,lineEnd);
        if(line.trim()==='!'){
          e.preventDefault();
          const boilerplate='<!DOCTYPE html>\n<html lang="fr">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Ma page</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  \n  <script src="game.js"></script>\n</body>\n</html>';
          area.setRangeText(boilerplate,lineStart,lineEnd,'end');
          const bodyCursor=lineStart+boilerplate.indexOf('  \n')+2;
          area.setSelectionRange(bodyCursor,bodyCursor);
          area.dispatchEvent(new Event('input',{bubbles:true}));
          updateEditorMeta();
          notify(tr('✓ Structure HTML créée automatiquement !','✓ تم إنشاء هيكل HTML تلقائيًا!'));
          return;
        }
      }
      if(e.key==='Tab'){e.preventDefault();insertAtCursor('  ');return;}
      const pairs={'(' : ')','[':']','{':'}','"':'"',"'":"'","\u0060":"\u0060"};
      if(pairs[e.key]&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&area.selectionStart===area.selectionEnd){e.preventDefault();insertAtCursor(e.key+pairs[e.key],1);return;}
      if([')',']','}'].includes(e.key)&&area.selectionStart===area.selectionEnd&&area.value[area.selectionStart]===e.key){e.preventDefault();area.setSelectionRange(area.selectionStart+1,area.selectionStart+1);return;}
      if(e.key==='Enter'&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
        const start=area.selectionStart,end=area.selectionEnd,before=area.value.slice(0,start),after=area.value.slice(end),line=before.slice(before.lastIndexOf('\n')+1),indent=(line.match(/^\s*/)||[''])[0];
        let extra='';
        if(/[({[]\s*$/.test(line))extra='  ';
        if(extra&&/^[ \t]*[})\]]/.test(after)) {e.preventDefault();insertAtCursor('\n'+indent+extra+'\n'+indent,1+indent.length);return;}
        e.preventDefault();insertAtCursor('\n'+indent+extra);return;
      }
    });
    updateEditorMeta();
    app.querySelector('.project-form').addEventListener('submit',e=>{e.preventDefault();const name=app.querySelector('.project-name').value.trim();if(!name)return;const project={id:'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,7),name,updated:Date.now(),files:{...STARTERS}};projects.push(project);persist();e.target.reset();renderHome();openProject(project.id);});
    app.querySelector('.add-file').addEventListener('submit',e=>{e.preventDefault();const input=app.querySelector('.file-name');if(addFile(input.value))input.value='';});
    app.querySelector('.open-game').onclick=()=>openGame('index.html');
    app.querySelector('.back').onclick=()=>{save();current=null;work.hidden=true;home.hidden=false;app.querySelector('.back').hidden=true;renderHome();};app.querySelector('.new').onclick=()=>{current=null;work.hidden=true;home.hidden=false;app.querySelector('.back').hidden=true;renderHome();app.querySelector('.project-name').focus();};
    app.querySelector('.exit').onclick=()=>{save();app.classList.remove('open');if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});launch.focus();};app.querySelector('.full').onclick=()=>{if(!document.fullscreenElement)app.requestFullscreen?.().catch(()=>{});else document.exitFullscreen?.().catch(()=>{});};
    app.querySelector('.rename').addEventListener('submit',e=>{e.preventDefault();const name=app.querySelector('.rename-value').value.trim();if(name&&renameProject){renameProject.name=name;if(current?.id===renameProject.id)app.querySelector('.project-title').textContent='📁 '+name;persist();renderHome();}app.querySelector('.backdrop').classList.remove('show');});app.querySelector('.cancel').onclick=()=>app.querySelector('.backdrop').classList.remove('show');
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&app.classList.contains('open')){if(app.querySelector('.backdrop').classList.contains('show'))app.querySelector('.backdrop').classList.remove('show');else app.querySelector('.exit').click();}});
    launch.onclick=()=>{projects=read();renderHome();home.hidden=false;work.hidden=true;app.classList.add('open');};
    refreshLang();document.addEventListener('langchange',refreshLang);
    try{
      const params=new URLSearchParams(location.search);
      const pid=params.get('project');
      if(pid){
        projects=read();
        if(projects.some(p=>p.id===pid)){app.classList.add('open');openProject(pid);}
        else if(params.has('workshop')){renderHome();app.classList.add('open');}
      }else if(params.get('workshop')==='1'){
        projects=read();renderHome();home.hidden=false;work.hidden=true;app.classList.add('open');
      }
    }catch(_){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();
