# YayaCode

**Français** · [العربية](#العربية)

Le site de Ghaith : programmer, jouer, culture générale et mes projets.
Site en ligne : https://yayacode.laatigue.com

Site statique (HTML, CSS et JavaScript uniquement), sans bibliothèque externe, sans publicité, sans pistage et sans compte.
Les meilleurs scores et la langue choisie sont enregistrés seulement dans le navigateur (localStorage) ; rien n’est envoyé à un serveur.

## Les langues
Le site est en **français** (langue par défaut, de gauche à droite) et en **arabe** (de droite à gauche). Le bouton **FR | عربي** en haut de chaque page change la langue, et le site s’en souvient.
- Dans les pages HTML, chaque texte existe deux fois : `<span lang="fr">…</span><span lang="ar">…</span>`. Le site cache automatiquement la langue non choisie.
- Dans le JavaScript, les textes s’écrivent `t('texte en français', 'النص بالعربية')`, ou bien `{fr: '…', ar: '…'}`.
- Le réglage de la langue se trouve dans `site/js/i18n.js`.
- Quand tu ajoutes ou modifies un texte, pense à le faire **dans les deux langues**.

## Où modifier ? (tous les fichiers sont dans `site/`)
| Je veux… | Fichier |
|---|---|
| Écrire ma présentation | `site/index.html` (cherche « Qui suis-je ? ») |
| Ajouter un projet | `site/projects.html` (copie une carte `<article>`), et mets les fichiers du projet dans `site/projects/nom-du-projet/` |
| Ajouter une question au quiz | `site/js/quiz-data.js` (versions `fr` et `ar` ; le **premier** choix est toujours la bonne réponse) |
| Ajouter une leçon ou un défi | `site/js/code.js` (listes `LESSONS` et `CHALLENGES`) |
| Modifier les jeux | `site/js/games.js` |
| Ajouter mes projets Arduino (état, code, photos, Wokwi) | `site/js/arduino-lab-data.js` (explications en haut du fichier) |
| Changer les couleurs | `site/css/style.css` (premières lignes) |

Mon projet d’école est dans `site/projects/school-project/` : c’est mon propre travail, il reste tel quel (en arabe).

## Publier une modification
1. Sur GitHub, ouvre le fichier et clique sur ✏️ (Edit), ou modifie-le sur ton ordinateur.
2. Clique sur **Commit changes** sur la branche `main`.
3. Une ou deux minutes plus tard, le site est publié automatiquement (GitHub Actions → GitHub Pages).

## Tester sur l’ordinateur
Ouvre `site/index.html` dans le navigateur, ou lance `python3 -m http.server -d site 8000` puis va sur http://localhost:8000

## Vie privée
Ne mets pas sur le site ton nom complet, ton âge, ton école, ton adresse ni tes photos personnelles. Un parent supervise le site.

---

<div dir="rtl">

## العربية

موقع غيث: البرمجة البسيطة، الألعاب، الثقافة العامة، ومشاريعي.
الموقع المنشور: https://yayacode.laatigue.com

موقع ثابت (HTML وCSS وJavaScript فقط)، بلا مكتبات خارجية ولا إعلانات ولا تتبّع ولا حسابات.
أفضل النتائج واللغة المختارة تُحفظ في المتصفح فقط (localStorage)، ولا يُرسل أي شيء إلى أي خادم.

### اللغات
الموقع **بالفرنسية** (اللغة الأساسية، من اليسار إلى اليمين) **وبالعربية** (من اليمين إلى اليسار). زر **FR | عربي** أعلى كل صفحة يغيّر اللغة، والموقع يتذكّر اختيارك.
- في صفحات HTML كل نص مكتوب مرتين: `<span lang="fr">…</span><span lang="ar">…</span>`، والموقع يخفي اللغة غير المختارة تلقائيًا.
- في JavaScript تُكتب النصوص هكذا: `t('texte en français', 'النص بالعربية')`، أو `{fr: '…', ar: '…'}`.
- إعداد اللغة موجود في `site/js/i18n.js`.
- عندما تضيف نصًا أو تعدّله، اكتبه **باللغتين**.

### أين أعدّل؟ (كل الملفات داخل مجلد `site/`)
| أريد أن… | الملف |
|---|---|
| أكتب نبذة عني | `site/index.html` (ابحث عن «من أنا؟») |
| أضيف مشروعًا | `site/projects.html` (انسخ بطاقة `<article>`)، وضع ملفات المشروع في `site/projects/اسم-المشروع/` |
| أضيف سؤالًا للمسابقة | `site/js/quiz-data.js` (نسخة `fr` ونسخة `ar`؛ الخيار **الأول** هو الصحيح دائمًا) |
| أضيف درسًا أو تحدّيًا | `site/js/code.js` (القائمتان `LESSONS` و`CHALLENGES`) |
| أعدّل الألعاب | `site/js/games.js` |
| أضيف مشاريع Arduino (الحالة، الكود، الصور، Wokwi) | `site/js/arduino-lab-data.js` (الشرح في أعلى الملف) |
| أغيّر الألوان | `site/css/style.css` (أول سطور الملف) |

مشروعي المدرسي موجود في `site/projects/school-project/`، وهو عملي الخاص ويبقى كما هو (بالعربية).

### كيف أنشر التعديل؟
1. في GitHub افتح الملف واضغط ✏️ (Edit)، أو عدّل على حاسوبك.
2. اضغط **Commit changes** على الفرع `main`.
3. بعد دقيقة أو دقيقتين يُنشر الموقع تلقائيًا (GitHub Actions → GitHub Pages).

### تجربة على الحاسوب
افتح `site/index.html` في المتصفح مباشرة، أو شغّل: `python3 -m http.server -d site 8000` ثم افتح http://localhost:8000

### ملاحظة خصوصية
لا تضع في الموقع اسمك الكامل أو عمرك أو مدرستك أو عنوانك أو صورك الشخصية. يشرف على الموقع أحد الوالدين.

</div>
