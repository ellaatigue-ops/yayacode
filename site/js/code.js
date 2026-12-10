// Leçons et défis (fr = français, ar = arabe). Pour ajouter une leçon, ajoute un élément à LESSONS.
// الدروس والتحديات (fr = الفرنسية، ar = العربية). لإضافة درس أضف عنصرًا إلى LESSONS.
const LESSONS=[
 {t:{fr:'1. Les variables',ar:'1. المتغيّرات'},
  html:{fr:`<p>Une variable est une boîte qui porte un nom et dans laquelle on range une valeur. On utilise <code>let</code> pour une boîte dont la valeur peut changer, et <code>const</code> pour une valeur fixe.</p>
 <p>Une valeur peut être un nombre comme <code>42</code>, un texte entre guillemets comme <code>"Ghaith"</code>, ou bien <code>true</code>/<code>false</code>.</p>`,
   ar:`<p>المتغيّر صندوق له اسم نضع فيه قيمة. نستعمل <code>let</code> لصندوق يمكن تغيير قيمته، و<code>const</code> لقيمة ثابتة لا تتغيّر.</p>
 <p>القيم يمكن أن تكون أرقامًا مثل <code>42</code>، أو نصوصًا بين علامتي تنصيص مثل <code>"Ghaith"</code>، أو <code>true</code>/<code>false</code>.</p>`},
  code:{fr:`const name = "Ghaith";
let score = 0;
console.log("Bonjour " + name);

score = score + 10;   // on ajoute 10 points
console.log("Score :", score);

// Essaie : change le nom ou ajoute encore 5 points`,
   ar:`const name = "Ghaith";
let score = 0;
console.log("Hello " + name);

score = score + 10;   // نضيف 10 نقاط
console.log("Score:", score);

// جرّب: غيّر الاسم أو أضف 5 نقاط أخرى`}},
 {t:{fr:'2. Les conditions',ar:'2. الشروط'},
  html:{fr:`<p>La condition <code>if</code> permet au programme de décider : si la condition est vraie, il exécute le premier bloc, sinon (<code>else</code>) il exécute le second.</p>
 <p>Pour comparer, on utilise : <code>&gt;</code> plus grand, <code>&lt;</code> plus petit, <code>===</code> égal, <code>!==</code> différent.</p>`,
   ar:`<p>الشرط <code>if</code> يجعل البرنامج يقرّر: إذا كان الشرط صحيحًا ينفّذ الكود الأول، وإلا (<code>else</code>) ينفّذ الثاني.</p>
 <p>للمقارنة نستعمل: <code>&gt;</code> أكبر، <code>&lt;</code> أصغر، <code>===</code> يساوي، <code>!==</code> لا يساوي.</p>`},
  code:{fr:`let temperature = 28;

if (temperature > 25) {
  console.log("Il fait chaud ! Bois de l'eau.");
} else if (temperature > 15) {
  console.log("Il fait bon.");
} else {
  console.log("Il fait froid ! Mets une veste.");
}

// Essaie : mets temperature à 10, puis à 20`,
   ar:`let temperature = 28;

if (temperature > 25) {
  console.log("It's hot! Drink water.");
} else if (temperature > 15) {
  console.log("Nice weather.");
} else {
  console.log("It's cold! Wear a jacket.");
}

// جرّب: غيّر temperature إلى 10 ثم إلى 20`}},
 {t:{fr:'3. Les boucles',ar:'3. الحلقات'},
  html:{fr:`<p>La boucle <code>for</code> répète du code plusieurs fois au lieu de le réécrire. Elle a trois parties : le départ <code>let i = 1</code>, la condition <code>i &lt;= 5</code> et le pas <code>i++</code> (c’est-à-dire « ajoute 1 »).</p>`,
   ar:`<p>الحلقة <code>for</code> تكرّر الكود عدة مرات بدل أن نكتبه من جديد. لها ثلاثة أجزاء: البداية <code>let i = 1</code>، والشرط <code>i &lt;= 5</code>، والخطوة <code>i++</code> (أي زِد 1).</p>`},
  code:{fr:`for (let i = 1; i <= 5; i++) {
  console.log("Étape " + i);
}

// La table de multiplication de 7
for (let i = 1; i <= 10; i++) {
  console.log("7 x " + i + " = " + (7 * i));
}`,
   ar:`for (let i = 1; i <= 5; i++) {
  console.log("Step " + i);
}

// جدول الضرب للرقم 7
for (let i = 1; i <= 10; i++) {
  console.log("7 x " + i + " = " + (7 * i));
}`}},
 {t:{fr:'4. Les fonctions',ar:'4. الدوال'},
  html:{fr:`<p>Une fonction (<code>function</code>) est un groupe d’instructions qui porte un nom : on l’écrit une fois et on l’utilise autant de fois qu’on veut. Elle peut recevoir des entrées et renvoyer un résultat avec <code>return</code>.</p>`,
   ar:`<p>الدالة <code>function</code> مجموعة أوامر لها اسم، نكتبها مرة ونستعملها كلما احتجنا. يمكن أن تأخذ مدخلات، وأن تُرجع نتيجة بـ <code>return</code>.</p>`},
  code:{fr:`function square(n) {
  return n * n;
}

function greet(name) {
  console.log("Bienvenue, " + name + " !");
}

greet("Ghaith");
console.log(square(4));
console.log(square(12));

// Essaie : écris une fonction double(n) qui renvoie n * 2`,
   ar:`function square(n) {
  return n * n;
}

function greet(name) {
  console.log("Welcome, " + name + "!");
}

greet("Ghaith");
console.log(square(4));
console.log(square(12));

// جرّب: اكتب دالة double(n) تُرجع n * 2`}},
 {t:{fr:'5. Les listes',ar:'5. القوائم'},
  html:{fr:`<p>Une liste (un tableau) <code>[ ]</code> range plusieurs valeurs dans une seule variable. Le premier élément porte le numéro <code>0</code>, et <code>length</code> donne le nombre d’éléments.</p>`,
   ar:`<p>القائمة (المصفوفة) <code>[ ]</code> تحفظ عدة قيم في متغيّر واحد. أول عنصر رقمه <code>0</code>، و<code>length</code> يعطي عدد العناصر.</p>`},
  code:{fr:`const planets = ["Mercure", "Vénus", "Terre", "Mars"];
console.log(planets[0]);
console.log("Nombre :", planets.length);

planets.push("Jupiter");  // on ajoute un élément
for (const p of planets) {
  console.log("Planète : " + p);
}`,
   ar:`const planets = ["Mercury", "Venus", "Earth", "Mars"];
console.log(planets[0]);
console.log("Count:", planets.length);

planets.push("Jupiter");  // نضيف عنصرًا
for (const p of planets) {
  console.log("Planet: " + p);
}`}}
];
const CHALLENGES=[
 {t:{fr:'Compter de 1 à 10',ar:'العدّ من 1 إلى 10'},d:{fr:'Affiche les nombres de 1 à 10, un par ligne.',ar:'اطبع الأرقام من 1 إلى 10، كل رقم في سطر.'},
  start:{fr:'// Écris une boucle for ici\n',ar:'// اكتب حلقة for هنا\n'},expect:'1\n2\n3\n4\n5\n6\n7\n8\n9\n10',
  hint:{fr:'Utilise for (let i = 1; i <= 10; i++) puis console.log(i)',ar:'استعمل for (let i = 1; i <= 10; i++) ثم console.log(i)'}},
 {t:{fr:'La somme de 1 à 100',ar:'مجموع 1 إلى 100'},d:{fr:'Affiche la somme de tous les nombres de 1 à 100 (un seul nombre).',ar:'اطبع مجموع كل الأرقام من 1 إلى 100 (رقم واحد فقط).'},
  start:{fr:'let sum = 0;\n// Complète ici\n\nconsole.log(sum);',ar:'let sum = 0;\n// أكمل هنا\n\nconsole.log(sum);'},expect:'5050',
  hint:{fr:'Dans la boucle, écris sum = sum + i;',ar:'داخل الحلقة اكتب sum = sum + i;'}},
 {t:{fr:'Pair ou impair ?',ar:'زوجي أم فردي؟'},d:{fr:'Écris une fonction isEven(n) qui renvoie true si le nombre est pair et false s’il est impair. Le code du bas la teste.',ar:'اكتب دالة isEven(n) تُرجع true إذا كان الرقم زوجيًا و false إذا كان فرديًا. الكود في الأسفل يجرّبها.'},
  start:{fr:'function isEven(n) {\n  // Complète ici\n}\n\nconsole.log(isEven(4));\nconsole.log(isEven(7));\nconsole.log(isEven(10));',ar:'function isEven(n) {\n  // أكمل هنا\n}\n\nconsole.log(isEven(4));\nconsole.log(isEven(7));\nconsole.log(isEven(10));'},expect:'true\nfalse\ntrue',
  hint:{fr:'Le reste de la division par 2 s’écrit n % 2. S’il vaut 0, le nombre est pair.',ar:'باقي القسمة على 2 يُكتب n % 2. إذا كان 0 فالرقم زوجي.'}},
 {t:{fr:'Le plus grand nombre de la liste',ar:'أكبر رقم في القائمة'},d:{fr:'Affiche le plus grand nombre de la liste nums sans utiliser Math.max.',ar:'اطبع أكبر رقم في القائمة nums دون استعمال Math.max.'},
  start:{fr:'const nums = [12, 45, 7, 88, 23, 61];\nlet biggest = nums[0];\n// Complète ici\n\nconsole.log(biggest);',ar:'const nums = [12, 45, 7, 88, 23, 61];\nlet biggest = nums[0];\n// أكمل هنا\n\nconsole.log(biggest);'},expect:'88',
  hint:{fr:'Passe sur chaque nombre : s’il est plus grand que biggest, range-le dans biggest.',ar:'مرّ على كل رقم، وإذا كان أكبر من biggest ضعه في biggest.'}},
 {t:{fr:'Mini FizzBuzz',ar:'FizzBuzz الصغير'},d:{fr:'Affiche les nombres de 1 à 15, mais écris Fizz à la place des multiples de 3, Buzz à la place des multiples de 5, et FizzBuzz pour les multiples de 3 et de 5 à la fois.',ar:'اطبع الأرقام من 1 إلى 15، لكن اكتب Fizz بدل مضاعفات 3، وBuzz بدل مضاعفات 5، وFizzBuzz بدل مضاعفات 3 و5 معًا.'},
  start:{fr:'for (let i = 1; i <= 15; i++) {\n  // Complète ici\n}',ar:'for (let i = 1; i <= 15; i++) {\n  // أكمل هنا\n}'},expect:'1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz',
  hint:{fr:'Commence par tester i % 15 === 0, puis 3, puis 5.',ar:'ابدأ بفحص i % 15 === 0 أولًا، ثم 3، ثم 5.'}}
];
const L=o=>o[LANG]||o.fr;
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function readDrafts(){try{const d=JSON.parse(localStorage.getItem('yc-js-drafts')||'{}');return d&&typeof d==='object'?d:{};}catch(e){return {};}}
function getDraft(key,fallback){const d=readDrafts();return typeof d[key]==='string'?d[key]:fallback;}
function setDraft(key,val){try{const d=readDrafts();d[key]=val;localStorage.setItem('yc-js-drafts',JSON.stringify(d));}catch(e){}}
function clearDraft(key){try{const d=readDrafts();delete d[key];localStorage.setItem('yc-js-drafts',JSON.stringify(d));}catch(e){}}
function saveLast(kind,index){try{localStorage.setItem('yc-js-last',JSON.stringify({kind,index}));}catch(e){}}
function emitProgress(){document.dispatchEvent(new CustomEvent('yc-progress'));}

function editorBlock(code,extraBtns='',idleMsg=''){
  const stage=window.YayaRobot?window.YayaRobot.stageHtml(idleMsg):'';
  return `<textarea class="editor" dir="ltr" rows="${Math.max(4,code.split("\n").length+1)}" spellcheck="false" aria-label="${t('Éditeur de code','محرر الكود')}">${esc(code)}</textarea>
  <div class="row" style="margin-top:.6rem"><button type="button" class="btn teal run">${t('Lancer ▶','شغّل ▶')}</button><button type="button" class="btn ghost reset">${t('Code de départ','إعادة الكود الأصلي')}</button>${extraBtns}</div>
  ${stage}
  <pre class="output result" dir="ltr" aria-live="polite"></pre>`;
}
function wire(card,original,draftKey,opts){
  const ta=card.querySelector('textarea'),out=card.querySelector('.output.result');
  ta.addEventListener('input',()=>setDraft(draftKey,ta.value));
  ta.addEventListener('keydown',e=>{
    if(e.key==='Tab'){e.preventDefault();const s=ta.selectionStart;ta.setRangeText('  ',s,ta.selectionEnd,'end');setDraft(draftKey,ta.value);}
    if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();card.querySelector('.run').click();}
  });
  card.querySelector('.run').onclick=()=>runCode(ta.value,(o,err)=>{
    showOutput(out,o,err);
    const st=card.querySelector('.yaya-stage');
    if(window.YayaRobot&&st) window.YayaRobot.react(st,{lines:o,err,lessonIdx:opts&&opts.lessonIdx});
  });
  card.querySelector('.reset').onclick=()=>{
    ta.value=original;clearDraft(draftKey);out.textContent='';
    const r=card.querySelector('.res');if(r)r.innerHTML='';
    const st=card.querySelector('.yaya-stage');
    if(st&&window.YayaRobot){
      const msg=opts&&opts.idleMsg?opts.idleMsg:'';
      st.outerHTML=window.YayaRobot.stageHtml(msg);
    }
  };
  if(opts&&opts.onCheck){
    card.querySelector('.check').onclick=()=>runCode(ta.value,(o,err)=>{
      showOutput(out,o,err);
      const ok=opts.onCheck(o,err);
      const st=card.querySelector('.yaya-stage');
      if(window.YayaRobot&&st) window.YayaRobot.react(st,{lines:o,err,ok});
    });
  }
}
const lessonsEl=document.getElementById('lessons'),nav=document.getElementById('lessonNav'),chEl=document.getElementById('challenges');
let solved=[];
try{const s=JSON.parse(localStorage.getItem('yc-solved')||'[]');if(Array.isArray(s))solved=s;}catch(e){}
let current=0;
let activeChallenge=Math.max(0,CHALLENGES.findIndex((_,i)=>!solved.includes(i)));
if(activeChallenge<0) activeChallenge=0;

function renderLessons(){
  nav.innerHTML='';lessonsEl.innerHTML='';
  const l=LESSONS[current];
  LESSONS.forEach((item,i)=>{
    const b=document.createElement('button');b.type='button';b.className='btn '+(i===current?'':'ghost');b.textContent=L(item.t);b.setAttribute('role','tab');b.setAttribute('aria-selected',i===current?'true':'false');
    b.onclick=()=>{current=i;saveLast('lesson',i);renderLessons();};
    nav.appendChild(b);
  });
  const dk='lesson-'+current+'-'+LANG;
  const startCode=L(l.code);
  const val=getDraft(dk,startCode);
  const idleMsg=t('Clique sur « Lancer ▶ » pour voir le Robot Yaya réagir !','اضغط «شغّل ▶» لترى كيف يتفاعل الروبوت يايا!');
  const c=document.createElement('article');c.className='card lesson';
  c.innerHTML=`<h2>${L(l.t)}</h2>${L(l.html)}${editorBlock(val,'',idleMsg)}`;
  lessonsEl.appendChild(c);
  wire(c,startCode,dk,{lessonIdx:current,idleMsg});
}

function renderChallenges(){
  chEl.innerHTML='';
  const ch=CHALLENGES[activeChallenge];
  const dk='challenge-'+activeChallenge+'-'+LANG;
  const startCode=L(ch.start);
  const val=getDraft(dk,startCode);
  const isSolved=solved.includes(activeChallenge);
  const done=`<span class="badge ok">${t('✔ Résolu','✔ محلول')}</span>`;
  const pills=CHALLENGES.map((item,i)=>{
    const ok=solved.includes(i);
    return `<button type="button" class="ex-pill${i===activeChallenge?' on':''}${ok?' done':''}" data-ch="${i}">${i+1}${ok?' ✔':''}</button>`;
  }).join('');
  const prevTxt=LANG==='ar'?'→ التحدّي السابق':'← Défi précédent';
  const nextTxt=LANG==='ar'?'التحدّي التالي ←':'Défi suivant →';
  const idleMsg=t('Complète le défi puis clique sur « Vérifier ✔ » !','أكمل التحدّي ثم اضغط «تحقّق ✔»!');
  const c=document.createElement('article');c.className='card challenge';
  c.innerHTML=`<div class="ex-bar"><div class="ex-pills" role="tablist" aria-label="${t('Choisir un défi','اختر تحدّيًا')}">${pills}</div><span class="stat">${solved.length} / ${CHALLENGES.length} ${t('résolus','محلول')}</span></div>
    <h3>${t('Défi','تحدّي')} ${activeChallenge+1} : ${esc(L(ch.t))} <span class="res">${isSolved?done:''}</span></h3>
    <p>${esc(L(ch.d))}</p>
    <p class="stat">${t('Résultat attendu :','النتيجة المطلوبة:')}</p><pre class="output" dir="ltr">${esc(ch.expect)}</pre>
    ${editorBlock(val,`<button type="button" class="btn check">${t('Vérifier ✔','تحقّق ✔')}</button>`,idleMsg)}
    <details class="hint"><summary>${t('Indice 💡','تلميح 💡')}</summary><p>${esc(L(ch.hint))}</p></details>
    <div class="ex-pager"><button type="button" class="btn ghost ch-prev"${activeChallenge===0?' disabled':''}>${prevTxt}</button><button type="button" class="btn ghost ch-next"${activeChallenge===CHALLENGES.length-1?' disabled':''}>${nextTxt}</button></div>`;
  chEl.appendChild(c);
  c.querySelectorAll('[data-ch]').forEach(b=>{b.onclick=()=>{activeChallenge=Number(b.dataset.ch);saveLast('challenge',activeChallenge);renderChallenges();};});
  c.querySelector('.ch-prev').onclick=()=>{if(activeChallenge>0){activeChallenge--;saveLast('challenge',activeChallenge);renderChallenges();}};
  c.querySelector('.ch-next').onclick=()=>{if(activeChallenge<CHALLENGES.length-1){activeChallenge++;saveLast('challenge',activeChallenge);renderChallenges();}};
  wire(c,startCode,dk,{
    idleMsg,
    onCheck:(o,err)=>{
      const ok=!err&&o.join('\n').trim()===ch.expect;
      c.querySelector('.res').innerHTML=ok?`<span class="badge ok">${t('✔ Bravo ! Bonne réponse','✔ أحسنت! حل صحيح')}</span>`:`<span class="badge no">${t('✘ Pas encore, réessaie','✘ ليس بعد، حاول مرة أخرى')}</span>`;
      if(ok&&!solved.includes(activeChallenge)){
        solved.push(activeChallenge);
        try{localStorage.setItem('yc-solved',JSON.stringify(solved));}catch(e){}
        const pill=c.querySelector(`[data-ch="${activeChallenge}"]`);
        if(pill){pill.classList.add('done');pill.textContent=`${activeChallenge+1} ✔`;}
        c.querySelector('.ex-bar .stat').textContent=`${solved.length} / ${CHALLENGES.length} ${t('résolus','محلول')}`;
        emitProgress();
      }
      return ok;
    }
  });
}

window.YayaCodeApp={
  openLesson(i){if(i>=0&&i<LESSONS.length){current=i;saveLast('lesson',i);renderLessons();}},
  openChallenge(i){if(i>=0&&i<CHALLENGES.length){activeChallenge=i;saveLast('challenge',i);renderChallenges();const ed=chEl.querySelector('textarea');if(ed){ed.scrollIntoView({behavior:'smooth',block:'center'});ed.focus();}}},
  getSolvedChallenges(){return [...solved];},
  challengeCount:CHALLENGES.length,
  getDraft,setDraft,clearDraft,saveLast,emitProgress
};

renderLessons();renderChallenges();
document.addEventListener('langchange',()=>{renderLessons();renderChallenges();});
