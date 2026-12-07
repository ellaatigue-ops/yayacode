// Lightweight, context-aware autocomplete for the project workspace textarea.
(function () {
  'use strict';
  const ITEMS = {
    js: [
      ['console.log()', 'Afficher une valeur', 'console.log(${1:valeur});'],
      ['const', 'Déclarer une constante', 'const ${1:nom} = ${2:valeur};'],
      ['let', 'Déclarer une variable modifiable', 'let ${1:nom} = ${2:valeur};'],
      ['function', 'Créer une fonction', 'function ${1:nom}(${2:}) {\n  ${3}\n}'],
      ['if', 'Tester une condition', 'if (${1:condition}) {\n  ${2}\n}'],
      ['if / else', 'Choisir entre deux cas', 'if (${1:condition}) {\n  ${2}\n} else {\n  ${3}\n}'],
      ['for', 'Répéter avec un compteur', 'for (let i = 0; i < ${1:10}; i++) {\n  ${2}\n}'],
      ['for...of', 'Parcourir une liste', 'for (const ${1:item} of ${2:liste}) {\n  ${3}\n}'],
      ['addEventListener', 'Réagir à un événement', '${1:element}.addEventListener("${2:click}", (event) => {\n  ${3}\n});'],
      ['querySelector', 'Trouver un élément HTML', 'document.querySelector("${1:#id}")'],
      ['textContent', 'Modifier le texte affiché', '${1:element}.textContent = ${2:texte};'],
      ['Math.random()', 'Générer un nombre aléatoire', 'Math.random()'],
      ['setTimeout()', 'Lancer du code après un délai', 'setTimeout(() => {\n  ${1}\n}, ${2:1000});'],
      ['array', 'Créer une liste', 'const ${1:items} = [${2}];'],
      ['comment', 'Ajouter un commentaire', '// ${1:explication}']
    ],
    html: [
      ['<div>', 'Bloc de contenu', '<div>\n  ${1}\n</div>'],
      ['<section>', 'Section de page', '<section>\n  <h2>${1:Titre}</h2>\n  ${2}\n</section>'],
      ['<h1>', 'Titre principal', '<h1>${1:Mon titre}</h1>'],
      ['<p>', 'Paragraphe', '<p>${1:Mon texte}</p>'],
      ['<button>', 'Bouton cliquable', '<button id="${1:play}">${2:Cliquer}</button>'],
      ['<a>', 'Lien vers une page', '<a href="${1:index.html}">${2:Retour}</a>'],
      ['<img>', 'Image', '<img src="${1:image.png}" alt="${2:Description}">'],
      ['<ul>', 'Liste à puces', '<ul>\n  <li>${1:Élément}</li>\n</ul>'],
      ['<input>', 'Champ de saisie', '<input type="${1:text}" id="${2:name}" placeholder="${3:Écris ici}">'],
      ['<script>', 'Charger un fichier JavaScript', '<script src="${1:game.js}"></script>'],
      ['<link>', 'Charger une feuille de style', '<link rel="stylesheet" href="${1:style.css}">'],
      ['<main>', 'Contenu principal', '<main>\n  ${1}\n</main>']
    ],
    css: [
      ['color:', 'Couleur du texte', 'color: ${1:#333};'],
      ['background:', 'Couleur ou fond', 'background: ${1:#ffffff};'],
      ['display: flex;', 'Aligner avec Flexbox', 'display: flex;\nalign-items: center;\njustify-content: center;'],
      ['display: grid;', 'Créer une grille', 'display: grid;\ngrid-template-columns: repeat(${1:2}, 1fr);\ngap: ${2:1rem};'],
      ['padding:', 'Espace intérieur', 'padding: ${1:1rem};'],
      ['margin:', 'Espace extérieur', 'margin: ${1:1rem};'],
      ['border-radius:', 'Arrondir les coins', 'border-radius: ${1:8px};'],
      ['font-size:', 'Taille du texte', 'font-size: ${1:1rem};'],
      ['width:', 'Largeur', 'width: ${1:100%};'],
      ['min-height:', 'Hauteur minimale', 'min-height: ${1:100vh};'],
      ['transition:', 'Animation douce', 'transition: ${1:all 0.2s ease};']
    ]
  };
  const style = document.createElement('style');
  style.textContent = `.yc-suggest{position:fixed;z-index:20000;width:min(360px,calc(100vw - 20px));max-height:min(260px,45vh);overflow:auto;padding:5px;background:#1e222b;color:#e8edf5;border:1px solid #485263;border-radius:8px;box-shadow:0 12px 32px #0009;font:13px/1.35 system-ui,sans-serif;direction:ltr;text-align:left}.yc-suggest[hidden]{display:none}.yc-suggest button{display:flex;width:100%;align-items:center;justify-content:space-between;gap:12px;padding:7px 9px;border:0;border-radius:5px;background:transparent;color:inherit;text-align:left;cursor:pointer;font:inherit}.yc-suggest button[aria-selected="true"],.yc-suggest button:hover{background:#30425a}.yc-suggest strong{font-family:ui-monospace,monospace;font-size:12px}.yc-suggest small{color:#aeb9ca;text-align:right}.yc-suggest .yc-suggest-help{padding:5px 8px;color:#99a5b6;font-size:11px}`;
  (document.head || document.documentElement).appendChild(style);
  const menu=document.createElement('div');menu.className='yc-suggest';menu.hidden=true;menu.setAttribute('role','listbox');document.body.appendChild(menu);
  let editor=null,matches=[],selected=0,replacement=null;
  function languageFor(area){const name=area.closest('main')?.querySelector('.filename')?.textContent||'';const ext=name.split('.').pop().toLowerCase();return ext==='html'?'html':ext==='css'?'css':'js';}
  function activePrefix(area,language){const pos=area.selectionStart,before=area.value.slice(0,pos),line=before.slice(before.lastIndexOf('\n')+1);if(language==='html'){const m=line.match(/<([\w-]*)$/);if(m)return {query:m[1],start:pos-m[0].length,openTag:true};}if(language==='css'){const m=line.match(/(?:^|[;{]\s*)([\w-]*)$/);if(m)return {query:m[1],start:pos-m[1].length};}const m=line.match(/([\w$.-]+)$/);if(m)return {query:m[1],start:pos-m[1].length};return null;}
  function place(area){const r=area.getBoundingClientRect(),before=area.value.slice(0,area.selectionStart),lines=before.split('\n'),line=lines.length-1,col=lines[lines.length-1].length,cs=getComputedStyle(area),lh=parseFloat(cs.lineHeight)||22,cw=(parseFloat(cs.fontSize)||15)*.62;const x=Math.min(r.right-370,Math.max(r.left+8,r.left+(parseFloat(cs.paddingLeft)||16)+col*cw-area.scrollLeft));const y=Math.min(innerHeight-80,Math.max(r.top+8,r.top+(parseFloat(cs.paddingTop)||16)+(line+1)*lh-area.scrollTop));menu.style.left=x+'px';menu.style.top=y+'px';}
  function close(){menu.hidden=true;menu.replaceChildren();matches=[];replacement=null;editor=null;}
  function accept(item){if(!editor||!replacement)return;const target=editor,plain=item[2].replace(/\$\{\d+:([^}]*)\}/g,'$1').replace(/\$\{\d+\}/g,'');const start=replacement.start,end=target.selectionStart;target.setRangeText(plain,start,end,'end');target.dispatchEvent(new Event('input',{bubbles:true}));target.focus();close();}
  function draw(area,list,range){const host=document.fullscreenElement||document.body;if(menu.parentNode!==host)host.appendChild(menu);editor=area;matches=list.slice(0,9);replacement=range;selected=0;const ar=window.LANG==='ar';menu.setAttribute('aria-label',ar?'اقتراحات الكود':'Suggestions de code');menu.replaceChildren();matches.forEach((item,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','option');b.setAttribute('aria-selected',i===0?'true':'false');const label=document.createElement('strong');label.textContent=item[0];const desc=document.createElement('small');desc.textContent=item[1];b.append(label,desc);b.addEventListener('mousedown',e=>{e.preventDefault();accept(item);});menu.append(b);});const help=document.createElement('div');help.className='yc-suggest-help';help.dir='auto';help.textContent=ar?'↑ ↓ للاختيار · Enter أو Tab للإدراج · Esc للإغلاق':'↑ ↓ choisir · Entrée ou Tab insérer · Échap fermer';menu.append(help);menu.hidden=false;place(area);}
  function refresh(area){if(!area?.matches('.ycw textarea')||!area.isConnected)return close();const language=languageFor(area),prefix=activePrefix(area,language);if(!prefix||(!prefix.query&&!prefix.openTag)){return close();}const q=prefix.query.toLowerCase();const key=item=>item[0].replace(/^</,'').toLowerCase();const starts=ITEMS[language].filter(item=>key(item).startsWith(q));const contains=ITEMS[language].filter(item=>!key(item).startsWith(q)&&item[0].toLowerCase().includes(q));const found=[...starts,...contains];found.length?draw(area,found,prefix):close();}
  document.addEventListener('input',e=>{if(e.target.matches?.('.ycw textarea'))refresh(e.target);});
  document.addEventListener('focusout',e=>{if(e.target===editor)close();});
  document.addEventListener('keydown',e=>{const area=e.target;if(!area.matches?.('.ycw textarea')){if(e.key==='Escape'&&!menu.hidden){e.preventDefault();e.stopPropagation();close();}return;}if(menu.hidden)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();e.stopPropagation();selected=(selected+(e.key==='ArrowDown'?1:matches.length-1))%matches.length;[...menu.querySelectorAll('[role=option]')].forEach((el,i)=>el.setAttribute('aria-selected',i===selected?'true':'false'));menu.querySelector('[aria-selected="true"]')?.scrollIntoView({block:'nearest'});}else if((e.key==='Enter'&&!e.ctrlKey&&!e.metaKey&&!e.altKey)||e.key==='Tab'){if(matches[selected]){e.preventDefault();e.stopPropagation();accept(matches[selected]);}}else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();}},true);
  document.addEventListener('click',e=>{if(!menu.contains(e.target)&&e.target!==editor)close();});
  window.addEventListener('resize',()=>{if(editor&&!menu.hidden)place(editor);});
})();
