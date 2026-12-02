// Exercices guidés à compléter / تمارين موجهة لإكمال الدروس.
(()=>{
  const lessons=[
    {
      title:['1. Variables et affichage','1. المتغيّرات والطباعة'],
      description:['Crée une variable name contenant « Ghaith », puis affiche « Bonjour Ghaith ! » avec console.log.','أنشئ متغيّرًا اسمه name يحتوي على « Ghaith »، ثم اطبع « Hello Ghaith! » باستعمال console.log.'],
      starter:'const name = "Ghaith";\n// Complète la ligne suivante\n',
      starterAr:'const name = "Ghaith";\n// أكمل السطر التالي\n',
      expected:['Bonjour Ghaith !','Hello Ghaith!'],
      hint:['Utilise console.log("Bonjour " + name + " !");','استعمل console.log("Hello " + name + "!");']
    },
    {
      title:['2. Conditions','2. الشروط'],
      description:['Si score est supérieur ou égal à 10, affiche « Gagné ! », sinon affiche « Réessaie ! ».','إذا كانت score أكبر من أو تساوي 10، اطبع « فزت! »، وإلا اطبع « حاول مرة أخرى! ».'],
      starter:'const score = 12;\n// Écris la condition if / else ici\n',
      starterAr:'const score = 12;\n// اكتب الشرط if / else هنا\n',
      expected:['Gagné !','فزت!'],
      hint:['Teste score >= 10 et affiche le message avec console.log.','اختبر score >= 10 واطبع الرسالة باستعمال console.log.']
    },
    {
      title:['3. Boucles','3. الحلقات'],
      description:['Écris une boucle for qui affiche les nombres de 1 à 5, un par ligne.','اكتب حلقة for تطبع الأرقام من 1 إلى 5، كل رقم في سطر.'],
      starter:'// Écris ta boucle for ici\n',
      starterAr:'// اكتب حلقة for هنا\n',
      expected:['1\n2\n3\n4\n5','1\n2\n3\n4\n5'],
      hint:['Commence par for (let i = 1; i <= 5; i++) puis affiche i.','ابدأ بـ for (let i = 1; i <= 5; i++) ثم اطبع i.']
    },
    {
      title:['4. Fonctions','4. الدوال'],
      description:['Écris une fonction double(n) qui renvoie n multiplié par 2. Le test affiche 14.','اكتب دالة double(n) تُرجع n مضروبًا في 2. الاختبار يطبع 14.'],
      starter:'function double(n) {\n  // Retourne le double de n\n}\nconsole.log(double(7));\n',
      starterAr:'function double(n) {\n  // أرجع ضعف n\n}\nconsole.log(double(7));\n',
      expected:['14','14'],
      hint:['Dans la fonction, écris return n * 2;','داخل الدالة اكتب return n * 2;']
    },
    {
      title:['5. Tableaux','5. القوائم'],
      description:['Parcours le tableau fruits et affiche chaque fruit, un par ligne.','مرّ على القائمة fruits واطبع كل فاكهة في سطر.'],
      starter:'const fruits = ["Pomme", "Poire", "Melon"];\n// Utilise une boucle for...of\n',
      starterAr:'const fruits = ["Pomme", "Poire", "Melon"];\n// استعمل حلقة for...of\n',
      expected:['Pomme\nPoire\nMelon','Pomme\nPoire\nMelon'],
      hint:['Utilise for (const fruit of fruits) puis console.log(fruit).','استعمل for (const fruit of fruits) ثم console.log(fruit).']
    }
  ];
  const lang=()=>window.LANG==='ar'?1:0;
  const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const section=document.createElement('section');
  section.id='guidedLessons';
  section.innerHTML=`<h2>${lang()?'🧩 أكمل الدرس بنفسك':'🧩 À toi de compléter les leçons'}</h2><p class="lead">${lang()?'اقرأ المطلوب، أكمل الكود، ثم تحقّق من النتيجة.':'Lis la consigne, complète le code, puis vérifie le résultat.'}</p><div id="guidedLessonCards"></div>`;
  const lessons=document.getElementById('lessons');
  if(!lessons)return;
  lessons.insertAdjacentElement('afterend',section);
  function render(){
    const ar=lang()===1;
    section.querySelector('h2').textContent=ar?'🧩 أكمل الدرس بنفسك':'🧩 À toi de compléter les leçons';
    section.querySelector('.lead').textContent=ar?'اقرأ المطلوب، أكمل الكود، ثم تحقّق من النتيجة.':'Lis la consigne, complète le code, puis vérifie le résultat.';
    section.querySelector('#guidedLessonCards').innerHTML=lessons.map((lesson,i)=>{
      const starter=ar?lesson.starterAr:lesson.starter;
      return `<article class="card guided-card" data-index="${i}"><h3>${lesson.title[ar?1:0]}</h3><p>${lesson.description[ar?1:0]}</p><label class="stat">${ar?'أكمل الكود:':'Complète le code :'}</label><textarea class="editor guided-editor" rows="${starter.split('\n').length+2}" spellcheck="false" aria-label="${ar?'محرر التمرين':'Éditeur de l’exercice'}">${esc(starter)}</textarea><div class="row" style="margin-top:.5rem"><button type="button" class="btn teal guided-check">${ar?'تحقّق ✔':'Vérifier ✔'}</button><button type="button" class="btn ghost guided-hint">${ar?'تلميح 💡':'Indice 💡'}</button><button type="button" class="btn ghost guided-reset">${ar?'إعادة الكود':'Réinitialiser'}</button></div><p class="guided-feedback" aria-live="polite"></p><details class="hint guided-hint-box"><summary>${ar?'تلميح':'Indice'}</summary><p>${lesson.hint[ar?1:0]}</p></details><pre class="output guided-output" aria-live="polite"></pre></article>`;
    }).join('');
    section.querySelectorAll('.guided-card').forEach((card,i)=>{
      const editor=card.querySelector('.guided-editor'),out=card.querySelector('.guided-output'),feedback=card.querySelector('.guided-feedback');
      editor.addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();editor.setRangeText('  ',editor.selectionStart,editor.selectionEnd,'end');}if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();card.querySelector('.guided-check').click();}});
      card.querySelector('.guided-check').onclick=()=>runCode(editor.value,(lines,error)=>{
        showOutput(out,lines,error);
        const expected=lessons[i].expected[ar?1:0];
        const ok=!error&&lines.join('\n').trim()===expected;
        feedback.textContent=error?(ar?'يوجد خطأ في الكود. اقرأ رسالة الخطأ وحاول مجددًا.':'Il y a une erreur. Lis le message et réessaie.'):(ok?(ar?'✅ أحسنت! النتيجة صحيحة.':'✅ Bravo, le résultat est correct !'):(ar?'ليس بعد، قارن النتيجة المطلوبة وحاول مجددًا.':'Pas encore : compare le résultat attendu et réessaie.'));
        feedback.className='guided-feedback '+(ok?'badge ok':'badge no');
      });
      card.querySelector('.guided-hint').onclick=()=>card.querySelector('.guided-hint-box').open=true;
      card.querySelector('.guided-reset').onclick=()=>{editor.value=ar?lessons[i].starterAr:lessons[i].starter;out.textContent='';feedback.textContent='';feedback.className='guided-feedback';};
    });
  }
  render();
  document.addEventListener('langchange',render);
})();
