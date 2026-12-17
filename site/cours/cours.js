// YayaCode — Leçons interactives 1AC (données séparées dans lessons.json)
(function () {
  'use strict';

  var FALLBACK_LESSONS = [
    {
      id: 'les-angles-1ac',
      interactiveTool: 'angles-protractor',
      videoUrl: 'https://youtu.be/DETwMeBPnkE',
      title: 'Les angles - 1ère Année Collège (1AC)',
      subject: 'Mathématiques',
      level: '1AC - Parcours International',
      script: [
        {
          time: '00:00',
          fr: "Bonjour ! Aujourd'hui nous allons découvrir les angles en 1ère Année Collège (1AC BIOF).",
          ar: 'مرحباً! اليوم سنتعرف على درس الزوايا للسنة الأولى إعدادي (مسار دولي).'
        },
        {
          time: '00:25',
          fr: "Un angle est formé par deux demi-droites qui partent du même point : ce point s'appelle le sommet (رأس الزاوية), et les deux demi-droites sont les côtés (ضلعا الزاوية).",
          ar: 'تتكوّن الزاوية من نصفي مستقيم لهما نفس الأصل: هذه النقطة تسمى رأس الزاوية (Sommet)، ونصفا المستقيم هما ضلعا الزاوية (Côtés).'
        },
        {
          time: '01:05',
          fr: 'Pour mesurer un angle en degrés (°), on utilise un rapporteur (منقلة). Selon sa mesure, on distingue 4 types principaux : aigu (entre 0° et 90°), droit (90°), obtus (entre 90° et 180°) et plat (180°).',
          ar: 'لقياس زاوية بالدرجات (°) نستعمل المنقلة (Rapporteur). وحسب قياسها نميّز 4 أنواع رئيسية: حادة (بين 0° و90°)، قائمة (90°)، منفرجة (بين 90° و180°)، ومستقيمة (180°).'
        },
        {
          time: '01:55',
          fr: "Dans le nom d'un angle comme MÎN, la lettre du milieu (I) indique toujours le sommet. Teste maintenant le rapporteur interactif ci-dessous puis réponds au quiz !",
          ar: 'في تسمية الزاوية مثل MÎN، الحرف الأوسط (I) يدل دائماً على رأس الزاوية. جرّب الآن المنقلة التفاعلية أسفله ثم أجب عن التمارين!'
        }
      ],
      summary: [
        {
          rule: 'Un angle est formé par deux demi-droites ayant la même origine, appelée le sommet.',
          example: "L'angle AÔB a pour sommet O et pour côtés [OA) et [OB)."
        },
        {
          rule: 'Angle aigu : sa mesure est comprise entre 0° et 90°.',
          example: 'Un angle de 45° est un angle aigu.'
        },
        {
          rule: 'Angle droit : sa mesure est exactement égale à 90°.',
          example: 'Les deux côtés sont perpendiculaires.'
        },
        {
          rule: 'Angle obtus : sa mesure est comprise entre 90° et 180°.',
          example: 'Un angle de 120° est un angle obtus.'
        },
        {
          rule: 'Angle plat : sa mesure est exactement égale à 180°.',
          example: 'Les deux côtés forment une droite.'
        }
      ],
      glossary: [
        { fr: 'Sommet', ar: 'رأس الزاوية' },
        { fr: 'Côté', ar: 'ضلع الزاوية' },
        { fr: 'Angle aigu', ar: 'زاوية حادة' },
        { fr: 'Angle droit', ar: 'زاوية قائمة' },
        { fr: 'Angle obtus', ar: 'زاوية منفرجة' },
        { fr: 'Angle plat', ar: 'زاوية مستقيمة' },
        { fr: 'Rapporteur', ar: 'منقلة' }
      ],
      quiz: [
        {
          question: "Quelle est la nature d'un angle qui mesure 65° ?",
          options: ['Angle aigu', 'Angle droit', 'Angle obtus', 'Angle plat'],
          answer: 'Angle aigu',
          feedback: "Correct ! 65° est compris entre 0° et 90°, donc c'est un angle aigu."
        },
        {
          question: 'Un angle droit mesure exactement :',
          options: ['45°', '90°', '180°', '360°'],
          answer: '90°',
          feedback: 'Exact ! Un angle droit mesure toujours 90°.'
        },
        {
          question: 'Un angle de 135° est un angle :',
          options: ['Aigu', 'Droit', 'Obtus', 'Plat'],
          answer: 'Obtus',
          feedback: "Bravo ! 135° est supérieur à 90° et inférieur à 180°, c'est donc un angle obtus."
        },
        {
          question: 'Quel instrument utilise-t-on pour mesurer un angle ?',
          options: ['La règle', 'Le compas', 'Le rapporteur', "L'équerre"],
          answer: 'Le rapporteur',
          feedback: 'Bien joué ! Le rapporteur (المنقلة) sert à mesurer les angles en degrés.'
        },
        {
          question: "Dans l'angle MÎN, quel est le sommet de l'angle ?",
          options: ['M', 'I', 'N', 'MN'],
          answer: 'I',
          feedback: "Très bien ! La lettre du milieu (I) représente toujours le sommet de l'angle."
        }
      ]
    }
  ];

  var DONE_KEY = 'yc-cours-done-v1';
  var $ = function (id) { return document.getElementById(id); };
  var LESSONS = [];
  var lessonData = null;
  var state = { answers: {}, qIndex: 0, angle: 55, scriptOpen: false };

  function loadDone() {
    try { return JSON.parse(localStorage.getItem(DONE_KEY) || '{}') || {}; }
    catch (e) { return {}; }
  }
  function markDone(id) {
    var d = loadDone();
    d[id] = true;
    try { localStorage.setItem(DONE_KEY, JSON.stringify(d)); } catch (e) {}
  }

  function el(tag, cls, txt) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (txt != null) node.textContent = txt;
    return node;
  }

  function parseVideoEmbed(url) {
    if (!url || typeof url !== 'string') return null;
    var u = url.trim();
    if (!u) return null;
    var yt = u.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    if (yt) return { type: 'youtube', src: 'https://www.youtube-nocookie.com/embed/' + yt[1] };
    if (/\.(mp4|webm|mov)($|\?)/i.test(u)) return { type: 'video', src: u };
    return null;
  }

  function renderPicker() {
    var box = $('crPicker');
    if (!box) return;
    box.replaceChildren();
    if (LESSONS.length <= 1) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    var done = loadDone();
    LESSONS.forEach(function (ls, i) {
      var id = ls.id || ('lesson-' + i);
      var btn = el('button', 'cr-pick' + (ls === lessonData ? ' on' : '') + (done[id] ? ' done' : ''));
      btn.type = 'button';
      btn.textContent = (done[id] ? '✓ ' : '') + ls.title;
      btn.addEventListener('click', function () {
        selectLesson(ls, true);
      });
      box.appendChild(btn);
    });
  }

  function updateProgress() {
    var total = (lessonData.quiz || []).length;
    var answered = Object.keys(state.answers).length;
    var correct = 0;
    Object.keys(state.answers).forEach(function (k) {
      if (state.answers[k].ok) correct++;
    });
    var pct = total ? Math.round((answered / total) * 100) : 0;

    $('crPct').textContent = pct + '%';
    $('crBar').style.width = pct + '%';
    $('crScorePill').textContent = answered ? (correct + ' / ' + total + ' ✓') : '';
    var st = $('crProgStatus');
    if (answered === 0) {
      st.textContent = window.LANG === 'ar'
        ? 'أجب عن التمارين في الأسفل لمتابعة تقدّمك في الدرس'
        : 'Réponds aux exercices ci-dessous pour suivre ta progression';
    } else if (answered < total) {
      st.textContent = window.LANG === 'ar'
        ? ('تمت الإجابة عن ' + answered + ' من ' + total + ' أسئلة')
        : (answered + ' question(s) sur ' + total + ' complétée(s)');
    } else {
      st.textContent = window.LANG === 'ar'
        ? ('أنهيت كل التمارين! نتيجتك: ' + correct + ' / ' + total)
        : ('Quiz terminé ! Score final : ' + correct + ' / ' + total);
      markDone(lessonData.id || lessonData.title);
      renderPicker();
    }
  }

  function renderHeader() {
    $('crSubject').textContent = '📐 ' + (lessonData.subject || '');
    $('crLevel').textContent = '🎓 ' + (lessonData.level || '');
    $('crTitle').textContent = lessonData.title || '';
    updateProgress();
  }

  function renderVideo() {
    var wrap = $('crVideoBox');
    wrap.replaceChildren();
    wrap.classList.remove('has-media');
    var media = parseVideoEmbed(lessonData.videoUrl);
    if (media && media.type === 'youtube') {
      wrap.hidden = false;
      wrap.classList.add('has-media');
      var iframe = document.createElement('iframe');
      iframe.src = media.src;
      iframe.title = lessonData.title;
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      wrap.appendChild(iframe);
    } else if (media && media.type === 'video') {
      wrap.hidden = false;
      wrap.classList.add('has-media');
      var v = document.createElement('video');
      v.controls = true;
      v.playsInline = true;
      v.preload = 'metadata';
      v.src = media.src;
      v.addEventListener('error', function () {
        wrap.hidden = true;
      });
      wrap.appendChild(v);
    } else {
      wrap.hidden = true;
    }

    var list = $('crScriptList');
    list.replaceChildren();
    var lines = lessonData.script && lessonData.script.length
      ? lessonData.script
      : (lessonData.summary || []).map(function (s, i) {
          return { time: '0' + i + ':00', fr: s.rule + (s.example ? ' Exemple : ' + s.example : ''), ar: '' };
        });
    lines.forEach(function (item) {
      var li = el('li', 'cr-script-item');
      var top = el('div', 'cr-script-top');
      if (item.time) top.appendChild(el('span', 'cr-time', item.time));
      top.appendChild(el('span', null, item.fr || ''));
      li.appendChild(top);
      if (item.ar) {
        var ar = el('div', 'cr-script-ar cr-ar', item.ar);
        li.appendChild(ar);
      }
      list.appendChild(li);
    });

    state.scriptOpen = false;
    $('crScriptPanel').hidden = true;
    syncScriptBtn();
  }

  function syncScriptBtn() {
    var btn = $('crToggleScript');
    if (!btn) return;
    btn.setAttribute('aria-expanded', state.scriptOpen ? 'true' : 'false');
    if (state.scriptOpen) {
      btn.textContent = window.LANG === 'ar' ? 'إخفاء سيناريو الشرح ▲' : 'Masquer le scénario ▲';
    } else {
      btn.textContent = window.LANG === 'ar' ? 'إظهار سيناريو الشرح ▼' : 'Afficher le scénario ▼';
    }
  }

  function renderSummaryAndGlossary() {
    var rules = $('crRules');
    rules.replaceChildren();
    (lessonData.summary || []).forEach(function (item, idx) {
      var card = el('article', 'cr-rule');
      card.appendChild(el('span', 'cr-rule-idx', 'Règle ' + (idx + 1)));
      card.appendChild(el('p', 'cr-rule-txt', item.rule || ''));
      if (item.example) {
        var ex = el('p', 'cr-rule-ex');
        var b = el('strong', null, 'Exemple : ');
        ex.appendChild(b);
        ex.appendChild(document.createTextNode(item.example));
        card.appendChild(ex);
      }
      rules.appendChild(card);
    });

    var chips = $('crGlossaryChips');
    chips.replaceChildren();
    var items = lessonData.glossary || [];
    function showTerm(idx) {
      var g = items[idx];
      if (!g) return;
      $('crGlossFr').textContent = g.fr;
      $('crGlossAr').textContent = g.ar;
      var all = chips.querySelectorAll('.cr-chip');
      for (var i = 0; i < all.length; i++) {
        all[i].classList.toggle('on', i === idx);
        all[i].setAttribute('aria-pressed', i === idx ? 'true' : 'false');
      }
    }
    items.forEach(function (g, idx) {
      var chip = el('button', 'cr-chip', g.fr);
      chip.type = 'button';
      chip.addEventListener('click', function () { showTerm(idx); });
      chip.addEventListener('mouseenter', function () { showTerm(idx); });
      chip.addEventListener('focus', function () { showTerm(idx); });
      chips.appendChild(chip);
    });
    if (items.length) showTerm(0);

    var pGloss = $('crPrintGlossary');
    if (pGloss) {
      pGloss.replaceChildren();
      items.forEach(function (g) {
        var row = el('div', 'cr-print-gloss-row');
        row.appendChild(el('span', 'cr-print-gloss-fr', g.fr || ''));
        row.appendChild(el('span', 'cr-print-gloss-ar', g.ar || ''));
        pGloss.appendChild(row);
      });
    }
  }

  /* ---------- Rapporteur interactif SVG (souris + tactile) ---------- */
  function classifyAngle(deg) {
    if (deg === 0) return { cls: 'nul', fr: 'Angle nul (0°)', ar: 'زاوية منعدمة (0°)' };
    if (deg < 90) return { cls: 'aigu', fr: 'Angle aigu (0° < α < 90°)', ar: 'زاوية حادة' };
    if (deg === 90) return { cls: 'droit', fr: 'Angle droit (90°)', ar: 'زاوية قائمة' };
    if (deg < 180) return { cls: 'obtus', fr: 'Angle obtus (90° < α < 180°)', ar: 'زاوية منفرجة' };
    return { cls: 'plat', fr: 'Angle plat (180°)', ar: 'زاوية مستقيمة' };
  }

  function initProtractorTicks() {
    var ticks = $('crTicks');
    if (!ticks || ticks.childNodes.length) return;
    var ns = 'http://www.w3.org/2000/svg';
    var cx = 180, cy = 185, rOuter = 132;
    for (var d = 0; d <= 180; d += 10) {
      var rad = (d * Math.PI) / 180;
      var major = d % 30 === 0;
      var rIn = major ? rOuter - 12 : rOuter - 6;
      var line = document.createElementNS(ns, 'line');
      line.setAttribute('x1', (cx + rIn * Math.cos(rad)).toFixed(1));
      line.setAttribute('y1', (cy - rIn * Math.sin(rad)).toFixed(1));
      line.setAttribute('x2', (cx + rOuter * Math.cos(rad)).toFixed(1));
      line.setAttribute('y2', (cy - rOuter * Math.sin(rad)).toFixed(1));
      line.setAttribute('stroke', major ? '#6c4bf4' : '#b7aef2');
      line.setAttribute('stroke-width', major ? '2' : '1.2');
      ticks.appendChild(line);
      if (major) {
        var rt = rOuter + 14;
        var tx = document.createElementNS(ns, 'text');
        tx.setAttribute('x', (cx + rt * Math.cos(rad)).toFixed(1));
        tx.setAttribute('y', (cy - rt * Math.sin(rad) + 4).toFixed(1));
        tx.setAttribute('text-anchor', 'middle');
        tx.setAttribute('font-size', '11');
        tx.setAttribute('font-weight', '700');
        tx.setAttribute('fill', '#5d5880');
        tx.textContent = d + '°';
        ticks.appendChild(tx);
      }
    }
  }

  function updateAngle(deg) {
    deg = Math.max(0, Math.min(180, Math.round(deg)));
    state.angle = deg;
    var cx = 180, cy = 185, rRay = 126, rArc = 46;
    var rad = (deg * Math.PI) / 180;
    var x2 = cx + rRay * Math.cos(rad);
    var y2 = cy - rRay * Math.sin(rad);

    $('crRayB').setAttribute('x2', x2.toFixed(1));
    $('crRayB').setAttribute('y2', y2.toFixed(1));
    $('crHandle').setAttribute('cx', x2.toFixed(1));
    $('crHandle').setAttribute('cy', y2.toFixed(1));
    $('crHandleHalo').setAttribute('cx', x2.toFixed(1));
    $('crHandleHalo').setAttribute('cy', y2.toFixed(1));
    $('crLabelB').setAttribute('x', (cx + (rRay + 16) * Math.cos(rad)).toFixed(1));
    $('crLabelB').setAttribute('y', (cy - (rRay + 16) * Math.sin(rad) + 4).toFixed(1));

    var arc = $('crArc');
    var sq = $('crRightSq');
    if (deg === 90) {
      arc.setAttribute('d', '');
      sq.setAttribute('visibility', 'visible');
    } else if (deg === 0) {
      arc.setAttribute('d', '');
      sq.setAttribute('visibility', 'hidden');
    } else {
      sq.setAttribute('visibility', 'hidden');
      var ax1 = cx + rArc;
      var ay1 = cy;
      var ax2 = cx + rArc * Math.cos(rad);
      var ay2 = cy - rArc * Math.sin(rad);
      arc.setAttribute('d', 'M ' + cx + ' ' + cy + ' L ' + ax1 + ' ' + ay1 + ' A ' + rArc + ' ' + rArc + ' 0 0 0 ' + ax2.toFixed(1) + ' ' + ay2.toFixed(1) + ' Z');
    }

    var info = classifyAngle(deg);
    $('crDegVal').textContent = deg + '°';
    var badge = $('crKindFr');
    badge.textContent = info.fr;
    badge.className = 'cr-kind ' + info.cls;
    $('crKindAr').textContent = info.ar;
    $('crSlider').value = String(deg);
    $('crSliderNum').textContent = deg + '°';
  }

  function setupProtractor() {
    var sec = $('crSimSection');
    if (!sec) return;
    if (lessonData.interactiveTool !== 'angles-protractor') {
      sec.hidden = true;
      return;
    }
    sec.hidden = false;
    initProtractorTicks();
    updateAngle(state.angle);
  }

  function bindProtractorEvents() {
    var svg = $('crAngleSvg');
    if (!svg) return;
    var dragging = false;
    function setFromClient(clientX, clientY) {
      var rect = svg.getBoundingClientRect();
      var x = ((clientX - rect.left) / rect.width) * 360;
      var y = ((clientY - rect.top) / rect.height) * 220;
      var dx = x - 180;
      var dy = 185 - y;
      var deg = (Math.atan2(dy, dx) * 180) / Math.PI;
      if (deg < 0) deg = dx < 0 ? 180 : 0;
      // Aimant doux autour de 90° et 180° pour les collégiens
      if (Math.abs(deg - 90) <= 2) deg = 90;
      if (Math.abs(deg - 180) <= 2) deg = 180;
      if (Math.abs(deg) <= 2) deg = 0;
      updateAngle(deg);
    }
    svg.addEventListener('pointerdown', function (e) {
      dragging = true;
      if (svg.setPointerCapture) svg.setPointerCapture(e.pointerId);
      setFromClient(e.clientX, e.clientY);
    });
    svg.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      setFromClient(e.clientX, e.clientY);
    });
    svg.addEventListener('pointerup', function () { dragging = false; });
    svg.addEventListener('pointercancel', function () { dragging = false; });

    $('crSlider').addEventListener('input', function () {
      updateAngle(Number(this.value));
    });
    var presets = document.querySelectorAll('[data-preset-deg]');
    for (var i = 0; i < presets.length; i++) {
      presets[i].addEventListener('click', function () {
        updateAngle(Number(this.getAttribute('data-preset-deg')));
      });
    }
  }

  /* ---------- Quiz interactif ---------- */
  function renderQuiz() {
    var quiz = lessonData.quiz || [];
    var dots = $('crDots');
    dots.replaceChildren();
    quiz.forEach(function (_, idx) {
      var ans = state.answers[idx];
      var cls = 'cr-dot' + (idx === state.qIndex ? ' on' : '') + (ans ? (ans.ok ? ' ok' : ' no') : '');
      var b = el('button', cls, String(idx + 1));
      b.type = 'button';
      b.addEventListener('click', function () {
        state.qIndex = idx;
        renderQuiz();
      });
      dots.appendChild(b);
    });

    var q = quiz[state.qIndex];
    if (!q) return;
    $('crQKicker').textContent = 'Question ' + (state.qIndex + 1) + ' / ' + quiz.length;
    $('crQText').textContent = q.question;

    var optsWrap = $('crOpts');
    optsWrap.replaceChildren();
    var existing = state.answers[state.qIndex];
    var letters = ['A', 'B', 'C', 'D', 'E', 'F'];

    (q.options || []).forEach(function (opt, i) {
      var btn = el('button', 'cr-opt');
      btn.type = 'button';
      btn.appendChild(el('span', 'cr-opt-let', letters[i] || String(i + 1)));
      btn.appendChild(el('span', null, opt));

      if (existing) {
        btn.disabled = true;
        if (opt === q.answer) btn.classList.add('right');
        else if (opt === existing.choice) btn.classList.add('wrong');
      } else {
        btn.addEventListener('click', function () {
          var isOk = opt === q.answer;
          state.answers[state.qIndex] = { choice: opt, ok: isOk };
          renderQuiz();
          updateProgress();
        });
      }
      optsWrap.appendChild(btn);
    });

    var fb = $('crFb');
    if (existing) {
      fb.className = 'cr-fb show ' + (existing.ok ? 'ok' : 'no');
      fb.textContent = (existing.ok ? '✅ ' : '❌ Réponse attendue : ' + q.answer + ' — ') + (q.feedback || '');
    } else {
      fb.className = 'cr-fb';
      fb.textContent = '';
    }

    $('crPrevQ').disabled = state.qIndex === 0;
    $('crNextQ').disabled = state.qIndex >= quiz.length - 1;

    var allDone = quiz.length > 0 && Object.keys(state.answers).length === quiz.length;
    var res = $('crResult');
    if (allDone) {
      var score = 0;
      Object.keys(state.answers).forEach(function (k) { if (state.answers[k].ok) score++; });
      var ratio = score / quiz.length;
      $('crResScore').textContent = score + ' / ' + quiz.length;
      if (ratio === 1) {
        $('crResMsg').textContent = '🎉 Score parfait ! Tu maîtrises parfaitement cette leçon !';
        $('crResMsgAr').textContent = 'ممتاز! نتيجة كاملة — أنت تتقن هذا الدرس بامتياز!';
      } else if (ratio >= 0.7) {
        $('crResMsg').textContent = '👏 Très bon travail ! Relis les points manqués et tu auras 100%.';
        $('crResMsgAr').textContent = 'عمل رائع! راجع النقاط التي أخطأت فيها وستحصل على العلامة الكاملة.';
      } else {
        $('crResMsg').textContent = '💪 Bon début ! Relis le résumé des règles et essaie encore.';
        $('crResMsgAr').textContent = 'بداية جيدة! راجع ملخص القواعد وحاول من جديد.';
      }
      res.hidden = false;
    } else {
      res.hidden = true;
    }
  }

  function resetQuiz() {
    state.answers = {};
    state.qIndex = 0;
    renderQuiz();
    updateProgress();
  }

  function selectLesson(ls, pushHash) {
    lessonData = ls;
    state.answers = {};
    state.qIndex = 0;
    state.angle = 55;
    if (pushHash && ls.id) {
      try { history.replaceState(null, '', '#' + ls.id); } catch (e) {}
    }
    renderPicker();
    renderHeader();
    renderVideo();
    renderSummaryAndGlossary();
    setupProtractor();
    renderQuiz();
  }

  function boot(list) {
    LESSONS = Array.isArray(list) && list.length ? list : FALLBACK_LESSONS;
    var hashId = (location.hash || '').replace(/^#/, '');
    var start = LESSONS.find(function (l) { return l.id === hashId; }) || LESSONS[0];
    selectLesson(start, false);
  }

  document.addEventListener('DOMContentLoaded', function () {
    $('crToggleScript').addEventListener('click', function () {
      state.scriptOpen = !state.scriptOpen;
      $('crScriptPanel').hidden = !state.scriptOpen;
      syncScriptBtn();
    });
    var printBtn = $('crPrintPdf');
    if (printBtn) printBtn.addEventListener('click', function () { window.print(); });
    $('crPrevQ').addEventListener('click', function () {
      if (state.qIndex > 0) { state.qIndex--; renderQuiz(); }
    });
    $('crNextQ').addEventListener('click', function () {
      if (lessonData && state.qIndex < lessonData.quiz.length - 1) { state.qIndex++; renderQuiz(); }
    });
    $('crRestart').addEventListener('click', resetQuiz);
    document.addEventListener('langchange', function () {
      syncScriptBtn();
      if (lessonData) updateProgress();
    });

    bindProtractorEvents();

    fetch('lessons.json')
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(boot)
      .catch(function () { boot(FALLBACK_LESSONS); });
  });
})();
