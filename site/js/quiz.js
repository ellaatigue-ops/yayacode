// Logique du quiz / منطق المسابقة. Les textes sont dans quiz-data.js et dans t('fr','ar').
const $=id=>document.getElementById(id);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const L=o=>o[LANG]||o.fr;
let qs=[],qi=0,score=0,catKey='',answered=false;
const all=Object.values(QUIZ).reduce((n,c)=>n+c.questions.length,0);
function renderCats(){
  const cats=$('cats');cats.innerHTML='';
  const tile=(icon,name,sub,fn,color)=>{const b=document.createElement('button');b.className='tile';
    b.style.cssText='border-inline:0;border-bottom:0;cursor:pointer;font:inherit;text-align:start'+(color?';--c:'+color:'');
    b.innerHTML=`<div class="ico">${icon}</div><h3>${name}</h3><p>${sub}</p>`;b.onclick=fn;cats.appendChild(b);};
  Object.entries(QUIZ).forEach(([k,c])=>tile(c.icon,L(c.name),t(`${c.questions.length} questions`,`${c.questions.length} سؤالًا`),()=>start(k)));
  tile('🎲',t('Un peu de tout','خليط من كل شيء'),t(`15 questions au hasard parmi ${all}`,`15 سؤالًا عشوائيًا من ${all}`),()=>start('mix'),'var(--pink)');
}
function catLabel(){return catKey==='mix'?t('🎲 Mélange','🎲 خليط'):QUIZ[catKey].icon+' '+L(QUIZ[catKey].name);}
function start(k){
  catKey=k;
  qs=k==='mix'?shuffle(Object.values(QUIZ).flatMap(c=>c.questions)).slice(0,15):shuffle(QUIZ[k].questions);
  qi=0;score=0;$('qScore').textContent=0;
  $('quizStart').hidden=true;$('quizEnd').hidden=true;$('quizBox').hidden=false;show();
}
function show(){
  answered=false;
  const q=L(qs[qi]);$('qCat').textContent=catLabel();
  $('qNum').textContent=t(`${qi+1} sur ${qs.length}`,`${qi+1} من ${qs.length}`);$('qBar').style.width=(qi/qs.length*100)+'%';
  $('qText').textContent=q.q;$('qExplain').hidden=true;$('qNext').hidden=true;
  const box=$('qOpts');box.innerHTML='';
  shuffle(q.o.map((txt,i)=>({txt,ok:i===0}))).forEach(o=>{
    const b=document.createElement('button');b.textContent=o.txt;b.dataset.ok=o.ok?'1':'';
    b.onclick=()=>answer(b);box.appendChild(b);
  });
}
function answer(b){
  answered=true;
  const btns=[...$('qOpts').children];btns.forEach(x=>{x.disabled=true;if(x.dataset.ok)x.classList.add('right');});
  if(b.dataset.ok){score++;$('qScore').textContent=score;}else b.classList.add('wrong');
  const right=btns.find(x=>x.dataset.ok).textContent;
  $('qExplain').textContent=(b.dataset.ok?t('✅ Bravo ! ','✅ صحيح! '):t(`❌ La bonne réponse : ${right}. `,`❌ الجواب الصحيح: ${right}. `))+L(qs[qi]).e;
  $('qExplain').hidden=false;$('qNext').hidden=false;nextLabel();$('qNext').focus();
}
function nextLabel(){$('qNext').textContent=qi+1<qs.length?t('Question suivante →','السؤال التالي ←'):t('Voir le résultat 🏁','عرض النتيجة 🏁');}
$('qNext').onclick=()=>{qi++;if(qi<qs.length)show();else end();};
function endMsg(){const pct=score/qs.length;
  return pct===1?t('Excellent ! Score parfait 🏆','ممتاز! علامة كاملة 🏆'):pct>=.7?t('Très bien ! 🌟','رائع جدًا! 🌟'):pct>=.4?t('Pas mal ! Réessaie pour progresser 💪','جيد! حاول مرة أخرى لتتحسّن 💪'):t('Pas grave, chaque essai t’apprend quelque chose 📚','لا بأس، كل محاولة تعلّمك شيئًا جديدًا 📚');}
function end(){
  $('quizBox').hidden=true;$('quizEnd').hidden=false;
  $('endScore').textContent=`${score} / ${qs.length}`;$('endMsg').textContent=endMsg();
  const k='yc-quiz-'+catKey,b=+localStorage.getItem(k)||0;if(score>b)localStorage.setItem(k,score);
}
$('again').onclick=()=>start(catKey);
$('qBack').onclick=()=>{$('quizEnd').hidden=true;$('quizStart').hidden=false;};
$('qQuit').onclick=()=>{$('quizBox').hidden=true;$('quizEnd').hidden=true;$('quizStart').hidden=false;};
renderCats();
// Changement de langue : on réaffiche la question en cours dans la nouvelle langue / عند تغيير اللغة
document.addEventListener('langchange',()=>{
  renderCats();
  if(!$('quizBox').hidden){ if(answered){ if(qi+1<qs.length){qi++;show();} else end(); } else show(); }
  if(!$('quizEnd').hidden) $('endMsg').textContent=endMsg();
});
