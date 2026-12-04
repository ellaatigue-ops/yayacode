// Atelier de jeux : projets et fichiers locaux conservés dans le navigateur.
(function () {
  'use strict';
  const STORAGE_KEY = 'yc-game-projects-v1';
  const STARTERS = {
    'index.html': '<main class="game">\n  <h1>🎮 Mon jeu</h1>\n  <p>Score : <strong id="score">0</strong></p>\n  <button id="play">Clique-moi !</button>\n</main>',
    'style.css': 'body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #dbeafe; font-family: system-ui, sans-serif; }\n.game { padding: 2rem; background: white; border-radius: 1rem; text-align: center; }\nbutton { padding: .8rem 1.2rem; cursor: pointer; }',
    'game.js': 'let score = 0;\ndocument.querySelector("#play").addEventListener("click", () => {\n  score++;\n  document.querySelector("#score").textContent = score;\n});'
  };
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  function readProjects() {
    try { const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); return Array.isArray(data) ? data : []; }
    catch (_) { return []; }
  }
  function writeProjects(projects) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(projects)); return true; }
    catch (_) { return false; }
  }
  function validPath(raw) {
    const path = String(raw || '').trim().replace(/\\/g, '/').replace(/^\/+|\/+$/g, '');
    if (!path || path.length > 120 || path.split('/').some(part => !part || part === '.' || part === '..')) return '';
    return /^[\p{L}\p{N}_. -]+(?:\/[\p{L}\p{N}_. -]+)*\.(html|css|js)$/iu.test(path) ? path : '';
  }
  function normalizePath(path, from) {
    path = String(path || '').split(/[?#]/, 1)[0];
    const parts = path.startsWith('/') ? [] : String(from || 'index.html').split('/').slice(0, -1);
    for (const part of path.replace(/^\//, '').split('/')) {
      if (!part || part === '.') continue;
      if (part === '..') { if (parts.length) parts.pop(); else return ''; }
      else parts.push(part);
    }
    return parts.join('/');
  }

  function setup() {
    const oldLaunch = document.getElementById('startCodingButton');
    if (!oldLaunch || document.getElementById('ycWorkspaceLaunch')) return;
    document.getElementById('playgroundBackdrop')?.remove();
    const launch = document.createElement('button');
    launch.type = 'button'; launch.id = 'ycWorkspaceLaunch'; launch.className = oldLaunch.className;
    launch.textContent = 'Créer un jeu'; oldLaunch.replaceWith(launch);

    const style = document.createElement('style');
    style.textContent = `
      .ycw{position:fixed;inset:0;z-index:10000;background:#111318;color:#e5e7eb;display:none;flex-direction:column;font:14px/1.5 system-ui,sans-serif}.ycw.open{display:flex}.ycw *{box-sizing:border-box}.ycw [hidden]{display:none!important}
      .ycw button,.ycw input{font:inherit}.ycw button{padding:8px 12px;background:#292d35;color:#f3f4f6;border:1px solid #454a54;border-radius:6px;cursor:pointer}.ycw button:hover{background:#393f49}.ycw .primary{background:#087c58;border-color:#087c58}.ycw .danger{border-color:#87404a}
      .ycw header,.ycw footer{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 14px;background:#20232a;flex:none}.ycw .actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.ycw .workspace{flex:1;min-height:0;display:grid;grid-template-columns:220px minmax(0,1fr)}
      .ycw aside{overflow:auto;background:#191b20;padding:14px 10px;border-right:1px solid #393d46}.ycw main{min-width:0;min-height:0;display:flex;flex-direction:column}.ycw .file-list{display:grid;gap:5px;margin:10px 0}.ycw .file{width:100%;text-align:left;overflow-wrap:anywhere}.ycw .selected{outline:2px solid #1689d4}.ycw .editor-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 14px;background:#23262d;flex:none}.ycw .filename{overflow-wrap:anywhere;color:#cbd5e1}.ycw textarea{display:block;flex:1;min-height:0;width:100%;resize:none;border:0;outline:0;padding:24px;background:#17191f;color:#f1f5f9;font:16px/1.75 ui-monospace,Consolas,monospace;tab-size:2;white-space:pre;overflow:auto}.ycw .hint{color:#a7abb4;font-size:12px;margin:10px 0}.ycw .create{display:flex;gap:6px}.ycw input{min-width:0;width:100%;padding:9px;background:#111318;color:white;border:1px solid #454a54;border-radius:6px}.ycw .notice{padding:5px 12px;color:#cbd5e1}.ycw .home{max-width:980px;margin:auto;padding:24px;width:100%;overflow:auto}.ycw .cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px;margin:18px 0}.ycw .card{padding:14px;background:#1c1e23;border:1px solid #373b44;border-radius:9px;overflow-wrap:anywhere}.ycw .card .actions{margin-top:12px}.ycw code{color:#a7f3d0}
      .ycw .result-layer{position:fixed;inset:0;z-index:2;background:#090a0deF;display:flex;flex-direction:column;padding:clamp(8px,2vw,24px)}.ycw .result-window{flex:1;min-height:0;width:min(1100px,100%);margin:0 auto;background:#fff;border:1px solid #59616e;border-radius:10px;overflow:hidden;display:flex;flex-direction:column}.ycw .result-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;background:#23262d;flex:none}.ycw .preview{border:0;background:white;width:100%;height:100%;flex:1;min-height:0}.ycw .console{max-height:100px;overflow:auto;padding:5px 12px;background:#17191f;color:#d6d7dc;font:12px ui-monospace,monospace}.ycw .console div{white-space:pre-wrap;overflow-wrap:anywhere}.ycw .backdrop{position:fixed;inset:0;z-index:3;background:#000a;display:none;align-items:center;justify-content:center;padding:16px}.ycw .backdrop.show{display:flex}.ycw .dialog{width:min(480px,100%);background:#22252c;padding:20px;border:1px solid #454a54;border-radius:10px}.ycw .dialog h2{margin-top:0}.ycw .dialog .actions{justify-content:flex-end;margin-top:12px}
      @media(max-width:650px){.ycw header,.ycw footer{padding:7px}.ycw .workspace{grid-template-columns:125px minmax(0,1fr)}.ycw aside{padding:10px 6px}.ycw textarea{padding:14px 10px;font-size:14px}.ycw .ycw-label,.ycw .notice{display:none}.ycw .home{padding:14px}.ycw .create{flex-direction:column}.ycw .editor-head{padding:7px}.ycw header .actions{gap:4px}.ycw button{padding:7px 8px}}
    `;
    document.head.appendChild(style);

    const app = document.createElement('section');
    app.className = 'ycw'; app.setAttribute('role','dialog'); app.setAttribute('aria-modal','true'); app.setAttribute('aria-label','Atelier de jeux');
    app.innerHTML = `
      <header><strong>🎮 Atelier de jeux</strong><div class="actions"><button class="new">＋ Nouveau dossier</button><button class="full">⛶ Plein écran</button></div></header>
      <section class="home"><h1>Mes projets</h1><p>Crée un dossier puis ajoute tes fichiers. Exemple : ajoute <code>pages/aide.html</code> et utilise <code>&lt;a href="pages/aide.html"&gt;Aide&lt;/a&gt;</code>.</p><form class="create project-form"><input class="project-name" maxlength="50" required placeholder="Nom du dossier, ex. Mon jeu"><button class="primary">Créer le dossier</button></form><div class="cards"></div></section>
      <section class="workspace" hidden><aside><strong class="project-title"></strong><p class="hint">Fichiers du dossier</p><div class="file-list"></div><p class="hint">Chemin + extension : <code>pages/aide.html</code>, <code>css/extra.css</code>, <code>js/bonus.js</code>.</p><form class="create add-file"><input class="file-name" required placeholder="ex. pages/aide.html"><button class="primary" aria-label="Ajouter un fichier">＋</button></form></aside>
        <main><div class="editor-head"><span class="filename"></span><div class="actions"><button class="show-result primary">▶ Voir le résultat</button></div></div><textarea spellcheck="false" aria-label="Éditeur de code"></textarea></main>
      </section>
      <section class="result-layer" hidden aria-label="Résultat du projet"><div class="result-window"><div class="result-bar"><span class="result-title">Résultat : index.html</span><div class="actions"><button class="refresh">↻ Actualiser</button><button class="hide-result">← Retour au code</button></div></div><iframe class="preview" title="Résultat du projet" sandbox="allow-scripts"></iframe><div class="console"></div></div></section>
      <footer><span class="notice">Dossiers enregistrés dans ce navigateur (localStorage), pas dans GitHub.</span><div class="actions"><button class="back" hidden>← Mes dossiers</button><button class="exit">Quitter l’atelier</button></div></footer>
      <div class="backdrop"><form class="dialog rename"><h2>Renommer le dossier</h2><input class="rename-value" maxlength="50" required><div class="actions"><button type="button" class="cancel">Annuler</button><button class="primary">Enregistrer</button></div></form></div>`;
    document.body.appendChild(app);

    const home=app.querySelector('.home'), workspace=app.querySelector('.workspace'), cards=app.querySelector('.cards');
    const fileList=app.querySelector('.file-list'), area=app.querySelector('textarea'), preview=app.querySelector('.preview');
    const consoleBox=app.querySelector('.console'), resultLayer=app.querySelector('.result-layer');
    let projects=readProjects(),current=null,activeFile='index.html',previewPath='index.html',renameProject=null;
    function notify(text){app.querySelector('.notice').textContent=text;}
    function save(){if(!current)return;if(activeFile)current.files[activeFile]=area.value;current.updated=Date.now();if(!writeProjects(projects))notify('Le stockage du navigateur est plein : impossible d’enregistrer.');}
    function renderHome(){
      cards.replaceChildren();if(!projects.length){const p=document.createElement('p');p.className='hint';p.textContent='Aucun dossier pour le moment.';cards.append(p);return;}
      [...projects].sort((a,b)=>(b.updated||0)-(a.updated||0)).forEach(project=>{const card=document.createElement('article');card.className='card';const title=document.createElement('strong');title.textContent='📁 '+project.name;const info=document.createElement('p');info.className='hint';info.textContent=Object.keys(project.files||{}).length+' fichiers';const actions=document.createElement('div');actions.className='actions';const open=document.createElement('button');open.className='primary';open.textContent='Ouvrir';open.onclick=()=>openProject(project.id);const rename=document.createElement('button');rename.textContent='Renommer';rename.onclick=()=>showRename(project);const remove=document.createElement('button');remove.className='danger';remove.textContent='Supprimer';remove.onclick=()=>{if(confirm('Supprimer le dossier « '+project.name+' » et ses fichiers de ce navigateur ?')){projects=projects.filter(p=>p.id!==project.id);writeProjects(projects);renderHome();}};actions.append(open,rename,remove);card.append(title,info,actions);cards.append(card);});
    }
    function renderFiles(){fileList.replaceChildren();Object.keys(current.files).sort((a,b)=>a.localeCompare(b)).forEach(path=>{const button=document.createElement('button');button.className='file'+(path===activeFile?' selected':'');button.textContent='📄 '+path;button.onclick=()=>selectFile(path);fileList.append(button);});}
    function selectFile(path){save();if(typeof current.files[path]!=='string')return;activeFile=path;area.value=current.files[path];app.querySelector('.filename').textContent=path;renderFiles();}
    function openProject(id){current=projects.find(p=>p.id===id);if(!current)return;current.files=current.files||{};Object.keys(STARTERS).forEach(name=>{if(typeof current.files[name]!=='string')current.files[name]=STARTERS[name];});activeFile=Object.hasOwn(current.files,'index.html')?'index.html':Object.keys(current.files)[0];home.hidden=true;workspace.hidden=false;app.querySelector('.back').hidden=false;app.querySelector('.project-title').textContent='📁 '+current.name;renderFiles();selectFile(activeFile);}
    function addFile(raw){const path=validPath(raw);if(!path){notify('Nom invalide : utilise un chemin finissant par .html, .css ou .js.');return false;}if(Object.hasOwn(current.files,path)){notify('Ce fichier existe déjà.');return false;}const ext=path.split('.').pop().toLowerCase();current.files[path]=ext==='html'?'<!doctype html>\n<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nouvelle page</title></head><body>\n  <h1>Ma nouvelle page</h1>\n  <a href="index.html">Retour au jeu</a>\n</body></html>':'/* Nouveau fichier : '+path+' */\n';save();renderFiles();selectFile(path);notify('Fichier créé : '+path);return true;}
    function showRename(project){renameProject=project;app.querySelector('.rename-value').value=project.name;app.querySelector('.backdrop').classList.add('show');app.querySelector('.rename-value').focus();}
    function buildPage(path){
      const source=current.files[path];if(typeof source!=='string')return '<!doctype html><meta charset="utf-8"><h1>Fichier introuvable</h1><p>'+esc(path)+'</p><a href="index.html">Retour</a>';
      const doc=new DOMParser().parseFromString(source,'text/html');doc.querySelectorAll('base').forEach(el=>el.remove());
      doc.querySelectorAll('link[rel~="stylesheet"][href]').forEach(link=>{const href=link.getAttribute('href');if(!href||/^(?:[a-z]+:|\/\/|#|data:)/i.test(href))return;const file=normalizePath(href,path);if(typeof current.files[file]!=='string')return;const css=doc.createElement('style');css.textContent=current.files[file];link.replaceWith(css);});
      doc.querySelectorAll('script[src]').forEach(script=>{const src=script.getAttribute('src');if(!src||/^(?:[a-z]+:|\/\/|#|data:)/i.test(src)){script.remove();return;}const file=normalizePath(src,path);if(typeof current.files[file]!=='string'){script.remove();return;}const inline=doc.createElement('script');inline.textContent=current.files[file].replace(/<\/script/gi,'<\\/script');script.replaceWith(inline);});
      const csp=doc.createElement('meta');csp.httpEquiv='Content-Security-Policy';csp.content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'";doc.head.prepend(csp);
      const router=doc.createElement('script');router.textContent=`document.addEventListener('click',function(e){var a=e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');if(!h||h[0]==='#'||/^(?:[a-z]+:|\\/\\/|mailto:|tel:)/i.test(h))return;e.preventDefault();parent.postMessage({type:'yc-file-nav',path:h,from:${JSON.stringify(path)}},'*')});`;doc.body.append(router);return '<!doctype html>\n'+doc.documentElement.outerHTML;
    }
    function runPreview(path){if(!current)return;save();previewPath=normalizePath(path||'index.html','index.html')||'index.html';app.querySelector('.result-title').textContent='Résultat : '+previewPath;consoleBox.replaceChildren();preview.srcdoc=buildPage(previewPath);}
    function showResult(){save();runPreview(previewPath||'index.html');resultLayer.hidden=false;app.querySelector('.hide-result').focus();}
    function hideResult(){resultLayer.hidden=true;area.focus();}

    area.addEventListener('input',save);
    area.addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();area.setRangeText('  ',area.selectionStart,area.selectionEnd,'end');area.dispatchEvent(new Event('input'));}if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();showResult();}});
    app.querySelector('.project-form').addEventListener('submit',e=>{e.preventDefault();const name=app.querySelector('.project-name').value.trim();if(!name)return;const project={id:'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,7),name,updated:Date.now(),files:{...STARTERS}};projects.push(project);writeProjects(projects);e.target.reset();renderHome();openProject(project.id);});
    app.querySelector('.add-file').addEventListener('submit',e=>{e.preventDefault();const input=app.querySelector('.file-name');if(addFile(input.value))input.value='';});
    app.querySelector('.show-result').onclick=showResult;app.querySelector('.hide-result').onclick=hideResult;app.querySelector('.refresh').onclick=()=>runPreview(previewPath);
    app.querySelector('.back').onclick=()=>{save();current=null;preview.srcdoc='';resultLayer.hidden=true;workspace.hidden=true;home.hidden=false;app.querySelector('.back').hidden=true;renderHome();};
    app.querySelector('.new').onclick=()=>{current=null;workspace.hidden=true;home.hidden=false;app.querySelector('.back').hidden=true;renderHome();app.querySelector('.project-name').focus();};
    app.querySelector('.exit').onclick=()=>{save();preview.srcdoc='';resultLayer.hidden=true;app.classList.remove('open');if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});launch.focus();};
    app.querySelector('.full').onclick=()=>{if(!document.fullscreenElement)app.requestFullscreen?.().catch(()=>{});else document.exitFullscreen?.().catch(()=>{});};
    app.querySelector('.rename').addEventListener('submit',e=>{e.preventDefault();const name=app.querySelector('.rename-value').value.trim();if(name&&renameProject){renameProject.name=name;if(current?.id===renameProject.id)app.querySelector('.project-title').textContent='📁 '+name;writeProjects(projects);renderHome();}app.querySelector('.backdrop').classList.remove('show');});
    app.querySelector('.cancel').onclick=()=>app.querySelector('.backdrop').classList.remove('show');
    window.addEventListener('message',event=>{if(event.source!==preview.contentWindow||!current||!event.data||event.data.type!=='yc-file-nav')return;const next=normalizePath(event.data.path,event.data.from||previewPath);if(next&&typeof current.files[next]==='string')runPreview(next);else notify('Page introuvable : '+(next||event.data.path));});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&app.classList.contains('open')){if(app.querySelector('.backdrop').classList.contains('show'))app.querySelector('.backdrop').classList.remove('show');else if(!resultLayer.hidden)hideResult();else app.querySelector('.exit').click();}});
    launch.addEventListener('click',()=>{projects=readProjects();renderHome();home.hidden=false;workspace.hidden=true;resultLayer.hidden=true;app.classList.add('open');});
    renderHome();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();
