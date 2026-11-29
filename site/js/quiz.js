const $=id=>document.getElementById(id);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
let qs=[],qi=0,score=0,catKey='';
const all=Object.values(QUIZ).reduce((n,c)=>n+c.questions.length,0);
const cats=$('cats');
Object.entries(QUIZ).forEach(([k,c])=>{
  const b=document.createElement('button');b.className='tile';b.style.cssText='border-inline:0;border-bottom:0;cursor:pointer;font:inherit;text-align:start';
  b.innerHTML=`<div class="ico">${c.icon}</div><h3>${c.name}</h3><p>${c.questions.length} سؤالًا</p>`;b.onclick=()=>start(k);cats.appendChild(b);
});
const mix=document.createElement('button');mix.className='tile';mix.style.cssText='border-inline:0;border-bottom:0;cursor:pointer;font:inherit;text-align:start;--c:var(--pink)';
mix.innerHTML=`<div class="ico">🎲</div><h3>خليط من كل شيء</h3><p>15 سؤالًا عشوائيًا من ${all}</p>`;mix.onclick=()=>start('mix');cats.appendChild(mix);
function start(k){
  catKey=k;
  qs=k==='mix'?shuffle(Object.values(QUIZ).flatMap(c=>c.questions)).slice(0,15):shuffle(QUIZ[k].questions);
  qi=0;score=0;$('qScore').textContent=0;$('qCat').textContent=k==='mix'?'🎲 خليط':QUIZ[k].icon+' '+QUIZ[k].name;
  $('quizStart').hidden=true;$('quizEnd').hidden=true;$('quizBox').hidden=false;show();
}
function show(){
  const q=qs[qi];$('qNum').textContent=`${qi+1} من ${qs.length}`;$('qBar').style.width=(qi/qs.length*100)+'%';
  $('qText').textContent=q.q;$('qExplain').hidden=true;$('qNext').hidden=true;
  const box=$('qOpts');box.innerHTML='';
  shuffle(q.o.map((t,i)=>({t,ok:i===0}))).forEach(o=>{
    const b=document.createElement('button');b.textContent=o.t;b.dataset.ok=o.ok?'1':'';
    b.onclick=()=>answer(b);box.appendChild(b);
  });
}
function answer(b){
  const btns=[...$('qOpts').children];btns.forEach(x=>{x.disabled=true;if(x.dataset.ok)x.classList.add('right');});
  if(b.dataset.ok){score++;$('qScore').textContent=score;}else b.classList.add('wrong');
  $('qExplain').textContent=(b.dataset.ok?'✅ صحيح! ':'❌ الجواب الصحيح: '+btns.find(x=>x.dataset.ok).textContent+'. ')+qs[qi].e;
  $('qExplain').hidden=false;$('qNext').hidden=false;$('qNext').textContent=qi+1<qs.length?'السؤال التالي ←':'عرض النتيجة 🏁';$('qNext').focus();
}
$('qNext').onclick=()=>{qi++;if(qi<qs.length)show();else end();};
function end(){
  $('quizBox').hidden=true;$('quizEnd').hidden=false;
  const pct=score/qs.length;$('endScore').textContent=`${score} / ${qs.length}`;
  $('endMsg').textContent=pct===1?'ممتاز! علامة كاملة 🏆':pct>=.7?'رائع جدًا! 🌟':pct>=.4?'جيد! حاول مرة أخرى لتتحسّن 💪':'لا بأس، كل محاولة تعلّمك شيئًا جديدًا 📚';
  const k='yc-quiz-'+catKey,b=+localStorage.getItem(k)||0;if(score>b)localStorage.setItem(k,score);
}
$('again').onclick=()=>start(catKey);
$('qQuit').onclick=()=>{$('quizBox').hidden=true;$('quizEnd').hidden=true;$('quizStart').hidden=false;};
