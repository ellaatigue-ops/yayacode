/* Yaya AI global : assistant flottant et conversations locales (bilingue FR / AR) */
(function(){
'use strict';
if(document.getElementById('yc-global-ai'))return;
const ENDPOINT='https://tight-mode-d9b4.laatiguemedghaith.workers.dev',CHATS_KEY='yc-global-ai-chats-v1',ENDPOINT_KEY='yc-ai-endpoint-v1',CODE_KEY='yc-ai-code-v1';
const lang=()=>window.LANG==='ar'?'ar':'fr',t=(fr,ar)=>lang()==='ar'?ar:fr;
let mode='chat',busy=false,activeId=null,chats=[];

function compactForStorage(list){
  return list.slice(0,30).map(c=>({
    id:c.id,
    title:String(c.title||'').slice(0,60),
    created:c.created||Date.now(),
    messages:(Array.isArray(c.messages)?c.messages:[]).slice(-40).map(m=>{
      if(m&&m.image)return {role:'assistant',text:String(m.text||'').slice(0,500),imageOmitted:true};
      return {role:m?.role==='user'?'user':'assistant',text:String(m?.text||'').slice(0,4000),...(m?.imageOmitted?{imageOmitted:true}:{})};
    })
  }));
}

let needsCleanup=false;
try{
  const saved=JSON.parse(localStorage.getItem(CHATS_KEY)||'[]');
  if(Array.isArray(saved)){
    chats=saved.map(c=>({
      ...c,
      messages:(Array.isArray(c.messages)?c.messages:[]).map(m=>{
        if(m&&m.image){needsCleanup=true;return {role:'assistant',text:m.text||'',imageOmitted:true};}
        return m;
      })
    }));
  }
}catch(_){}
const save=()=>{try{localStorage.setItem(CHATS_KEY,JSON.stringify(compactForStorage(chats)));}catch(_){}};
if(needsCleanup)save();

const makeId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const root=document.createElement('div');root.id='yc-global-ai';
root.innerHTML='<button class="yc-ai-fab" type="button" title="Yaya AI">✨</button><section class="yc-ai-window" role="dialog" aria-label="Yaya AI" hidden><header class="ycg-head"><div><strong>✨ Yaya AI</strong><small class="ycg-sub"></small></div><button class="ycg-close" type="button">×</button></header><div class="ycg-layout"><aside class="ycg-sidebar"><button class="ycg-new" type="button"></button><div class="ycg-list"></div><small class="ycg-local"></small></aside><main class="ycg-main"><div class="ycg-toolbar"><button class="ycg-chat-mode active" type="button"></button><button class="ycg-image-mode" type="button"></button></div><div class="ycg-messages" aria-live="polite"></div><form class="ycg-form"><textarea rows="2" maxlength="3500" dir="auto"></textarea><div class="ycg-sendrow"><span class="ycg-status"></span><button type="submit"></button></div></form></main></div></section>';
document.body.append(root);
const style=document.createElement('style');
style.textContent='\
#yc-global-ai{font:14px/1.5 system-ui,-apple-system,"Segoe UI","Noto Sans Arabic",sans-serif;color:#f5f3ff}#yc-global-ai *{box-sizing:border-box}#yc-global-ai [hidden]{display:none!important}\
.yc-ai-fab{position:fixed;z-index:9997;inset-inline-end:24px;bottom:24px;width:62px;height:62px;border:2px solid #a99aff;border-radius:50%;background:linear-gradient(145deg,#7857f5,#4c35b8);color:white;font-size:27px;box-shadow:0 8px 28px #30207855;cursor:pointer;display:grid;place-items:center;transition:transform .18s,box-shadow .18s}.yc-ai-fab:hover{transform:translateY(-3px) scale(1.04);box-shadow:0 12px 32px #30207877}\
.yc-ai-window{position:fixed;z-index:9998;inset-inline-end:24px;bottom:98px;width:min(760px,calc(100vw - 32px));height:min(650px,calc(100dvh - 125px));min-height:350px;background:#171923;border:1px solid #6757b8;border-radius:18px;box-shadow:0 20px 70px #11182766;overflow:hidden;display:flex;flex-direction:column}\
.ycg-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px;background:linear-gradient(110deg,#28213f,#24283a);border-bottom:1px solid #39334f}.ycg-head strong{display:block;font-size:17px}.ycg-sub{display:block;color:#c4bddf;font-size:11px}.ycg-close{width:34px;height:34px;border:1px solid #625a7d;border-radius:9px;background:#343044;color:white;font-size:23px;line-height:1;cursor:pointer}\
.ycg-layout{display:grid;grid-template-columns:205px minmax(0,1fr);grid-template-rows:minmax(0,1fr);flex:1;min-height:0;overflow:hidden}.ycg-sidebar{display:flex;flex-direction:column;gap:9px;min-height:0;padding:12px;background:#1d202b;border-inline-end:1px solid #353747}.ycg-new,.ycg-sendrow button{border:0;border-radius:9px;background:#0b7a70;color:white;font-weight:700;padding:10px 12px;cursor:pointer}.ycg-list{display:flex;flex-direction:column;gap:5px;overflow:auto;min-height:0}.ycg-thread{width:100%;border:1px solid transparent;border-radius:8px;background:transparent;color:#d8d4e9;text-align:start;padding:8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer}.ycg-thread.active{background:#37304f;border-color:#7664bd;color:#fff}.ycg-local{margin-top:auto;color:#9995ad;font-size:10px}\
.ycg-main{display:flex;flex-direction:column;min-width:0;min-height:0;height:100%;overflow:hidden;background:#171923}.ycg-toolbar{display:flex;gap:7px;padding:10px;border-bottom:1px solid #353747}.ycg-toolbar button{flex:1;padding:8px;border:1px solid #484458;border-radius:8px;background:#252633;color:#ddd8ef;cursor:pointer}.ycg-toolbar button.active{background:#4c3b83;border-color:#8d7add;color:#fff}.ycg-messages{display:flex;flex-direction:column;gap:10px;flex:1 1 0%;height:0;min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;touch-action:pan-y;padding:14px;scrollbar-gutter:stable}.ycg-msg{max-width:92%;padding:10px 12px;border-radius:12px;background:#292c39;color:#f1eff9;white-space:pre-wrap;overflow-wrap:anywhere;text-align:start}.ycg-msg.user{align-self:flex-end;background:#483a78}.ycg-msg.assistant{align-self:flex-start}.ycg-msg img{display:block;max-width:100%;max-height:340px;object-fit:contain;border-radius:9px;margin-top:8px}.ycg-msg a{display:inline-block;margin-top:8px;color:#c7baff}.ycg-msg .ycg-note{display:block;margin-top:6px;font-size:11px;color:#b8b2cc}\
.ycg-form{padding:10px;border-top:1px solid #353747;background:#1e202b}.ycg-form textarea{display:block;width:100%;resize:vertical;min-height:58px;max-height:120px;border:1px solid #55546a;border-radius:9px;background:#11131b;color:#fff;padding:10px;font:14px/1.5 system-ui,"Noto Sans Arabic",sans-serif}.ycg-sendrow{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px}.ycg-status{font-size:11px;color:#b8b2cc}.ycg-sendrow button:disabled{opacity:.55;cursor:wait}\
@media(max-width:560px){.yc-ai-fab{inset-inline-end:15px;bottom:15px;width:56px;height:56px}.yc-ai-window{inset-inline-end:8px;bottom:80px;width:calc(100vw - 16px);height:min(650px,calc(100dvh - 96px));min-height:320px}.ycg-layout{grid-template-columns:118px minmax(0,1fr)}.ycg-sidebar{padding:8px 6px}.ycg-thread{font-size:11px;padding:7px 5px}.ycg-new{font-size:11px;padding:8px 4px}.ycg-local{font-size:9px}.ycg-messages{padding:9px}.ycg-msg{font-size:13px;max-width:97%}}@media(prefers-reduced-motion:reduce){.yc-ai-fab{transition:none}}';
document.head.append(style);
const $=s=>root.querySelector(s),win=$('.yc-ai-window'),messages=$('.ycg-messages'),input=$('.ycg-form textarea'),status=$('.ycg-status'),send=$('.ycg-sendrow button');

function active(){return chats.find(c=>c.id===activeId)||null;}
function addText(text,who){const el=document.createElement('div');el.className='ycg-msg '+who;el.dir='auto';el.textContent=text;messages.append(el);requestAnimationFrame(()=>{messages.scrollTop=messages.scrollHeight;});return el;}
function newChat(){const c={id:makeId(),title:t('Nouvelle conversation','محادثة جديدة'),messages:[],created:Date.now()};chats.unshift(c);activeId=c.id;save();renderList();renderMessages();input.focus();}
function renderList(){const list=$('.ycg-list');list.replaceChildren();chats.forEach(c=>{const b=document.createElement('button');b.type='button';b.className='ycg-thread'+(c.id===activeId?' active':'');b.textContent='💬 '+c.title;b.title=c.title;b.onclick=()=>{activeId=c.id;renderList();renderMessages();};list.append(b);});}
function renderMessages(){
  messages.replaceChildren();
  const c=active();
  if(!c){addText(t('Bienvenue ! Commence une nouvelle conversation.','مرحبًا! ابدأ محادثة جديدة.'),'assistant');return;}
  if(!c.messages.length)addText(t('Salut ! Je suis Yaya AI. Pose-moi une question, demande du code ou crée une image.','مرحبًا! أنا Yaya AI. اسألني أو اطلب كودًا أو أنشئ صورة.'),'assistant');
  c.messages.forEach(m=>{
    if(m.image){
      const el=addText(m.text||t('Image créée :','تم إنشاء الصورة:'),'assistant');
      const img=document.createElement('img');img.src='data:image/png;base64,'+m.image;img.alt=t('Image créée par Yaya AI','صورة أنشأها Yaya AI');el.append(img);
      img.addEventListener('load',()=>{messages.scrollTop=messages.scrollHeight;});
      if(m.image.length<2500000){const a=document.createElement('a');a.href=img.src;a.download='yaya-ai-image.png';a.textContent=t('Télécharger l’image','تنزيل الصورة');el.append(a);}
    }else if(m.imageOmitted){
      const el=addText(m.text||t('Image créée :','تم إنشاء الصورة:'),'assistant');
      const note=document.createElement('span');note.className='ycg-note';
      note.textContent=t('🖼️ Image affichée durant la session précédente (non conservée pour préserver l’espace du navigateur).','🖼️ صورة عُرضت في جلسة سابقة (لا تُحفظ في المتصفح لتوفير مساحة التخزين لمشاريعك).');
      el.append(note);
    }else{
      addText(m.text,m.role==='user'?'user':'assistant');
    }
  });
}
function setMode(next){
  mode=next;
  $('.ycg-chat-mode').classList.toggle('active',mode==='chat');
  $('.ycg-image-mode').classList.toggle('active',mode==='image');
  input.placeholder=mode==='image'?t('Décris l’image à créer…','صف الصورة التي تريد إنشاءها…'):t('Écris à Yaya AI…','اكتب إلى Yaya AI…');
  send.textContent=mode==='image'?t('Créer ✨','أنشئ ✨'):t('Envoyer ➤','إرسال ➤');
}
function refreshLang(){
  $('.yc-ai-fab').setAttribute('aria-label',t('Ouvrir Yaya AI','افتح Yaya AI'));
  $('.ycg-sub').textContent=t('Votre assistant intelligent','مساعدك الذكي');
  $('.ycg-close').setAttribute('aria-label',t('Fermer','إغلاق'));
  $('.ycg-new').textContent=t('＋ Nouveau chat','＋ محادثة جديدة');
  $('.ycg-list').setAttribute('aria-label',t('Conversations','المحادثات'));
  $('.ycg-local').textContent=t('Chats enregistrés sur cet appareil','المحادثات محفوظة على هذا الجهاز');
  $('.ycg-chat-mode').textContent=t('💬 Discussion','💬 محادثة');
  $('.ycg-image-mode').textContent=t('🎨 Image','🎨 صورة');
  setMode(mode);
  renderMessages();
}
async function request(path,payload){
  const base=(localStorage.getItem(ENDPOINT_KEY)||ENDPOINT).trim().replace(/\/+$/,'');
  const headers={'Content-Type':'application/json'};
  const code=(localStorage.getItem(CODE_KEY)||'').trim();
  if(code)headers['X-Yaya-Code']=code;
  const r=await fetch(base+path,{method:'POST',headers,body:JSON.stringify(payload)});
  let data={};try{data=await r.json();}catch(_){}
  if(!r.ok)throw new Error(data.error||t('Erreur HTTP ','خطأ HTTP ')+r.status);
  return data;
}
async function submit(e){
  e.preventDefault();if(busy)return;
  const prompt=input.value.trim();if(!prompt)return;
  if(!active())newChat();
  const c=active();
  if(c.messages.length===0)c.title=prompt.slice(0,34)+(prompt.length>34?'…':'');
  c.messages.push({role:'user',text:prompt});
  save();renderList();renderMessages();
  input.value='';busy=true;send.disabled=true;status.textContent=t('Yaya AI réfléchit…','Yaya AI يفكر…');
  try{
    if(mode==='image'){
      const data=await request('/api/image',{prompt});
      if(!data.image)throw new Error(t('Aucune image reçue.','لم يتم استلام صورة.'));
      c.messages.push({role:'assistant',text:t('Voici ton image :','هذه صورتك:'),image:data.image});
    }else{
      const history=c.messages.filter(m=>!m.image&&!m.imageOmitted).slice(-16).map(m=>({role:m.role==='assistant'?'assistant':'user',content:String(m.text||'').slice(0,3500)}));
      const data=await request('/api/chat',{message:prompt,history:history.slice(0,-1),project:null,language:lang()});
      const reply=String(data.reply||t('Je n’ai pas reçu de réponse.','لم أتلقّ ردًا.'));
      c.messages.push({role:'assistant',text:reply});
    }
    save();renderList();renderMessages();
  }catch(err){
    c.messages.push({role:'assistant',text:t('Erreur : ','خطأ: ')+(err&&err.message?err.message:String(err))});
    save();renderMessages();
  }finally{
    busy=false;send.disabled=false;status.textContent='';input.focus();
  }
}
$('.yc-ai-fab').addEventListener('click',()=>{win.hidden=!win.hidden;if(!win.hidden){if(!active()){if(chats.length){activeId=chats[0].id;renderList();renderMessages();}else newChat();}input.focus();}});
$('.ycg-close').addEventListener('click',()=>win.hidden=true);
$('.ycg-new').addEventListener('click',newChat);
$('.ycg-chat-mode').addEventListener('click',()=>setMode('chat'));
$('.ycg-image-mode').addEventListener('click',()=>setMode('image'));
$('.ycg-form').addEventListener('submit',submit);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!win.hidden)win.hidden=true;});
document.addEventListener('langchange',refreshLang);
renderList();refreshLang();
})();