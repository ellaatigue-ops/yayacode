// Bande dessinée interactive de YayaCode : « Les aventures du Robot Yaya » (bilingue FR / AR).
(function () {
  'use strict';

  // Helper pour dessiner le Robot Yaya avec des expressions cohérentes sur chaque planche.
  function yayaSvg(x, y, mood, scale) {
    const s = scale || 1;
    let eyes = '<circle cx="-16" cy="-42" r="7" fill="#5eead4"/><circle cx="16" cy="-42" r="7" fill="#5eead4"/><circle cx="-14" cy="-44" r="2.5" fill="#fff"/><circle cx="18" cy="-44" r="2.5" fill="#fff"/>';
    let mouth = '<path d="M-12 -25 Q0 -16 12 -25" fill="none" stroke="#5eead4" stroke-width="3.5" stroke-linecap="round"/>';
    let arms = '<path d="M-36 16 Q-58 26 -52 46" fill="none" stroke="#4f35c8" stroke-width="11" stroke-linecap="round"/><path d="M36 16 Q58 26 52 46" fill="none" stroke="#4f35c8" stroke-width="11" stroke-linecap="round"/>';

    if (mood === 'dizzy') {
      eyes = '<path d="M-23 -47 L-9 -37 M-9 -47 L-23 -37 M9 -47 L23 -37 M23 -47 L9 -37" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/>';
      mouth = '<path d="M-12 -22 Q-6 -28 0 -22 Q6 -16 12 -22" fill="none" stroke="#ff8fb1" stroke-width="3.5" stroke-linecap="round"/>';
      arms = '<path d="M-36 14 Q-60 -6 -48 -28" fill="none" stroke="#4f35c8" stroke-width="11" stroke-linecap="round"/><path d="M36 14 Q60 -6 48 -28" fill="none" stroke="#4f35c8" stroke-width="11" stroke-linecap="round"/>';
    } else if (mood === 'idea') {
      eyes = '<circle cx="-16" cy="-42" r="8" fill="#ffd166"/><circle cx="16" cy="-42" r="8" fill="#ffd166"/><circle cx="-13" cy="-45" r="3" fill="#fff"/><circle cx="19" cy="-45" r="3" fill="#fff"/>';
      mouth = '<ellipse cx="0" cy="-23" rx="6" ry="7" fill="#5eead4"/>';
      arms = '<path d="M-36 18 Q-58 34 -46 50" fill="none" stroke="#4f35c8" stroke-width="11" stroke-linecap="round"/><path d="M36 14 Q64 -8 58 -36" fill="none" stroke="#4f35c8" stroke-width="11" stroke-linecap="round"/>';
    } else if (mood === 'cheer') {
      eyes = '<path d="M-23 -40 Q-16 -50 -9 -40 M9 -40 Q16 -50 23 -40" fill="none" stroke="#5eead4" stroke-width="4.5" stroke-linecap="round"/>';
      mouth = '<path d="M-14 -26 Q0 -11 14 -26 Z" fill="#ffd166"/>';
      arms = '<path d="M-36 12 Q-64 -16 -54 -44" fill="none" stroke="#4f35c8" stroke-width="11" stroke-linecap="round"/><path d="M36 12 Q64 -16 54 -44" fill="none" stroke="#4f35c8" stroke-width="11" stroke-linecap="round"/>';
    } else if (mood === 'proud') {
      eyes = '<circle cx="-16" cy="-42" r="7.5" fill="#5eead4"/><circle cx="16" cy="-42" r="7.5" fill="#5eead4"/><circle cx="-14" cy="-44" r="2.6" fill="#fff"/><circle cx="18" cy="-44" r="2.6" fill="#fff"/>';
      mouth = '<path d="M-13 -26 Q0 -14 13 -26" fill="none" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/>';
      arms = '<path d="M-36 18 Q-56 30 -44 46" fill="none" stroke="#4f35c8" stroke-width="11" stroke-linecap="round"/><path d="M36 16 Q60 12 66 -6" fill="none" stroke="#4f35c8" stroke-width="11" stroke-linecap="round"/>';
    }

    return `<g transform="translate(${x},${y}) scale(${s})">
      <ellipse cx="0" cy="88" rx="42" ry="10" fill="rgba(31,27,58,.18)"/>
      ${arms}
      <!-- Jambes -->
      <rect x="-22" y="58" width="14" height="24" rx="7" fill="#3b2699"/>
      <rect x="8" y="58" width="14" height="24" rx="7" fill="#3b2699"/>
      <rect x="-26" y="75" width="22" height="10" rx="5" fill="#11b5a4"/>
      <rect x="4" y="75" width="22" height="10" rx="5" fill="#11b5a4"/>
      <!-- Corps -->
      <rect x="-36" y="-4" width="72" height="68" rx="22" fill="#6c4bf4" stroke="#1f1b3a" stroke-width="4"/>
      <rect x="-24" y="10" width="48" height="36" rx="11" fill="#1f1b3a"/>
      <text x="0" y="35" text-anchor="middle" fill="#ffc93c" font-family="ui-monospace,Consolas,monospace" font-weight="800" font-size="20">&lt;/&gt;</text>
      <!-- Antenne -->
      <line x1="0" y1="-72" x2="0" y2="-92" stroke="#1f1b3a" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="0" cy="-97" r="9" fill="#ffc93c" stroke="#1f1b3a" stroke-width="3.5"/>
      <!-- Tête -->
      <rect x="-42" y="-74" width="84" height="64" rx="24" fill="#ffffff" stroke="#1f1b3a" stroke-width="4"/>
      <rect x="-32" y="-62" width="64" height="44" rx="15" fill="#1f1b3a"/>
      <!-- Oreilles -->
      <rect x="-50" y="-50" width="10" height="20" rx="5" fill="#11b5a4" stroke="#1f1b3a" stroke-width="3"/>
      <rect x="40" y="-50" width="10" height="20" rx="5" fill="#11b5a4" stroke="#1f1b3a" stroke-width="3"/>
      ${eyes}
      ${mouth}
    </g>`;
  }

  function starSvg(x, y, r) {
    return `<g transform="translate(${x},${y}) scale(${r || 1})">
      <polygon points="0,-18 5,-6 18,-6 8,3 11,16 0,8 -11,16 -8,3 -18,-6 -5,-6" fill="#ffc93c" stroke="#1f1b3a" stroke-width="2.8" stroke-linejoin="round"/>
    </g>`;
  }

  const EPISODES = [{
    title: {
      fr: 'BD · Les aventures du Robot Yaya — Épisode 1 : Les boîtes magiques',
      ar: 'قصة مصوّرة · مغامرات الروبوت يايا — الحلقة 1: الصناديق السحرية'
    },
    sub: {
      fr: 'Découvre let, const et console.log() en 5 planches avant de coder !',
      ar: 'اكتشف let وconst وconsole.log() في 5 لوحات ممتعة قبل كتابة الكود!'
    },
    panels: [
      {
        badge: { fr: 'Planche 1 · Le problème', ar: 'اللوحة 1 · المشكلة' },
        speech: {
          fr: 'J’ai attrapé 10 étoiles… puis encore 10… Oups ! J’ai oublié mon score !',
          ar: 'التقطتُ 10 نجوم… ثم 10 أخرى… أوبس! نسيتُ كم أصبحت نقاطي!'
        },
        caption: {
          fr: 'Sans mémoire bien rangée, même un robot perd vite le fil.',
          ar: 'بدون ذاكرة منظّمة، حتى الروبوت ينسى الأرقام بسرعة!'
        },
        code: '',
        svg: () => `<svg viewBox="0 0 420 290" role="img" aria-label="Robot Yaya oublie son score">
          <defs>
            <linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ede9fe"/><stop offset="100%" stop-color="#cffafe"/></linearGradient>
          </defs>
          <rect width="420" height="290" fill="url(#bg1)"/>
          <rect x="0" y="228" width="420" height="62" fill="#ddd6fe"/>
          <line x1="0" y1="228" x2="420" y2="228" stroke="#1f1b3a" stroke-width="3"/>
          ${starSvg(78, 72, 1.1)}
          ${starSvg(140, 44, 0.8)}
          ${starSvg(334, 66, 1.15)}
          ${starSvg(368, 128, 0.85)}
          <g font-family="ui-monospace,Consolas,monospace" font-weight="800" font-size="22">
            <text x="56" y="132" fill="#6c4bf4">+10</text>
            <text x="306" y="168" fill="#ff5d8f">???</text>
            <text x="275" y="46" fill="#11b5a4">+10</text>
          </g>
          <!-- Nuage de confusion -->
          <path d="M126 98 Q140 82 158 92" fill="none" stroke="#ff5d8f" stroke-width="4" stroke-linecap="round"/>
          <path d="M266 96 Q282 82 296 96" fill="none" stroke="#ff5d8f" stroke-width="4" stroke-linecap="round"/>
          ${yayaSvg(210, 168, 'dizzy', 1.05)}
        </svg>`
      },
      {
        badge: { fr: 'Planche 2 · La découverte', ar: 'اللوحة 2 · الاكتشاف' },
        speech: {
          fr: 'Aha ! Deux boîtes magiques — des variables — pour tout garder en mémoire !',
          ar: 'آها! صندوقان سحريان — يُسمّيان المتغيّرات — لحفظ كل المعلومات!'
        },
        caption: {
          fr: 'En JavaScript, une variable est une boîte qui porte un nom.',
          ar: 'في JavaScript، المتغيّر هو صندوق له اسم نحفظ فيه قيمة.'
        },
        code: '',
        svg: () => `<svg viewBox="0 0 420 290" role="img" aria-label="Deux boîtes magiques : const et let">
          <defs>
            <linearGradient id="bg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fef9c3"/><stop offset="100%" stop-color="#f3e8ff"/></linearGradient>
          </defs>
          <rect width="420" height="290" fill="url(#bg2)"/>
          <rect x="0" y="220" width="420" height="70" fill="#e9d5ff"/>
          <line x1="0" y1="220" x2="420" y2="220" stroke="#1f1b3a" stroke-width="3"/>
          <!-- Boîte const (jaune avec cadenas) -->
          <g transform="translate(212,118)">
            <rect x="0" y="28" width="84" height="74" rx="14" fill="#ffc93c" stroke="#1f1b3a" stroke-width="4"/>
            <rect x="12" y="42" width="60" height="26" rx="7" fill="#1f1b3a"/>
            <text x="42" y="60" text-anchor="middle" fill="#ffc93c" font-family="ui-monospace,Consolas,monospace" font-weight="800" font-size="16">const</text>
            <!-- Cadenas -->
            <path d="M31 28 V16 A11 11 0 0 1 53 16 V28" fill="none" stroke="#1f1b3a" stroke-width="5" stroke-linecap="round"/>
            <circle cx="42" cy="84" r="5" fill="#1f1b3a"/>
          </g>
          <!-- Boîte let (turquoise ouverte) -->
          <g transform="translate(314,118)">
            <path d="M6 28 L-8 8 L36 16 L42 28 Z" fill="#0d9488" stroke="#1f1b3a" stroke-width="3.5" stroke-linejoin="round"/>
            <path d="M78 28 L92 8 L48 16 L42 28 Z" fill="#0d9488" stroke="#1f1b3a" stroke-width="3.5" stroke-linejoin="round"/>
            <rect x="0" y="28" width="84" height="74" rx="14" fill="#11b5a4" stroke="#1f1b3a" stroke-width="4"/>
            <rect x="14" y="44" width="56" height="26" rx="7" fill="#1f1b3a"/>
            <text x="42" y="62" text-anchor="middle" fill="#5eead4" font-family="ui-monospace,Consolas,monospace" font-weight="800" font-size="17">let</text>
            <text x="42" y="90" text-anchor="middle" fill="#ffffff" font-family="ui-monospace,Consolas,monospace" font-weight="800" font-size="16">↻</text>
          </g>
          ${starSvg(296, 62, 0.9)}
          ${yayaSvg(106, 166, 'idea', 1.0)}
        </svg>`
      },
      {
        badge: { fr: 'Planche 3 · La boîte const', ar: 'اللوحة 3 · صندوق const' },
        speech: {
          fr: 'Dans <code>const</code>, on range ce qui ne change jamais : mon nom reste toujours <code>"Yaya"</code> !',
          ar: 'في <code>const</code> نضع ما لا يتغيّر أبدًا: اسمي يبقى دائمًا <code>"Yaya"</code>!'
        },
        caption: {
          fr: 'Si on essaie de modifier une constante, JavaScript bloque aussitôt 🔒',
          ar: 'إذا حاولنا تغيير قيمة ثابتة، يمنعنا JavaScript فورًا 🔒'
        },
        code: 'const name = "Yaya";',
        svg: ar => `<svg viewBox="0 0 420 290" role="img" aria-label="Boîte const verrouillée avec Yaya">
          <defs>
            <linearGradient id="bg3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fffbeb"/><stop offset="100%" stop-color="#fef3c7"/></linearGradient>
          </defs>
          <rect width="420" height="290" fill="url(#bg3)"/>
          <rect x="0" y="226" width="420" height="64" fill="#fde68a"/>
          <line x1="0" y1="226" x2="420" y2="226" stroke="#1f1b3a" stroke-width="3"/>
          <!-- Grande boîte const -->
          <g transform="translate(212,86)">
            <path d="M56 38 V18 A24 24 0 0 1 104 18 V38" fill="none" stroke="#1f1b3a" stroke-width="8" stroke-linecap="round"/>
            <rect x="0" y="36" width="160" height="106" rx="18" fill="#ffc93c" stroke="#1f1b3a" stroke-width="4.5"/>
            <rect x="14" y="54" width="132" height="32" rx="9" fill="#1f1b3a"/>
            <text x="80" y="75" text-anchor="middle" fill="#ffd166" font-family="ui-monospace,Consolas,monospace" font-weight="800" font-size="13.5">name = "Yaya"</text>
            <rect x="44" y="98" width="72" height="28" rx="14" fill="#ffffff" stroke="#1f1b3a" stroke-width="3"/>
            <text x="80" y="117" text-anchor="middle" fill="#1f1b3a" font-family="ui-monospace,Consolas,monospace" font-weight="800" font-size="14">const 🔒</text>
          </g>
          <!-- Badge Bip! -->
          <g transform="translate(292,38)">
            <rect x="-54" y="-20" width="108" height="34" rx="17" fill="#ff5d8f" stroke="#1f1b3a" stroke-width="3"/>
            <text x="0" y="4" text-anchor="middle" fill="#fff" font-family="'Segoe UI','Noto Sans Arabic',system-ui,sans-serif" font-weight="800" font-size="15">${ar ? 'مقفول 🔒' : 'Bip ! Fixe !'}</text>
          </g>
          ${yayaSvg(110, 168, 'proud', 1.02)}
        </svg>`
      },
      {
        badge: { fr: 'Planche 4 · La boîte let', ar: 'اللوحة 4 · صندوق let' },
        speech: {
          fr: 'Dans <code>let</code>, la valeur peut grandir ! À chaque étoile : <code>score = score + 10</code> !',
          ar: 'في <code>let</code> يمكن للقيمة أن تكبر! مع كل نجمة: <code>score = score + 10</code>!'
        },
        caption: {
          fr: 'Le compteur passe de 0 à 10, puis à 20 sans rien oublier !',
          ar: 'يرتفع العدّاد من 0 إلى 10 ثم إلى 20 دون أن ينسى شيئًا!'
        },
        code: 'let score = 0;\nscore = score + 10;\nscore = score + 10;',
        svg: () => `<svg viewBox="0 0 420 290" role="img" aria-label="Boîte let score qui passe de 0 à 20">
          <defs>
            <linearGradient id="bg4" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ecfeff"/><stop offset="100%" stop-color="#d1fae5"/></linearGradient>
          </defs>
          <rect width="420" height="290" fill="url(#bg4)"/>
          <rect x="0" y="226" width="420" height="64" fill="#a7f3d0"/>
          <line x1="0" y1="226" x2="420" y2="226" stroke="#1f1b3a" stroke-width="3"/>
          <!-- Étoiles qui tombent dans la boîte -->
          ${starSvg(262, 42, 0.9)}
          ${starSvg(318, 66, 1.0)}
          <path d="M270 64 Q282 88 286 106" fill="none" stroke="#6c4bf4" stroke-width="4" stroke-dasharray="6 5" stroke-linecap="round"/>
          <!-- Grande boîte let -->
          <g transform="translate(210,108)">
            <path d="M10 14 L-12 -10 L62 0 L80 14 Z" fill="#0d9488" stroke="#1f1b3a" stroke-width="4" stroke-linejoin="round"/>
            <path d="M150 14 L172 -10 L98 0 L80 14 Z" fill="#0d9488" stroke="#1f1b3a" stroke-width="4" stroke-linejoin="round"/>
            <rect x="0" y="14" width="160" height="106" rx="18" fill="#11b5a4" stroke="#1f1b3a" stroke-width="4.5"/>
            <rect x="14" y="30" width="132" height="44" rx="10" fill="#1f1b3a"/>
            <text x="80" y="48" text-anchor="middle" fill="#94a3b8" font-family="ui-monospace,Consolas,monospace" font-weight="700" font-size="13">let score</text>
            <text x="80" y="68" text-anchor="middle" fill="#5eead4" font-family="ui-monospace,Consolas,monospace" font-weight="800" font-size="16">0 → 10 → 20</text>
            <rect x="48" y="84" width="64" height="24" rx="12" fill="#ffc93c" stroke="#1f1b3a" stroke-width="2.5"/>
            <text x="80" y="101" text-anchor="middle" fill="#1f1b3a" font-family="ui-monospace,Consolas,monospace" font-weight="800" font-size="13">+10 ★</text>
          </g>
          ${yayaSvg(106, 168, 'happy', 1.02)}
        </svg>`
      },
      {
        badge: { fr: 'Planche 5 · Mission réussie !', ar: 'اللوحة 5 · نجحت المهمة!' },
        speech: {
          fr: 'Et <code>console.log()</code> affiche le résultat ! À ton tour d’essayer dans l’éditeur juste en dessous !',
          ar: 'و<code>console.log()</code> تعرض النتيجة فورًا! حان دورك لتجرّب الكود في المحرّر بالأسفل!'
        },
        caption: {
          fr: 'Bravo ! Tu connais déjà let, const et console.log().',
          ar: 'أحسنت! أصبحت الآن تعرف let وconst وconsole.log().'
        },
        code: 'console.log("Score :", score);\n// → Score : 20',
        svg: () => `<svg viewBox="0 0 420 290" role="img" aria-label="Yaya célèbre devant l'écran console.log">
          <defs>
            <linearGradient id="bg5" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ede9fe"/><stop offset="100%" stop-color="#fce7f3"/></linearGradient>
          </defs>
          <rect width="420" height="290" fill="url(#bg5)"/>
          <rect x="0" y="226" width="420" height="64" fill="#ddd6fe"/>
          <line x1="0" y1="226" x2="420" y2="226" stroke="#1f1b3a" stroke-width="3"/>
          <!-- Confettis & étoiles -->
          ${starSvg(44, 52, 0.85)}
          ${starSvg(168, 42, 0.7)}
          ${starSvg(378, 48, 0.9)}
          <circle cx="88" cy="36" r="6" fill="#ff5d8f"/>
          <circle cx="196" cy="78" r="5" fill="#11b5a4"/>
          <circle cx="348" cy="212" r="6" fill="#6c4bf4"/>
          <!-- Écran holographique -->
          <g transform="translate(198,66)">
            <rect x="0" y="0" width="194" height="126" rx="16" fill="#1f1b3a" stroke="#6c4bf4" stroke-width="5"/>
            <circle cx="18" cy="18" r="5" fill="#ff5d8f"/>
            <circle cx="34" cy="18" r="5" fill="#ffc93c"/>
            <circle cx="50" cy="18" r="5" fill="#22c55e"/>
            <text x="16" y="54" fill="#5eead4" font-family="ui-monospace,Consolas,monospace" font-weight="700" font-size="13">console.log(</text>
            <text x="26" y="74" fill="#ffd166" font-family="ui-monospace,Consolas,monospace" font-weight="700" font-size="13">"Score :", score</text>
            <text x="16" y="92" fill="#5eead4" font-family="ui-monospace,Consolas,monospace" font-weight="700" font-size="13">);</text>
            <rect x="14" y="100" width="166" height="18" rx="6" fill="#0f172a"/>
            <text x="24" y="113" fill="#a7f3d0" font-family="ui-monospace,Consolas,monospace" font-weight="800" font-size="12">&gt; Score : 20 🎉</text>
          </g>
          ${yayaSvg(106, 168, 'cheer', 1.04)}
        </svg>`
      }
    ]

  }, {
    title:{fr:'BD · Les aventures du Robot Yaya — Épisode 2 : La page interactive',ar:'قصة مصوّرة · مغامرات الروبوت يايا — الحلقة 2: الصفحة التفاعلية'},
    sub:{fr:'Découvre le DOM, les clics et la mémoire du navigateur en 5 nouvelles planches !',ar:'اكتشف DOM والنقرات وذاكرة المتصفح في 5 لوحات جديدة!'},
    panels:[
      {badge:{fr:'Planche 1 · Une page silencieuse',ar:'اللوحة 1 · صفحة صامتة'},speech:{fr:'Ma page affiche un titre… mais comment le retrouver ?',ar:'صفحتي تعرض عنوانًا… لكن كيف أصل إليه؟'},caption:{fr:'Le navigateur transforme le HTML en une structure appelée DOM.',ar:'يحوّل المتصفح HTML إلى بنية تسمى DOM.'},code:'document.querySelector("h1");',svg:()=>`<svg viewBox="0 0 420 290" role="img" aria-label="Yaya découvre une page"><rect width="420" height="290" fill="#e0f2fe"/><rect x="155" y="42" width="220" height="170" rx="14" fill="#fff" stroke="#1f1b3a" stroke-width="4"/><rect x="155" y="42" width="220" height="28" rx="12" fill="#6c4bf4"/><text x="178" y="116" fill="#1f1b3a" font-size="23" font-weight="800">YayaCode</text><text x="178" y="148" fill="#64748b" font-size="14">Ma première page</text>${yayaSvg(82,180,'idea',1.05)}</svg>`},
      {badge:{fr:'Planche 2 · Trouver le titre',ar:'اللوحة 2 · العثور على العنوان'},speech:{fr:'querySelector("h1") sélectionne le titre de ma page !',ar:'تختار querySelector("h1") عنوان صفحتي!'},caption:{fr:'On peut ensuite lire son texte avec textContent.',ar:'بعد ذلك يمكن قراءة النص باستعمال textContent.'},code:'const titre = document.querySelector("h1");\nconsole.log(titre.textContent);',svg:()=>`<svg viewBox="0 0 420 290" role="img" aria-label="Le titre est sélectionné"><rect width="420" height="290" fill="#fef3c7"/><rect x="190" y="48" width="190" height="170" rx="12" fill="#fff" stroke="#1f1b3a" stroke-width="4"/><rect x="207" y="88" width="155" height="48" rx="8" fill="#fde68a" stroke="#6c4bf4" stroke-width="4"/><text x="224" y="119" fill="#1f1b3a" font-size="22" font-weight="800">h1</text><path d="M90 140 Q140 90 205 105" fill="none" stroke="#ff5d8f" stroke-width="5" stroke-dasharray="7 6"/>${yayaSvg(82,180,'proud',1)}</svg>`},
      {badge:{fr:'Planche 3 · Réagir à un clic',ar:'اللوحة 3 · التفاعل مع النقرة'},speech:{fr:'Je veux que mon bouton fasse quelque chose quand on clique dessus !',ar:'أريد أن ينفذ الزر أمرًا عندما نضغط عليه!'},caption:{fr:'addEventListener("click", ...) écoute les clics.',ar:'تستمع addEventListener("click", ...) إلى النقرات.'},code:'bouton.addEventListener("click", auClic);',svg:()=>`<svg viewBox="0 0 420 290" role="img" aria-label="Yaya clique sur un bouton"><rect width="420" height="290" fill="#fce7f3"/><rect x="170" y="100" width="180" height="70" rx="18" fill="#11b5a4" stroke="#1f1b3a" stroke-width="4"/><text x="260" y="143" fill="#fff" font-size="22" font-weight="800" text-anchor="middle">CLIQUE !</text>${yayaSvg(82,180,'cheer',1)}</svg>`},
      {badge:{fr:'Planche 4 · Se souvenir',ar:'اللوحة 4 · التذكّر'},speech:{fr:'Avec localStorage, je peux garder mon meilleur score dans le navigateur !',ar:'باستعمال localStorage يمكنني حفظ أفضل نتيجة في المتصفح!'},caption:{fr:'setItem() enregistre une valeur et getItem() la relit.',ar:'تحفظ setItem() قيمة وتقرأها getItem().' },code:'localStorage.setItem("score", "10");\nlocalStorage.getItem("score");',svg:()=>`<svg viewBox="0 0 420 290" role="img" aria-label="Yaya sauvegarde un score"><rect width="420" height="290" fill="#dcfce7"/><rect x="185" y="75" width="190" height="130" rx="16" fill="#1f1b3a" stroke="#11b5a4" stroke-width="5"/><text x="208" y="112" fill="#5eead4" font-size="17">localStorage</text><text x="208" y="150" fill="#ffc93c" font-size="24" font-weight="800">score = 10</text>${yayaSvg(82,180,'idea',1)}</svg>`},
      {badge:{fr:'Planche 5 · Mission réussie !',ar:'اللوحة 5 · نجحت المهمة!'},speech:{fr:'Ma page réagit aux clics et se souvient du score. À toi de coder !',ar:'صفحتي تتفاعل مع النقرات وتتذكر النتيجة. حان دورك للبرمجة!'},caption:{fr:'Tu sais maintenant relier JavaScript aux éléments d’une page web.',ar:'أصبحت تعرف ربط JavaScript بعناصر صفحة الويب.'},code:'bouton.addEventListener("click", () => {\n  console.log("Bravo !");\n});',svg:()=>`<svg viewBox="0 0 420 290" role="img" aria-label="Yaya célèbre sa page interactive"><rect width="420" height="290" fill="#ede9fe"/><circle cx="320" cy="60" r="8" fill="#ff5d8f"/><circle cx="365" cy="110" r="7" fill="#11b5a4"/><circle cx="160" cy="48" r="7" fill="#ffc93c"/><rect x="190" y="55" width="190" height="155" rx="14" fill="#1f1b3a"/><text x="210" y="100" fill="#5eead4" font-size="20">Bravo !</text><text x="210" y="135" fill="#ffc93c" font-size="14">Page interactive</text>${yayaSvg(82,180,'cheer',1.05)}</svg>`}
    ]
  }];
  let episodeIndex=0;
  let EPISODE=EPISODES[0];

  function mount() {
    const host = document.getElementById('yayaComic');
    if (!host || host.dataset.ready) return;
    host.dataset.ready = '1';

    let idx = 0;
    let showAll = false;
    const tr = (fr, ar) => (window.LANG === 'ar' ? ar : fr);
    const L = o => (window.LANG === 'ar' ? o.ar : o.fr);

    function panelHtml(p, i) {
      const codeHtml = p.code ? `<pre class="comic-code">${p.code.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</pre>` : '';
      return `<figure class="comic-panel" data-panel="${i}">
        <div class="comic-head">
          <span class="comic-badge">${L(p.badge)}</span>
          <span class="comic-page">${i + 1} / ${EPISODE.panels.length}</span>
        </div>
        <div class="comic-bubble">${L(p.speech)}</div>
        <div class="comic-art">${p.svg(window.LANG === 'ar')}</div>
        ${codeHtml}
        <figcaption class="comic-cap">${L(p.caption)}</figcaption>
      </figure>`;
    }

    function render() {
      const total = EPISODE.panels.length;
      const isAr = window.LANG === 'ar';
      const prevTxt = isAr ? '→ السابق' : '← Précédent';
      const nextTxt = isAr ? 'التالي ←' : 'Suivant →';
      const modeTxt = showAll
        ? tr('📖 Mode page par page', '📖 عرض صفحة بصفحة')
        : tr('🧩 Voir les 5 planches', '🧩 عرض كل اللوحات (5)');

      const panelsMarkup = showAll
        ? `<div class="comic-grid">${EPISODE.panels.map(panelHtml).join('')}</div>`
        : `<div class="comic-stage">${panelHtml(EPISODE.panels[idx], idx)}</div>`;

      const dots = EPISODE.panels
        .map((_, i) => `<button type="button" class="comic-dot${i === idx ? ' on' : ''}" data-go="${i}" aria-label="${tr('Planche', 'اللوحة')} ${i + 1}" aria-current="${i === idx ? 'true' : 'false'}"></button>`)
        .join('');

      const controls = showAll
        ? ''
        : `<div class="comic-nav">
            <button type="button" class="btn ghost comic-prev"${idx === 0 ? ' disabled' : ''}>${prevTxt}</button>
            <div class="comic-dots" role="tablist">${dots}</div>
            <button type="button" class="btn teal comic-next"${idx === total - 1 ? ' disabled' : ''}>${nextTxt}</button>
          </div>`;

      const cta = idx === total - 1 || showAll
        ? `<div class="comic-cta"><button type="button" class="btn yellow comic-try">${tr('Essayer dans l’éditeur ↓', 'جرّب الكود في المحرّر ↓')}</button></div>`
        : '';

      const episodeButtons = EPISODES.map((ep, i) => `<button type="button" class="btn ${i === episodeIndex ? 'teal' : 'ghost'} comic-episode" data-episode="${i}">${tr('Épisode', 'الحلقة')} ${i + 1}</button>`).join('');
      host.innerHTML = `<article class="card comic-card">
        <div class="comic-top">
          <div>
            <h2 class="comic-title">📖 ${L(EPISODE.title)}</h2>
            <p class="comic-sub">${L(EPISODE.sub)}</p>
          </div>
          <div class="row comic-actions">${episodeButtons}<button type="button" class="btn ghost comic-mode">${modeTxt}</button></div>
        </div>
        ${panelsMarkup}
        ${controls}
        ${cta}
      </article>`;

      host.querySelector('.comic-mode').onclick = () => { showAll = !showAll; render(); };
      host.querySelectorAll('[data-episode]').forEach(b => b.onclick = () => { episodeIndex = Number(b.dataset.episode); EPISODE = EPISODES[episodeIndex]; idx = 0; showAll = false; render(); });
      const prevBtn = host.querySelector('.comic-prev');
      const nextBtn = host.querySelector('.comic-next');
      if (prevBtn) prevBtn.onclick = () => { if (idx > 0) { idx--; render(); } };
      if (nextBtn) nextBtn.onclick = () => { if (idx < total - 1) { idx++; render(); } };
      host.querySelectorAll('[data-go]').forEach(b => {
        b.onclick = () => { idx = Number(b.dataset.go); render(); };
      });
      const tryBtn = host.querySelector('.comic-try');
      if (tryBtn) {
        tryBtn.onclick = () => {
          const firstTab = document.querySelector('#lessonNav button');
          if (firstTab) firstTab.click();
          const ed = document.querySelector('#lessons .lesson:not([hidden]) textarea');
          if (ed) { ed.scrollIntoView({ behavior: 'smooth', block: 'center' }); ed.focus(); }
        };
      }

      // Balayage tactile sur mobile (respecte LTR / RTL)
      const stage = host.querySelector('.comic-stage');
      if (stage) {
        let startX = null;
        stage.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
        stage.addEventListener('touchend', e => {
          if (startX === null) return;
          const dx = e.changedTouches[0].clientX - startX;
          startX = null;
          if (Math.abs(dx) < 35) return;
          const goNext = isAr ? dx > 0 : dx < 0;
          if (goNext && idx < total - 1) { idx++; render(); }
          else if (!goNext && idx > 0) { idx--; render(); }
        });
      }
    }

    host.addEventListener('keydown', e => {
      if (showAll) return;
      const isAr = window.LANG === 'ar';
      if (e.key === 'ArrowRight') {
        if (isAr ? idx > 0 : idx < EPISODE.panels.length - 1) { idx += isAr ? -1 : 1; render(); }
      } else if (e.key === 'ArrowLeft') {
        if (isAr ? idx < EPISODE.panels.length - 1 : idx > 0) { idx += isAr ? 1 : -1; render(); }
      }
    });

    render();
    document.addEventListener('langchange', render);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
