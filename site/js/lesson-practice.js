// Parcours de 15 leçons progressives de JavaScript, intégré à la page Programmer.
(()=>{
  const C=[
    {t:['1. Afficher du texte','1. طباعة النص'],e:['console.log() affiche un résultat. Le texte se place entre guillemets.','تعرض console.log() نتيجة. ضع النص بين علامتي تنصيص.'],q:['Affiche exactement : Bonjour JavaScript !','اطبع بالضبط: Hello JavaScript!'],s:'// Écris console.log(...) ici\n',a:'// اكتب console.log(...) هنا\n',x:['Bonjour JavaScript !','Hello JavaScript!'],h:['Écris console.log("Bonjour JavaScript !");','اكتب console.log("Hello JavaScript!");']},
    {t:['2. Variables : let et const','2. المتغيرات: let وconst'],e:['Une variable garde une information. let peut changer ; const ne peut pas recevoir une autre valeur. Mais un objet rangé dans une const peut encore changer de contenu.','يحفظ المتغير معلومة. يمكن تغيير let، أما const فلا يمكن أن تتلقى قيمة أخرى. لكن كائنًا موضوعًا في const يمكن أن يتغيّر محتواه.'],q:['Ajoute 5 au score et affiche 15.','أضف 5 إلى score واطبع 15.'],s:'let score = 10;\n// Ajoute 5\nconsole.log(score);\n',a:'let score = 10;\n// أضف 5\nconsole.log(score);\n',x:['15','15'],h:['Réaffecte score avec score + 5.','غيّر score واجعلها score + 5.']},
    {t:['3. Nombres et calculs','3. الأرقام والحساب'],e:['Les nombres se calculent avec +, -, * et /. Une chaîne de texte s’appelle String.','نحسب الأرقام باستعمال + و- و* و/. ويسمى النص String.'],q:['Calcule 4 fois 3 et affiche 12.','احسب 4 مضروبة في 3 واطبع 12.'],s:'console.log(/* complète le calcul */);\n',a:'console.log(/* أكمل العملية الحسابية */);\n',x:['12','12'],h:['Utilise l’opérateur *.','استعمل العملية *.']},
    {t:['4. Comparaisons','4. المقارنات'],e:['Une comparaison produit true ou false. Utilise >, <, >=, <=, === et !==.','تعطي المقارنة true أو false. استعمل > و< و>= و<= و=== و!==.'],q:['Affiche true si age est au moins 10.','اطبع true إذا كان age يساوي 10 أو أكثر.'],s:'const age = 12;\nconsole.log(/* complète la comparaison */);\n',a:'const age = 12;\nconsole.log(/* أكمل المقارنة */);\n',x:['true','true'],h:['Compare age >= 10.','قارن age >= 10.']},
    {t:['5. Conditions : if et else','5. الشروط: if وelse'],e:['if exécute du code si une condition est vraie. else traite les autres cas.','تنفذ if الكود إذا كان الشرط صحيحًا، وتعالج else الحالات الأخرى.'],q:['Si score >= 10, affiche Gagné !','إذا كانت score >= 10 اطبع فزت!'],s:'const score = 12;\nif (/* condition */) {\n  console.log("Gagné !");\n} else {\n  console.log("Réessaie !");\n}\n',a:'const score = 12;\nif (/* الشرط */) {\n  console.log("فزت!");\n} else {\n  console.log("حاول مجددًا!");\n}\n',x:['Gagné !','فزت!'],h:['Teste score >= 10.','اختبر score >= 10.']},
    {t:['6. Plusieurs cas : else if','6. حالات متعددة: else if'],e:['else if teste un autre cas entre if et else.','تختبر else if حالة أخرى بين if وelse.'],q:['Affiche Moyen pour une note de 12 (>=10 et <15).','اطبع متوسطًا للعلامة 12 (>=10 و<15).'],s:'const note = 12;\nif (note >= 15) {\n  console.log("Très bien");\n} else if (/* condition */) {\n  console.log("Moyen");\n} else {\n  console.log("À travailler");\n}\n',a:'const note = 12;\nif (note >= 15) {\n  console.log("جيد جدًا");\n} else if (/* الشرط */) {\n  console.log("متوسط");\n} else {\n  console.log("تحتاج إلى تدريب");\n}\n',x:['Moyen','متوسط'],h:['Vérifie note >= 10 && note < 15.','تحقق من note >= 10 && note < 15.']},
    {t:['7. Boucle for','7. حلقة for'],e:['for répète des instructions avec un compteur, une condition et une mise à jour.','تكرر for التعليمات باستعمال عداد وشرط وتحديث.'],q:['Affiche les nombres de 1 à 5.','اطبع الأرقام من 1 إلى 5.'],s:'for (let i = 1; /* condition et mise à jour */) {\n  console.log(i);\n}\n',a:'for (let i = 1; /* الشرط وتحديث العداد */) {\n  console.log(i);\n}\n',x:['1\n2\n3\n4\n5','1\n2\n3\n4\n5'],h:['Complète avec i <= 5; i++.','أكمل بـ i <= 5; i++.']},
    {t:['8. Boucle while','8. حلقة while'],e:['while répète tant que la condition est vraie. Fais évoluer la variable pour arrêter la boucle.','تكرر while ما دام الشرط صحيحًا. غيّر المتغير كي تتوقف الحلقة.'],q:['Affiche 3, 2, 1 avec un compte à rebours.','اطبع 3 ثم 2 ثم 1 بالعد التنازلي.'],s:'let n = 3;\nwhile (/* condition */) {\n  console.log(n);\n  // diminue n\n}\n',a:'let n = 3;\nwhile (/* الشرط */) {\n  console.log(n);\n  // أنقص n\n}\n',x:['3\n2\n1','3\n2\n1'],h:['Continue si n > 0 et fais n-- dans la boucle.','استمر إذا كانت n > 0 واكتب n-- داخل الحلقة.']},
    {t:['9. Fonctions et return','9. الدوال وreturn'],e:['Une fonction reçoit parfois des paramètres et renvoie un résultat avec return.','قد تستقبل الدالة معاملات وتعيد نتيجة باستعمال return.'],q:['Complète double pour afficher 14.','أكمل double لطباعة 14.'],s:'function double(n) {\n  // retourne le double\n}\nconsole.log(double(7));\n',a:'function double(n) {\n  // أرجع الضعف\n}\nconsole.log(double(7));\n',x:['14','14'],h:['Retourne n * 2.','أرجع n * 2.']},
    {t:['10. Tableaux et for...of','10. المصفوفات وfor...of'],e:['Un tableau range des valeurs. for...of parcourt chaque valeur.','تخزن المصفوفة قيمًا. تمر for...of على كل قيمة.'],q:['Affiche chaque fruit sur sa propre ligne.','اطبع كل فاكهة في سطر.'],s:'const fruits = ["Pomme", "Poire", "Melon"];\n// boucle for...of et console.log\n',a:'const fruits = ["Pomme", "Poire", "Melon"];\n// حلقة for...of وconsole.log\n',x:['Pomme\nPoire\nMelon','Pomme\nPoire\nMelon'],h:['Utilise for (const fruit of fruits).','استعمل for (const fruit of fruits).']},
    {t:['11. Objets et propriétés','11. الكائنات والخصائص'],e:['Un objet regroupe des propriétés, comme personne.nom.','يجمع الكائن خصائص مثل personne.nom.'],q:['Affiche le prénom Ghaith à partir de l’objet.','اطبع الاسم Ghaith من الكائن.'],s:'const personne = { nom: "Ghaith" };\nconsole.log(/* propriété nom */);\n',a:'const personne = { nom: "Ghaith" };\nconsole.log(/* الخاصية nom */);\n',x:['Ghaith','Ghaith'],h:['Lis personne.nom.','اقرأ personne.nom.']},
    {t:['12. Méthodes de tableaux : filter','12. دوال المصفوفات: filter'],e:['filter crée un tableau avec les valeurs qui respectent une condition.','تنشئ filter مصفوفة بالقيم التي تحقق شرطًا.'],q:['Garde les nombres > 5 et affiche 8, 9.','احتفظ بالأرقام > 5 واطبع 8, 9.'],s:'const nombres = [2, 8, 4, 9];\nconst grands = nombres.filter(n => /* condition */);\nconsole.log(grands.join(", "));\n',a:'const nombres = [2, 8, 4, 9];\nconst grands = nombres.filter(n => /* الشرط */);\nconsole.log(grands.join(", "));\n',x:['8, 9','8, 9'],h:['Le test est n > 5.','الشرط هو n > 5.']},
    {t:['13. Fonctions fléchées et map','13. الدوال السهمية وmap'],e:['Une fonction fléchée utilise =>. map transforme chaque élément et renvoie un nouveau tableau.','تستعمل الدالة السهمية =>. وتحول map كل عنصر وتعيد مصفوفة جديدة.'],q:['Double les valeurs et affiche 2, 4, 6.','ضاعف القيم واطبع 2, 4, 6.'],s:'const nombres = [1, 2, 3];\nconst doubles = nombres.map(n => /* calcul */);\nconsole.log(doubles.join(", "));\n',a:'const nombres = [1, 2, 3];\nconst doubles = nombres.map(n => /* العملية */);\nconsole.log(doubles.join(", "));\n',x:['2, 4, 6','2, 4, 6'],h:['Renvoie n * 2 après la flèche.','أرجع n * 2 بعد السهم.']},
    {t:['14. Textes et méthodes','14. النصوص ودوالها'],e:['Un texte a des méthodes comme toUpperCase(). length donne le nombre de caractères.','للنص دوال مثل toUpperCase(). وتعطي length عدد الحروف.'],q:['Affiche GHAITH en majuscules.','اطبع GHAITH بحروف كبيرة.'],s:'const prenom = "Ghaith";\nconsole.log(/* passe en majuscules */);\n',a:'const prenom = "Ghaith";\nconsole.log(/* حوّل إلى حروف كبيرة */);\n',x:['GHAITH','GHAITH'],h:['Utilise prenom.toUpperCase().','استعمل prenom.toUpperCase().']},
    {t:['15. Projet final : calculer un score','15. المشروع النهائي: حساب النقاط'],e:['Réunis variables, tableaux, boucles, conditions et fonctions dans un petit programme.','اجمع المتغيرات والمصفوفات والحلقات والشروط والدوال في برنامج صغير.'],q:['Calcule le total 15 et affiche Bravo Ghaith !','احسب المجموع 15 واطبع أحسنت يا غيث!'],s:'const joueur = "Ghaith";\nconst scores = [5, 4, 6];\nlet total = 0;\nfor (const points of scores) {\n  // ajoute points au total\n}\nconsole.log("Total :", total);\nif (total >= 15) {\n  console.log(/* message */);\n}\n',a:'const joueur = "غيث";\nconst scores = [5, 4, 6];\nlet total = 0;\nfor (const points of scores) {\n  // أضف points إلى total\n}\nconsole.log("Total :", total);\nif (total >= 15) {\n  console.log(/* الرسالة */);\n}\n',x:['Total : 15\nBravo Ghaith !','Total : 15\nأحسنت يا غيث!'],h:['Ajoute points à total; affiche "Bravo " + joueur + " !".','أضف points إلى total واطبع "أحسنت يا " + joueur + "!".']}

    ,{t:['16. Le DOM : sélectionner un élément','16. DOM: اختيار عنصر'],e:['Le DOM représente la page HTML. document.querySelector() sélectionne un élément pour lire ou modifier son contenu.','يمثل DOM صفحة HTML. تختار document.querySelector() عنصرًا لقراءة محتواه أو تغييره.'],q:['Affiche le texte du titre : YayaCode.','اطبع نص العنوان: YayaCode.'],s:'const titre = document.querySelector("h1");\nconsole.log(titre.textContent);\n',a:'const titre = document.querySelector("h1");\nconsole.log(titre.textContent);\n',x:['YayaCode','YayaCode'],h:['Sélectionne h1 puis lis textContent.','اختر h1 ثم اقرأ textContent.']},
    {t:['17. Modifier un texte','17. تعديل نص'],e:['textContent permet de changer le texte d’un élément HTML.','تسمح textContent بتغيير النص داخل عنصر HTML.'],q:['Change le message en Bienvenue ! puis affiche-le.','غيّر الرسالة إلى Bienvenue ! ثم اطبعها.'],s:'const message = { text: "Bonjour" };\n// Change le texte\nconsole.log(message.text);\n',a:'const message = { text: "Bonjour" };\n// غيّر النص\nconsole.log(message.text);\n',x:['Bienvenue !','Bienvenue !'],h:['Affecte "Bienvenue !" à message.text.','اجعل message.text تساوي "Bienvenue !".']},
    {t:['18. Les événements : click','18. الأحداث: click'],e:['Un événement signale une action, comme un clic. addEventListener() permet de réagir à cette action.','يشير الحدث إلى فعل مثل النقر. تسمح addEventListener() بالتفاعل معه.'],q:['Simule un clic et affiche Clic détecté !','حاكِ نقرة واطبع Clic détecté!'],s:'function auClic() {\n  console.log("Clic détecté !");\n}\n// Appelle la fonction\n',a:'function auClic() {\n  console.log("Clic détecté !");\n}\n// استدعِ الدالة\n',x:['Clic détecté !','Clic détecté !'],h:['Appelle auClic(). Sur une page, on utilisera bouton.addEventListener("click", auClic).','استدعِ auClic(). في الصفحة نستعمل bouton.addEventListener("click", auClic).']},
    {t:['19. Garder une donnée : localStorage','19. حفظ معلومة: localStorage'],e:['localStorage garde de petites données dans le navigateur. setItem() enregistre et getItem() relit une valeur.','يحفظ localStorage بيانات صغيرة في المتصفح. تحفظ setItem() قيمة وتقرأها getItem().'],q:['Enregistre le prénom Yaya puis affiche-le.','احفظ الاسم Yaya ثم اطبعه.'],s:'const profil = { prenom: "Yaya" };\n// Affiche le prénom\nconsole.log(profil.prenom);\n',a:'const profil = { prenom: "Yaya" };\n// اطبع الاسم\nconsole.log(profil.prenom);\n',x:['Yaya','Yaya'],h:['Lis profil.prenom. Pour le vrai stockage : localStorage.setItem("prenom", "Yaya").','اقرأ profil.prenom. للحفظ الحقيقي: localStorage.setItem("prenom", "Yaya").']},
    {t:['20. Projet final : mini compteur','20. المشروع النهائي: عدّاد صغير'],e:['Assemble variables, fonctions et événements pour créer un compteur.','اجمع المتغيرات والدوال والأحداث لصنع عدّاد.'],q:['Ajoute 1 au compteur et affiche Compteur : 1.','أضف 1 إلى العداد واطبع Compteur : 1.'],s:'let compteur = 0;\nfunction incrementer() {\n  // Ajoute 1\n}\nincrementer();\nconsole.log("Compteur :", compteur);\n',a:'let compteur = 0;\nfunction incrementer() {\n  // أضف 1\n}\nincrementer();\nconsole.log("Compteur :", compteur);\n',x:['Compteur : 1','Compteur : 1'],h:['Dans incrementer(), écris compteur++;','داخل incrementer() اكتب compteur++;']}

  ];
  const TRACKS=[
    {id:'bases',icon:'🧱',name:['1. Les bases','1. الأساسيات'],cert:['Certificat · Explorateur des bases','شهادة · مستكشف الأساسيات'],items:[0,1,2,3]},
    {id:'logic',icon:'🔀',name:['2. Conditions & boucles','2. الشروط والحلقات'],cert:['Certificat · Maître de la logique','شهادة · بطل المنطق والحلقات'],items:[4,5,6,7]},
    {id:'funcs',icon:'⚙️',name:['3. Fonctions & données','3. الدوال والبيانات'],cert:['Certificat · Architecte du code','شهادة · مهندس الدوال والبيانات'],items:[8,9,10,11,12,13]},
    {id:'proj',icon:'🚀',name:['4. DOM & Projets','4. صفحة الويب والمشاريع'],cert:['Certificat · Créateur JavaScript','شهادة · مبدع JavaScript'],items:[14,15,16,17,18,19]}
  ];
  const lang=()=>window.LANG==='ar'?1:0;
  const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const app=window.YayaCodeApp||{
    getSolvedChallenges:()=>[],challengeCount:5,
    getDraft:(_,f)=>f,setDraft:()=>{},clearDraft:()=>{},saveLast:()=>{},emitProgress:()=>{}
  };
  const lessons=document.getElementById('lessons');
  if(!lessons||document.getElementById('guidedLessons'))return;
  let solved=[];
  try{const saved=JSON.parse(localStorage.getItem('yc-js-course')||'[]');if(Array.isArray(saved))solved=saved;}catch(e){}
  const trackOf=idx=>Math.max(0,TRACKS.findIndex(tr=>tr.items.includes(idx)));
  let firstUnsolved=C.findIndex((_,i)=>!solved.includes(i));
  let activeIdx=firstUnsolved>=0?firstUnsolved:0;
  let activeTrack=trackOf(activeIdx);

  function downloadCert(track,isAr){
    const savedName=(()=>{try{return localStorage.getItem('yc-cert-name')||'';}catch(e){return '';}})();
    const student=savedName.trim()||(isAr?'غيث':'Ghaith');
    const cv=document.createElement('canvas');cv.width=1200;cv.height=800;
    const cx=cv.getContext('2d');
    const bg=cx.createLinearGradient(0,0,1200,800);bg.addColorStop(0,'#f7f5ff');bg.addColorStop(1,'#ecfeff');
    cx.fillStyle=bg;cx.fillRect(0,0,1200,800);
    cx.strokeStyle='#6c4bf4';cx.lineWidth=18;cx.strokeRect(28,28,1144,744);
    cx.strokeStyle='#ffc93c';cx.lineWidth=6;cx.strokeRect(52,52,1096,696);
    cx.fillStyle='#1f1b3a';cx.textAlign='center';
    cx.font='bold 34px "Segoe UI","Noto Sans Arabic",sans-serif';
    cx.fillText('</> YayaCode',600,132);
    cx.fillStyle='#0b7a70';cx.font='bold 52px "Segoe UI","Noto Sans Arabic",sans-serif';
    cx.fillText(track.icon+'  '+track.cert[isAr?1:0],600,235);
    cx.fillStyle='#5d5880';cx.font='28px "Segoe UI","Noto Sans Arabic",sans-serif';
    cx.fillText(isAr?'تُمنح هذه الشهادة إلى':'Décerné avec fierté à',600,320);
    cx.fillStyle='#6c4bf4';cx.font='bold 74px "Segoe UI","Noto Sans Arabic",sans-serif';
    cx.fillText(student,600,425);
    cx.fillStyle='#1f1b3a';cx.font='30px "Segoe UI","Noto Sans Arabic",sans-serif';
    cx.fillText(isAr?`لإتمام مسار «${track.name[1]}» بنجاح (${track.items.length}/${track.items.length})`:`Pour avoir terminé le parcours « ${track.name[0]} » (${track.items.length}/${track.items.length})`,600,525);
    cx.fillStyle='#ffc93c';cx.font='bold 46px sans-serif';
    cx.fillText('★ ★ ★ ★ ★',600,610);
    cx.fillStyle='#5d5880';cx.font='24px ui-monospace,Consolas,monospace';
    cx.fillText('yayacode.laatigue.com · '+new Date().toISOString().slice(0,10),600,695);
    const a=document.createElement('a');a.download='yayacode-'+track.id+'.png';a.href=cv.toDataURL('image/png');a.click();
  }

  const frPl=app.frPl||((n,s,p)=>n>1?p:s);

  function renderHub(){
    const hub=document.getElementById('progressHub');if(!hub)return;
    const ar=lang(),isAr=ar===1;
    const coreSolved=app.getSolvedLessons?app.getSolvedLessons():[];
    const coreCount=app.lessonCount||5;
    const chSolved=app.getSolvedChallenges?app.getSolvedChallenges():[];
    const chCount=app.challengeCount||5;
    const totalDone=coreSolved.length+solved.length+chSolved.length;
    const totalAll=coreCount+C.length+chCount;
    const pct=Math.round((totalDone/totalAll)*100);
    const nextCore=Array.from({length:coreCount},(_,i)=>i).find(i=>!coreSolved.includes(i));
    const nextGuided=C.findIndex((_,i)=>!solved.includes(i));
    const nextCh=Array.from({length:chCount},(_,i)=>i).find(i=>!chSolved.includes(i));
    const allDone=nextCore===undefined&&nextGuided<0&&nextCh===undefined;
    const coreBadge=`<span class="hub-badge${coreSolved.length>=coreCount?' earned':''}" title="${isAr?'الدروس الأساسية (5)':'Leçons de base (5)'}">📘 ${coreSolved.length>=coreCount?'🏅':`${coreSolved.length}/${coreCount}`}</span>`;
    const badges=coreBadge+TRACKS.map(tr=>{
      const ok=tr.items.every(i=>solved.includes(i));
      return `<span class="hub-badge${ok?' earned':''}" title="${esc(tr.name[ar])}">${tr.icon} ${ok?'🏅':'○'}</span>`;
    }).join('')+`<span class="hub-badge${chSolved.length>=chCount?' earned':''}" title="${isAr?'التحديات':'Défis'}">🏆 ${chSolved.length>=chCount?'🏅':'○'}</span>`;
    const resumeLabel=allDone
      ?(isAr?'🎉 أكملت كل التمارين! مراجعة':'🎉 Tout est terminé ! Réviser')
      :(totalDone===0?(isAr?'▶ ابدأ أول درس':'▶ Commencer la 1re leçon'):(isAr?'▶ أكمل من حيث توقّفت':'▶ Reprendre où j’en étais'));
    hub.innerHTML=`<div class="card hub-card">
      <div class="hub-top">
        <div>
          <strong class="hub-count">${isAr?`تقدّمك: ${totalDone} من ${totalAll} درسًا وتمرينًا (${pct}%)`:`Ta progression : ${totalDone} sur ${totalAll} ${frPl(totalDone,'activité terminée','activités terminées')} (${pct} %)`}</strong>
          <div class="hub-badges" aria-label="${isAr?'الشهادات':'Certificats'}">${badges}</div>
        </div>
        <button type="button" class="btn yellow hub-resume">${resumeLabel}</button>
      </div>
      <div class="progress" aria-hidden="true"><span style="width:${pct}%"></span></div>
    </div>`;
    hub.querySelector('.hub-resume').onclick=()=>{
      if(nextCore!==undefined&&app.openLesson){
        app.openLesson(nextCore);
      }else if(nextGuided>=0){
        activeIdx=nextGuided;activeTrack=trackOf(activeIdx);render();
        const ed=section.querySelector('.guided-editor');
        if(ed){ed.scrollIntoView({behavior:'smooth',block:'center'});ed.focus();}
      }else if(nextCh!==undefined&&app.openChallenge){
        app.openChallenge(nextCh);
      }else{
        activeIdx=0;activeTrack=0;render();
        section.scrollIntoView({behavior:'smooth',block:'start'});
      }
    };
  }

  const section=document.createElement('section');section.id='guidedLessons';
  section.innerHTML='<h2></h2><p class="lead"></p><div class="track-tabs" role="tablist"></div><div id="guidedTrackBody"></div>';
  lessons.insertAdjacentElement('afterend',section);

  function render(){
    const ar=lang(),isAr=ar===1;
    const track=TRACKS[activeTrack];
    if(!track.items.includes(activeIdx))activeIdx=track.items[0];
    const l=C[activeIdx];
    const doneInTrack=track.items.filter(i=>solved.includes(i)).length;
    const trackComplete=doneInTrack===track.items.length;

    section.querySelector('h2').textContent=isAr?'🗺️ مسارات JavaScript الأربعة — تعلّم واحصل على الشهادات':'🗺️ Les 4 parcours JavaScript — progresse et gagne tes certificats';
    section.querySelector('.lead').textContent=isAr?'اختر مسارًا، وأنجز تمارينه واحدًا تلو الآخر لفتح شهادة المسار!':'Choisis un parcours et réussis ses exercices un par un pour débloquer ton certificat !';

    const tabsEl=section.querySelector('.track-tabs');
    tabsEl.innerHTML=TRACKS.map((tr,ti)=>{
      const cnt=tr.items.filter(i=>solved.includes(i)).length;
      const done=cnt===tr.items.length;
      return `<button type="button" class="track-tab${ti===activeTrack?' on':''}${done?' done':''}" role="tab" aria-selected="${ti===activeTrack?'true':'false'}" data-track="${ti}">
        <span class="track-name">${tr.icon} ${esc(tr.name[ar])}</span>
        <span class="track-meta">${cnt}/${tr.items.length} ${done?'🏅':''}</span>
      </button>`;
    }).join('');
    tabsEl.querySelectorAll('[data-track]').forEach(b=>{
      b.onclick=()=>{
        activeTrack=Number(b.dataset.track);
        const firstOpen=TRACKS[activeTrack].items.find(i=>!solved.includes(i));
        activeIdx=firstOpen!==undefined?firstOpen:TRACKS[activeTrack].items[0];
        app.saveLast('guided',activeIdx);
        render();
      };
    });

    const dk='guided-'+activeIdx;
    const starter=l[isAr?'a':'s'];
    const codeVal=app.getDraft(dk,starter);
    const pills=track.items.map((idx,pos)=>{
      const ok=solved.includes(idx);
      return `<button type="button" class="ex-pill${idx===activeIdx?' on':''}${ok?' done':''}" data-ex="${idx}">${pos+1}${ok?' ✔':''}</button>`;
    }).join('');
    const posInTrack=track.items.indexOf(activeIdx);
    const prevTxt=isAr?'→ التمرين السابق':'← Exercice précédent';
    const nextTxt=isAr?'التمرين التالي ←':'Exercice suivant →';
    const idleMsg=isAr?'أكمل الكود ثم اضغط «تحقّق ✔» ليحتفل الروبوت يايا!':'Complète le code puis clique sur « Vérifier ✔ » pour faire réagir le Robot Yaya !';
    const stage=window.YayaRobot?window.YayaRobot.stageHtml(idleMsg):'';
    const savedName=(()=>{try{return localStorage.getItem('yc-cert-name')||'';}catch(e){return '';}})();
    const certHtml=trackComplete
      ?`<div class="cert-card">
          <div class="cert-ico">🏅</div>
          <div>
            <strong>${esc(track.cert[ar])}</strong>
            <p>${isAr?`أحسنت! أنهيت جميع تمارين مسار «${track.name[1]}».`:`Bravo ! Tu as terminé tout le parcours « ${track.name[0]} ».`}</p>
            <div class="row">
              <input type="text" class="cert-name" maxlength="30" value="${esc(savedName||(isAr?'غيث':'Ghaith'))}" aria-label="${isAr?'الاسم على الشهادة':'Prénom sur le certificat'}">
              <button type="button" class="btn yellow cert-dl">${isAr?'⬇ حفظ الشهادة (PNG)':'⬇ Télécharger (PNG)'}</button>
            </div>
          </div>
        </div>`
      :`<p class="cert-lock">${isAr?`🔒 أكمل تمارين هذا المسار (${doneInTrack}/${track.items.length}) لفتح شهادة «${track.name[1]}»`:`🔒 Termine ce parcours (${doneInTrack}/${track.items.length}) pour débloquer le certificat « ${track.name[0]} »`}</p>`;

    const trackCountLabel=isAr
      ?`${doneInTrack} / ${track.items.length} مكتمل`
      :`${doneInTrack} / ${track.items.length} ${frPl(doneInTrack,'leçon terminée','leçons terminées')}`;

    const body=section.querySelector('#guidedTrackBody');
    body.innerHTML=`<article class="card guided-card">
      <div class="ex-bar"><div class="ex-pills" role="tablist">${pills}</div><span class="stat track-done-count">${trackCountLabel}</span></div>
      <h3>${esc(l.t[ar])} ${solved.includes(activeIdx)?'<span class="badge ok">✔</span>':''}</h3>
      <p>${esc(l.e[ar])}</p>
      <p><strong>${isAr?'التمرين:':'Exercice :'}</strong> ${esc(l.q[ar])}</p>
      <label class="stat">${isAr?'أكمل الكود:':'Complète le code :'}</label>
      <textarea class="editor guided-editor" dir="ltr" rows="${Math.max(5,codeVal.split('\n').length+2)}" spellcheck="false">${esc(codeVal)}</textarea>
      <div class="row" style="margin-top:.6rem">
        <button type="button" class="btn teal check">${isAr?'تحقّق ✔':'Vérifier ✔'}</button>
        <button type="button" class="btn ghost reset">${isAr?'إعادة':'Réinitialiser'}</button>
      </div>
      <p class="feedback" aria-live="polite"></p>
      ${stage}
      <details class="hint"><summary>${isAr?'تلميح 💡':'Indice 💡'}</summary><p>${esc(l.h[ar])}</p></details>
      <pre class="output result" dir="ltr" aria-live="polite"></pre>
      <div class="ex-pager">
        <button type="button" class="btn ghost ex-prev"${posInTrack===0?' disabled':''}>${prevTxt}</button>
        <button type="button" class="btn ghost ex-next"${posInTrack===track.items.length-1?' disabled':''}>${nextTxt}</button>
      </div>
      ${certHtml}
    </article>`;

    const card=body.querySelector('.guided-card');
    const editor=card.querySelector('.guided-editor'),out=card.querySelector('.output'),feedback=card.querySelector('.feedback');
    if(app.autoSizeEditor)app.autoSizeEditor(editor);
    editor.addEventListener('input',()=>{app.setDraft(dk,editor.value);if(app.autoSizeEditor)app.autoSizeEditor(editor);});
    editor.addEventListener('keydown',e=>{
      if(e.key==='Tab'){e.preventDefault();editor.setRangeText('  ',editor.selectionStart,editor.selectionEnd,'end');app.setDraft(dk,editor.value);if(app.autoSizeEditor)app.autoSizeEditor(editor);}
      if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();card.querySelector('.check').click();}
    });
    card.querySelectorAll('[data-ex]').forEach(b=>{
      b.onclick=()=>{activeIdx=Number(b.dataset.ex);app.saveLast('guided',activeIdx);render();};
    });
    card.querySelector('.ex-prev').onclick=()=>{if(posInTrack>0){activeIdx=track.items[posInTrack-1];app.saveLast('guided',activeIdx);render();}};
    card.querySelector('.ex-next').onclick=()=>{if(posInTrack<track.items.length-1){activeIdx=track.items[posInTrack+1];app.saveLast('guided',activeIdx);render();}};
    card.querySelector('.check').onclick=()=>runCode(editor.value,(lines,error)=>{
      showOutput(out,lines,error);
      const expected=C[activeIdx].x[ar];
      const ok=!error&&lines.join('\n').trim()===expected;
      feedback.textContent=error?(isAr?'يوجد خطأ في الكود، اقرأ الرسالة وحاول مجددًا.':'Il y a une erreur : lis le message et réessaie.'):(ok?(isAr?'✅ أحسنت، الدرس مكتمل!':'✅ Bravo, leçon terminée !'):(isAr?'ليست النتيجة المطلوبة بعد، حاول مجددًا.':'Ce n’est pas encore le résultat attendu, réessaie.'));
      feedback.className='feedback badge '+(ok?'ok':'no');
      const st=card.querySelector('.yaya-stage');
      if(window.YayaRobot&&st)window.YayaRobot.react(st,{lines,err:error,ok});
      if(ok&&!solved.includes(activeIdx)){
        solved.push(activeIdx);
        try{localStorage.setItem('yc-js-course',JSON.stringify(solved));}catch(e){}
        const nowDone=track.items.every(i=>solved.includes(i));
        app.emitProgress();
        if(nowDone){render();}
        else{
          const pill=card.querySelector(`[data-ex="${activeIdx}"]`);
          if(pill){pill.classList.add('done');pill.textContent=`${posInTrack+1} ✔`;}
          const newCnt=track.items.filter(i=>solved.includes(i)).length;
          const cntEl=card.querySelector('.track-done-count');
          if(cntEl)cntEl.textContent=isAr?`${newCnt} / ${track.items.length} مكتمل`:`${newCnt} / ${track.items.length} ${frPl(newCnt,'leçon terminée','leçons terminées')}`;
          renderHub();
        }
      }
    });
    card.querySelector('.reset').onclick=()=>{
      editor.value=starter;app.clearDraft(dk);if(app.autoSizeEditor)app.autoSizeEditor(editor);out.textContent='';feedback.textContent='';feedback.className='feedback';
      const st=card.querySelector('.yaya-stage');
      if(st&&window.YayaRobot)st.outerHTML=window.YayaRobot.stageHtml(idleMsg);
    };
    const certNameInput=card.querySelector('.cert-name');
    if(certNameInput)certNameInput.addEventListener('input',()=>{try{localStorage.setItem('yc-cert-name',certNameInput.value);}catch(e){}});
    const certDl=card.querySelector('.cert-dl');
    if(certDl)certDl.onclick=()=>downloadCert(track,isAr);
    renderHub();
  }

  render();
  document.addEventListener('langchange',render);
  document.addEventListener('yc-progress',renderHub);
})();
