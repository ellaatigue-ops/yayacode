// Labo Électronique & Arduino / مختبر الإلكترونيات
// Ce fichier dessine la page à partir de js/arduino-lab-data.js (c'est LÀ qu'on modifie les projets).
// يرسم هذا الملف الصفحة من js/arduino-lab-data.js (هناك نعدّل المشاريع).
(function () {
  'use strict';
  var D = window.ARDUINO_LAB;
  var d = document;
  if (!D || !D.kit1) { var m = d.getElementById("labCards"); if (m) m.textContent = 'Données introuvables / البيانات غير موجودة'; return; }

  function tr(o) {
    if (o == null) return '';
    if (typeof o === 'string') return o;
    return window.LANG === 'ar' ? (o.ar || o.fr || '') : (o.fr || o.ar || '');
  }
  function T(fr, ar) { return window.LANG === 'ar' ? ar : fr; }
  function el(tag, attrs) {
    var e = d.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === 'class') e.className = attrs[k];
      else if (k === 'text') e.textContent = attrs[k];
      else e.setAttribute(k, attrs[k]);
    }
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null || c === false) continue;
      e.appendChild(typeof c === 'string' ? d.createTextNode(c) : c);
    }
    return e;
  }
  function $(id) { return d.getElementById(id); }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); }

  var STATUS = {
    done:        { fr: 'Terminé',   ar: 'منجز',        icon: '✅', cls: 'done' },
    in_progress: { fr: 'En cours',  ar: 'قيد التجربة', icon: '🔧', cls: 'prog' },
    planned:     { fr: 'À venir',   ar: 'قريبًا',      icon: '⏳', cls: 'plan' }
  };
  function st(p) { return STATUS[p.status] ? p.status : 'planned'; }

  var projects = (D.kit1.projects || []).slice().sort(function (a, b) { return a.n - b.n; });
  var filter = 'all';
  var openN = null;

  function partName(key) { var p = (D.parts || {})[key]; return p ? tr(p) : key; }
  function stars(n) {
    n = Math.max(1, Math.min(3, n | 0));
    var s = el('span', { class: 'stars', role: 'img', 'aria-label': T('Difficulté ' + n + ' sur 3', 'الصعوبة ' + n + ' من 3') });
    s.textContent = '★'.repeat(n) + '☆'.repeat(3 - n);
    return s;
  }
  function badge(p) {
    var s = STATUS[st(p)];
    return el('span', { class: 'lab-status ' + s.cls, text: s.icon + ' ' + tr(s) });
  }
  function speakBtn(word) {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return null;
    var b = el('button', { type: 'button', class: 'say', 'aria-label': T('Écouter : ', 'استمع: ') + word, title: T('Écouter', 'استمع'), text: '🔊' });
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      try { window.speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(word); u.lang = 'en-US'; u.rate = 0.85; window.speechSynthesis.speak(u); } catch (_) {}
    });
    return b;
  }
  function wordPills(words) {
    var box = el('div', { class: 'words' });
    (words || []).forEach(function (w) {
      var pill = el('span', { class: 'word' },
        el('span', { class: 'w-tag', text: T('English Tech Word', 'مصطلح إنجليزي') }),
        el('b', { class: 'w-en', lang: 'en', dir: 'ltr', text: w.en }),
        el('span', { class: 'w-tr', text: ' = ' + tr(w) })
      );
      var sp = speakBtn(w.en); if (sp) pill.appendChild(sp);
      box.appendChild(pill);
    });
    return box;
  }
  function partTags(keys) {
    var u = el('ul', { class: 'parts' });
    (keys || []).forEach(function (k) { u.appendChild(el('li', { text: partName(k) })); });
    return u;
  }

  /* ---------- progression et badges ---------- */
  function doneCount() { return projects.filter(function (p) { return st(p) === 'done'; }).length; }
  function renderProgress() {
    var done = doneCount(), total = projects.length, pct = total ? Math.round(done * 100 / total) : 0;
    $('labProgText').textContent = done + ' / ' + total + ' ' + T('projets terminés', 'مشاريع منجزة');
    var bar = $('labBar'); bar.setAttribute('aria-valuenow', String(done)); bar.setAttribute('aria-valuemax', String(total));
    bar.setAttribute('aria-valuetext', done + ' / ' + total);
    bar.firstElementChild.style.width = pct + '%';
  }
  function renderBadges() {
    var box = $('labBadges'); clear(box);
    (D.badges || []).forEach(function (b) {
      var have = projects.filter(function (p) { return st(p) === 'done' && (b.projects || []).indexOf(p.n) >= 0; }).length;
      var ok = have >= (b.min || 1);
      var need = Math.min(b.min || 1, (b.projects || []).length);
      box.appendChild(el('li', { class: 'lab-badge ' + (ok ? 'on' : 'off') },
        el('span', { class: 'bi', 'aria-hidden': 'true', text: ok ? b.icon : '🔒' }),
        el('span', { class: 'bt' },
          el('b', { text: tr(b.name) }),
          el('small', { text: ok ? T('Débloqué !', 'تم فتحها!') : tr(b.desc) + ' (' + Math.min(have, need) + '/' + need + ')' })
        )
      ));
    });
  }

  /* ---------- cartes de la piste 1 ---------- */
  function renderFilters() {
    var box = $('labFilters'); clear(box);
    var defs = [['all', 'Tous', 'الكل'], ['in_progress', 'En cours', 'قيد التجربة'], ['done', 'Terminés', 'المنجزة'], ['planned', 'À venir', 'قريبًا']];
    defs.forEach(function (f) {
      var n = f[0] === 'all' ? projects.length : projects.filter(function (p) { return st(p) === f[0]; }).length;
      var b = el('button', { type: 'button', class: 'pill', 'aria-pressed': filter === f[0] ? 'true' : 'false', text: T(f[1], f[2]) + ' (' + n + ')' });
      b.addEventListener('click', function () { filter = f[0]; renderFilters(); renderCards(); });
      box.appendChild(b);
    });
  }
  function renderCards() {
    var box = $('labCards'); clear(box);
    var list = projects.filter(function (p) { return filter === 'all' || st(p) === filter; });
    if (!list.length) box.appendChild(el('p', { class: 'lab-empty', text: T('Aucun projet dans cette catégorie pour le moment.', 'لا توجد مشاريع في هذه الفئة حاليًا.') }));
    list.forEach(function (p) {
      var card = el('article', { class: 'lab-card ' + STATUS[st(p)].cls, id: 'projet-' + p.n },
        el('div', { class: 'lc-top' },
          el('span', { class: 'lc-num', 'aria-hidden': 'true', text: (p.n < 10 ? '0' : '') + p.n }),
          badge(p)
        ),
        el('h3', { text: tr(p.title) }),
        el('p', { class: 'lc-orig', lang: 'en', dir: 'ltr', text: p.original || '' }),
        el('p', { class: 'lc-desc', text: tr(p.desc) }),
        el('div', { class: 'lc-meta' }, el('span', { class: 'lc-diff' }, el('small', { text: T('Difficulté', 'الصعوبة') + ' ' }), stars(p.difficulty)), p.code ? el('span', { class: 'lc-has', text: '</> ' + T('code', 'كود') }) : null),
        partTags(p.parts),
        wordPills(p.words)
      );
      var more = el('button', { type: 'button', class: 'btn ghost lc-more', text: T('Voir le détail →', 'عرض التفاصيل ←') });
      more.setAttribute('aria-haspopup', 'dialog');
      more.addEventListener('click', function () { openModal(p.n, more); });
      card.appendChild(more);
      box.appendChild(card);
    });
  }

  /* ---------- piste 2 ---------- */
  function renderKit2() {
    var box = $('labKit2'); clear(box);
    (D.kit2 && D.kit2.modules || []).forEach(function (m) {
      box.appendChild(el('article', { class: 'lab-card next' },
        el('div', { class: 'lc-top' }, el('span', { class: 'lc-ico', 'aria-hidden': 'true', text: m.icon || '🔌' }), el('span', { class: 'lab-status plan', text: '🔜 ' + T('Prochaine étape', 'المرحلة التالية') })),
        el('h3', { text: tr(m.title) }),
        el('p', { class: 'lc-desc', text: tr(m.desc) }),
        partTags(m.parts),
        wordPills(m.words)
      ));
    });
    var n = $('labKit2Name'); if (n) n.textContent = tr(D.kit2 && D.kit2.name);
    var n1 = $('labKit1Name'); if (n1) n1.textContent = tr(D.kit1.name);
  }

  /* ---------- fenêtre de détail ---------- */
  var dlg = $('labDialog'), lastFocus = null;
  function safePath(p) { p = String(p || ''); return p && !/^[a-z][a-z0-9+.-]*:/i.test(p) && p.indexOf('..') < 0 && p.charAt(0) !== '/' ? p : ''; }
  function wokwiOk(u) { return /^https:\/\/wokwi\.com\/projects\/\d+/.test(String(u || '')); }

  function copyText(text, done) {
    function fallback() {
      var ta = el('textarea', { 'aria-hidden': 'true', readonly: '' });
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; ta.style.top = '0';
      d.body.appendChild(ta); ta.select();
      var ok = false; try { ok = d.execCommand('copy'); } catch (_) {}
      d.body.removeChild(ta); done(ok);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    else fallback();
  }

  function fillModal(p) {
    var body = $('labDlgBody'); clear(body);
    var s = STATUS[st(p)];
    $('labDlgTitle').textContent = (p.n < 10 ? '0' : '') + p.n + ' · ' + tr(p.title);
    body.appendChild(el('div', { class: 'dlg-line' }, badge(p), el('span', { class: 'lc-orig', lang: 'en', dir: 'ltr', text: p.original || '' }), el('span', { class: 'lc-diff' }, el('small', { text: T('Difficulté', 'الصعوبة') + ' ' }), stars(p.difficulty))));
    body.appendChild(el('p', { text: tr(p.desc) }));
    body.appendChild(el('h4', { text: T('Composants', 'المكوّنات') }));
    body.appendChild(partTags(p.parts));
    body.appendChild(el('h4', { text: T('Mots d’anglais technique', 'مصطلحات إنجليزية تقنية') }));
    body.appendChild(wordPills(p.words));

    // photo / vidéo
    var ph = safePath(p.photo), vd = safePath(p.video);
    body.appendChild(el('h4', { text: T('Photo / vidéo de ma réalisation', 'صورة / فيديو لتجربتي') }));
    if (ph) {
      var img = el('img', { class: 'dlg-photo', src: ph, alt: T('Photo de mon montage : ', 'صورة تجربتي: ') + tr(p.title), loading: 'lazy' });
      var fb = el('p', { class: 'dlg-none', text: T('Photo introuvable : vérifie le chemin dans le fichier de données.', 'الصورة غير موجودة: تحقّق من المسار في ملف البيانات.') });
      fb.hidden = true;
      img.addEventListener('error', function () { img.hidden = true; fb.hidden = false; });
      body.appendChild(img); body.appendChild(fb);
    }
    if (vd) {
      var v = el('video', { class: 'dlg-photo', controls: '', preload: 'metadata', playsinline: '', src: vd });
      body.appendChild(v);
    }
    if (!ph && !vd) body.appendChild(el('p', { class: 'dlg-none', text: T('📷 Pas encore de photo : je l’ajouterai après l’expérience.', '📷 لا توجد صورة بعد: سأضيفها بعد التجربة.') }));

    // Wokwi
    body.appendChild(el('h4', { text: T('Simulateur Wokwi', 'محاكي Wokwi') }));
    var wbox = el('div', { class: 'dlg-wokwi' });
    if (wokwiOk(p.wokwi)) {
      var open = el('a', { class: 'btn teal', href: p.wokwi, target: '_blank', rel: 'noopener noreferrer', text: T('Ouvrir dans Wokwi ↗', 'افتح في Wokwi ↗') });
      var emb = el('button', { type: 'button', class: 'btn ghost', text: T('▶ Essayer ici', '▶ جرّب هنا') });
      var holder = el('div', { class: 'wokwi-frame' });
      emb.addEventListener('click', function () {
        if (holder.firstChild) { clear(holder); emb.textContent = T('▶ Essayer ici', '▶ جرّب هنا'); return; }
        var f = el('iframe', { src: p.wokwi, title: 'Wokwi — ' + tr(p.title), loading: 'lazy', referrerpolicy: 'no-referrer', sandbox: 'allow-scripts allow-same-origin allow-popups' });
        holder.appendChild(f); emb.textContent = T('✖ Fermer le simulateur', '✖ إغلاق المحاكي');
      });
      wbox.appendChild(el('div', { class: 'row' }, open, emb)); wbox.appendChild(holder);
    } else {
      wbox.appendChild(el('p', { class: 'dlg-none', text: T('Pas encore de simulation pour ce projet.', 'لا توجد محاكاة لهذا المشروع بعد.') }));
      wbox.appendChild(el('a', { class: 'btn ghost', href: 'https://wokwi.com/', target: '_blank', rel: 'noopener noreferrer', text: T('Découvrir Wokwi (simulateur gratuit) ↗', 'تعرّف على Wokwi (محاكي مجاني) ↗') }));
    }
    body.appendChild(wbox);

    // code
    body.appendChild(el('h4', { text: T('Code Arduino (C++)', 'كود Arduino (C++)') }));
    if (p.code && String(p.code).trim()) {
      var pre = el('pre', { class: 'dlg-code', tabindex: '0', 'aria-label': T('Code Arduino', 'كود Arduino') }, el('code', { text: String(p.code).replace(/\s+$/, '') + '\n' }));
      var msg = el('span', { class: 'copy-msg', role: 'status', 'aria-live': 'polite' });
      var cb = el('button', { type: 'button', class: 'btn yellow copy-btn', text: '📋 ' + T('Copier le code', 'نسخ الكود') });
      var timer = null;
      cb.addEventListener('click', function () {
        copyText(String(p.code), function (ok) {
          msg.textContent = ok ? T('✅ Code copié !', '✅ تم نسخ الكود!') : T('⚠️ Copie impossible : sélectionne le code à la main.', '⚠️ تعذّر النسخ: حدّد الكود يدويًا.');
          clearTimeout(timer); timer = setTimeout(function () { msg.textContent = ''; }, 2500);
        });
      });
      body.appendChild(el('div', { class: 'row copy-row' }, cb, msg));
      body.appendChild(pre);
    } else {
      body.appendChild(el('p', { class: 'dlg-none', text: T('💻 Le code de ce projet sera ajouté quand je l’aurai testé.', '💻 سأضيف كود هذا المشروع بعد أن أجرّبه.') }));
    }
  }
  function openModal(n, opener) {
    var p = projects.filter(function (x) { return x.n === n; })[0]; if (!p) return;
    openN = n; lastFocus = opener || d.activeElement;
    fillModal(p);
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
    d.documentElement.classList.add('lab-lock');
    $('labDlgClose').focus();
  }
  function closeModal() {
    if (typeof dlg.close === 'function') { if (dlg.open) dlg.close(); } else dlg.removeAttribute('open');
  }
  dlg.addEventListener('close', function () {
    openN = null; d.documentElement.classList.remove('lab-lock');
    var f = $('labDlgBody').querySelector('iframe'); if (f) f.parentNode.removeChild(f);
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (_) {} }
  });
  $('labDlgClose').addEventListener('click', closeModal);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeModal(); });

  /* ---------- tout dessiner ---------- */
  function renderAll() {
    renderKit2(); renderProgress(); renderBadges(); renderFilters(); renderCards();
    if (openN != null) { var p = projects.filter(function (x) { return x.n === openN; })[0]; if (p) fillModal(p); }
    $('labDlgClose').setAttribute('aria-label', T('Fermer', 'إغلاق'));
  }
  renderAll();
  d.addEventListener('langchange', renderAll);
})();
