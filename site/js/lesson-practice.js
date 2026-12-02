// Exercices guidés à compléter / تمارين موجهة لإكمال الدروس.
(()=>{
  const PRACTICE_LESSONS=[
    {
      title:['1. Variables et affichage','1. المتغيّرات والطباعة'],
      description:['Crée une variable name contenant « Ghaith », puis affiche « Bonjour Ghaith ! ».','أنشئ متغيّرًا اسمه name يحتوي على « Ghaith »، ثم اطبع « Hello Ghaith! ».'],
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
      description:['Écris une fonction double(n) qui renvoie n multiplié par 2. Le test doit afficher 14.','اكتب دالة double(n) تُرجع n مضروبًا في 2. يجب أن يطبع الاختبار 14.'],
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
  const langIndex=()=>window.LANG==='ar'?1:0;
  const escapeHtml=value=>value.replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const lessonsContainer=document.getElementById('lessons');
  if(!lessonsContainer)return;

  const section=document.createElement('section');
  section.id='guidedLessons';
  section.innerHTML='<h2></h2><p class="lead"></p><div id="guidedLessonCards"></div>';
  lessonsContainer.insertAdjacentElement('afterend',section);

  function render(){
    const language=langIndex();
    const isArabic=language===1;
    section.querySelector('h2').textContent=isArabic?'🧩 أكمل الدروس بنفسك':'🧩 À toi de compléter les leçons';
    section.querySelector('.lead').textContent=isArabic?'اقرأ المطلوب، أكمل الكود، ثم تحقّق من النتيجة.':'Lis la consigne, complète le code, puis vérifie le résultat.';
    section.querySelector('#guidedLessonCards').innerHTML=PRACTICE_LESSONS.map((lesson,index)=>{
      const starter=isArabic?lesson.starterAr:lesson.starter;
      return `<article class="card guided-card" data-index="${index}">
        <h3>${lesson.title[language]}</h3><p>${lesson.description[language]}</p>
        <label class="stat">${isArabic?'أكمل الكود:':'Complète le code :'}</label>
        <textarea class="editor guided-editor" rows="${starter.split('\n').length+2}" spellcheck="false" aria-label="${isArabic?'محرر التمرين':'Éditeur de l’exercice'}">${escapeHtml(starter)}</textarea>
        <div class="row" style="margin-top:.5rem">
          <button type="button" class="btn teal guided-check">${isArabic?'تحقّق ✔':'Vérifier ✔'}</button>
          <button type="button" class="btn ghost guided-hint">${isArabic?'تلميح 💡':'Indice 💡'}</button>
          <button type="button" class="btn ghost guided-reset">${isArabic?'إعادة الكود':'Réinitialiser'}</button>
        </div>
        <p class="guided-feedback" aria-live="polite"></p>
        <details class="hint guided-hint-box"><summary>${isArabic?'تلميح':'Indice'}</summary><p>${lesson.hint[language]}</p></details>
        <pre class="output guided-output" aria-live="polite"></pre>
      </article>`;
    }).join('');

    section.querySelectorAll('.guided-card').forEach((card,index)=>{
      const editor=card.querySelector('.guided-editor');
      const output=card.querySelector('.guided-output');
      const feedback=card.querySelector('.guided-feedback');
      editor.addEventListener('keydown',event=>{
        if(event.key==='Tab'){event.preventDefault();editor.setRangeText('  ',editor.selectionStart,editor.selectionEnd,'end');}
        if(event.key==='Enter'&&(event.ctrlKey||event.metaKey)){event.preventDefault();card.querySelector('.guided-check').click();}
      });
      card.querySelector('.guided-check').onclick=()=>runCode(editor.value,(lines,error)=>{
        showOutput(output,lines,error);
        const expected=PRACTICE_LESSONS[index].expected[language];
        const correct=!error&&lines.join('\n').trim()===expected;
        feedback.textContent=error
          ?(isArabic?'يوجد خطأ في الكود. اقرأ رسالة الخطأ وحاول مجددًا.':'Il y a une erreur. Lis le message et réessaie.')
          :(correct
            ?(isArabic?'✅ أحسنت! النتيجة صحيحة.':'✅ Bravo, le résultat est correct !')
            :(isArabic?'ليس بعد، قارن النتيجة المطلوبة وحاول مجددًا.':'Pas encore : compare le résultat attendu et réessaie.'));
        feedback.className='guided-feedback badge '+(correct?'ok':'no');
      });
      card.querySelector('.guided-hint').onclick=()=>{card.querySelector('.guided-hint-box').open=true;};
      card.querySelector('.guided-reset').onclick=()=>{
        editor.value=isArabic?PRACTICE_LESSONS[index].starterAr:PRACTICE_LESSONS[index].starter;
        output.textContent='';feedback.textContent='';feedback.className='guided-feedback';
      };
    });
  }
  render();
  document.addEventListener('langchange',render);
})();
