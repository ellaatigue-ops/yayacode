// YayaCode — Page "L'IA pour tous & Centres de données" (FR / AR)
(function () {
  'use strict';
  const STORE_KEY = 'yc-ai-guide-v1';
  const tr = (fr, ar) => (window.LANG === 'ar' ? ar : fr);

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
      return {
        done: Array.isArray(raw.done) ? raw.done : [],
        quizBest: Number(raw.quizBest) || 0
      };
    } catch (_) {
      return { done: [], quizBest: 0 };
    }
  }
  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  /* =========================================================
     1. SUIVI DE PROGRESSION DES CHAPITRES / تتبع التقدم
     ========================================================= */
  const CHAPTERS = ['sec-basics', 'sec-llm', 'sec-datacenter', 'sec-prompts', 'sec-safety', 'sec-quiz'];

  function renderProgress() {
    const doneSet = new Set(state.done.filter(id => CHAPTERS.includes(id)));
    const count = doneSet.size;
    const pct = Math.round((count / CHAPTERS.length) * 100);
    const bar = document.getElementById('aiProgressBar');
    const txt = document.getElementById('aiProgressText');
    if (bar) bar.style.width = pct + '%';
    if (txt) {
      txt.textContent = tr(
        `Progression : ${count} / ${CHAPTERS.length} chapitres (${pct}%)`,
        `التقدم: ${count} من ${CHAPTERS.length} فصول (${pct}%)`
      );
    }
    document.querySelectorAll('.ai-mark-btn').forEach(btn => {
      const id = btn.getAttribute('data-chapter');
      const isDone = doneSet.has(id);
      btn.setAttribute('aria-pressed', isDone ? 'true' : 'false');
      btn.textContent = isDone
        ? tr('✓ Chapitre compris', '✓ تم فهم الفصل')
        : tr('Marquer comme lu', 'تحديد كمقروء');
    });
    document.querySelectorAll('#aiToc a[data-chapter]').forEach(a => {
      a.classList.toggle('done', doneSet.has(a.getAttribute('data-chapter')));
    });
  }

  function toggleChapter(id) {
    if (!CHAPTERS.includes(id)) return;
    const idx = state.done.indexOf(id);
    if (idx >= 0) state.done.splice(idx, 1);
    else state.done.push(id);
    saveState();
    renderProgress();
  }

  /* =========================================================
     2. LABO TOKENS & PRÉDICTION / مختبر التوكنز والتنبؤ
     ========================================================= */
  const TOKEN_SCENARIOS = [
    {
      id: 'space',
      labelFr: '🚀 Espace',
      labelAr: '🚀 الفضاء',
      tokensFr: ['La', 'fusée', 'décolle', 'vers', 'la'],
      tokensAr: ['ينطلق', 'الصاروخ', 'نحو'],
      cands: [
        { fr: 'Lune', ar: 'القمر', logit: 3.1 },
        { fr: 'planète Mars', ar: 'كوكب المريخ', logit: 2.3 },
        { fr: 'station spatiale', ar: 'محطة الفضاء', logit: 1.7 },
        { fr: 'galaxie lointaine', ar: 'مجرة بعيدة', logit: 0.9 },
        { fr: 'pizzeria cosmique', ar: 'مطعم بيتزا فضائي', logit: -0.3 }
      ]
    },
    {
      id: 'dc',
      labelFr: '🏢 Data Center',
      labelAr: '🏢 مركز البيانات',
      tokensFr: ['Pour', 'refroidir', 'les', 'GPU,', 'on', 'utilise'],
      tokensAr: ['لتبريد', 'شرائح', 'GPU', 'نستخدم'],
      cands: [
        { fr: 'un liquide froid', ar: 'سائلاً مبرداً', logit: 3.0 },
        { fr: 'des allées froides', ar: 'ممرات هواء باردة', logit: 2.2 },
        { fr: 'des échangeurs thermiques', ar: 'مبادلات حرارية', logit: 1.6 },
        { fr: 'un bain diélectrique', ar: 'حوض غمر عازل', logit: 1.0 },
        { fr: 'des ventilateurs géants', ar: 'مراوح عملاقة', logit: 0.3 }
      ]
    },
    {
      id: 'school',
      labelFr: '📚 École',
      labelAr: '📚 الدراسة',
      tokensFr: ['Avant', 'de', 'croire', 'une', 'réponse', 'IA,'],
      tokensAr: ['قبل', 'تصديق', 'إجابة', 'الذكاء الاصطناعي'],
      cands: [
        { fr: 'vérifie la source', ar: 'تحقق من المصدر', logit: 3.2 },
        { fr: 'compare deux livres', ar: 'قارنها بمصدر آخر', logit: 2.1 },
        { fr: 'demande un exemple', ar: 'اطلب دليلاً واضحاً', logit: 1.5 },
        { fr: 'teste l’information', ar: 'اختبر المعلومة', logit: 1.1 },
        { fr: 'fais une pause', ar: 'خذ استراحة سريعة', logit: -0.1 }
      ]
    }
  ];
  let activeScenario = 0;
  let pickedWord = null;

  function softmaxProbs(cands, temp) {
    const t = Math.max(0.1, Number(temp) || 0.7);
    const maxL = Math.max(...cands.map(c => c.logit / t));
    const exps = cands.map(c => Math.exp((c.logit / t) - maxL));
    const sum = exps.reduce((a, b) => a + b, 0);
    return exps.map(e => e / sum);
  }

  function renderTokenLab() {
    const sc = TOKEN_SCENARIOS[activeScenario];
    const chipsWrap = document.getElementById('tokScenarios');
    const stream = document.getElementById('tokStream');
    const probsWrap = document.getElementById('tokProbs');
    const tempInput = document.getElementById('tokTemp');
    const tempVal = document.getElementById('tokTempVal');
    if (!chipsWrap || !stream || !probsWrap || !tempInput) return;

    chipsWrap.replaceChildren();
    TOKEN_SCENARIOS.forEach((item, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'lab-chip' + (i === activeScenario ? ' on' : '');
      b.textContent = tr(item.labelFr, item.labelAr);
      b.addEventListener('click', () => {
        activeScenario = i;
        pickedWord = null;
        renderTokenLab();
      });
      chipsWrap.append(b);
    });

    const temp = Number(tempInput.value) || 0.5;
    if (tempVal) {
      const mood = temp <= 0.35
        ? tr('Précis & prudent', 'دقيق وحذر')
        : temp <= 0.85
          ? tr('Équilibré', 'متوازن')
          : tr('Créatif & risqué', 'إبداعي ومجازف');
      tempVal.textContent = `${temp.toFixed(1)} — ${mood}`;
    }

    stream.replaceChildren();
    const toks = window.LANG === 'ar' ? sc.tokensAr : sc.tokensFr;
    toks.forEach(tok => {
      const s = document.createElement('span');
      s.className = 'tok';
      s.textContent = tok;
      stream.append(s);
    });
    if (pickedWord) {
      const p = document.createElement('span');
      p.className = 'tok pred';
      p.textContent = tr(pickedWord.fr, pickedWord.ar);
      stream.append(p);
    }

    const probs = softmaxProbs(sc.cands, temp);
    probsWrap.replaceChildren();
    sc.cands.forEach((cand, idx) => {
      const pct = Math.round(probs[idx] * 100);
      const row = document.createElement('div');
      row.className = 'prob-row';
      const label = document.createElement('span');
      label.textContent = tr(cand.fr, cand.ar);
      const bar = document.createElement('div');
      bar.className = 'prob-bar';
      const fill = document.createElement('i');
      fill.style.width = Math.max(2, pct) + '%';
      bar.append(fill);
      const num = document.createElement('span');
      num.className = 'mono';
      num.textContent = pct + '%';
      row.append(label, bar, num);
      probsWrap.append(row);
    });
  }

  function predictNextWord() {
    const sc = TOKEN_SCENARIOS[activeScenario];
    const temp = Number(document.getElementById('tokTemp')?.value) || 0.5;
    const probs = softmaxProbs(sc.cands, temp);
    let r = Math.random();
    let chosen = sc.cands[0];
    for (let i = 0; i < probs.length; i++) {
      r -= probs[i];
      if (r <= 0) { chosen = sc.cands[i]; break; }
    }
    pickedWord = chosen;
    renderTokenLab();
  }

  /* =========================================================
     3. EXPLORATEUR INTERACTIF DU DATA CENTER / مستكشف مركز البيانات
     ========================================================= */
  const DC_ZONES = {
    gpu: {
      badgeFr: 'Salle de calcul IA',
      badgeAr: 'قاعة الحوسبة والذكاء الاصطناعي',
      titleFr: 'Baies de serveurs GPU & TPU',
      titleAr: 'خزانات الخوادم وبطاقات GPU / TPU',
      descFr: 'C’est le “cerveau” du centre de données. Contrairement à un ordinateur classique qui fait quelques tâches très vite (CPU), les puces GPU/TPU exécutent des milliers de calculs mathématiques en parallèle pour entraîner l’IA et répondre aux utilisateurs.',
      descAr: 'هذا هو «العقل» داخل مركز البيانات. على عكس معالج الحاسوب العادي (CPU) الذي ينفذ مهام قليلة بسرعة، تقوم بطاقات GPU وTPU بآلاف العمليات الحسابية المتوازية في اللحظة نفسها لتدريب النماذج والإجابة عن ملايين الأسئلة.',
      analogyFr: 'Analogie : un CPU est un champion de calcul mental ; un cluster GPU est un stade entier de 10 000 mathématiciens qui calculent ensemble.',
      analogyAr: 'تشبيه مبسّط: المعالج العادي CPU يشبه بطل رياضيات واحد، أما مجموعة GPU فتشبه ملعباً كاملاً يضم 10,000 عالم يحسبون في وقت واحد!',
      specs: [
        { kFr: 'Puissance par baie IA', kAr: 'قدرة الخزانة الواحدة', vFr: '40 à 120 kW', vAr: '40 إلى 120 كيلوواط' },
        { kFr: 'Puces par supercluster', kAr: 'عدد الشرائح في التجمع', vFr: '10 000 à 100 000+ GPU', vAr: '10,000 إلى +100,000 GPU' }
      ]
    },
    network: {
      badgeFr: 'Autoroute optique',
      badgeAr: 'الشبكة الضوئية فائقة السرعة',
      titleFr: 'Fibre optique & interconnexions (InfiniBand / Ethernet)',
      titleAr: 'الألياف الضوئية والربط الداخلي فائق السرعة',
      descFr: 'Des milliers de câbles en fibre optique relient les GPU entre eux à la vitesse de la lumière. Sans ce réseau ultra-rapide, les puces attendraient leurs données au lieu de calculer.',
      descAr: 'آلاف كابلات الألياف الضوئية تربط بطاقات GPU ببعضها بسرعة الضوء لتعمل كعقل واحد ضخم. بدون هذه الشبكة، ستتوقف البطاقات بانتظار البيانات بدلاً من الحساب.',
      analogyFr: 'Analogie : les nerfs qui relient toutes les zones du cerveau pour qu’elles travaillent en parfaite synchronisation.',
      analogyAr: 'تشبيه مبسّط: هي الأعصاب السريعة التي تنقل الإشارات بين خلايا الدماغ في أجزاء من الميكروثانية.',
      specs: [
        { kFr: 'Débit par port', kAr: 'سرعة المنفذ الواحد', vFr: '400 à 800 Gb/s', vAr: '400 إلى 800 غيغابت/ث' },
        { kFr: 'Latence interne', kAr: 'زمن التأخير الداخلي', vFr: '< 2 microsecondes', vAr: 'أقل من 2 ميكروثانية' }
      ]
    },
    storage: {
      badgeFr: 'Mémoire géante',
      badgeAr: 'الذاكرة والتخزين الضخم',
      titleFr: 'Baies de stockage NVMe & lacs de données',
      titleAr: 'خزانات التخزين السريع NVMe ومخازن البيانات',
      descFr: 'Elles stockent les textes, images, code et sauvegardes régulières (“checkpoints”) des modèles. En cas de problème sur un serveur, l’entraînement reprend sans perdre des semaines de travail.',
      descAr: 'تحفظ مليارات النصوص والصور ومجموعات التدريب، بالإضافة إلى نسخ الحفظ الدورية (Checkpoints) للنموذج، حتى لا يضيع أسابيع من التدريب إذا تعطل أحد الخوادم.',
      analogyFr: 'Analogie : une bibliothèque immense où les livres arrivent sur des tapis roulants ultra-rapides.',
      analogyAr: 'تشبيه مبسّط: مكتبة عملاقة تصلك فيها آلاف الكتب عبر أحزمة ناقلة فائقة السرعة.',
      specs: [
        { kFr: 'Capacité typique', kAr: 'السعة المعتادة', vFr: 'Pétaoctets (millions de Go)', vAr: 'بيتابايت (ملايين الغيغابايت)' },
        { kFr: 'Protection des données', kAr: 'حماية البيانات', vFr: 'Réplication + chiffrement', vAr: 'نسخ احتياطي متكرر + تشفير' }
      ]
    },
    power: {
      badgeFr: 'Cœur énergétique',
      badgeAr: 'قلب الطاقة والكهرباء',
      titleFr: 'Sous-station, onduleurs (UPS) & générateurs',
      titleAr: 'محطة التحويل، بطاريات UPS، والمولدات الاحتياطية',
      descFr: 'Le centre reçoit l’électricité haute tension via deux lignes indépendantes (A+B). Des batteries UPS assurent la continuité à la milliseconde près, puis des générateurs prennent le relais si la panne dure.',
      descAr: 'يستقبل المركز كهرباء الجهد العالي عبر خطين مستقلين (A+B). عند أي انقطاع، تتدخل بطاريات UPS في أقل من جزء من ألف من الثانية، ثم تشتغل المولدات الاحتياطية لتأمين العمل لأيام.',
      analogyFr: 'Analogie : le groupe électrogène d’un hôpital — le bloc opératoire ne doit jamais s’éteindre, pas même une seconde.',
      analogyAr: 'تشبيه مبسّط: تماماً مثل غرفة العمليات في المستشفى، لا يجوز أن تنطفئ الكهرباء ولا لثانية واحدة.',
      specs: [
        { kFr: 'Disponibilité visée', kAr: 'نسبة الاستمرارية', vFr: '99,99% à 99,999%', vAr: '99.99% إلى 99.999%' },
        { kFr: 'Bascule batterie UPS', kAr: 'زمن التحويل إلى UPS', vFr: '0 à 4 millisecondes', vAr: '0 إلى 4 ميلي ثانية' }
      ]
    },
    cooling: {
      badgeFr: 'Bouclier thermique',
      badgeAr: 'منظومة التبريد الحراري',
      titleFr: 'Refroidissement par air, liquide direct & échangeurs',
      titleAr: 'التبريد بالهواء، التبريد السائل للرقاقة، والمبادلات الحرارية',
      descFr: 'Presque 100 % de l’électricité consommée par une puce devient de la chaleur ! Des circuits d’eau froide, des plaques liquides posées directement sur les GPU et des tours de refroidissement évacuent cette chaleur en continu.',
      descAr: 'قرابة 100% من الكهرباء التي تستهلكها الشرائح تتحول إلى حرارة! لذلك تنقل ألواح التبريد السائل المثبتة فوق شرائح GPU الحرارة عبر أنابيب مغلقة إلى المبادلات وأبراج التبريد الخارجية.',
      analogyFr: 'Analogie : le radiateur d’une voiture de course, mais à l’échelle d’un immeuble entier.',
      analogyAr: 'تشبيه مبسّط: مثل مبرد محرك سيارة سباق، لكن بحجم مبنى صناعي كامل!',
      specs: [
        { kFr: 'Efficacité eau vs air', kAr: 'كفاءة السائل مقارنة بالهواء', vFr: '~3 000× plus de chaleur/L', vAr: 'ينقل حرارة أكثر بنحو 3000 مرة' },
        { kFr: 'Objectif PUE moderne', kAr: 'معيار كفاءة الطاقة PUE', vFr: '1,10 à 1,25 (idéal = 1,0)', vAr: '1.10 إلى 1.25 (المثالي = 1.0)' }
      ]
    }
  };
  let activeZone = 'gpu';

  function renderDcExplorer() {
    const z = DC_ZONES[activeZone] || DC_ZONES.gpu;
    document.querySelectorAll('.dc-zone').forEach(el => {
      const isOn = el.getAttribute('data-zone') === activeZone;
      el.classList.toggle('active', isOn);
      el.setAttribute('aria-pressed', isOn ? 'true' : 'false');
    });
    document.querySelectorAll('.dc-zone-btn').forEach(btn => {
      btn.classList.toggle('on', btn.getAttribute('data-zone') === activeZone);
    });
    const box = document.getElementById('dcInspector');
    if (!box) return;
    const badge = document.createElement('span');
    badge.className = 'ai-sec-num';
    badge.textContent = tr(z.badgeFr, z.badgeAr);
    const h4 = document.createElement('h4');
    h4.textContent = tr(z.titleFr, z.titleAr);
    const p = document.createElement('p');
    p.textContent = tr(z.descFr, z.descAr);
    const ana = document.createElement('div');
    ana.className = 'ai-callout';
    ana.textContent = tr(z.analogyFr, z.analogyAr);

    const specs = document.createElement('div');
    specs.className = 'dc-spec-list';
    z.specs.forEach(sp => {
      const d = document.createElement('div');
      d.className = 'dc-spec';
      const sm = document.createElement('small');
      sm.textContent = tr(sp.kFr, sp.kAr);
      const st = document.createElement('strong');
      st.textContent = tr(sp.vFr, sp.vAr);
      d.append(sm, st);
      specs.append(d);
    });
    box.replaceChildren(badge, h4, p, ana, specs);
  }

  /* =========================================================
     4. SIMULATEUR DE COUPURE ÉLECTRIQUE / محاكي انقطاع الكهرباء
     ========================================================= */
  let powerMode = 'normal'; // 'normal' | 'ups' | 'gen'
  let powerTimer = null;

  function renderPowerSim() {
    const nGrid = document.getElementById('pNodeGrid');
    const nUps = document.getElementById('pNodeUps');
    const nGen = document.getElementById('pNodeGen');
    const nSrv = document.getElementById('pNodeSrv');
    const banner = document.getElementById('powerStatusBanner');
    const text = document.getElementById('powerStatusText');
    if (!nGrid || !nUps || !nGen || !nSrv || !banner || !text) return;

    [nGrid, nUps, nGen, nSrv].forEach(n => n.classList.remove('live', 'backup', 'cut'));

    if (powerMode === 'normal') {
      nGrid.classList.add('live');
      nUps.classList.add('live');
      nSrv.classList.add('live');
      nGrid.querySelector('.p-state').textContent = tr('Actif (Lignes A+B)', 'يعمل (خطّان A+B)');
      nUps.querySelector('.p-state').textContent = tr('Chargé 100 % (Veille)', 'مشحون 100% (استعداد)');
      nGen.querySelector('.p-state').textContent = tr('En attente', 'في وضع الاستعداد');
      nSrv.querySelector('.p-state').textContent = tr('En ligne · 100 %', 'يعمل · 100%');
      banner.classList.remove('alert');
      text.textContent = tr(
        '✅ Fonctionnement normal : le réseau haute tension alimente les serveurs IA via deux lignes redondantes.',
        '✅ الوضع الطبيعي: شبكة الجهد العالي تغذي خوادم الذكاء الاصطناعي عبر خطين مستقلين.'
      );
    } else if (powerMode === 'ups') {
      nGrid.classList.add('cut');
      nUps.classList.add('backup');
      nGen.classList.add('backup');
      nSrv.classList.add('live');
      nGrid.querySelector('.p-state').textContent = tr('⚡ COUPURE RÉSEAU', '⚡ انقطاع الشبكة');
      nUps.querySelector('.p-state').textContent = tr('⚡ ACTIF (0 ms !)', '⚡ يعمل فوراً (0 ms!)');
      nGen.querySelector('.p-state').textContent = tr('⏳ Démarrage (~12 s)...', '⏳ يشتغل (~12 ثانية)...');
      nSrv.querySelector('.p-state').textContent = tr('En ligne · 0 coupure', 'يعمل · 0 انقطاع');
      banner.classList.add('alert');
      text.textContent = tr(
        '⚡ Étape 1 (0 ms) : le réseau coupe ! Les batteries UPS prennent immédiatement le relais pendant que les générateurs démarrent.',
        '⚡ المرحلة 1 (0 ميلي ثانية): انقطعت الشبكة! تولت بطاريات UPS الحمل فوراً دون رمشة عين بينما تبدأ المولدات بالعمل.'
      );
    } else {
      nGrid.classList.add('cut');
      nUps.classList.add('live');
      nGen.classList.add('backup');
      nSrv.classList.add('live');
      nGrid.querySelector('.p-state').textContent = tr('⚡ Hors service', '⚡ منقطعة');
      nUps.querySelector('.p-state').textContent = tr('Reprise en veille', 'عودة لوضع الأمان');
      nGen.querySelector('.p-state').textContent = tr('🔥 ACTIF (48–72 h)', '🔥 يعمل (48–72 ساعة)');
      nSrv.querySelector('.p-state').textContent = tr('En ligne · 100 %', 'يعمل · 100%');
      banner.classList.add('alert');
      text.textContent = tr(
        '🛡️ Étape 2 (+12 s) : les générateurs de secours sont synchronisés ! Le centre de données peut tenir plusieurs jours sans la moindre interruption.',
        '🛡️ المرحلة 2 (+12 ثانية): استلمت المولدات الاحتياطية الحمل بالكامل! يستمر مركز البيانات لأيام دون توقف ثانية واحدة.'
      );
    }
  }

  function simulateOutage() {
    clearTimeout(powerTimer);
    powerMode = 'ups';
    renderPowerSim();
    powerTimer = setTimeout(() => {
      powerMode = 'gen';
      renderPowerSim();
    }, 2200);
  }

  function restorePower() {
    clearTimeout(powerTimer);
    powerMode = 'normal';
    renderPowerSim();
  }

  /* =========================================================
     5. LABO REFROIDISSEMENT & CALCULATEUR PUE / التبريد و PUE
     ========================================================= */
  const COOL_MODES = {
    air: {
      tabFr: '🌬️ Air (Allées)',
      tabAr: '🌬️ الهواء والممرات',
      titleFr: 'Refroidissement par air : allées froides / allées chaudes',
      titleAr: 'التبريد بالهواء: الممرات الباردة والساخنة',
      descFr: 'Les baies sont placées face à face pour séparer l’air frais (qui entre devant les serveurs) de l’air brûlant (rejeté à l’arrière vers des climatiseurs industriels CRAH). Simple et éprouvé, mais insuffisant au-delà d’environ 25–30 kW par baie.',
      descAr: 'تُرتَّب خزانات الخوادم متقابلة لعزل الهواء البارد (الذي يدخل من الأمام) عن الهواء الساخن (الذي يخرج من الخلف نحو وحدات التكييف الصناعية). طريقة بسيطة ومجرّبة، لكنها تعجز وحدها أمام خزانات الذكاء الاصطناعي شديدة الكثافة.',
      pue: 1.45,
      kwPerRack: 25,
      maxKwFr: '10 – 30 kW / baie',
      maxKwAr: '10 – 30 كيلوواط/خزانة',
      waterFr: 'Faible à modérée',
      waterAr: 'منخفضة إلى متوسطة',
      svg: `<svg viewBox="0 0 360 190" role="img" aria-label="Air Cooling">
        <rect x="8" y="8" width="344" height="174" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
        <rect x="24" y="28" width="84" height="134" rx="10" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>
        <text x="66" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">COLD AISLE</text>
        <text x="66" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#0284c7">18–22 °C</text>
        <rect x="132" y="28" width="96" height="134" rx="10" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
        <rect x="144" y="42" width="72" height="18" rx="4" fill="#334155"/><circle cx="154" cy="51" r="3" fill="#4ade80"/>
        <rect x="144" y="68" width="72" height="18" rx="4" fill="#334155"/><circle cx="154" cy="77" r="3" fill="#4ade80"/>
        <rect x="144" y="94" width="72" height="18" rx="4" fill="#334155"/><circle cx="154" cy="103" r="3" fill="#4ade80"/>
        <rect x="144" y="120" width="72" height="18" rx="4" fill="#334155"/><circle cx="154" cy="129" r="3" fill="#4ade80"/>
        <text x="180" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="#e2e8f0">SERVER RACK</text>
        <rect x="252" y="28" width="84" height="134" rx="10" fill="#fee2e2" stroke="#f87171" stroke-width="2"/>
        <text x="294" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">HOT AISLE</text>
        <text x="294" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">38–45 °C</text>
        <path class="flow-line" d="M88 95 L130 95" stroke="#0284c7" stroke-width="4" fill="none"/>
        <path class="flow-line" d="M88 125 L130 125" stroke="#0284c7" stroke-width="4" fill="none"/>
        <path class="flow-line" d="M230 95 L272 95" stroke="#dc2626" stroke-width="4" fill="none"/>
        <path class="flow-line" d="M230 125 L272 125" stroke="#dc2626" stroke-width="4" fill="none"/>
      </svg>`
    },
    chiller: {
      tabFr: '💧 Tours & Chillers',
      tabAr: '💧 المبردات والأبراج',
      titleFr: 'Boucles d’eau glacée, chillers & refroidisseurs secs',
      titleAr: 'المبردات (Chillers) وأبراج التبريد الخارجية',
      descFr: 'L’eau réchauffée par les salles serveurs part vers l’extérieur dans des refroidisseurs (chillers) ou des tours d’évaporation. Les centres modernes privilégient les boucles fermées (“dry coolers”) dans les pays chauds pour économiser l’eau potable.',
      descAr: 'يخرج الماء الساخن من قاعات الخوادم عبر أنابيب إلى مبردات خارجية أو أبراج تبريد للتخلص من الحرارة. اليوم تتجه المراكز الحديثة إلى الحلقات المغلقة (Dry Coolers) في المناطق الجافة لتوفير المياه.',
      pue: 1.28,
      kwPerRack: 45,
      maxKwFr: '30 – 50 kW / baie',
      maxKwAr: '30 – 50 كيلوواط/خزانة',
      waterFr: 'Attention à l’évaporation',
      waterAr: 'تحتاج ترشيداً للماء (أو حلقة مغلقة)',
      svg: `<svg viewBox="0 0 360 190" role="img" aria-label="Chiller and Cooling Tower">
        <rect x="8" y="8" width="344" height="174" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
        <rect x="24" y="42" width="110" height="114" rx="10" fill="#1e293b"/>
        <text x="79" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#f8fafc">DATA HALL</text>
        <rect x="40" y="86" width="78" height="16" rx="4" fill="#334155"/>
        <rect x="40" y="110" width="78" height="16" rx="4" fill="#334155"/>
        <rect x="226" y="34" width="108" height="122" rx="10" fill="#ecfeff" stroke="#0891b2" stroke-width="2"/>
        <text x="280" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#155e75">CHILLER / TOWER</text>
        <path d="M256 30 Q264 14 274 26 Q286 12 298 28" stroke="#94a3b8" stroke-width="3" fill="none" stroke-linecap="round"/>
        <circle cx="280" cy="105" r="24" fill="#cffafe" stroke="#06b6d4" stroke-width="2.5"/>
        <text x="280" y="109" text-anchor="middle" font-size="10" font-weight="700" fill="#0e7490">HEAT OUT</text>
        <path class="flow-line" d="M134 74 L224 74" stroke="#ef4444" stroke-width="4" fill="none"/>
        <text x="179" y="66" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">HOT WATER</text>
        <path class="flow-line" d="M224 128 L134 128" stroke="#0284c7" stroke-width="4" fill="none"/>
        <text x="179" y="144" text-anchor="middle" font-size="10" font-weight="700" fill="#0284c7">CHILLED WATER</text>
      </svg>`
    },
    liquid: {
      tabFr: '❄️ Liquide direct',
      tabAr: '❄️ السائل المباشر للرقاقة',
      titleFr: 'Refroidissement liquide direct sur la puce (Direct-to-Chip)',
      titleAr: 'التبريد السائل المباشر للرقاقة (Direct-to-Chip)',
      descFr: 'C’est la norme des supercalculateurs IA actuels ! Une plaque froide métallique (“cold plate”) est posée directement sur chaque GPU : un liquide caloporteur circule en circuit fermé vers une unité CDU et emporte ~3 000 fois plus de chaleur que l’air.',
      descAr: 'هذا هو المعيار المعتمد في حواسيب الذكاء الاصطناعي العملاقة اليوم! تُثبَّت لوحة معدنية باردة (Cold Plate) مباشرة فوق كل شريحة GPU، ويمر داخلها سائل تبريد في دائرة مغلقة ينقل حرارة أكبر بـ 3000 مرة من الهواء.',
      pue: 1.15,
      kwPerRack: 80,
      maxKwFr: '60 – 130 kW / baie',
      maxKwAr: '60 – 130 كيلوواط/خزانة',
      waterFr: 'Circuit fermé (très économe)',
      waterAr: 'دائرة مغلقة (موفّرة للماء)',
      svg: `<svg viewBox="0 0 360 190" role="img" aria-label="Direct-to-Chip Liquid Cooling">
        <rect x="8" y="8" width="344" height="174" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
        <rect x="24" y="34" width="144" height="122" rx="10" fill="#1e293b"/>
        <text x="96" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#93c5fd">AI GPU BLADE</text>
        <rect x="42" y="68" width="44" height="44" rx="6" fill="#f59e0b" stroke="#fef3c7" stroke-width="2"/>
        <text x="64" y="94" text-anchor="middle" font-size="10" font-weight="800" fill="#1e1b4b">GPU</text>
        <rect x="106" y="68" width="44" height="44" rx="6" fill="#f59e0b" stroke="#fef3c7" stroke-width="2"/>
        <text x="128" y="94" text-anchor="middle" font-size="10" font-weight="800" fill="#1e1b4b">GPU</text>
        <rect x="46" y="72" width="36" height="10" rx="3" fill="#38bdf8"/>
        <rect x="110" y="72" width="36" height="10" rx="3" fill="#38bdf8"/>
        <text x="96" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#cbd5e1">COLD PLATES</text>
        <rect x="236" y="42" width="100" height="106" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
        <text x="286" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">CDU UNIT</text>
        <text x="286" y="92" text-anchor="middle" font-size="10" fill="#1e40af">Closed Loop</text>
        <text x="286" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">PUE ~1.15</text>
        <path class="flow-line" d="M146 77 L236 77" stroke="#ef4444" stroke-width="4" fill="none"/>
        <path class="flow-line" d="M236 116 L146 116" stroke="#0284c7" stroke-width="4" fill="none"/>
      </svg>`
    },
    immersion: {
      tabFr: '🫧 Immersion & Recyclage',
      tabAr: '🫧 الغمر وتدوير الحرارة',
      titleFr: 'Refroidissement par immersion & valorisation de la chaleur',
      titleAr: 'التبريد بالغمر وإعادة تدوير الحرارة المهدورة',
      descFr: 'Les serveurs entiers plongent dans un bain d’huile diélectrique (un liquide qui ne conduit pas l’électricité !). La chaleur récupérée à 50–60 °C peut ensuite chauffer des immeubles, des serres agricoles ou une piscine municipale voisine.',
      descAr: 'تُغمَر الخوادم بالكامل داخل حوض مملوء بسائل عازل للكهرباء (Dielectric Fluid) يمتص الحرارة مباشرة دون أي خطر كهربائي! والأجمل أن الحرارة المسترجعة (50–60°C) تُستخدم لتدفئة المنازل أو المسابح أو البيوت الزراعية القريبة.',
      pue: 1.07,
      kwPerRack: 100,
      maxKwFr: '100 – 150+ kW / cuve',
      maxKwAr: '100 – +150 كيلوواط/حوض',
      waterFr: 'Quasi nulle + chaleur recyclée',
      waterAr: 'شبه صفر ماء + حرارة مُعادة التدوير',
      svg: `<svg viewBox="0 0 360 190" role="img" aria-label="Immersion Cooling and Heat Reuse">
        <rect x="8" y="8" width="344" height="174" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
        <rect x="24" y="42" width="148" height="114" rx="12" fill="#ccfbf1" stroke="#0d9488" stroke-width="2.5"/>
        <rect x="42" y="64" width="22" height="72" rx="4" fill="#1e293b"/>
        <rect x="74" y="64" width="22" height="72" rx="4" fill="#1e293b"/>
        <rect x="106" y="64" width="22" height="72" rx="4" fill="#1e293b"/>
        <rect x="138" y="64" width="18" height="72" rx="4" fill="#1e293b"/>
        <text x="98" y="56" text-anchor="middle" font-size="10" font-weight="800" fill="#115e59">DIELECTRIC TANK</text>
        <rect x="234" y="42" width="102" height="114" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="285" y="72" text-anchor="middle" font-size="22">🏘️</text>
        <text x="285" y="98" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">HEAT REUSE</text>
        <text x="285" y="114" text-anchor="middle" font-size="10" fill="#78350f">Homes / Pool</text>
        <text x="285" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">PUE ~1.07</text>
        <path class="flow-line" d="M172 80 L234 80" stroke="#ea580c" stroke-width="4" fill="none"/>
        <path class="flow-line" d="M234 118 L172 118" stroke="#0d9488" stroke-width="4" fill="none"/>
      </svg>`
    }
  };
  let activeCool = 'liquid';

  function renderCoolingLab() {
    const tabs = document.getElementById('coolTabs');
    const stage = document.getElementById('coolStage');
    if (!tabs || !stage) return;

    tabs.replaceChildren();
    Object.keys(COOL_MODES).forEach(key => {
      const m = COOL_MODES[key];
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cool-tab' + (key === activeCool ? ' on' : '');
      b.textContent = tr(m.tabFr, m.tabAr);
      b.addEventListener('click', () => {
        activeCool = key;
        renderCoolingLab();
      });
      tabs.append(b);
    });

    const m = COOL_MODES[activeCool];
    const svgBox = document.createElement('div');
    svgBox.className = 'cool-svg-box';
    svgBox.innerHTML = m.svg;

    const info = document.createElement('div');
    const h4 = document.createElement('h4');
    h4.style.margin = '0 0 .4rem';
    h4.textContent = tr(m.titleFr, m.titleAr);
    const p = document.createElement('p');
    p.style.margin = '0';
    p.style.color = 'var(--muted)';
    p.textContent = tr(m.descFr, m.descAr);

    const metrics = document.createElement('div');
    metrics.className = 'cool-metrics';
    [
      { k: tr('Densité max', 'أقصى كثافة'), v: tr(m.maxKwFr, m.maxKwAr) },
      { k: tr('PUE typique', 'معامل PUE'), v: m.pue.toFixed(2) },
      { k: tr('Empreinte eau', 'استهلاك الماء'), v: tr(m.waterFr, m.waterAr) }
    ].forEach(item => {
      const box = document.createElement('div');
      box.className = 'cool-metric';
      const sm = document.createElement('small');
      sm.textContent = item.k;
      const st = document.createElement('strong');
      st.textContent = item.v;
      box.append(sm, st);
      metrics.append(box);
    });
    info.append(h4, p, metrics);
    stage.replaceChildren(svgBox, info);

    renderPueCalc();
  }

  function renderPueCalc() {
    const slider = document.getElementById('rackCount');
    const countLabel = document.getElementById('rackCountVal');
    const itEl = document.getElementById('pueItPower');
    const totEl = document.getElementById('pueTotalPower');
    const coolEl = document.getElementById('pueCoolPower');
    const homeEl = document.getElementById('pueHomes');
    if (!slider || !itEl) return;

    const m = COOL_MODES[activeCool];
    const racks = Number(slider.value) || 20;
    const itMw = (racks * m.kwPerRack) / 1000;
    const totalMw = itMw * m.pue;
    const coolMw = totalMw - itMw;
    const homes = Math.round(totalMw * 780);

    if (countLabel) {
      countLabel.textContent = tr(
        `${racks} baies IA (${m.kwPerRack} kW/baie · PUE ${m.pue.toFixed(2)})`,
        `${racks} خزانة ذكاء اصطناعي (${m.kwPerRack} كيلوواط/خزانة · PUE ${m.pue.toFixed(2)})`
      );
    }
    itEl.textContent = itMw.toFixed(2) + ' MW';
    totEl.textContent = totalMw.toFixed(2) + ' MW';
    coolEl.textContent = coolMw.toFixed(2) + ' MW';
    homeEl.textContent = '~' + homes.toLocaleString('fr-FR');
  }

  /* =========================================================
     6. CONSTRUCTEUR DE PROMPT / منشئ الأوامر الذكية
     ========================================================= */
  const PROMPT_OPTIONS = {
    role: [
      { fr: 'un professeur de physique pédagogue', ar: 'أستاذ علوم مبسّط' },
      { fr: 'un ingénieur en centres de données', ar: 'مهندس مراكز بيانات' },
      { fr: 'un coach de programmation patient', ar: 'مدرّب برمجة صبور' }
    ],
    goal: [
      { fr: 'explique comment fonctionne le refroidissement liquide des GPU', ar: 'اشرح كيف يعمل التبريد السائل لشرائح GPU' },
      { fr: 'résume les 5 règles de sécurité face à l’IA', ar: 'لخّص أهم 5 قواعد للأمان مع الذكاء الاصطناعي' },
      { fr: 'crée un plan d’apprentissage de l’IA en 4 semaines', ar: 'ضع خطة عملية لتعلم الذكاء الاصطناعي في 4 أسابيع' }
    ],
    context: [
      { fr: 'pour une famille curieuse sans connaissances techniques', ar: 'لأسرة فضولية بدون خلفية تقنية مسبقة' },
      { fr: 'pour un collégien qui débute en informatique', ar: 'لتلميذ مبتدئ في عالم الحاسوب' },
      { fr: 'pour une présentation de 3 minutes devant une classe', ar: 'لعرض قصير مدته 3 دقائق أمام القسم' }
    ],
    format: [
      { fr: 'en 5 points courts avec une analogie de la vie quotidienne', ar: 'في 5 نقاط قصيرة مع تشبيه من الحياة اليومية' },
      { fr: 'sous forme d’un tableau comparatif simple', ar: 'على شكل جدول مقارنة مبسّط' },
      { fr: 'avec un mini-quiz de 3 questions à la fin', ar: 'مع اختبار سريع من 3 أسئلة في النهاية' }
    ]
  };

  function populatePromptSelects() {
    ['role', 'goal', 'context', 'format'].forEach(field => {
      const sel = document.getElementById('pf-' + field);
      if (!sel) return;
      const cur = sel.selectedIndex >= 0 ? sel.selectedIndex : 0;
      sel.replaceChildren();
      PROMPT_OPTIONS[field].forEach((opt, i) => {
        const o = document.createElement('option');
        o.value = String(i);
        o.textContent = tr(opt.fr, opt.ar);
        sel.append(o);
      });
      sel.selectedIndex = cur < PROMPT_OPTIONS[field].length ? cur : 0;
    });
    renderPromptPreview();
  }

  function renderPromptPreview() {
    const out = document.getElementById('promptPreview');
    if (!out) return;
    const r = PROMPT_OPTIONS.role[Number(document.getElementById('pf-role')?.value) || 0];
    const g = PROMPT_OPTIONS.goal[Number(document.getElementById('pf-goal')?.value) || 0];
    const c = PROMPT_OPTIONS.context[Number(document.getElementById('pf-context')?.value) || 0];
    const f = PROMPT_OPTIONS.format[Number(document.getElementById('pf-format')?.value) || 0];
    out.textContent = tr(
      `Agis comme ${r.fr}.\nObjectif : ${g.fr}.\nPublic / contexte : ${c.fr}.\nFormat attendu : ${f.fr}.`,
      `تصرّف بصفتك ${r.ar}.\nالهدف: ${g.ar}.\nالجمهور والسياق: ${c.ar}.\nالشكل المطلوب: ${f.ar}.`
    );
  }

  /* =========================================================
     7. GLOSSAIRE A–Z / القاموس المبسّط
     ========================================================= */
  const GLOSSARY = [
    { cat: 'basics', term: 'LLM', titleFr: 'Grand modèle de langage', titleAr: 'نموذج لغوي كبير (LLM)', descFr: 'IA entraînée sur d’immenses quantités de textes pour comprendre et générer des phrases mot par mot.', descAr: 'نموذج ذكاء اصطناعي مدرَّب على كميات هائلة من النصوص لفهم اللغة وتوليد الإجابات كلمة بعد كلمة.' },
    { cat: 'basics', term: 'Token', titleFr: 'Token (morceau de texte)', titleAr: 'توكن (وحدة نصية)', descFr: 'Brique élémentaire lue par l’IA : un mot court ou un morceau de mot (environ 3 à 4 lettres en français).', descAr: 'أصغر قطعة نصية يقرأها الذكاء الاصطناعي؛ قد تكون كلمة كاملة أو جزءاً من كلمة.' },
    { cat: 'basics', term: 'Training / Inference', titleFr: 'Entraînement vs Inférence', titleAr: 'التدريب مقابل الاستدلال (الاستخدام)', descFr: 'L’entraînement forme le modèle pendant des semaines ; l’inférence est l’instant où il répond à ta question.', descAr: 'التدريب هو المرحلة الطويلة التي يتعلم فيها النموذج، أما الاستدلال (Inference) فهو لحظة إجابته عن سؤالك في ثوانٍ.' },
    { cat: 'basics', term: 'Prompt', titleFr: 'Prompt (Consigne)', titleAr: 'الأمر / الموجه (Prompt)', descFr: 'L’instruction que tu écris à l’IA. Plus elle est claire (rôle, contexte, format), meilleure est la réponse.', descAr: 'التعليمة التي تكتبها للذكاء الاصطناعي. كلما كانت أوضح وأدق، جاءت الإجابة أفضل.' },
    { cat: 'dc', term: 'GPU / TPU', titleFr: 'Processeurs IA (GPU / TPU)', titleAr: 'معالجات الذكاء الاصطناعي (GPU / TPU)', descFr: 'Puces capables de calculer des milliers d’opérations mathématiques en parallèle, cœur des Data Centers IA.', descAr: 'شرائح متخصصة تنفذ آلاف العمليات الحسابية في وقت واحد، وهي قلب مراكز بيانات الذكاء الاصطناعي.' },
    { cat: 'dc', term: 'UPS', titleFr: 'Onduleur (UPS)', titleAr: 'بطاريات الطوارئ الفورية (UPS)', descFr: 'Batteries géantes qui maintiennent les serveurs allumés sans coupure dès la milliseconde où le réseau tombe.', descAr: 'بطاريات صناعية تتدخل في أقل من ميلي ثانية عند انقطاع الكهرباء حتى لا تتوقف الخوادم ريثما تعمل المولدات.' },
    { cat: 'dc', term: 'PUE', titleFr: 'PUE (Efficacité énergétique)', titleAr: 'معامل كفاءة الطاقة (PUE)', descFr: 'Rapport Énergie totale / Énergie des serveurs. Plus il est proche de 1,0, moins le centre gaspille d’électricité en refroidissement.', descAr: 'نسبة إجمالي كهرباء المركز إلى كهرباء الخوادم. كلما اقترب الرقم من 1.0 كان التبريد والبنية التحتية أكثر كفاءة.' },
    { cat: 'dc', term: 'Direct-to-Chip', titleFr: 'Refroidissement liquide direct', titleAr: 'التبريد السائل المباشر للرقاقة', descFr: 'Plaques froides parcourues par un liquide directement posées sur les GPU pour absorber une chaleur intense.', descAr: 'ألواح تبريد يمر عبرها سائل بارد فوق شرائح GPU مباشرة لامتصاص حرارتها العالية بكفاءة.' },
    { cat: 'dc', term: 'InfiniBand', titleFr: 'Réseau optique ultra-rapide', titleAr: 'شبكة الربط فائقة السرعة', descFr: 'Câbles optiques reliant des milliers de GPU pour qu’ils échangent des données à 400–800 Gb/s.', descAr: 'ألياف ضوئية تربط آلاف شرائح GPU لتتبادل البيانات بسرعة هائلة تصل إلى 800 غيغابت/ثانية.' },
    { cat: 'safety', term: 'Hallucination', titleFr: 'Hallucination IA', titleAr: 'الهلوسة في الذكاء الاصطناعي', descFr: 'Quand l’IA invente un fait, une date ou une citation avec un ton très sûr d’elle.', descAr: 'عندما يخترع النموذج معلومة أو تاريخاً أو مصدراً غير حقيقي ويقدمه بثقة كاملة.' },
    { cat: 'safety', term: 'Deepfake', titleFr: 'Deepfake (Hypertrucage)', titleAr: 'التزييف العميق (Deepfake)', descFr: 'Image, voix ou vidéo fabriquée par IA pour imiter une vraie personne. Toujours vérifier la source !', descAr: 'صورة أو صوت أو فيديو مولَّد بالذكاء الاصطناعي لتقليد شخص حقيقي. تحقق دائماً من المصدر!' },
    { cat: 'safety', term: 'Privacy', titleFr: 'Données personnelles', titleAr: 'الخصوصية والبيانات الحساسة', descFr: 'Ne partage jamais mots de passe, pièces d’identité, coordonnées bancaires ou dossiers médicaux dans un chat public.', descAr: 'لا تشارك أبداً كلمات المرور، وثائق الهوية، الحسابات البنكية، أو الملفات الطبية في محادثة عامة.' }
  ];
  let glossCat = 'all';

  function renderGlossary() {
    const grid = document.getElementById('glossGrid');
    const q = (document.getElementById('glossSearch')?.value || '').trim().toLowerCase();
    const btns = document.querySelectorAll('#glossFilters button[data-cat]');
    btns.forEach(b => b.classList.toggle('on', b.getAttribute('data-cat') === glossCat));
    if (!grid) return;

    const items = GLOSSARY.filter(item => {
      if (glossCat !== 'all' && item.cat !== glossCat) return false;
      if (!q) return true;
      const blob = `${item.term} ${item.titleFr} ${item.titleAr} ${item.descFr} ${item.descAr}`.toLowerCase();
      return blob.includes(q);
    });

    grid.replaceChildren();
    if (!items.length) {
      const empty = document.createElement('p');
      empty.className = 'stat';
      empty.textContent = tr('Aucun terme trouvé pour cette recherche.', 'لم يتم العثور على مصطلح مطابق لبحثك.');
      grid.append(empty);
      return;
    }

    const catLabel = {
      basics: () => tr('Bases IA', 'أساسيات الذكاء الاصطناعي'),
      dc: () => tr('Data Center', 'مراكز البيانات'),
      safety: () => tr('Sécurité', 'الأمان الرقمي')
    };

    items.forEach(item => {
      const card = document.createElement('article');
      card.className = 'gloss-item';
      const st = document.createElement('strong');
      st.textContent = tr(item.titleFr, item.titleAr);
      const tag = document.createElement('span');
      tag.className = 'gloss-tag';
      tag.textContent = `${item.term} · ${catLabel[item.cat]()}`;
      const p = document.createElement('p');
      p.textContent = tr(item.descFr, item.descAr);
      card.append(st, tag, p);
      grid.append(card);
    });
  }

  /* =========================================================
     8. MINI-QUIZ INTERACTIF (8 QUESTIONS) / اختبار الفهم
     ========================================================= */
  const QUIZ = [
    {
      qFr: 'Comment un grand modèle de langage (LLM) construit-il sa réponse ?',
      qAr: 'كيف يبني النموذج اللغوي الكبير (LLM) إجابته؟',
      optsFr: ['En prédisant le token suivant le plus probable', 'En lisant dans nos pensées', 'En recopiant une seule page fixe'],
      optsAr: ['يتوقع الوحدة النصية (التوكن) التالية الأكثر احتمالاً', 'يقرأ أفكارنا مباشرة', 'ينسخ صفحة واحدة ثابتة فقط'],
      ans: 0,
      expFr: 'Exact ! Un LLM calcule des probabilités sur des tokens à partir des motifs appris pendant son entraînement.',
      expAr: 'صحيح! يحسب النموذج احتمالات التوكن التالي بناءً على الأنماط التي تعلّمها أثناء التدريب.'
    },
    {
      qFr: 'Pourquoi les Data Centers IA utilisent-ils surtout des GPU / TPU ?',
      qAr: 'لماذا تعتمد مراكز بيانات الذكاء الاصطناعي أساساً على شرائح GPU وTPU؟',
      optsFr: ['Pour faire des milliers de calculs mathématiques en parallèle', 'Parce qu’ils ne chauffent jamais', 'Pour remplacer Internet'],
      optsAr: ['لأنها تنفذ آلاف العمليات الحسابية المتوازية في وقت واحد', 'لأنها لا تسخن أبداً', 'لأنها تلغي الحاجة إلى الإنترنت'],
      ans: 0,
      expFr: 'Bravo ! Les réseaux de neurones reposent sur des millions de multiplications de matrices effectuées en parallèle.',
      expAr: 'ممتاز! الشبكات العصبية تعتمد على ملايين العمليات الحسابية المتوازية التي تبرع فيها شرائح GPU/TPU.'
    },
    {
      qFr: 'Que se passe-t-il à la milliseconde où le réseau électrique d’un Data Center coupe ?',
      qAr: 'ما الذي يحدث في اللحظة الأولى (0 ميلي ثانية) عند انقطاع الكهرباء عن مركز البيانات؟',
      optsFr: ['Les serveurs s’éteignent puis redémarrent', 'Les batteries UPS prennent le relais instantanément', 'On attend le lendemain matin'],
      optsAr: ['تنطفئ الخوادم ثم تُعاد تشغيلها', 'تتولى بطاريات UPS الحمل فوراً دون انقطاع', 'ينتظر المهندسون حتى الصباح'],
      ans: 1,
      expFr: 'Oui ! Les onduleurs UPS assurent une transition instantanée le temps que les générateurs démarrent (~10–15 s).',
      expAr: 'نعم! تضمن بطاريات UPS استمرار الكهرباء فوراً ريثما تشتغل المولدات الاحتياطية خلال ~10 إلى 15 ثانية.'
    },
    {
      qFr: 'Pourquoi le refroidissement liquide direct sur puce devient-il indispensable pour les baies IA modernes ?',
      qAr: 'لماذا أصبح التبريد السائل المباشر للرقاقة ضرورياً في خزانات الذكاء الاصطناعي الحديثة؟',
      optsFr: ['Parce que le liquide transporte beaucoup plus de chaleur que l’air', 'Pour rendre les serveurs plus bruyants', 'Parce que l’air n’existe pas dans les bâtiments'],
      optsAr: ['لأن السائل ينقل كمية حرارة أكبر بآلاف المرات من الهواء', 'لجعل الخوادم أكثر ضجيجاً', 'لأن الهواء لا يدخل إلى المباني'],
      ans: 0,
      expFr: 'Exact ! Avec 60 à 120 kW par baie, l’air seul ne suffit plus : les plaques froides liquides évacuent la chaleur directement sur les GPU.',
      expAr: 'أحسنت! مع وصول استهلاك الخزانة إلى 60–120 كيلوواط، لم يعد الهواء وحده كافياً، فينقل السائل الحرارة مباشرة من سطح GPU.'
    },
    {
      qFr: 'Un Data Center affiche un PUE de 1,12 au lieu de 1,80. Qu’est-ce que cela signifie ?',
      qAr: 'مركز بيانات لديه معامل كفاءة طاقة PUE يساوي 1.12 بدلاً من 1.80. ماذا يعني ذلك؟',
      optsFr: ['Il est beaucoup plus économe en énergie de refroidissement', 'Il consomme plus d’électricité inutile', 'Il n’a pas de serveurs'],
      optsAr: ['أنه أكثر كفاءة بكثير ويهدر طاقة أقل في التبريد', 'أنه يستهلك كهرباء ضائعة أكثر', 'أنه لا يحتوي على خوادم'],
      ans: 0,
      expFr: 'Parfait ! Plus le PUE se rapproche de 1,0, plus la quasi-totalité de l’électricité sert directement aux calculs.',
      expAr: 'رائع! كلما اقترب PUE من 1.0، ذهبت معظم الكهرباء مباشرة إلى الحوسبة وقلّ الهدر في التبريد والتحويل.'
    },
    {
      qFr: 'Qu’est-ce qu’une “hallucination” en IA ?',
      qAr: 'ما المقصود بـ «الهلوسة» في الذكاء الاصطناعي؟',
      optsFr: ['Une panne de câble réseau', 'Une fausse information inventée avec un ton confiant', 'Une mise à jour du navigateur'],
      optsAr: ['عطل في كابل الشبكة', 'معلومة غير صحيحة يخترعها النموذج بأسلوب واثق', 'تحديث لمتصفح الإنترنت'],
      ans: 1,
      expFr: 'Exact ! Il faut toujours vérifier les dates, chiffres, sources médicales ou juridiques importantes.',
      expAr: 'صحيح! لذلك يجب دائماً التحقق من الأرقام والتواريخ والمعلومات الطبية أو القانونية المهمة.'
    },
    {
      qFr: 'Que faut-il NE JAMAIS coller dans une discussion IA publique ?',
      qAr: 'ما الذي يجب عدم لصقه أبداً في محادثة ذكاء اصطناعي عامة؟',
      optsFr: ['Une question sur l’histoire ou la physique', 'Des mots de passe, numéros bancaires ou pièces d’identité', 'Un exercice de maths'],
      optsAr: ['سؤال في التاريخ أو الفيزياء', 'كلمات المرور أو أرقام البطاقات البنكية أو وثائق الهوية', 'تمرين في الرياضيات'],
      ans: 1,
      expFr: 'Bravo ! Protéger ses données personnelles est la règle n°1 du numérique.',
      expAr: 'ممتاز! حماية بياناتك الشخصية والمالية هي القاعدة الذهبية الأولى.'
    },
    {
      qFr: 'Quelle est la meilleure façon d’obtenir une réponse utile d’une IA ?',
      qAr: 'ما أفضل طريقة للحصول على إجابة دقيقة ومفيدة من الذكاء الاصطناعي؟',
      optsFr: ['Écrire un seul mot vague', 'Préciser le rôle, l’objectif, le contexte et le format', 'Répéter le même mot dix fois'],
      optsAr: ['كتابة كلمة واحدة غامضة', 'تحديد الدور، الهدف، السياق، والشكل المطلوب', 'تكرار الكلمة نفسها عشر مرات'],
      ans: 1,
      expFr: 'Exact ! La formule Rôle + Objectif + Contexte + Format transforme la qualité des réponses.',
      expAr: 'بالضبط! صيغة (الدور + الهدف + السياق + الشكل) ترفع جودة الإجابة بشكل كبير.'
    }
  ];

  let quizIdx = 0;
  let quizScore = 0;
  let quizAnswered = false;

  function renderQuiz() {
    const box = document.getElementById('aiQuizBox');
    if (!box) return;
    box.replaceChildren();

    if (quizIdx >= QUIZ.length) {
      if (quizScore > state.quizBest) {
        state.quizBest = quizScore;
      }
      if (!state.done.includes('sec-quiz')) state.done.push('sec-quiz');
      saveState();
      renderProgress();

      const h3 = document.createElement('h3');
      h3.textContent = tr(
        `🎉 Résultat : ${quizScore} / ${QUIZ.length}`,
        `🎉 نتيجتك: ${quizScore} من ${QUIZ.length}`
      );
      const p = document.createElement('p');
      p.textContent = quizScore >= 7
        ? tr('Impressionnant ! Tu maîtrises autant les bases de l’IA que les coulisses des Data Centers.', 'ممتاز جداً! أنت تفهم الآن أساسيات الذكاء الاصطناعي وكواليس مراكز البيانات والطاقة والتبريد.')
        : tr('Bon début ! Revois les chapitres ci-dessus et retente pour viser 8/8.', 'بداية جيدة! راجع الفصول أعلاه وأعد المحاولة للوصول إلى 8/8.');
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.className = 'btn';
      retry.textContent = tr('Rejouer le quiz ↻', 'إعادة الاختبار ↻');
      retry.addEventListener('click', () => {
        quizIdx = 0;
        quizScore = 0;
        quizAnswered = false;
        renderQuiz();
      });
      box.append(h3, p, retry);
      return;
    }

    const item = QUIZ[quizIdx];
    const top = document.createElement('div');
    top.className = 'row';
    const counter = document.createElement('span');
    counter.className = 'badge ok';
    counter.textContent = tr(
      `Question ${quizIdx + 1} / ${QUIZ.length}`,
      `السؤال ${quizIdx + 1} من ${QUIZ.length}`
    );
    const sc = document.createElement('span');
    sc.className = 'stat';
    sc.textContent = tr(`Score : ${quizScore}`, `النقاط: ${quizScore}`);
    top.append(counter, sc);

    const qEl = document.createElement('div');
    qEl.className = 'ai-quiz-q';
    qEl.textContent = tr(item.qFr, item.qAr);

    const optsWrap = document.createElement('div');
    optsWrap.className = 'opts';
    const exp = document.createElement('div');
    exp.className = 'explain';
    exp.hidden = true;

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'btn teal';
    nextBtn.hidden = true;
    nextBtn.textContent = quizIdx === QUIZ.length - 1
      ? tr('Voir mon résultat →', 'عرض النتيجة ←')
      : tr('Question suivante →', 'السؤال التالي ←');
    nextBtn.addEventListener('click', () => {
      quizIdx++;
      quizAnswered = false;
      renderQuiz();
    });

    const opts = window.LANG === 'ar' ? item.optsAr : item.optsFr;
    opts.forEach((label, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.addEventListener('click', () => {
        if (quizAnswered) return;
        quizAnswered = true;
        const all = optsWrap.querySelectorAll('button');
        all.forEach((btn, j) => {
          btn.disabled = true;
          if (j === item.ans) btn.classList.add('right');
        });
        if (i === item.ans) {
          quizScore++;
        } else {
          b.classList.add('wrong');
        }
        exp.textContent = tr(item.expFr, item.expAr);
        exp.hidden = false;
        nextBtn.hidden = false;
      });
      optsWrap.append(b);
    });

    box.append(top, qEl, optsWrap, exp, nextBtn);
  }

  /* =========================================================
     INITIALISATION / التهيئة
     ========================================================= */
  function init() {
    document.querySelectorAll('.ai-mark-btn').forEach(btn => {
      btn.addEventListener('click', () => toggleChapter(btn.getAttribute('data-chapter')));
    });

    const tokTemp = document.getElementById('tokTemp');
    if (tokTemp) tokTemp.addEventListener('input', renderTokenLab);
    const tokBtn = document.getElementById('tokPredictBtn');
    if (tokBtn) tokBtn.addEventListener('click', predictNextWord);

    document.querySelectorAll('.dc-zone, .dc-zone-btn').forEach(el => {
      const select = () => {
        activeZone = el.getAttribute('data-zone') || 'gpu';
        renderDcExplorer();
      };
      el.addEventListener('click', select);
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(); }
      });
    });

    document.getElementById('btnOutageSim')?.addEventListener('click', simulateOutage);
    document.getElementById('btnPowerReset')?.addEventListener('click', restorePower);
    document.getElementById('rackCount')?.addEventListener('input', renderPueCalc);

    ['role', 'goal', 'context', 'format'].forEach(f => {
      document.getElementById('pf-' + f)?.addEventListener('change', renderPromptPreview);
    });
    document.getElementById('copyPromptBtn')?.addEventListener('click', async () => {
      const txt = document.getElementById('promptPreview')?.textContent || '';
      const msg = document.getElementById('copyPromptMsg');
      try {
        await navigator.clipboard.writeText(txt);
        if (msg) msg.textContent = tr('✓ Prompt copié !', '✓ تم نسخ الأمر!');
      } catch (_) {
        if (msg) msg.textContent = tr('Sélectionne le texte pour le copier.', 'حدّد النص أعلاه لنسخه.');
      }
      setTimeout(() => { if (msg) msg.textContent = ''; }, 2500);
    });

    document.getElementById('glossSearch')?.addEventListener('input', renderGlossary);
    document.querySelectorAll('#glossFilters button[data-cat]').forEach(b => {
      b.addEventListener('click', () => {
        glossCat = b.getAttribute('data-cat') || 'all';
        renderGlossary();
      });
    });

    /* =========================================================
       7. SIMULATEUR INTERACTIF VOITURE AUTONOME & V2X
       ========================================================= */
    const v2x = {
      ped: false,
      red: false,
      fog: false,
      radio: true,
      carX: 90,
      speed: 38,
      pedY: 56,
      tick: 0,
      started: false,
    };

    function getV2xState() {
      const stopLine = 485;
      const distPx = Math.max(0, stopLine - (v2x.carX + 54));
      const distM = Math.round(distPx / 8);
      const camOk = !v2x.fog;
      const lidarRange = v2x.fog ? 28 : 42;
      const seesPed = v2x.ped && distM <= lidarRange;
      const seesRed = v2x.red && (v2x.radio || (!v2x.fog && distM <= 36) || distM <= 18);
      let decision = 'go';
      if (seesPed || (seesRed && distM <= 26)) decision = 'stop';
      else if ((v2x.red && v2x.radio) || (v2x.ped && distM <= 48) || v2x.fog) decision = 'slow';
      return { stopLine, distM, camOk, seesPed, seesRed, decision };
    }

    function renderV2xUI() {
      const bPed = document.getElementById('v2xBtnPed');
      const bLight = document.getElementById('v2xBtnLight');
      const bFog = document.getElementById('v2xBtnFog');
      const bRadio = document.getElementById('v2xBtnRadio');
      if (!bPed || !bLight || !bFog || !bRadio) return;

      bPed.setAttribute('aria-pressed', String(v2x.ped));
      bPed.style.background = v2x.ped ? '#ef4444' : '';
      bPed.textContent = v2x.ped
        ? tr('🚶 Piéton : SUR LE PASSAGE', '🚶 عابر طريق: على الممر الآن')
        : tr('🚶 Ajouter un piéton', '🚶 إضافة عابر طريق');

      bLight.setAttribute('aria-pressed', String(v2x.red));
      bLight.style.background = v2x.red ? '#ef4444' : '#0b7a70';
      bLight.textContent = v2x.red
        ? tr('🚦 Feu : ROUGE', '🚦 الإشارة: حمراء')
        : tr('🚦 Feu : VERT', '🚦 الإشارة: خضراء');

      bFog.setAttribute('aria-pressed', String(v2x.fog));
      bFog.style.background = v2x.fog ? '#475569' : '';
      bFog.textContent = v2x.fog
        ? tr('🌫️ Météo : BROUILLARD', '🌫️ الطقس: ضباب كثيف')
        : tr('☀️ Météo : CLAIR', '☀️ الطقس: صافٍ');

      bRadio.setAttribute('aria-pressed', String(v2x.radio));
      bRadio.style.background = v2x.radio ? '#0b7a70' : '#64748b';
      bRadio.textContent = v2x.radio
        ? tr('📡 Signal V2X : ACTIF', '📡 اتصال V2X: مفعّل')
        : tr('📡 Signal V2X : COUPÉ', '📡 اتصال V2X: متوقف');

      const st = getV2xState();
      const tel = document.getElementById('v2xTelemetry');
      if (tel) {
        const decLabel = st.decision === 'stop'
          ? tr('🛑 FREINER (0 km/h)', '🛑 توقّف آمن (0 كم/س)')
          : st.decision === 'slow'
            ? tr('⚠️ RALENTIR (20 km/h)', '⚠️ تخفيف السرعة (20 كم/س)')
            : tr('✅ AVANCER (40 km/h)', '✅ سير طبيعي (40 كم/س)');
        const decCol = st.decision === 'stop' ? '#ef4444' : st.decision === 'slow' ? '#f59e0b' : '#10b981';
        const cards = [
          { k: tr('Vitesse', 'السرعة'), v: `<span dir="ltr">${Math.round(v2x.speed)} km/h</span>`, c: decCol },
          { k: 'LiDAR + Radar', v: v2x.ped ? `<span dir="ltr">${st.distM} m</span>` : tr('Voie libre', 'المسار حر'), c: '#38bdf8' },
          { k: tr('Caméra', 'الكاميرا'), v: st.camOk ? tr('100% nette', '100% واضحة') : tr('20% (brouillard)', '20% (ضباب)'), c: st.camOk ? '#10b981' : '#f59e0b' },
          { k: tr('Décision IA', 'قرار الذكاء الاصطناعي'), v: decLabel, c: decCol },
        ];
        tel.innerHTML = cards.map(c =>
          `<div style="background:#f8fafc;border:1px solid #e2e8f0;border-top:4px solid ${c.c};border-radius:12px;padding:.55rem .7rem">` +
          `<div style="font-size:.78rem;color:#64748b;font-weight:700">${c.k}</div>` +
          `<div style="font-size:.98rem;font-weight:800;color:#0f172a;margin-top:.15rem">${c.v}</div></div>`
        ).join('');
      }

      const codeBox = document.getElementById('v2xCodeBox');
      if (codeBox) {
        const line = (txt, active, col) =>
          `<div style="padding:2px 8px;border-radius:6px;${active ? `background:${col};color:#fff;font-weight:700` : 'opacity:.62'}">${txt}</div>`;
        codeBox.innerHTML = [
          `<div style="color:#94a3b8;font-size:.78rem;margin-bottom:4px">// ${tr('Logique exécutée 30 fois / seconde', 'المنطق المنفّذ 30 مرة في الثانية')}</div>`,
          line('if (lidar_pieton || (feu == "ROUGE" && dist &lt;= 26m)) {', st.decision === 'stop', '#dc2626'),
          line('&nbsp;&nbsp;moteur.freiner(); // 0 km/h', st.decision === 'stop', '#b91c1c'),
          line('} else if (v2x_alerte || meteo == "BROUILLARD") {', st.decision === 'slow', '#d97706'),
          line('&nbsp;&nbsp;moteur.ralentir(20); // prudence', st.decision === 'slow', '#b45309'),
          line('} else {', st.decision === 'go', '#059669'),
          line('&nbsp;&nbsp;moteur.avancer(40); // onde verte', st.decision === 'go', '#047857'),
          line('}', false, ''),
        ].join('');
      }
    }

    function drawV2xFrame() {
      const cvs = document.getElementById('v2xCanvas');
      if (!cvs) return;
      const ctx = cvs.getContext('2d');
      const W = cvs.width, H = cvs.height;
      const st = getV2xState();
      v2x.tick += 1;

      // Update kinematic speed & car position
      const targetSpd = st.decision === 'stop' ? 0 : (st.decision === 'slow' ? 18 : 40);
      v2x.speed += (targetSpd - v2x.speed) * 0.12;
      if (v2x.speed < 0.4 && targetSpd === 0) v2x.speed = 0;
      v2x.carX += v2x.speed * 0.065;
      if (v2x.carX > W + 70) v2x.carX = -70;
      if (v2x.ped) v2x.pedY = 66 + Math.sin(v2x.tick * 0.04) * 58 + 68;

      // Background & sidewalk
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 26, W, 34);
      ctx.fillRect(0, 210, W, 34);

      // Asphalt road
      ctx.fillStyle = '#334155';
      ctx.fillRect(0, 60, W, 150);
      ctx.strokeStyle = 'rgba(248,250,252,0.45)';
      ctx.lineWidth = 3;
      ctx.setLineDash([22, 18]);
      ctx.beginPath(); ctx.moveTo(0, 135); ctx.lineTo(W, 135); ctx.stroke();
      ctx.setLineDash([]);

      // Crosswalk & stop line
      ctx.fillStyle = 'rgba(248,250,252,0.85)';
      ctx.fillRect(st.stopLine, 138, 6, 68);
      for (let y = 68; y < 205; y += 22) ctx.fillRect(505, y, 42, 12);

      // Smart Traffic Pole (V2X)
      const poleX = 562, poleY = 44;
      ctx.fillStyle = '#020617';
      ctx.beginPath(); ctx.roundRect(poleX - 16, poleY - 26, 32, 62, 8); ctx.fill();
      ctx.fillStyle = v2x.red ? '#ef4444' : '#334155';
      if (v2x.red) { ctx.shadowBlur = 16; ctx.shadowColor = '#ef4444'; }
      ctx.beginPath(); ctx.arc(poleX, poleY - 10, 9, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = !v2x.red ? '#10b981' : '#334155';
      if (!v2x.red) { ctx.shadowBlur = 16; ctx.shadowColor = '#10b981'; }
      ctx.beginPath(); ctx.arc(poleX, poleY + 16, 9, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;

      // V2X wireless rings
      if (v2x.radio) {
        for (let k = 0; k < 3; k++) {
          const r = ((v2x.tick * 1.8 + k * 42) % 126) + 16;
          ctx.strokeStyle = v2x.red ? `rgba(251,113,133,${1 - r / 145})` : `rgba(56,189,248,${1 - r / 145})`;
          ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(poleX, poleY, r, 0, Math.PI * 2); ctx.stroke();
        }
      }

      // Pedestrian on crosswalk
      if (v2x.ped) {
        ctx.fillStyle = '#facc15';
        ctx.beginPath(); ctx.arc(526, v2x.pedY, 12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('🚶', 526, v2x.pedY + 1);
      }

      // Sweeping LiDAR + Radar cone from autonomous car
      const cx = v2x.carX, cy = 172;
      const coneLen = v2x.fog ? 165 : 230;
      const grad = ctx.createRadialGradient(cx + 42, cy, 8, cx + 42, cy, coneLen);
      grad.addColorStop(0, st.decision === 'stop' ? 'rgba(239,68,68,0.42)' : 'rgba(56,189,248,0.38)');
      grad.addColorStop(1, 'rgba(56,189,248,0.0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(cx + 42, cy);
      ctx.arc(cx + 42, cy, coneLen, -0.34, 0.34);
      ctx.closePath(); ctx.fill();

      // Autonomous electric car body
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.roundRect(cx - 48, cy - 22, 96, 44, 12); ctx.fill();
      ctx.fillStyle = '#1e293b';
      ctx.beginPath(); ctx.roundRect(cx - 22, cy - 16, 46, 32, 6); ctx.fill();
      // Roof LiDAR turret
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath(); ctx.arc(cx + 2, cy, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0ea5e9';
      ctx.beginPath(); ctx.arc(cx + 2, cy, 3.5, 0, Math.PI * 2); ctx.fill();
      // Brake lights
      if (st.decision === 'stop' || st.decision === 'slow') {
        ctx.fillStyle = '#ef4444'; ctx.shadowBlur = 12; ctx.shadowColor = '#ef4444';
        ctx.fillRect(cx - 50, cy - 16, 5, 10); ctx.fillRect(cx - 50, cy + 6, 5, 10);
        ctx.shadowBlur = 0;
      }

      // Fog overlay (shows reduced visual camera visibility while LiDAR/Radar cut through!)
      if (v2x.fog) {
        ctx.fillStyle = 'rgba(203, 213, 225, 0.34)';
        ctx.fillRect(0, 0, W, H);
      }

      if (v2x.tick % 10 === 0) renderV2xUI();
      requestAnimationFrame(drawV2xFrame);
    }

    function initV2xSim() {
      if (v2x.started || !document.getElementById('v2xCanvas')) return;
      v2x.started = true;
      document.getElementById('v2xBtnPed')?.addEventListener('click', () => { v2x.ped = !v2x.ped; renderV2xUI(); });
      document.getElementById('v2xBtnLight')?.addEventListener('click', () => { v2x.red = !v2x.red; renderV2xUI(); });
      document.getElementById('v2xBtnFog')?.addEventListener('click', () => { v2x.fog = !v2x.fog; renderV2xUI(); });
      document.getElementById('v2xBtnRadio')?.addEventListener('click', () => { v2x.radio = !v2x.radio; renderV2xUI(); });
      renderV2xUI();
      requestAnimationFrame(drawV2xFrame);
    }

    function renderAll() {
      renderProgress();
      renderTokenLab();
      renderDcExplorer();
      renderPowerSim();
      renderCoolingLab();
      populatePromptSelects();
      renderGlossary();
      renderQuiz();
      renderV2xUI();
    }

    initV2xSim();
    renderAll();
    document.addEventListener('langchange', renderAll);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
