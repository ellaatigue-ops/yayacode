# 📘 Guide YayaCode · دليل استعمال YayaCode

**Français** · [العربية](#arabic)

---

## 🇫🇷 Guide d’utilisation de ton site YayaCode

Salut Ghaith ! 👋 Ce guide t’explique comment ton site est construit et comment le modifier toi-même, pas à pas.

- 🌐 **Ton site :** https://yayacode.laatigue.com
- 📦 **Ton dépôt (le code) :** https://github.com/ellaatigue-ops/yayacode

### 1. 🗺️ Ce que contient le site

| Page du site | Fichier à modifier | Ce qu’il y a dedans |
|---|---|---|
| 🏠 Accueil | `site/index.html` | Le titre YayaCode et ta présentation « Qui suis-je ? » |
| 🧑‍💻 Programmer | `site/code.html` + `site/js/code.js` | Les leçons et les défis JavaScript |
| 🎮 Jeux | `site/games.html` + `site/js/games.js` | Course de calcul, cartes mémoire, serpent, devine le nombre |
| 🌍 Culture générale | `site/quiz.html` + `site/js/quiz.js` | La page du quiz |
| ❓ Questions du quiz | `site/js/quiz-data.js` | Les 51 questions (français + arabe) |
| 🚀 Mes projets | `site/projects.html` | Les cartes de tes projets |
| 📖 Ton projet d’école | `site/projects/school-project/index.html` | Ton quiz « اختبار الثقافة » |

### 2. 📁 Les dossiers et les fichiers

```
yayacode/
├── .github/workflows/deploy.yml  ⚠️ publie le site (ne pas toucher)
├── README.md                      présentation du projet
├── GUIDE.md                       ce guide
└── site/                          👉 TOUT le site est ici
    ├── CNAME                      ⚠️ l’adresse du site (ne pas toucher)
    ├── index.html                 Accueil
    ├── code.html                  Programmer
    ├── games.html                 Jeux
    ├── quiz.html                  Culture générale
    ├── projects.html              Mes projets
    ├── css/style.css              couleurs et design
    ├── js/i18n.js                 le bouton FR | عربي et la fonction t()
    ├── js/code.js                 leçons et défis
    ├── js/runner.js               lance le code des leçons (avancé)
    ├── js/games.js                les jeux
    ├── js/quiz.js                 le fonctionnement du quiz
    ├── js/quiz-data.js            les questions du quiz
    └── projects/
        └── school-project/index.html   ton projet d’école
```

### 3. 🌐 Les deux langues (français et arabe)

Le site est en **français** par défaut et en **arabe** avec le bouton **FR | عربي**. Règle d’or : **chaque texte s’écrit deux fois, une fois par langue.**

**Dans un fichier HTML**, on écrit le texte deux fois avec `lang="fr"` et `lang="ar"`. Le site cache tout seul la langue qui n’est pas choisie :

```html
<p lang="fr">J’adore les robots.</p><p lang="ar">أحب الروبوتات.</p>
```

**Dans un fichier JavaScript**, on utilise la fonction `t('français', 'عربي')`. Elle est définie dans `site/js/i18n.js` et renvoie le texte de la langue choisie :

```js
$('mMsg').textContent = t('Bravo !', 'أحسنت!');
```

Pour les leçons et les questions, on utilise aussi la forme `{fr: '…', ar: '…'}`.

> 💡 `site/js/i18n.js` ne contient pas les textes : il fait marcher le bouton FR | عربي et la fonction `t()`. Les textes sont dans chaque page et chaque fichier JS.

### 4. 🔑 Se connecter à GitHub et accepter l’invitation

1. Va sur https://github.com, clique sur **Sign in** et connecte-toi avec ton compte (avec le bouton Google ou Apple que tu utilises d’habitude). Ton identifiant GitHub est **laatiguemedghaith-oss**.
2. Si GitHub demande une vérification ou un code, demande à papa de t’aider.
3. Papa t’a invité comme **collaborateur** (tu as le droit de modifier le site). Dans l’e-mail de GitHub, clique sur **View invitation**, puis sur **Accept invitation**.
   - Tu peux aussi aller directement sur https://github.com/ellaatigue-ops/yayacode/invitations
4. C’est fait ! Tu peux maintenant modifier le site. 🎉

### 5. ✏️ Modifier un fichier dans le navigateur

**Méthode simple (le crayon) :**
1. Sur la page du dépôt, ouvre le dossier `site`, puis clique sur le fichier (par exemple `index.html`).
2. Clique sur l’icône **crayon ✏️** (*Edit this file*) en haut à droite du fichier.
3. Fais ta modification.
4. Clique sur le bouton vert **Commit changes…**
5. Écris un **message de commit** court qui dit ce que tu as fait, par exemple : `Ajout de ma présentation`.
6. Laisse **Commit directly to the main branch** coché, puis clique sur **Commit changes**.

**Méthode « pro » (l’éditeur github.dev) :**
1. Sur la page du dépôt, appuie sur la touche **`.`** (point) du clavier. Un éditeur comme VS Code s’ouvre dans le navigateur.
2. Ouvre et modifie tes fichiers à gauche.
3. Clique sur l’icône **Source Control** (les petites branches), écris ton message, puis clique sur **Commit & Push**.

### 6. 🚀 Voir le site se mettre à jour

1. Sur GitHub, clique sur l’onglet **Actions**.
2. Tu vois ton commit avec le nom **Deploy** :
   - 🟡 rond jaune = en cours de publication
   - ✅ coche verte = publié !
   - ❌ croix rouge = problème → demande à papa
3. Ça prend environ **1 à 2 minutes**. Ensuite, ouvre https://yayacode.laatigue.com et actualise la page (**Ctrl + F5** sur ordinateur). Si tu ne vois pas encore ton changement, attends quelques minutes et actualise encore.

### 7. ❓ Ajouter une question au quiz

Ouvre `site/js/quiz-data.js`. Les questions sont rangées par catégorie : `science`, `geography`, `history`, `space`, `morocco`. Copie une question existante et colle-la juste en dessous, puis change les textes :

```js
  {fr:{q:"Quelle est la couleur du ciel par beau temps ?", o:["Bleu", "Vert", "Rouge", "Jaune"], e:"La lumière bleue est plus dispersée par l’air."},
   ar:{q:"ما لون السماء في يوم صحو؟", o:["أزرق", "أخضر", "أحمر", "أصفر"], e:"الهواء يشتّت الضوء الأزرق أكثر من غيره."}},
```

- `q` = la question, `o` = les 4 choix, `e` = l’explication.
- ⭐ Le **premier choix est toujours la bonne réponse** (le site mélange les choix tout seul).
- N’oublie pas la **virgule** à la fin, et vérifie bien que ton info est vraie !

### 8. 💬 Ajouter un texte dans les deux langues

- Dans une page HTML : `<p lang="fr">Mon texte</p><p lang="ar">نصّي</p>`
- Dans un fichier JS : `t('Mon texte', 'نصّي')`

Exemple : pour changer ta présentation, ouvre `site/index.html` et cherche « Qui suis-je ? ». Change les deux phrases (française et arabe).

### 9. 🎮 Ajouter un nouveau projet ou un nouveau jeu

1. Sur la page du dépôt, clique sur **Add file → Create new file**.
2. Dans le nom, tape : `site/projects/mon-jeu/index.html` (les `/` créent les dossiers tout seuls).
3. Écris ton jeu en HTML/CSS/JavaScript dans ce fichier (comme ton projet d’école), puis fais un **commit**.
4. Ouvre `site/projects.html`, copie une carte `<article class="tile">…</article>` entière, colle-la et modifie-la :

```html
  <article class="tile" style="--c:var(--pink)">
    <div class="ico">🎮</div>
    <h3><span lang="fr">Mon jeu</span><span lang="ar">لعبتي</span></h3>
    <p lang="fr">Ce que fait mon jeu.</p><p lang="ar">ماذا تفعل لعبتي.</p>
    <p style="margin-top:.8rem"><a class="btn" href="projects/mon-jeu/index.html"><span lang="fr">Ouvrir le projet →</span><span lang="ar">افتح المشروع ←</span></a></p>
  </article>
```

5. Fais un **commit**. Ton jeu apparaît sur la page **Mes projets** ! 🎉

> 💡 Les jeux de la page **Jeux** sont dans `site/games.html` et `site/js/games.js`. C’est plus difficile à modifier : commence par une page de projet.

### 10. ↩️ Réparer une erreur

Pas de panique : GitHub garde **toutes les versions** de tes fichiers.

1. Ouvre le fichier et clique sur **History** (l’horloge) en haut à droite.
2. Clique sur un commit pour voir ce qui a changé : 🟥 en rouge ce qui a été enlevé, 🟩 en vert ce qui a été ajouté.
3. Pour revenir en arrière, ouvre le fichier avec le crayon ✏️, remets l’ancien texte, et fais un commit avec un message comme `Annuler ma dernière modification`.
4. Si le site est cassé et que tu ne trouves pas, **demande à papa** : on peut toujours revenir à une version d’avant.

### 11. 🛡️ Règles de sécurité

- 🔒 **Ne donne jamais ton mot de passe** (Google, Apple ou GitHub) ni tes codes de connexion, à personne (même si on te le demande par message).
- ⚠️ **Ne supprime pas** le fichier `site/CNAME` (l’adresse du site) ni le fichier `.github/workflows/deploy.yml` (la publication).
- 🙋 **Demande à papa avant les gros changements** (supprimer des pages ou des dossiers, changer beaucoup de fichiers).
- 🙈 Ne mets pas sur le site ton nom complet, ton âge, ton école, ton adresse ni tes photos.
- ✅ Fais des petits changements, un à la fois, avec un message de commit clair.

**Amuse-toi bien et bon code ! 🚀**

---

<div dir="rtl" lang="ar" id="arabic">

## 🇲🇦 دليل استعمال موقعك YayaCode

مرحبًا غيث! 👋 هذا الدليل يشرح لك كيف بُني موقعك وكيف تعدّله بنفسك، خطوة بخطوة.

- 🌐 **موقعك:** https://yayacode.laatigue.com
- 📦 **مستودعك (الكود):** https://github.com/ellaatigue-ops/yayacode

### 1. 🗺️ ماذا يوجد في الموقع؟

| صفحة الموقع | الملف الذي تعدّله | ماذا فيه |
|---|---|---|
| 🏠 الرئيسية | `site/index.html` | عنوان YayaCode ونبذتك «من أنا؟» |
| 🧑‍💻 البرمجة | `site/code.html` + `site/js/code.js` | الدروس والتحديات |
| 🎮 الألعاب | `site/games.html` + `site/js/games.js` | سباق الحساب، بطاقات الذاكرة، الثعبان، خمّن الرقم |
| 🌍 الثقافة العامة | `site/quiz.html` + `site/js/quiz.js` | صفحة المسابقة |
| ❓ أسئلة المسابقة | `site/js/quiz-data.js` | الأسئلة الـ 51 (بالفرنسية والعربية) |
| 🚀 مشاريعي | `site/projects.html` | بطاقات مشاريعك |
| 📖 مشروعك المدرسي | `site/projects/school-project/index.html` | مسابقتك «اختبار الثقافة» |

### 2. 📁 المجلدات والملفات

كل الموقع موجود داخل مجلد `site/` (انظر شجرة الملفات في القسم الفرنسي أعلاه، فأسماء الملفات نفسها):

- `site/index.html` الرئيسية، `site/code.html` البرمجة، `site/games.html` الألعاب، `site/quiz.html` الثقافة العامة، `site/projects.html` مشاريعي.
- `site/css/style.css` الألوان والتصميم.
- `site/js/i18n.js` زر FR | عربي والدالة `t()`.
- `site/js/code.js` الدروس والتحديات، `site/js/games.js` الألعاب، `site/js/quiz.js` طريقة عمل المسابقة، `site/js/quiz-data.js` أسئلة المسابقة، `site/js/runner.js` يشغّل كود الدروس (متقدّم).
- `site/projects/` مجلد مشاريعك.
- ⚠️ لا تلمس `site/CNAME` (عنوان الموقع) ولا `.github/workflows/deploy.yml` (النشر).

### 3. 🌐 اللغتان (الفرنسية والعربية)

الموقع **بالفرنسية** أولًا، **وبالعربية** عند الضغط على زر **FR | عربي**. القاعدة الذهبية: **كل نص يُكتب مرتين، مرة لكل لغة.**

**في ملف HTML** نكتب النص مرتين مع `lang="fr"` و`lang="ar"`، والموقع يخفي اللغة غير المختارة تلقائيًا:

```html
<p lang="fr">J’adore les robots.</p><p lang="ar">أحب الروبوتات.</p>
```

**في ملف JavaScript** نستعمل الدالة `t('français', 'عربي')`، وهي معرّفة في `site/js/i18n.js` وتُرجع نص اللغة المختارة:

```js
$('mMsg').textContent = t('Bravo !', 'أحسنت!');
```

وفي الدروس والأسئلة نستعمل أيضًا الشكل `{fr: '…', ar: '…'}`.

> 💡 الملف `site/js/i18n.js` لا يحتوي على النصوص، بل يشغّل زر اللغة والدالة `t()`. النصوص موجودة في كل صفحة وكل ملف JS.

### 4. 🔑 الدخول إلى GitHub وقبول الدعوة

1. افتح https://github.com واضغط **Sign in**، وادخل بحسابك (بزر Google أو Apple الذي تستعمله عادة). اسم المستخدم الخاص بك في GitHub هو **laatiguemedghaith-oss**.
2. إذا طلب GitHub تحققًا أو رمزًا، اطلب المساعدة من بابا.
3. دعاك بابا كـ **متعاون (collaborator)**، أي يحق لك تعديل الموقع. في رسالة GitHub اضغط **View invitation** ثم **Accept invitation**.
   - أو افتح مباشرة: https://github.com/ellaatigue-ops/yayacode/invitations
4. انتهى! الآن يمكنك تعديل الموقع. 🎉

### 5. ✏️ تعديل ملف في المتصفح

**الطريقة السهلة (القلم):**
1. في صفحة المستودع افتح مجلد `site` ثم اضغط على الملف (مثلًا `index.html`).
2. اضغط أيقونة **القلم ✏️** (*Edit this file*) أعلى الملف.
3. عدّل ما تريد.
4. اضغط الزر الأخضر **Commit changes…**
5. اكتب **رسالة commit** قصيرة تقول ماذا فعلت، مثلًا: `Ajout de ma présentation` أو «أضفت نبذتي».
6. اترك خيار **Commit directly to the main branch** كما هو، واضغط **Commit changes**.

**طريقة المحترفين (محرر github.dev):**
1. في صفحة المستودع اضغط زر **`.`** (النقطة) في لوحة المفاتيح، فيفتح محرر يشبه VS Code داخل المتصفح.
2. افتح الملفات من اليسار وعدّلها.
3. اضغط أيقونة **Source Control** (الفروع الصغيرة)، واكتب رسالتك، ثم **Commit & Push**.

### 6. 🚀 مشاهدة تحديث الموقع

1. في GitHub اضغط على تبويب **Actions**.
2. سترى الـ commit الخاص بك باسم **Deploy**:
   - 🟡 دائرة صفراء = جارٍ النشر
   - ✅ علامة خضراء = تم النشر!
   - ❌ علامة حمراء = هناك مشكلة ← اسأل بابا
3. يستغرق ذلك **دقيقة إلى دقيقتين** تقريبًا. بعدها افتح https://yayacode.laatigue.com وحدّث الصفحة (**Ctrl + F5** على الحاسوب). إذا لم يظهر التغيير، انتظر بضع دقائق وحدّث مرة أخرى.

### 7. ❓ إضافة سؤال إلى المسابقة

افتح `site/js/quiz-data.js`. الأسئلة مرتّبة حسب الفئة: `science` (العلوم)، `geography` (الجغرافيا)، `history` (التاريخ)، `space` (الفضاء)، `morocco` (المغرب). انسخ سؤالًا موجودًا والصقه تحته مباشرة، ثم غيّر النصوص (انظر المثال في القسم الفرنسي، القسم 7).

- `q` = السؤال، `o` = الخيارات الأربعة، `e` = الشرح.
- ⭐ **الخيار الأول هو الجواب الصحيح دائمًا** (الموقع يخلط الخيارات وحده).
- لا تنسَ **الفاصلة** في آخر السطر، وتأكد أن المعلومة صحيحة!

### 8. 💬 إضافة نص باللغتين

- في صفحة HTML: `<p lang="fr">Mon texte</p><p lang="ar">نصّي</p>`
- في ملف JS: `t('Mon texte', 'نصّي')`

مثال: لتغيير نبذتك، افتح `site/index.html` وابحث عن «Qui suis-je ?» أو «من أنا؟»، وغيّر الجملتين (الفرنسية والعربية).

### 9. 🎮 إضافة مشروع أو لعبة جديدة

1. في صفحة المستودع اضغط **Add file ← Create new file**.
2. في خانة الاسم اكتب: `site/projects/mon-jeu/index.html` (علامة `/` تنشئ المجلدات تلقائيًا).
3. اكتب لعبتك بـ HTML وCSS وJavaScript في هذا الملف (مثل مشروعك المدرسي)، ثم اعمل **commit**.
4. افتح `site/projects.html`، وانسخ بطاقة `<article class="tile">…</article>` كاملة، والصقها وعدّل العنوان والوصف والرابط `projects/mon-jeu/index.html` (انظر المثال في القسم الفرنسي، القسم 9).
5. اعمل **commit**، فتظهر لعبتك في صفحة **مشاريعي**! 🎉

> 💡 ألعاب صفحة **الألعاب** موجودة في `site/games.html` و`site/js/games.js`، وتعديلها أصعب. ابدأ بصفحة مشروع.

### 10. ↩️ إصلاح خطأ

لا تقلق: GitHub يحتفظ **بكل النسخ** القديمة من ملفاتك.

1. افتح الملف واضغط **History** (أيقونة الساعة) في الأعلى.
2. اضغط على أي commit لترى ما تغيّر: 🟥 بالأحمر ما حُذف، و🟩 بالأخضر ما أُضيف.
3. للرجوع، افتح الملف بالقلم ✏️، وأعِد النص القديم، واعمل commit برسالة مثل «إلغاء تعديلي الأخير».
4. إذا تعطّل الموقع ولم تعرف السبب، **اسأل بابا**: يمكننا دائمًا الرجوع إلى نسخة سابقة.

### 11. 🛡️ قواعد الأمان

- 🔒 **لا تعطِ كلمة المرور أبدًا** (Google أو Apple أو GitHub) ولا رموز الدخول لأي أحد (حتى لو طلبها منك أحد في رسالة).
- ⚠️ **لا تحذف** الملف `site/CNAME` (عنوان الموقع) ولا الملف `.github/workflows/deploy.yml` (النشر).
- 🙋 **استشر بابا قبل التغييرات الكبيرة** (حذف صفحات أو مجلدات، أو تغيير ملفات كثيرة).
- 🙈 لا تضع في الموقع اسمك الكامل أو عمرك أو مدرستك أو عنوانك أو صورك.
- ✅ اعمل تغييرات صغيرة، واحدًا بعد الآخر، مع رسالة commit واضحة.

**استمتع وبرمجة موفّقة! 🚀**

</div>
