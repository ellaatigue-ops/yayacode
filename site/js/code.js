// الدروس والتحديات. لإضافة درس جديد أضف عنصرًا إلى القائمة LESSONS
const LESSONS=[
 {t:'1. المتغيّرات',html:`<p>المتغيّر صندوق له اسم نضع فيه قيمة. نستعمل <code>let</code> لصندوق يمكن تغيير قيمته، و<code>const</code> لقيمة ثابتة لا تتغيّر.</p>
 <p>القيم يمكن أن تكون أرقامًا مثل <code>11</code>، أو نصوصًا بين علامتي تنصيص مثل <code>"Ghaith"</code>، أو <code>true</code>/<code>false</code>.</p>`,
 code:`const name = "Ghaith";
let score = 0;
console.log("Hello " + name);

score = score + 10;   // نضيف 10 نقاط
console.log("Score:", score);

// جرّب: غيّر الاسم أو أضف 5 نقاط أخرى`},
 {t:'2. الشروط',html:`<p>الشرط <code>if</code> يجعل البرنامج يقرّر: إذا كان الشرط صحيحًا ينفّذ الكود الأول، وإلا (<code>else</code>) ينفّذ الثاني.</p>
 <p>للمقارنة نستعمل: <code>&gt;</code> أكبر، <code>&lt;</code> أصغر، <code>===</code> يساوي، <code>!==</code> لا يساوي.</p>`,
 code:`let temperature = 28;

if (temperature > 25) {
  console.log("It's hot! Drink water.");
} else if (temperature > 15) {
  console.log("Nice weather.");
} else {
  console.log("It's cold! Wear a jacket.");
}

// جرّب: غيّر temperature إلى 10 ثم إلى 20`},
 {t:'3. الحلقات',html:`<p>الحلقة <code>for</code> تكرّر الكود عدة مرات بدل أن نكتبه من جديد. لها ثلاثة أجزاء: البداية <code>let i = 1</code>، والشرط <code>i &lt;= 5</code>، والخطوة <code>i++</code> (أي زِد 1).</p>`,
 code:`for (let i = 1; i <= 5; i++) {
  console.log("Step " + i);
}

// جدول الضرب للرقم 7
for (let i = 1; i <= 10; i++) {
  console.log("7 x " + i + " = " + (7 * i));
}`},
 {t:'4. الدوال',html:`<p>الدالة <code>function</code> مجموعة أوامر لها اسم، نكتبها مرة ونستعملها كلما احتجنا. يمكن أن تأخذ مدخلات، وأن تُرجع نتيجة بـ <code>return</code>.</p>`,
 code:`function square(n) {
  return n * n;
}

function greet(name) {
  console.log("Welcome, " + name + "!");
}

greet("Ghaith");
console.log(square(4));
console.log(square(12));

// جرّب: اكتب دالة double(n) تُرجع n * 2`},
 {t:'5. القوائم',html:`<p>القائمة (المصفوفة) <code>[ ]</code> تحفظ عدة قيم في متغيّر واحد. أول عنصر رقمه <code>0</code>، و<code>length</code> يعطي عدد العناصر.</p>`,
 code:`const planets = ["Mercury", "Venus", "Earth", "Mars"];
console.log(planets[0]);
console.log("Count:", planets.length);

planets.push("Jupiter");  // نضيف عنصرًا
for (const p of planets) {
  console.log("Planet: " + p);
}`}
];
const CHALLENGES=[
 {t:'العدّ من 1 إلى 10',d:'اطبع الأرقام من 1 إلى 10، كل رقم في سطر.',start:'// اكتب حلقة for هنا\n',expect:'1\n2\n3\n4\n5\n6\n7\n8\n9\n10',hint:'استعمل for (let i = 1; i <= 10; i++) ثم console.log(i)'},
 {t:'مجموع 1 إلى 100',d:'اطبع مجموع كل الأرقام من 1 إلى 100 (رقم واحد فقط).',start:'let sum = 0;\n// أكمل هنا\n\nconsole.log(sum);',expect:'5050',hint:'داخل الحلقة اكتب sum = sum + i;'},
 {t:'زوجي أم فردي؟',d:'اكتب دالة isEven(n) تُرجع true إذا كان الرقم زوجيًا و false إذا كان فرديًا. الكود في الأسفل يجرّبها.',start:'function isEven(n) {\n  // أكمل هنا\n}\n\nconsole.log(isEven(4));\nconsole.log(isEven(7));\nconsole.log(isEven(10));',expect:'true\nfalse\ntrue',hint:'باقي القسمة على 2 يُكتب n % 2. إذا كان 0 فالرقم زوجي.'},
 {t:'أكبر رقم في القائمة',d:'اطبع أكبر رقم في القائمة nums دون استعمال Math.max.',start:'const nums = [12, 45, 7, 88, 23, 61];\nlet biggest = nums[0];\n// أكمل هنا\n\nconsole.log(biggest);',expect:'88',hint:'مرّ على كل رقم، وإذا كان أكبر من biggest ضعه في biggest.'},
 {t:'FizzBuzz الصغير',d:'اطبع الأرقام من 1 إلى 15، لكن اكتب Fizz بدل مضاعفات 3، وBuzz بدل مضاعفات 5، وFizzBuzz بدل مضاعفات 3 و5 معًا.',start:'for (let i = 1; i <= 15; i++) {\n  // أكمل هنا\n}',expect:'1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz',hint:'ابدأ بفحص i % 15 === 0 أولًا، ثم 3، ثم 5.'}
];
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function editorBlock(code,extraBtns=''){
  return `<textarea class="editor" rows="${code.split("\n").length+1}" spellcheck="false" aria-label="محرر الكود">${esc(code)}</textarea>
  <div class="row" style="margin-top:.5rem"><button class="btn teal run">شغّل ▶</button><button class="btn ghost reset">إعادة الكود الأصلي</button>${extraBtns}</div>
  <pre class="output result" aria-live="polite"></pre>`;
}
function wire(card,original,onCheck){
  const ta=card.querySelector('textarea'),out=card.querySelector('.output.result');
  ta.addEventListener('keydown',e=>{ if(e.key==='Tab'){e.preventDefault();const s=ta.selectionStart;ta.setRangeText('  ',s,ta.selectionEnd,'end');}
    if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();card.querySelector('.run').click();}});
  card.querySelector('.run').onclick=()=>runCode(ta.value,(o,err)=>showOutput(out,o,err));
  card.querySelector('.reset').onclick=()=>{ta.value=original;out.textContent='';const r=card.querySelector('.res');if(r)r.innerHTML='';};
  if(onCheck) card.querySelector('.check').onclick=()=>runCode(ta.value,(o,err)=>{showOutput(out,o,err);onCheck(o,err);});
}
const lessonsEl=document.getElementById('lessons'),nav=document.getElementById('lessonNav');
LESSONS.forEach((l,i)=>{
  const b=document.createElement('button');b.className='btn '+(i?'ghost':'');b.textContent=l.t;b.setAttribute('role','tab');
  b.onclick=()=>{[...nav.children].forEach((x,j)=>x.className='btn '+(j===i?'':'ghost'));[...lessonsEl.children].forEach((x,j)=>x.hidden=j!==i);};
  nav.appendChild(b);
  const c=document.createElement('article');c.className='card lesson';c.hidden=i>0;
  c.innerHTML=`<h2>${l.t}</h2>${l.html}${editorBlock(l.code)}`;
  lessonsEl.appendChild(c);wire(c,l.code);
});
const chEl=document.getElementById('challenges');
const solved=JSON.parse(localStorage.getItem('yc-solved')||'[]');
CHALLENGES.forEach((ch,i)=>{
  const c=document.createElement('article');c.className='card challenge';
  c.innerHTML=`<h3>تحدّي ${i+1}: ${ch.t} <span class="res">${solved.includes(i)?'<span class="badge ok">✔ محلول</span>':''}</span></h3><p>${ch.d}</p>
  <p class="stat">النتيجة المطلوبة:</p><pre class="output">${esc(ch.expect)}</pre>
  ${editorBlock(ch.start,'<button class="btn check">تحقّق ✔</button>')}
  <details class="hint"><summary>تلميح 💡</summary><p>${esc(ch.hint)}</p></details>`;
  chEl.appendChild(c);
  wire(c,ch.start,(o,err)=>{
    const ok=!err&&o.join('\n').trim()===ch.expect;
    c.querySelector('.res').innerHTML=ok?'<span class="badge ok">✔ أحسنت! حل صحيح</span>':'<span class="badge no">✘ ليس بعد، حاول مرة أخرى</span>';
    if(ok&&!solved.includes(i)){solved.push(i);localStorage.setItem('yc-solved',JSON.stringify(solved));}
  });
});
