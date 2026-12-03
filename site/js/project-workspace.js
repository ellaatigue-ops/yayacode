// Atelier de jeux avec dossiers et fichiers locaux (stockés dans le navigateur).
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
    if (!/^[\p{L}\p{N}_. -]+(?:\/[\p{L}\p{N}_. -]+)*\.(html|css|js)$/iu.test(path)) return '';
    return path;
  }
  function normalizePath(path, from) {
    const parts = (path.startsWith('/') ? [] : from.split('/').slice(0, -1));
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
      .ycw{position:fixed;inset:0;z-index:10000;background:#111318;color:#e5e7eb;display:none;flex-direction:column;font:14px/1.5 system-ui,sans-serif}.ycw.open{display:flex}.ycw *{box-sizing:border-box}.ycw button,.ycw input{font:inherit}.ycw button{padding:7px 11px;background:#292d35;color:#f3f4f6;border:1px solid #454a54;border-radius:6px;cursor:pointer}.ycw button:hover{background:#393f49}.ycw .primary{background:#087c58;border-color:#087c58}.ycw .danger{border-color:#87404a}.ycw header,.ycw footer{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 14px;background:#20232a;flex:none}.ycw .actions{display:flex;gap:7px;flex-wrap:wrap}.ycw .body{flex:1;min-height:0;display:grid;grid-template-columns:230px minmax(0,1fr) minmax(280px,42%)}.ycw aside{overflow:auto;background:#191b20;padding:12px;border-right:1px solid #393d46}.ycw main{min-width:0;min-height:0;display:flex;flex-direction:column}.ycw .list{display:grid;gap:6px;margin-top:12px}.ycw .file,.ycw .project{width:100%;text-align:left;overflow-wrap:anywhere}.ycw .selected{outline:2px solid #1689d4}.ycw .editor-head{display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:#23262d}.ycw textarea{flex:1;min-height:0;width:100%;resize:none;border:0;outline:0;padding:14px;background:#17191f;color:#e5e7eb;font:13px/1.6 ui-monospace,Consolas,monospace;tab-size:2}.ycw .preview{border:0;border-left:1px solid #393d46;background:white;width:100%;height:100%}.ycw .preview-wrap{min-height:0;overflow:auto;background:white}.ycw .create{display:flex;gap:6px}.ycw input{min-width:0;width:100%;padding:8px;background:#111318;color:white;border:1px solid #454a54;border-radius:6px}.ycw .hint{color:#a7abb4;font-size:12px;margin:10px 0}.ycw .console{height:92px;overflow:auto;padding:6px 12px;background:#17191f;color:#d6d7dc;font:12px ui-monospace,monospace}.ycw .console div{white-space:pre-wrap;overflow-wrap:anywhere}.ycw .error{color:#ff8585}.ycw .notice{padding:6px 12px;color:#cbd5e1}.ycw .home{max-width:900px;margin:auto;padding:24px;width:100%}.ycw .cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px;margin:18px 0}.ycw .card{padding:14px;background:#1c1e23;border:1px solid #373b44;border-radius:9px;overflow-wrap:anywhere}.ycw .card .actions{margin-top:12px}.ycw .backdrop{position:fixed;inset:0;z-index:10001;background:#000a;display:none;align-items:center;justify-content:center;padding:16px}.ycw .backdrop.show{display:flex}.ycw .dialog{width:min(480px,100%);background:#22252c;padding:20px;border:1px solid #454a54;border-radius:10px}.ycw .dialog h2{margin-top:0}.ycw .dialog .actions{justify-content:flex-end;margin-top:12px}
      @media(max-width:850px){.ycw .body{grid-template-columns:150px minmax(0,1fr);grid-template-rows:minmax(0,1fr) 38vh}.ycw aside{grid-row:1/3}.ycw .preview-wrap{grid-column:2}.ycw .preview{border-left:0;border-top:1px solid #393d46}}
      @media(max-width:520px){.ycw header,.ycw footer{padding:7px}.ycw .body{grid-template-columns:112px minmax(0,1fr);grid-template-rows:minmax(0,1fr) 34vh}.ycw .ycw-label{display:none}.ycw .home{padding:14px}.ycw .create{flex-direction:column}}
    `;
    document.head.appendChild(style);

    const app = document.createElement('section');
    app.className = 'ycw'; app.setAttribute('role','dialog'); app.setAttribute('aria-modal','true'); app.setAttribute('aria-label','Atelier de jeux');
    app.innerHTML = `
      <header><strong>🎮 Atelier de jeux</strong><div class="actions"><button class="new">＋ Nouveau dossier</button><button class="full">⛶ Plein écran</button></div></header>
      <section class="home"><h1>Mes projets</h1><p>Crée un dossier, puis ajoute les fichiers de ton jeu. Exemple : crée <code>pages/aide.html</code> et ouvre-le depuis le HTML avec <code>&lt;a href="pages/aide.html"&gt;Aide&lt;/a&gt;</code>.</p>
        <form class="create"><input class="project-name" maxlength="50" required placeholder="Nom du dossier, ex. Mon jeu"><button class="primary">Créer le dossier</button></form><div class="cards"></div></section>
      <section class="body" hidden><aside><strong class="project-title"></strong><p class="hint">Fichiers du dossier</p><div class="list"></div><p class="hint">Ajoute un fichier avec son chemin et son extension : <code>pages/aide.html</code>, <code>css/extra.css</code> ou <code>js/bonus.js</code>.</p><form class="create add-file"><input class="file-name" required placeholder="ex. pages/aide.html"><button class="primary">＋</button></form></aside>
        <main><div class="editor-head"><span class="active-name"></span><div class="actions"><button class="run primary">▶ Lancer</button></div></div><textarea spellcheck="false" aria-label="Éditeur du fichier"></textarea><div class="console"><div class="console-lines"></div></div></main>
        <div class="preview-wrap"><div class="editor-head"><span>Aperçu (dossier local)</span><div class="actions"><button class="refresh">↻</button></div></div><iframe class="preview" title="Aperçu sécurisé" sandbox="allow-scripts"></iframe></div>
      </section>
      <footer><span class="notice">Les dossiers sont enregistrés dans ce navigateur (localStorage), pas dans GitHub.</span><div class="actions"><button class="back" hidden>← Mes projets</button><button class="exit">Quitter</button></div></footer>
      <div class="backdrop"><form class="dialog rename"><h2>Renommer le dossier</h2><input class="rename-value" maxlength="50" required><div class="actions"><button type="button" class="cancel">Annuler</button><button class="primary">Enregistrer</button></div></form></div>`;
    document.body.appendChild(app);

    const home = app.querySelector('.home'), body = app.querySelector('.body'), cards = app.querySelector('.cards');
    const fileList = app.querySelector('.list'), area = app.querySelector('textarea'), preview = app.querySelector('iframe');
    const consoleLines = app.querySelector('.console-lines'), pathLabel = app.querySelector('.active-name');
    let projects = readProjects(), current = null, activeFile = 'index.html', previewPath = 'index.html', renameProject = null;

    function save() {
      if (!current) return;
      if (activeFile && area) current.files[activeFile] = area.value;
      current.updated = Date.now();
      if (!writeProjects(projects)) notify('Le stockage du navigateur est plein : le fichier n’a pas pu être enregistré.');
    }
    function notify(text) { app.querySelector('.notice').textContent = text; }
    function renderHome() {
      cards.replaceChildren();
      if (!projects.length) { const p=document.createElement('p');p.className='hint';p.textContent='Aucun dossier pour le moment.';cards.append(p);return; }
      [...projects].sort((a,b)=>(b.updated||0)-(a.updated||0)).forEach(project=>{
        const card=document.createElement('article');card.className='card';
        const title=document.createElement('strong');title.textContent='📁 '+project.name;
        const info=document.createElement('p');info.className='hint';info.textContent=Object.keys(project.files||{}).length+' fichiers';
        const actions=document.createElement('div');actions.className='actions';
        const open=document.createElement('button');open.className='primary';open.textContent='Ouvrir';open.onclick=()=>openProject(project.id);
        const rename=document.createElement('button');rename.textContent='Renommer';rename.onclick=()=>showRename(project);
        const remove=document.createElement('button');remove.className='danger';remove.textContent='Supprimer';remove.onclick=()=>{if(confirm('Supprimer le dossier « '+project.name+' » et ses fichiers de ce navigateur ?')){projects=projects.filter(p=>p.id!==project.id);writeProjects(projects);renderHome();}};
        actions.append(open,rename,remove);card.append(title,info,actions);cards.append(card);
      });
    }
    function openProject(id) {
      current=projects.find(p=>p.id===id);if(!current)return;
      current.files=current.files||{};Object.keys(STARTERS).forEach(name=>{if(typeof current.files[name]!=='string')current.files[name]=STARTERS[name];});
      activeFile=Object.keys(current.files).includes('index.html')?'index.html':Object.keys(current.files)[0];
      home.hidden=true;body.hidden=false;app.querySelector('.back').hidden=false;
      app.querySelector('.project-title').textContent='📁 '+current.name;
      renderFiles();selectFile(activeFile);runPreview();
    }
    function renderFiles() {
      fileList.replaceChildren();
      Object.keys(current.files).sort((a,b)=>a.localeCompare(b)).forEach(path=>{
        const button=document.createElement('button');button.className='file'+(path===activeFile?' selected':'');button.textContent='📄 '+path;button.onclick=()=>selectFile(path);fileList.append(button);
      });
    }
    function selectFile(path) {
      save();if(typeof current.files[path]!=='string')return;
      activeFile=path;area.value=current.files[path];pathLabel.textContent=path;renderFiles();
    }
    function addFile(raw) {
      const path=validPath(raw);
      if(!path){notify('Nom invalide. Utilise un chemin se terminant par .html, .css ou .js, sans ..');return false;}
      if(Object.hasOwn(current.files,path)){notify('Ce fichier existe déjà.');return false;}
      const ext=path.split('.').pop().toLowerCase();current.files[path]=ext==='html'?'<!doctype html>\n<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nouvelle page</title></head><body>\n  <h1>Ma nouvelle page</h1>\n  <a href="index.html">Retour au jeu</a>\n</body></html>':'/* Nouveau fichier '+path+' */\n';
      save();renderFiles();selectFile(path);notify('Fichier créé : '+path);return true;
    }
    function showRename(project) { renameProject=project;app.querySelector('.rename-value').value=project.name;app.querySelector('.backdrop').classList.add('show');app.querySelector('.rename-value').focus(); }

    function previewDocument(path) {
      const source=current.files[path];
      if(typeof source!=='string')return '<!doctype html><meta charset="utf-8"><h1>Fichier introuvable</h1><p>'+esc(path)+'</p><a href="index.html">Retour</a>';
      const parser=new DOMParser();const doc=parser.parseFromString(source,'text/html');
      doc.querySelectorAll('base').forEach(el=>el.remove());
      doc.querySelectorAll('link[rel~="stylesheet"][href]').forEach(link=>{
        const href=link.getAttribute('href');if(!href||/^(?:[a-z]+:|\/\/|#|data:)/i.test(href))return;
        const asset=normalizePath(href,path);if(typeof current.files[asset]!=='string')return;
        const styleEl=doc.createElement('style');styleEl.textContent=current.files[asset];link.replaceWith(styleEl);
      });
      doc.querySelectorAll('script[src]').forEach(script=>{
        const src=script.getAttribute('src');if(!src||/^(?:[a-z]+:|\/\/|#|data:)/i.test(src)){script.remove();return;}
        const asset=normalizePath(src,path);if(typeof current.files[asset]!=='string'){script.remove();return;}
        const inline=doc.createElement('script');inline.textContent=current.files[asset].replace(/<\/script/gi,'<\\/script');script.replaceWith(inline);
      });
      const csp=doc.createElement('meta');csp.httpEquiv='Content-Security-Policy';csp.content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'";doc.head.prepend(csp);
      const router=doc.createElement('script');router.textContent=`document.addEventListener('click',function(e){var a=e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');if(!h||h[0]==='#'||/^(?:[a-z]+:|\\/\\/|mailto:|tel:)/i.test(h))return;e.preventDefault();parent.postMessage({type:'yc-file-nav',path:h,from:${JSON.stringify(path)}},'*')});`;
      doc.body.append(router);
      return '<!doctype html>\n'+doc.documentElement.outerHTML;
    }
    function runPreview(path) {
      if(!current)return;save();previewPath=path||'index.html';consoleLines.replaceChildren();
      const target=normalizePath(previewPath,'index.html')||'index.html';
      preview.srcdoc=previewDocument(target);previewPath=target;
    }
    area.addEventListener('input',save);
    area.addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();area.setRangeText('  ',area.selectionStart,area.selectionEnd,'end');area.dispatchEvent(new Event('input'));}if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();runPreview();}});
    app.querySelector('.create:not(.add-file)').addEventListener('submit',e=>{e.preventDefault();const name=app.querySelector('.project-name').value.trim();if(!name)return;const project={id:'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,7),name,updated:Date.now(),files:{...STARTERS}};projects.push(project);writeProjects(projects);e.target.reset();renderHome();openProject(project.id);});
    app.querySelector('.add-file').addEventListener('submit',e=>{e.preventDefault();const input=app.querySelector('.file-name');if(addFile(input.value))input.value='';});
    app.querySelector('.run').onclick=()=>runPreview();app.querySelector('.refresh').onclick=()=>runPreview();
    app.querySelector('.back').onclick=()=>{save();current=null;preview.srcdoc='';body.hidden=true;home.hidden=false;app.querySelector('.back').hidden=true;renderHome();};
    app.querySelector('.new').onclick=()=>{current=null;body.hidden=true;home.hidden=false;app.querySelector('.back').hidden=true;renderHome();app.querySelector('.project-name').focus();};
    app.querySelector('.exit').onclick=()=>{save();preview.srcdoc='';app.classList.remove('open');if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});launch.focus();};
    app.querySelector('.full').onclick=()=>{if(!document.fullscreenElement)app.requestFullscreen?.().catch(()=>{});else document.exitFullscreen?.().catch(()=>{});};
    app.querySelector('.rename').addEventListener('submit',e=>{e.preventDefault();const name=app.querySelector('.rename-value').value.trim();if(name&&renameProject){renameProject.name=name;if(current?.id===renameProject.id)app.querySelector('.project-title').textContent='📁 '+name;writeProjects(projects);renderHome();}app.querySelector('.backdrop').classList.remove('show');});
    app.querySelector('.cancel').onclick=()=>app.querySelector('.backdrop').classList.remove('show');
    preview.addEventListener('load',()=>{});
    window.addEventListener('message',event=>{
      if(event.source!==preview.contentWindow||!current||!event.data||event.data.type!=='yc-file-nav')return;
      const next=normalizePath(event.data.path,event.data.from||previewPath);
      if(next&&typeof current.files[next]==='string')runPreview(next);else notify('Page introuvable : '+(next||event.data.path));
    });
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&app.classList.contains('open')){if(app.querySelector('.backdrop').classList.contains('show'))app.querySelector('.backdrop').classList.remove('show');else app.querySelector('.exit').click();}});
    launch.addEventListener('click',()=>{projects=readProjects();renderHome();home.hidden=false;body.hidden=true;app.classList.add('open');});
    renderHome();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();
