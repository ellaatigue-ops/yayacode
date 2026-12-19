// Bandes dessinées interactives + assistant animé Robot Yaya (bilingue FR / AR).
(function () {
  'use strict';

  function yayaSvg(x, y, mood, scale, extra) {
    const s = scale || 1;
    let eyes = '<circle cx="-16" cy="-42" r="7" fill="#5eead4"/><circle cx="16" cy="-42" r="7" fill="#5eead4"/><circle cx="-14" cy="-44" r="2.5" fill="#fff"/><circle cx="18" cy="-44" r="2.5" fill="#fff"/>';
    let mouth = '<path d="M-12 -25 Q0 -16 12 -25" fill="none" stroke="#5eead4" stroke-width="3.5" stroke-linecap="round"/>';
    let arms = '<path d="M-36 16 Q-58 26 -52 46" fill="none" stroke="#4f35c8" stroke-width="11" stroke-linecap="round"/><path d="M36 16 Q58 26 52 46" fill="none" stroke="#4f35c8" stroke-width="11" stroke-linecap="round"/>';
    let prop = '';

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

    if (extra === 'sun') {
      prop = '<rect x="-28" y="-50" width="23" height="15" rx="4" fill="#0f172a" stroke="#ffc93c" stroke-width="2.5"/><rect x="5" y="-50" width="23" height="15" rx="4" fill="#0f172a" stroke="#ffc93c" stroke-width="2.5"/><line x1="-5" y1="-43" x2="5" y2="-43" stroke="#ffc93c" stroke-width="2.5"/>';
    } else if (extra === 'cold') {
      prop = '<rect x="-34" y="-8" width="68" height="12" rx="6" fill="#ff5d8f" stroke="#1f1b3a" stroke-width="2.5"/><rect x="14" y="2" width="12" height="22" rx="4" fill="#ff5d8f" stroke="#1f1b3a" stroke-width="2.5"/>';
    }

    return `<g transform="translate(${x},${y}) scale(${s})">
      <ellipse cx="0" cy="88" rx="42" ry="10" fill="rgba(31,27,58,.18)"/>
      ${arms}
      <rect x="-22" y="58" width="14" height="24" rx="7" fill="#3b2699"/>
      <rect x="8" y="58" width="14" height="24" rx="7" fill="#3b2699"/>
      <rect x="-26" y="75" width="22" height="10" rx="5" fill="#11b5a4"/>
      <rect x="4" y="75" width="22" height="10" rx="5" fill="#11b5a4"/>
      <rect x="-36" y="-4" width="72" height="68" rx="22" fill="#6c4bf4" stroke="#1f1b3a" stroke-width="4"/>
      <rect x="-24" y="10" width="48" height="36" rx="11" fill="#1f1b3a"/>
      <text x="0" y="35" text-anchor="middle" fill="#ffc93c" font-family="ui-monospace,Consolas,monospace" font-weight="800" font-size="20">&lt;/&gt;</text>
      <line x1="0" y1="-72" x2="0" y2="-92" stroke="#1f1b3a" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="0" cy="-97" r="9" fill="#ffc93c" stroke="#1f1b3a" stroke-width="3.5"/>
      <rect x="-42" y="-74" width="84" height="64" rx="24" fill="#ffffff" stroke="#1f1b3a" stroke-width="4"/>
      <rect x="-32" y="-62" width="64" height="44" rx="15" fill="#1f1b3a"/>
      <rect x="-50" y="-50" width="10" height="20" rx="5" fill="#11b5a4" stroke="#1f1b3a" stroke-width="3"/>
      <rect x="40" y="-50" width="10" height="20" rx="5" fill="#11b5a4" stroke="#1f1b3a" stroke-width="3"/>
      ${eyes}
      ${mouth}
      ${prop}
    </g>`;
  }

  function starSvg(x, y, r) {
    return `<g transform="translate(${x},${y}) scale(${r || 1})">
      <polygon points="0,-18 5,-6 18,-6 8,3 11,16 0,8 -11,16 -8,3 -18,-6 -5,-6" fill="#ffc93c" stroke="#1f1b3a" stroke-width="2.8" stroke-linejoin="round"/>
    </g>`;
  }

  // API publique pour faire réagir le Robot Yaya en direct dans les leçons et exercices.
  window.YayaRobot = {
    avatarSvg(mood, extra) {
      return `<svg class="yaya-avatar" viewBox="0 0 150 205" aria-hidden="true">${yayaSvg(75, 110, mood || 'happy', 0.92, extra)}</svg>`;
    },
    stageHtml(idleMsg) {
      const msg = idleMsg || (window.LANG === 'ar' ? 'اضغط «شغّل ▶» لترى ردة فعلي!' : 'Clique sur « Lancer ▶ » pour me voir réagir !');
      return `<div class="yaya-stage" data-mood="happy">
        <div class="yaya-stage-bot">${this.avatarSvg('happy')}</div>
        <div class="yaya-stage-body">
          <div class="yaya-stage-bubble">${msg}</div>
          <div class="yaya-stage-stars" aria-hidden="true"></div>
        </div>
      </div>`;
    },
    react(stage, opts) {
      if (!stage) return;
      const ar = window.LANG === 'ar';
      const lines = (opts && opts.lines) || [];
      const err = opts && opts.err;
      const ok = opts && opts.ok;
      const lessonIdx = opts && opts.lessonIdx;
      const joined = lines.join(' ');
      let mood = 'proud';
      let extra = '';
      let stars = 0;
      let bubble = '';

      if (err) {
        mood = 'dizzy';
        bubble = ar ? 'أوبس! هناك خطأ بسيط — اقرأ السطر الأحمر وحاول مجددًا.' : 'Oups ! Petite erreur — lis la ligne rouge et réessaie.';
      } else if (ok === true) {
        mood = 'cheer';
        stars = 5;
        bubble = ar ? '🎉 أحسنت! مهمّة ناجحة 100%!' : '🎉 Bravo ! Mission réussie à 100 % !';
      } else if (ok === false) {
        mood = 'idea';
        stars = Math.min(3, lines.length);
        bubble = lines.length
          ? (ar ? 'قريب جدًا! النتيجة الحالية: ' : 'Presque ! Résultat obtenu : ') + lines[0].slice(0, 60)
          : (ar ? 'لم يُطبع أي شيء بعد — استعمل console.log(...).' : 'Rien n’a été affiché — utilise console.log(...).');
      } else if (!lines.length) {
        mood = 'idea';
        bubble = ar ? 'الكود اشتغل، لكن بدون طباعة! أضف console.log(...).' : 'Le code a tourné, sans rien afficher ! Ajoute console.log(...).';
      } else {
        // Réaction thématique pour les 5 leçons interactives
        const low = joined.toLowerCase();
        if (lessonIdx === 1) {
          if (/chaud|hot/.test(low)) { mood = 'cheer'; extra = 'sun'; stars = 4; bubble = (ar ? '☀️ الجو حار! ' : '☀️ ') + lines[0]; }
          else if (/froid|cold/.test(low)) { mood = 'idea'; extra = 'cold'; stars = 3; bubble = (ar ? '❄️ الجو بارد! ' : '❄️ ') + lines[0]; }
          else { mood = 'proud'; stars = 4; bubble = '🌤️ ' + lines[0]; }
        } else if (lessonIdx === 2) {
          mood = 'cheer';
          stars = Math.min(10, lines.length);
          bubble = ar ? `حلقة رائعة! كرّرتُ المهمّة ${lines.length} مرّات!` : `Super boucle ! J’ai répété ${lines.length} lignes !`;
        } else if (lessonIdx === 4) {
          mood = 'cheer';
          stars = Math.min(8, lines.length);
          bubble = ar ? `🪐 قائمة فضائية فيها ${lines.length} سطور!` : `🪐 Liste spatiale : ${lines.length} lignes affichées !`;
        } else {
          mood = 'cheer';
          stars = Math.min(6, Math.max(2, lines.length));
          bubble = '💬 ' + lines.slice(0, 2).join(' · ').slice(0, 90);
        }
      }
      stage.dataset.mood = mood;
      stage.classList.remove('pop', 'shake');
      void stage.offsetWidth;
      stage.classList.add(err ? 'shake' : 'pop');
      const botEl = stage.querySelector('.yaya-stage-bot');
      const bubEl = stage.querySelector('.yaya-stage-bubble');
      const stEl = stage.querySelector('.yaya-stage-stars');
      if (botEl) botEl.innerHTML = this.avatarSvg(mood, extra);
      if (bubEl) bubEl.textContent = bubble;
      if (stEl) stEl.textContent = stars ? '★'.repeat(stars) : '';
    }
  };

  const EPISODES = [
    {
      tab: { fr: '1. let & const', ar: '1. let و const' },
      lessonIndex: 0,
      title: {
        fr: 'BD · Épisode 1 : Les boîtes magiques (let & const)',
        ar: 'قصة مصوّرة · الحلقة 1: الصناديق السحرية (let و const)'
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
            <defs><linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ede9fe"/><stop offset="100%" stop-color="#cffafe"/></linearGradient></defs>
            <rect width="420" height="290" fill="url(#bg1)"/>
            <rect x="0" y="228" width="420" height="62" fill="#ddd6fe"/>
            <line x1="0" y1="228" x2="420" y2="228" stroke="#1f1b3a" stroke-width="3"/>
            ${starSvg(78, 72, 1.1)}${starSvg(140, 44, 0.8)}${starSvg(334, 66, 1.15)}${starSvg(368, 128, 0.85)}
            <g font-family="ui-monospace,Consolas,monospace" font-weight="800" font-size="22">
              <text x="56" y="132" fill="#6c4bf4">+10</text>
              <text x="306" y="168" fill="#ff5d8f">???</text>
              <text x="275" y="46" fill="#11b5a4">+10</text>
            </g>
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
            <defs><linearGradient id="bg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fef9c3"/><stop offset="100%" stop-color="#f3e8ff"/></linearGradient></defs>
            <rect width="420" height="290" fill="url(#bg2)"/>
            <rect x="0" y="220" width="420" height="70" fill="#e9d5ff"/>
            <line x1="0" y1="220" x2="420" y2="220" stroke="#1f1b3a" stroke-width="3"/>
            <g transform="translate(212,118)">
              <rect x="0" y="28" width="84" height="74" rx="14" fill="#ffc93c" stroke="#1f1b3a" stroke-width="4"/>
              <rect x="12" y="42" width="60" height="26" rx="7" fill="#1f1b3a"/>
              <text x="42" y="60" text-anchor="middle" fill="#ffc93c" font-family="ui-monospace,Consolas,monospace" font-weight="800" font-size="16">const</text>
              <path d="M31 28 V16 A11 11 0 0 1 53 16 V28" fill="none" stroke="#1f1b3a" stroke-width="5" stroke-linecap="round"/>
              <circle cx="42" cy="84" r="5" fill="#1f1b3a"/>
            </g>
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
            fr: 'Dans <code>const</code>, on range une valeur qu’on ne remplace pas : mon nom reste toujours <code>"Yaya"</code> !',
            ar: 'في <code>const</code> نضع ما لا يتغيّر أبدًا: اسمي يبقى دائمًا <code>"Yaya"</code>!'
          },
          caption: {
            fr: 'Si on redonne une autre valeur à une constante, JavaScript bloque aussitôt 🔒',
            ar: 'إذا أعطينا ثابتًا قيمة أخرى، يمنعنا JavaScript فورًا 🔒'
          },
          code: 'const name = "Yaya";',
          svg: ar => `<svg viewBox="0 0 420 290" role="img" aria-label="Boîte const verrouillée avec Yaya">
            <defs><linearGradient id="bg3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fffbeb"/><stop offset="100%" stop-color="#fef3c7"/></linearGradient></defs>
            <rect width="420" height="290" fill="url(#bg3)"/>
            <rect x="0" y="226" width="420" height="64" fill="#fde68a"/>
            <line x1="0" y1="226" x2="420" y2="226" stroke="#1f1b3a" stroke-width="3"/>
            <g transform="translate(212,86)">
              <path d="M56 38 V18 A24 24 0 0 1 104 18 V38" fill="none" stroke="#1f1b3a" stroke-width="8" stroke-linecap="round"/>
              <rect x="0" y="36" width="160" height="106" rx="18" fill="#ffc93c" stroke="#1f1b3a" stroke-width="4.5"/>
              <rect x="14" y="54" width="132" height="32" rx="9" fill="#1f1b3a"/>
              <text x="80" y="75" text-anchor="middle" fill="#ffd166" font-family="ui-monospace,Consolas,monospace" font-weight="800" font-size="13.5">name = "Yaya"</text>
              <rect x="44" y="98" width="72" height="28" rx="14" fill="#ffffff" stroke="#1f1b3a" stroke-width="3"/>
              <text x="80" y="117" text-anchor="middle" fill="#1f1b3a" font-family="ui-monospace,Consolas,monospace" font-weight="800" font-size="14">const 🔒</text>
            </g>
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
            <defs><linearGradient id="bg4" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ecfeff"/><stop offset="100%" stop-color="#d1fae5"/></linearGradient></defs>
            <rect width="420" height="290" fill="url(#bg4)"/>
            <rect x="0" y="226" width="420" height="64" fill="#a7f3d0"/>
            <line x1="0" y1="226" x2="420" y2="226" stroke="#1f1b3a" stroke-width="3"/>
            ${starSvg(262, 42, 0.9)}${starSvg(318, 66, 1.0)}
            <path d="M270 64 Q282 88 286 106" fill="none" stroke="#6c4bf4" stroke-width="4" stroke-dasharray="6 5" stroke-linecap="round"/>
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
            fr: 'Et <code>console.log()</code> affiche le résultat ! À ton tour d’essayer juste en dessous !',
            ar: 'و<code>console.log()</code> تعرض النتيجة فورًا! حان دورك لتجرّب الكود في الأسفل!'
          },
          caption: {
            fr: 'Bravo ! Tu connais déjà let, const et console.log().',
            ar: 'أحسنت! أصبحت الآن تعرف let وconst وconsole.log().'
          },
          code: 'console.log("Score :", score);\n// → Score : 20',
          svg: () => `<svg viewBox="0 0 420 290" role="img" aria-label="Yaya célèbre devant l'écran console.log">
            <defs><linearGradient id="bg5" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ede9fe"/><stop offset="100%" stop-color="#fce7f3"/></linearGradient></defs>
            <rect width="420" height="290" fill="url(#bg5)"/>
            <rect x="0" y="226" width="420" height="64" fill="#ddd6fe"/>
            <line x1="0" y1="226" x2="420" y2="226" stroke="#1f1b3a" stroke-width="3"/>
            ${starSvg(44, 52, 0.85)}${starSvg(168, 42, 0.7)}${starSvg(378, 48, 0.9)}
            <circle cx="88" cy="36" r="6" fill="#ff5d8f"/><circle cx="196" cy="78" r="5" fill="#11b5a4"/><circle cx="348" cy="212" r="6" fill="#6c4bf4"/>
            <g transform="translate(198,66)">
              <rect x="0" y="0" width="194" height="126" rx="16" fill="#1f1b3a" stroke="#6c4bf4" stroke-width="5"/>
              <circle cx="18" cy="18" r="5" fill="#ff5d8f"/><circle cx="34" cy="18" r="5" fill="#ffc93c"/><circle cx="50" cy="18" r="5" fill="#22c55e"/>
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
    },
    {
      tab: { fr: '2. if & else', ar: '2. if و else' },
      lessonIndex: 1,
      title: {
        fr: 'BD · Épisode 2 : Décider avec if et else',
        ar: 'قصة مصوّرة · الحلقة 2: اتّخاذ القرار بـ if و else'
      },
      sub: {
        fr: 'Comment le Robot Yaya choisit quoi faire selon la météo !',
        ar: 'كيف يقرّر الروبوت يايا ماذا يرتدي حسب درجة الحرارة!'
      },
      panels: [
        {
          badge: { fr: 'Planche 1 · Quelle météo ?', ar: 'اللوحة 1 · كيف الجو؟' },
          speech: {
            fr: 'Je veux sortir ! Mais dois-je mettre mes lunettes de soleil ou une veste ?',
            ar: 'أريد الخروج! لكن هل أرتدي نظارة شمسية أم معطفًا دافئًا؟'
          },
          caption: {
            fr: 'Un programme doit parfois prendre une décision selon une valeur.',
            ar: 'أحيانًا يحتاج البرنامج أن يقرّر حسب قيمة معيّنة.'
          },
          code: 'let temperature = 28;',
          svg: () => `<svg viewBox="0 0 420 290" role="img" aria-label="Yaya regarde le thermomètre">
            <defs><linearGradient id="bg21" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#fef3c7"/></linearGradient></defs>
            <rect width="420" height="290" fill="url(#bg21)"/>
            <rect x="0" y="226" width="420" height="64" fill="#bae6fd"/>
            <line x1="0" y1="226" x2="420" y2="226" stroke="#1f1b3a" stroke-width="3"/>
            <circle cx="348" cy="64" r="28" fill="#ffc93c" stroke="#1f1b3a" stroke-width="3.5"/>
            <g transform="translate(246,72)">
              <rect x="0" y="0" width="42" height="128" rx="21" fill="#fff" stroke="#1f1b3a" stroke-width="4"/>
              <rect x="12" y="34" width="18" height="82" rx="9" fill="#ff5d8f"/>
              <circle cx="21" cy="116" r="16" fill="#ff5d8f" stroke="#1f1b3a" stroke-width="3.5"/>
              <text x="54" y="64" fill="#1f1b3a" font-family="ui-monospace,Consolas,monospace" font-weight="800" font-size="22">28°C</text>
            </g>
            ${yayaSvg(124, 168, 'idea', 1.02)}
          </svg>`
        },
        {
          badge: { fr: 'Planche 2 · Si (if) il fait chaud', ar: 'اللوحة 2 · إذا كان الجو حارًا' },
          speech: {
            fr: '<code>if (temperature > 25)</code> est vrai ! Hop, lunettes de soleil et gourde d’eau !',
            ar: 'الشرط <code>temperature > 25</code> صحيح! إذن نظارة شمسية وماء بارد!'
          },
          caption: {
            fr: 'Quand la condition entre parenthèses est vraie, le bloc if s’exécute.',
            ar: 'عندما يكون الشرط داخل الأقواس صحيحًا، يتنفّذ كود if.'
          },
          code: 'if (temperature > 25) {\n  console.log("Il fait chaud !");\n}',
          svg: () => `<svg viewBox="0 0 420 290" role="img" aria-label="Yaya avec lunettes de soleil">
            <defs><linearGradient id="bg22" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef9c3"/><stop offset="100%" stop-color="#fed7aa"/></linearGradient></defs>
            <rect width="420" height="290" fill="url(#bg22)"/>
            <rect x="0" y="226" width="420" height="64" fill="#fde68a"/>
            <line x1="0" y1="226" x2="420" y2="226" stroke="#1f1b3a" stroke-width="3"/>
            <circle cx="336" cy="70" r="34" fill="#ffc93c" stroke="#1f1b3a" stroke-width="4"/>
            <rect x="200" y="128" width="184" height="44" rx="12" fill="#1f1b3a"/>
            <text x="292" y="155" text-anchor="middle" fill="#5eead4" font-family="ui-monospace,Consolas,monospace" font-weight="800" font-size="14">28 &gt; 25 → true ✔</text>
            ${yayaSvg(114, 168, 'cheer', 1.02, 'sun')}
          </svg>`
        },
        {
          badge: { fr: 'Planche 3 · Sinon (else) il fait froid', ar: 'اللوحة 3 · وإلا (else) فالجو بارد' },
          speech: {
            fr: 'Et si <code>temperature</code> descend à <code>10</code> ? Le bloc <code>else</code> sort l’écharpe !',
            ar: 'وإذا نزلت <code>temperature</code> إلى <code>10</code>؟ يشتغل <code>else</code> ويُخرج الوشاح!'
          },
          caption: {
            fr: 'else gère automatiquement tous les autres cas.',
            ar: 'تتكفّل else تلقائيًا بكل الحالات الأخرى.'
          },
          code: 'else {\n  console.log("Mets une veste !");\n}',
          svg: () => `<svg viewBox="0 0 420 290" role="img" aria-label="Yaya avec écharpe dans le froid">
            <defs><linearGradient id="bg23" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#dbeafe"/></linearGradient></defs>
            <rect width="420" height="290" fill="url(#bg23)"/>
            <rect x="0" y="226" width="420" height="64" fill="#bfdbfe"/>
            <line x1="0" y1="226" x2="420" y2="226" stroke="#1f1b3a" stroke-width="3"/>
            <g fill="#60a5fa" font-size="26" font-weight="800"><text x="240" y="64">❄</text><text x="330" y="92">❄</text><text x="285" y="114">❄</text></g>
            <rect x="200" y="138" width="184" height="44" rx="12" fill="#1f1b3a"/>
            <text x="292" y="165" text-anchor="middle" fill="#ff8fb1" font-family="ui-monospace,Consolas,monospace" font-weight="800" font-size="14">10 &gt; 25 → false</text>
            ${yayaSvg(114, 168, 'proud', 1.02, 'cold')}
          </svg>`
        },
        {
          badge: { fr: 'Planche 4 · À toi de tester !', ar: 'اللوحة 4 · دورك للتجربة!' },
          speech: {
            fr: 'Change <code>temperature</code> dans la Leçon 2 et regarde-moi réagir en direct !',
            ar: 'غيّر قيمة <code>temperature</code> في الدرس 2 وشاهد كيف أتفاعل معها مباشرة!'
          },
          caption: {
            fr: 'Essaie 28, puis 20, puis 10 dans l’éditeur ci-dessous.',
            ar: 'جرّب 28 ثم 20 ثم 10 في المحرّر بالأسفل.'
          },
          code: 'let temperature = 10; // essaie 28 ou 10 !',
          svg: () => `<svg viewBox="0 0 420 290" role="img" aria-label="Yaya prêt à tester les conditions">
            <defs><linearGradient id="bg24" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ede9fe"/><stop offset="100%" stop-color="#d1fae5"/></linearGradient></defs>
            <rect width="420" height="290" fill="url(#bg24)"/>
            <rect x="0" y="226" width="420" height="64" fill="#c7d2fe"/>
            <line x1="0" y1="226" x2="420" y2="226" stroke="#1f1b3a" stroke-width="3"/>
            ${starSvg(72, 62, 0.9)}${starSvg(352, 64, 0.95)}
            <rect x="204" y="86" width="182" height="92" rx="14" fill="#1f1b3a" stroke="#11b5a4" stroke-width="4"/>
            <text x="220" y="118" fill="#ff8fb1" font-family="ui-monospace,Consolas,monospace" font-weight="800" font-size="14">if (score &gt;= 10)</text>
            <text x="226" y="142" fill="#5eead4" font-family="ui-monospace,Consolas,monospace" font-weight="700" font-size="13">  "Gagné ! 🎉"</text>
            <text x="220" y="164" fill="#ffd166" font-family="ui-monospace,Consolas,monospace" font-weight="800" font-size="14">else "Réessaie !"</text>
            ${yayaSvg(110, 168, 'cheer', 1.04)}
          </svg>`
        }
      ]
    },
    {
      tab: { fr: '3. DOM & clics', ar: '3. DOM والنقرات' },
      lessonIndex: 0,
      title: {
        fr: 'BD · Épisode 3 : Le DOM, les clics et localStorage',
        ar: 'قصة مصوّرة · الحلقة 3: DOM والنقرات وlocalStorage'
      },
      sub: {
        fr: 'Découvre le DOM, les clics et la mémoire du navigateur en 5 planches !',
        ar: 'اكتشف DOM والنقرات وذاكرة المتصفح في 5 لوحات جديدة!'
      },
      panels: [
        {
          badge: { fr: 'Planche 1 · Une page silencieuse', ar: 'اللوحة 1 · صفحة صامتة' },
          speech: { fr: 'Ma page affiche un titre… mais comment le retrouver ?', ar: 'صفحتي تعرض عنوانًا… لكن كيف أصل إليه؟' },
          caption: { fr: 'Le navigateur transforme le HTML en une structure appelée DOM.', ar: 'يحوّل المتصفح HTML إلى بنية تسمى DOM.' },
          code: 'document.querySelector("h1");',
          svg: () => `<svg viewBox="0 0 420 290" role="img" aria-label="Yaya découvre une page"><rect width="420" height="290" fill="#e0f2fe"/><rect x="155" y="42" width="220" height="170" rx="14" fill="#fff" stroke="#1f1b3a" stroke-width="4"/><rect x="155" y="42" width="220" height="28" rx="12" fill="#6c4bf4"/><text x="178" y="116" fill="#1f1b3a" font-size="23" font-weight="800">YayaCode</text><text x="178" y="148" fill="#64748b" font-size="14">Ma première page</text>${yayaSvg(82, 180, 'idea', 1.05)}</svg>`
        },
        {
          badge: { fr: 'Planche 2 · Trouver le titre', ar: 'اللوحة 2 · العثور على العنوان' },
          speech: { fr: '<code>querySelector("h1")</code> sélectionne le titre de ma page !', ar: 'تختار <code>querySelector("h1")</code> عنوان صفحتي!' },
          caption: { fr: 'On peut ensuite lire son texte avec textContent.', ar: 'بعد ذلك يمكن قراءة النص باستعمال textContent.' },
          code: 'const titre = document.querySelector("h1");\nconsole.log(titre.textContent);',
          svg: () => `<svg viewBox="0 0 420 290" role="img" aria-label="Le titre est sélectionné"><rect width="420" height="290" fill="#fef3c7"/><rect x="190" y="48" width="190" height="170" rx="12" fill="#fff" stroke="#1f1b3a" stroke-width="4"/><rect x="207" y="88" width="155" height="48" rx="8" fill="#fde68a" stroke="#6c4bf4" stroke-width="4"/><text x="224" y="119" fill="#1f1b3a" font-size="22" font-weight="800">h1</text><path d="M90 140 Q140 90 205 105" fill="none" stroke="#ff5d8f" stroke-width="5" stroke-dasharray="7 6"/>${yayaSvg(82, 180, 'proud', 1)}</svg>`
        },
        {
          badge: { fr: 'Planche 3 · Réagir à un clic', ar: 'اللوحة 3 · التفاعل مع النقرة' },
          speech: { fr: 'Je veux que mon bouton fasse quelque chose quand on clique dessus !', ar: 'أريد أن ينفذ الزر أمرًا عندما نضغط عليه!' },
          caption: { fr: 'addEventListener("click", ...) écoute les clics.', ar: 'تستمع addEventListener("click", ...) إلى النقرات.' },
          code: 'bouton.addEventListener("click", auClic);',
          svg: () => `<svg viewBox="0 0 420 290" role="img" aria-label="Yaya clique sur un bouton"><rect width="420" height="290" fill="#fce7f3"/><rect x="170" y="100" width="180" height="70" rx="18" fill="#0b7a70" stroke="#1f1b3a" stroke-width="4"/><text x="260" y="143" fill="#fff" font-size="22" font-weight="800" text-anchor="middle">CLIQUE !</text>${yayaSvg(82, 180, 'cheer', 1)}</svg>`
        },
        {
          badge: { fr: 'Planche 4 · Se souvenir', ar: 'اللوحة 4 · التذكّر' },
          speech: { fr: 'Avec <code>localStorage</code>, je peux garder mon meilleur score dans le navigateur !', ar: 'باستعمال <code>localStorage</code> يمكنني حفظ أفضل نتيجة في المتصفح!' },
          caption: { fr: 'setItem() enregistre une valeur et getItem() la relit.', ar: 'تحفظ setItem() قيمة وتقرأها getItem().' },
          code: 'localStorage.setItem("score", "10");\nlocalStorage.getItem("score");',
          svg: () => `<svg viewBox="0 0 420 290" role="img" aria-label="Yaya sauvegarde un score"><rect width="420" height="290" fill="#dcfce7"/><rect x="185" y="75" width="190" height="130" rx="16" fill="#1f1b3a" stroke="#11b5a4" stroke-width="5"/><text x="208" y="112" fill="#5eead4" font-size="17">localStorage</text><text x="208" y="150" fill="#ffc93c" font-size="24" font-weight="800">score = 10</text>${yayaSvg(82, 180, 'idea', 1)}</svg>`
        },
        {
          badge: { fr: 'Planche 5 · Mission réussie !', ar: 'اللوحة 5 · نجحت المهمة!' },
          speech: { fr: 'Ma page réagit aux clics et se souvient du score. À toi de coder !', ar: 'صفحتي تتفاعل مع النقرات وتتذكر النتيجة. حان دورك للبرمجة!' },
          caption: { fr: 'Tu sais maintenant relier JavaScript aux éléments d’une page web.', ar: 'أصبحت تعرف ربط JavaScript بعناصر صفحة الويب.' },
          code: 'bouton.addEventListener("click", () => {\n  console.log("Bravo !");\n});',
          svg: () => `<svg viewBox="0 0 420 290" role="img" aria-label="Yaya célèbre sa page interactive"><rect width="420" height="290" fill="#ede9fe"/><circle cx="320" cy="60" r="8" fill="#ff5d8f"/><circle cx="365" cy="110" r="7" fill="#11b5a4"/><circle cx="160" cy="48" r="7" fill="#ffc93c"/><rect x="190" y="55" width="190" height="155" rx="14" fill="#1f1b3a"/><text x="210" y="100" fill="#5eead4" font-size="20">Bravo !</text><text x="210" y="135" fill="#ffc93c" font-size="14">Page interactive</text>${yayaSvg(82, 180, 'cheer', 1.05)}</svg>`
        }
      ]
    }
  ];

  function mount() {
    const host = document.getElementById('yayaComic');
    if (!host || host.dataset.ready) return;
    host.dataset.ready = '1';

    let epIdx = 0;
    let idx = 0;
    let showAll = false;
    const tr = (fr, ar) => (window.LANG === 'ar' ? ar : fr);
    const L = o => (window.LANG === 'ar' ? o.ar : o.fr);

    function panelHtml(p, i, total) {
      const codeHtml = p.code ? `<pre class="comic-code" dir="ltr">${p.code.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</pre>` : '';
      return `<figure class="comic-panel" data-panel="${i}">
        <div class="comic-head">
          <span class="comic-badge">${L(p.badge)}</span>
          <span class="comic-page">${i + 1} / ${total}</span>
        </div>
        <div class="comic-bubble">${L(p.speech)}</div>
        <div class="comic-art">${p.svg(window.LANG === 'ar')}</div>
        ${codeHtml}
        <figcaption class="comic-cap">${L(p.caption)}</figcaption>
      </figure>`;
    }

    function render() {
      const ep = EPISODES[epIdx];
      const total = ep.panels.length;
      if (idx >= total) idx = 0;
      const isAr = window.LANG === 'ar';
      const prevTxt = isAr ? '→ السابق' : '← Précédent';
      const nextTxt = isAr ? 'التالي ←' : 'Suivant →';
      const modeTxt = showAll
        ? tr('📖 Mode page par page', '📖 عرض صفحة بصفحة')
        : tr(`🧩 Voir les ${total} planches`, `🧩 عرض كل اللوحات (${total})`);

      const epTabs = EPISODES.map((e, i) => `<button type="button" class="btn ${i === epIdx ? '' : 'ghost'} comic-ep" data-ep="${i}">${L(e.tab)}</button>`).join('');

      const panelsMarkup = showAll
        ? `<div class="comic-grid">${ep.panels.map((p, i) => panelHtml(p, i, total)).join('')}</div>`
        : `<div class="comic-stage">${panelHtml(ep.panels[idx], idx, total)}</div>`;

      const dots = ep.panels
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

      host.innerHTML = `<article class="card comic-card">
        <div class="comic-top">
          <div>
            <h2 class="comic-title">📖 ${L(ep.title)}</h2>
            <p class="comic-sub">${L(ep.sub)}</p>
          </div>
          <div class="row comic-actions">${epTabs}<button type="button" class="btn ghost comic-mode">${modeTxt}</button></div>
        </div>
        ${panelsMarkup}
        ${controls}
        ${cta}
      </article>`;

      host.querySelectorAll('.comic-ep').forEach(b => {
        b.onclick = () => { epIdx = Number(b.dataset.ep); idx = 0; render(); };
      });
      host.querySelector('.comic-mode').onclick = () => { showAll = !showAll; render(); };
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
          if (window.YayaCodeApp && window.YayaCodeApp.openLesson) {
            window.YayaCodeApp.openLesson(ep.lessonIndex);
          } else {
            const tab = document.querySelectorAll('#lessonNav button')[ep.lessonIndex];
            if (tab) tab.click();
          }
          const ed = document.querySelector('#lessons .lesson:not([hidden]) textarea');
          if (ed) { ed.scrollIntoView({ behavior: 'smooth', block: 'center' }); ed.focus(); }
        };
      }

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
      const total = EPISODES[epIdx].panels.length;
      const isAr = window.LANG === 'ar';
      if (e.key === 'ArrowRight') {
        if (isAr ? idx > 0 : idx < total - 1) { idx += isAr ? -1 : 1; render(); }
      } else if (e.key === 'ArrowLeft') {
        if (isAr ? idx < total - 1 : idx > 0) { idx += isAr ? 1 : -1; render(); }
      }
    });

    render();
    document.addEventListener('langchange', render);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
