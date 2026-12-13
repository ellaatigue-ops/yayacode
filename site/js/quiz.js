// Logique du quiz / منطق المسابقة. Les textes sont dans quiz-data.js et dans t('fr','ar').
// Niveaux : 3 niveaux par catégorie. Le niveau 1 est ouvert ; le suivant s'ouvre avec au moins 70 % au niveau précédent.
// La progression est gardée seulement dans le navigateur (localStorage), sans aucune donnée personnelle.
const $=id=>document.getElementById(id);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const L=o=>o[LANG]||o.fr;
const PASS=0.7, STORE='yc-quiz-levels-v1', NB_LEVELS=3;
const LEVELS=[
  {icon:'🟢',fr:'Facile',ar:'سهل'},
  {icon:'🟡',fr:'Moyen',ar:'متوسط'},
  {icon:'🔴',fr:'Difficile',ar:'صعب'}
];
const levelName=i=>t(LEVELS[i].fr,LEVELS[i].ar);
const catQuestions=c=>c.levels.flat();
const all=Object.values(QUIZ).reduce((n,c)=>n+catQuestions(c).length,0);

// ---- Progression (localStorage) ----
function loadProgress(){
  try{const p=JSON.parse(localStorage.getItem(STORE)||'{}');return p&&typeof p==='object'?p:{};}catch(e){return {};}
}
function saveProgress(p){try{localStorage.setItem(STORE,JSON.stringify(p));}catch(e){}}
// Meilleur score gardé sous forme [bonnes réponses, nombre de questions].
function best(k,lvl){const p=loadProgress();const b=p[k]&&p[k][lvl];return Array.isArray(b)?b:null;}
function recordBest(k,lvl,score,total){
  const p=loadProgress();p[k]=p[k]||{};
  const b=p[k][lvl];
  if(!Array.isArray(b)||score/total>b[0]/b[1])p[k][lvl]=[score,total];
  saveProgress(p);
}
const passed=(k,lvl)=>{const b=best(k,lvl);return !!b&&b[0]/b[1]>=PASS;};
const unlocked=(k,lvl)=>lvl===0||passed(k,lvl-1);
// Étoiles : 1 pour 70 % ou plus, 2 pour 85 % ou plus, 3 pour un sans-faute.
function stars(k,lvl){const b=best(k,lvl);if(!b)return 0;const r=b[0]/b[1];return r===1?3:r>=.85?2:r>=PASS?1:0;}
function starsHtml(n){return '<span class="stars" aria-hidden="true">'+'★'.repeat(n)+'<span class="off">'+'★'.repeat(3-n)+'</span></span>';}
function starsLabel(n){return n?t(n+' étoile'+(n>1?'s':'')+' sur 3',n+' من 3 نجوم'):t('Pas encore d’étoile','لا نجوم بعد');}
const pct=x=>Math.round(x*100)+' %';

let qs=[],qi=0,score=0,catKey='',level=-1,answered=false,lastResult=null;

// ---- Écran 1 : catégories ----
function renderCats(){
  const cats=$('cats');cats.innerHTML='';
  const tile=(icon,name,sub,fn,color,extra)=>{const b=document.createElement('button');b.type='button';b.className='tile';
    b.style.cssText='border-inline:0;border-bottom:0;cursor:pointer;font:inherit;text-align:start'+(color?';--c:'+color:'');
    b.innerHTML='<div class="ico" aria-hidden="true">'+icon+'</div><h3>'+name+'</h3><p>'+sub+'</p>'+(extra||'');b.onclick=fn;cats.appendChild(b);};
  Object.entries(QUIZ).forEach(([k,c])=>{
    const done=[0,1,2].filter(l=>passed(k,l)).length;
    const st=[0,1,2].map(l=>stars(k,l)).reduce((a,b)=>a+b,0);
    const extra='<p class="catprog">'+(done===NB_LEVELS?'🏅 ':'')+t(done+' niveau'+(done>1?'x':'')+' réussi'+(done>1?'s':'')+' sur 3','نجحت في '+done+' من 3 مستويات')+(st?' · <span aria-hidden="true">★</span> '+st+'/9':'')+'</p>';
    const n=catQuestions(c).length;
    tile(c.icon,L(c.name),t(n+' questions · 3 niveaux',n+' سؤالًا · 3 مستويات'),()=>openLevels(k),null,extra);
  });
  tile('🎲',t('Un peu de tout','خليط من كل شيء'),t('15 questions au hasard parmi '+all+', tous niveaux',all+' سؤالًا، منها 15 عشوائيًا من كل المستويات'),()=>start('mix',-1),'var(--pink)');
}

// ---- Écran 2 : choix du niveau ----
function openLevels(k,focus){
  catKey=k;level=-1;
  $('quizStart').hidden=true;$('quizBox').hidden=true;$('quizEnd').hidden=true;$('quizLevels').hidden=false;
  renderLevels();
  if(focus!==false)$('lvlTitle').focus();
}
function renderLevels(){
  const c=QUIZ[catKey];
  $('lvlTitle').textContent=c.icon+' '+L(c.name);
  const box=$('levels');box.innerHTML='';
  for(let l=0;l<NB_LEVELS;l++){
    const open=unlocked(catKey,l),ok=passed(catKey,l),b=best(catKey,l),s=stars(catKey,l),n=c.levels[l].length;
    const btn=document.createElement('button');btn.type='button';
    btn.className='tile level'+(open?'':' locked')+(ok?' passed':'');
    btn.style.setProperty('--c',['var(--green)','var(--yellow)','var(--pink)'][l]);
    const lockHint=t('Réussis le niveau '+l+' avec au moins 70 % pour l’ouvrir.','انجح في المستوى '+l+' بنسبة 70% على الأقل لتفتحه.');
    let status;
    if(!open)status='<span class="badge lock">🔒 '+t('Verrouillé','مقفل')+'</span><span class="lvlhint">'+lockHint+'</span>';
    else if(ok)status='<span class="badge ok">✅ '+t('Réussi','ناجح')+'</span> '+starsHtml(s);
    else if(b)status='<span class="badge todo">'+t('À réussir','حاول مرة أخرى')+'</span>';
    else status='<span class="badge todo">▶ '+t('À jouer','العب الآن')+'</span>';
    const bestTxt=b?'<p class="lvlbest">'+t('Meilleur score','أفضل نتيجة')+' : '+b[0]+' / '+b[1]+' ('+pct(b[0]/b[1])+')</p>':'';
    btn.innerHTML='<div class="ico" aria-hidden="true">'+(open?LEVELS[l].icon:'🔒')+'</div>'+
      '<h3>'+t('Niveau','المستوى')+' '+(l+1)+' · '+levelName(l)+'</h3>'+
      '<p>'+t(n+' questions','عدد الأسئلة: '+n)+'</p>'+bestTxt+'<p class="lvlstatus">'+status+'</p>';
    btn.setAttribute('aria-label',t('Niveau','المستوى')+' '+(l+1)+', '+levelName(l)+'. '+(!open?t('Verrouillé. ','مقفل. ')+lockHint:ok?t('Réussi. ','ناجح. ')+starsLabel(s):t('Ouvert','مفتوح')));
    if(!open){btn.disabled=true;}
    else{const lv=l;btn.onclick=()=>start(catKey,lv);}
    box.appendChild(btn);
  }
  const allDone=[0,1,2].every(l=>passed(catKey,l));
  $('lvlBadge').hidden=!allDone;
}
$('lvlBack').onclick=()=>{$('quizLevels').hidden=true;$('quizStart').hidden=false;renderCats();};

// ---- Écran 3 : questions ----
function catLabel(){
  if(catKey==='mix')return t('🎲 Mélange','🎲 خليط');
  return QUIZ[catKey].icon+' '+L(QUIZ[catKey].name)+(level>=0?' · '+t('Niveau','المستوى')+' '+(level+1)+' · '+levelName(level):'');
}
function quitLabel(){return level>=0?t('Retour aux niveaux','رجوع إلى المستويات'):t('Retour aux catégories','رجوع إلى الفئات');}
function start(k,lv){
  catKey=k;level=lv;
  if(lv>=0&&!unlocked(k,lv)){openLevels(k);return;}
  qs=k==='mix'?shuffle(Object.values(QUIZ).flatMap(catQuestions)).slice(0,15):shuffle(QUIZ[k].levels[lv]);
  qi=0;score=0;lastResult=null;$('qScore').textContent=0;
  $('qQuit').textContent=quitLabel();
  $('quizStart').hidden=true;$('quizLevels').hidden=true;$('quizEnd').hidden=true;$('quizBox').hidden=false;show();
  $('qText').focus();
}
let order=[],picked=-1;
function show(){answered=false;picked=-1;order=shuffle(L(qs[qi]).o.map((_,i)=>i));render();}
// Affiche la question en cours (et son explication si on a déjà répondu) dans la langue active.
function render(){
  const q=L(qs[qi]);$('qCat').textContent=catLabel();
  $('qNum').textContent=t((qi+1)+' sur '+qs.length,(qi+1)+' من '+qs.length);$('qBar').style.width=(qi/qs.length*100)+'%';
  $('qText').textContent=q.q;$('qExplain').hidden=true;$('qNext').hidden=true;
  const box=$('qOpts');box.innerHTML='';
  order.forEach(i=>{
    const b=document.createElement('button');b.type='button';b.textContent=q.o[i];b.dataset.ok=i===0?'1':'';b.dataset.i=i;
    b.onclick=()=>answer(i);box.appendChild(b);
  });
  if(answered)paint(false);
}
function answer(i){
  if(answered)return;
  answered=true;picked=i;if(i===0){score++;$('qScore').textContent=score;}
  paint(true);
}
function paint(focusNext){
  const btns=[...$('qOpts').children];btns.forEach(x=>{x.disabled=true;if(x.dataset.ok)x.classList.add('right');else if(+x.dataset.i===picked)x.classList.add('wrong');});
  const right=btns.find(x=>x.dataset.ok).textContent;
  $('qExplain').textContent=(picked===0?t('✅ Bravo ! ','✅ صحيح! '):t('❌ La bonne réponse : '+right+'. ','❌ الجواب الصحيح: '+right+'. '))+L(qs[qi]).e;
  $('qExplain').hidden=false;$('qNext').hidden=false;nextLabel();if(focusNext)$('qNext').focus();
}
function nextLabel(){$('qNext').textContent=qi+1<qs.length?t('Question suivante →','السؤال التالي ←'):t('Voir le résultat 🏁','عرض النتيجة 🏁');}
$('qNext').onclick=()=>{qi++;if(qi<qs.length){show();$('qText').focus();}else end();};

// ---- Écran 4 : résultat ----
function endMsg(){const p=score/qs.length;
  return p===1?t('Excellent ! Score parfait 🏆','ممتاز! علامة كاملة 🏆'):p>=.7?t('Très bien ! 🌟','رائع جدًا! 🌟'):p>=.4?t('Pas mal ! Réessaie pour progresser 💪','جيد! حاول مرة أخرى لتتحسّن 💪'):t('Pas grave, chaque essai t’apprend quelque chose 📚','لا بأس، كل محاولة تعلّمك شيئًا جديدًا 📚');}
function end(){
  $('quizBox').hidden=true;$('quizEnd').hidden=false;
  $('endScore').textContent=score+' / '+qs.length;
  const k='yc-quiz-'+catKey;
  if(level>=0){
    const wasNext=level+1<NB_LEVELS&&unlocked(catKey,level+1);
    recordBest(catKey,level,score,qs.length);
    lastResult={unlockedNext:level+1<NB_LEVELS&&!wasNext&&unlocked(catKey,level+1)};
  }else lastResult=null;
  try{const b=+localStorage.getItem(k)||0;if(score>b)localStorage.setItem(k,score);}catch(e){}
  renderEnd();
  $('endTitle').focus();
}
function renderEnd(){
  $('endMsg').textContent=endMsg();
  const box=$('endLevel');box.innerHTML='';
  const isLevel=level>=0;
  $('endNext').hidden=true;$('endLevels').hidden=!isLevel;
  $('qBack').hidden=isLevel;
  if(!isLevel)return;
  const s=stars(catKey,level),p=score/qs.length,hasNext=level+1<NB_LEVELS;
  let html='<p class="endlvl">'+catLabel()+'</p>';
  if(p>=PASS){
    html+='<p class="endstars">'+starsHtml(s)+' <span>'+starsLabel(s)+'</span></p>';
    if(lastResult&&lastResult.unlockedNext)html+='<p class="unlock">🔓 '+t('Bravo ! Le niveau '+(level+2)+' ('+levelName(level+1)+') est débloqué !','أحسنت! فُتح المستوى '+(level+2)+' ('+levelName(level+1)+')!')+'</p>';
    else if(hasNext)html+='<p class="unlock">🔓 '+t('Le niveau '+(level+2)+' est ouvert.','المستوى '+(level+2)+' مفتوح.')+'</p>';
    else if([0,1,2].every(l=>passed(catKey,l)))html+='<p class="unlock">🏅 '+t('Badge gagné : tu as réussi les 3 niveaux de cette catégorie !','حصلت على شارة: نجحت في المستويات الثلاثة لهذه الفئة!')+'</p>';
  }else{
    html+='<p class="unlock">🔒 '+t('Il faut au moins 70 % pour réussir ce niveau'+(hasNext?' et ouvrir le suivant':'')+'. Réessaie !','تحتاج إلى 70% على الأقل لتنجح في هذا المستوى'+(hasNext?' وتفتح المستوى التالي':'')+'. حاول مرة أخرى!')+'</p>';
  }
  box.innerHTML=html;
  if(p>=PASS&&hasNext){$('endNext').hidden=false;$('endNext').textContent=t('Niveau suivant : '+levelName(level+1)+' →','المستوى التالي: '+levelName(level+1)+' ←');}
}
$('again').onclick=()=>start(catKey,level);
$('endNext').onclick=()=>start(catKey,level+1);
$('endLevels').onclick=()=>openLevels(catKey);
$('qBack').onclick=()=>{$('quizEnd').hidden=true;$('quizStart').hidden=false;renderCats();};
$('qQuit').onclick=()=>{$('quizBox').hidden=true;if(level>=0)openLevels(catKey);else{$('quizStart').hidden=false;renderCats();}};

// ---- Réinitialiser la progression ----
$('resetProgress').onclick=()=>{
  if(!confirm(t('Effacer toute ta progression dans les niveaux ? Les niveaux 2 et 3 seront de nouveau verrouillés.','هل تريد مسح كل تقدّمك في المستويات؟ سيُقفل المستويان 2 و3 من جديد.')))return;
  try{localStorage.removeItem(STORE);}catch(e){}
  renderCats();
  $('resetNote').textContent=t('Progression effacée.','تم مسح التقدّم.');
};

renderCats();
// Changement de langue : on réaffiche l'écran en cours dans la nouvelle langue / عند تغيير اللغة
document.addEventListener('langchange',()=>{
  renderCats();
  if(!$('quizLevels').hidden)renderLevels();
  if(!$('quizBox').hidden){render();$('qQuit').textContent=quitLabel();}
  if(!$('quizEnd').hidden)renderEnd();
});
