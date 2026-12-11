// Affiche sur « Mes projets » tous les jeux créés dans l'atelier (localStorage: yc-game-projects-v1).
(function () {
  'use strict';
  const KEY = 'yc-game-projects-v1';
  const tr = (fr, ar) => (window.LANG === 'ar' ? ar : fr);
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function read() {
    try {
      const data = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(data) ? data : [];
    } catch (_) {
      return [];
    }
  }
  function write(data) {
    try { localStorage.setItem(KEY, JSON.stringify(data)); return true; } catch (_) { return false; }
  }
  function normalizePath(path, from) {
    path = String(path || '').split(/[?#]/, 1)[0];
    const parts = path.startsWith('/') ? [] : String(from || 'index.html').split('/').slice(0, -1);
    for (const part of path.replace(/^\//, '').split('/')) {
      if (!part || part === '.') continue;
      if (part === '..') { if (parts.length) parts.pop(); else return ''; }
      else parts.push(part);
    }
    return parts.join('/');
  }

  function makeDocument(project, path, token) {
    const files = project.files || {};
    const source = files[path];
    if (typeof source !== 'string') {
      return {
        title: tr('Page introuvable', 'الصفحة غير موجودة'),
        html: '<!doctype html><meta charset="utf-8"><h1>' + tr('Page introuvable', 'الصفحة غير موجودة') + '</h1><p>' + esc(path) + '</p>'
      };
    }
    const doc = new DOMParser().parseFromString(source, 'text/html');
    doc.querySelectorAll('base').forEach(el => el.remove());
    if (path === 'index.html') {
      if (typeof files['style.css'] === 'string' && !doc.querySelector('link[rel~="stylesheet"],style')) {
        const l = doc.createElement('link'); l.rel = 'stylesheet'; l.setAttribute('href', 'style.css'); doc.head.append(l);
      }
      if (typeof files['game.js'] === 'string' && !doc.querySelector('script')) {
        const sc = doc.createElement('script'); sc.setAttribute('src', 'game.js'); doc.body.append(sc);
      }
    }
    doc.querySelectorAll('link[rel~="stylesheet"][href]').forEach(link => {
      const href = link.getAttribute('href');
      if (!href || /^(?:[a-z]+:|\/\/|#|data:)/i.test(href)) return;
      const asset = normalizePath(href, path);
      if (typeof files[asset] !== 'string') return;
      const style = doc.createElement('style'); style.textContent = files[asset]; link.replaceWith(style);
    });
    doc.querySelectorAll('script[src]').forEach(script => {
      const src = script.getAttribute('src');
      if (!src || /^(?:[a-z]+:|\/\/|#|data:)/i.test(src)) { script.remove(); return; }
      const asset = normalizePath(src, path);
      if (typeof files[asset] !== 'string') { script.remove(); return; }
      const inline = doc.createElement('script');
      inline.textContent = files[asset].replace(/<\/script/gi, '<\\/script');
      script.replaceWith(inline);
    });
    const csp = doc.createElement('meta');
    csp.httpEquiv = 'Content-Security-Policy';
    csp.content = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'";
    doc.head.prepend(csp);
    const router = doc.createElement('script');
    router.textContent = `document.addEventListener('click',function(e){var a=e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');if(!h||h[0]==='#'||/^(?:[a-z]+:|\\/\\/|mailto:|tel:)/i.test(h))return;e.preventDefault();window.parent.postMessage({type:'yc-game-nav',token:${JSON.stringify(token)},path:h,from:${JSON.stringify(path)}},'*')});`;
    doc.body.append(router);
    return { title: doc.title || project.name, html: '<!doctype html>\n' + doc.documentElement.outerHTML };
  }

  let popup = null, popupFrame = null, navToken = '', playingProject = null;
  function onPopupMessage(event) {
    if (!popupFrame || event.source !== popupFrame.contentWindow || !playingProject) return;
    if (event.data?.type !== 'yc-game-nav' || event.data?.token !== navToken) return;
    const next = normalizePath(event.data.path, event.data.from || 'index.html');
    if (next && typeof playingProject.files?.[next] === 'string') launchProject(playingProject, next);
  }
  function launchProject(project, path) {
    playingProject = project;
    if (!popup || popup.closed || !popupFrame || !popupFrame.isConnected) {
      popup = window.open('about:blank', 'yc-game-preview');
      if (!popup) {
        alert(tr('Autorise les fenêtres pop-up pour ouvrir ton jeu.', 'اسمح بالنوافذ المنبثقة لفتح لعبتك.'));
        return;
      }
      navToken = 't' + Math.random().toString(36).slice(2) + Date.now().toString(36);
      const d = popup.document;
      d.head.replaceChildren(); d.body.replaceChildren();
      d.documentElement.style.cssText = 'margin:0;height:100%';
      d.body.style.cssText = 'margin:0;height:100%;overflow:hidden;background:#111318';
      const frame = d.createElement('iframe');
      frame.setAttribute('sandbox', 'allow-scripts');
      frame.setAttribute('referrerpolicy', 'no-referrer');
      frame.setAttribute('title', tr('Aperçu isolé du jeu', 'معاينة معزولة للعبة'));
      frame.style.cssText = 'display:block;width:100%;height:100%;border:0;background:#fff';
      d.body.append(frame);
      popupFrame = frame;
      popup.addEventListener('message', onPopupMessage);
    }
    const target = normalizePath(path || 'index.html', 'index.html') || 'index.html';
    const built = makeDocument(project, target, navToken);
    popup.document.title = built.title;
    popupFrame.srcdoc = built.html;
    popup.focus();
  }

  function formatDate(ts) {
    if (!ts) return '';
    try {
      return new Intl.DateTimeFormat(window.LANG === 'ar' ? 'ar' : 'fr-FR', { dateStyle: 'medium' }).format(new Date(ts));
    } catch (_) {
      return new Date(ts).toISOString().slice(0, 10);
    }
  }

  function render() {
    const host = document.getElementById('workshopProjects');
    if (!host) return;
    const projects = read().sort((a, b) => (b.updated || 0) - (a.updated || 0));
    host.replaceChildren();

    const header = document.createElement('div');
    header.className = 'row';
    header.style.justifyContent = 'space-between';
    header.style.marginBottom = '.6rem';

    const h2 = document.createElement('h2');
    h2.style.margin = '0';
    h2.textContent = tr('🎮 Mes jeux créés dans l’atelier', '🎮 ألعابي المصنوعة في ورشة الألعاب');

    const newBtn = document.createElement('a');
    newBtn.className = 'btn teal';
    newBtn.href = 'code.html?workshop=1';
    newBtn.textContent = tr('＋ Créer un jeu', '＋ إنشاء لعبة جديدة');

    header.append(h2, newBtn);
    host.append(header);

    if (!projects.length) {
      const empty = document.createElement('div');
      empty.className = 'card';
      const p = document.createElement('p');
      p.style.margin = '0 0 .8rem';
      p.textContent = tr(
        'Aucun jeu créé dans l’atelier sur ce navigateur pour le moment. Chaque projet que tu crées dans « Créer un jeu » apparaîtra automatiquement ici !',
        'لم تنشئ أي لعبة في الورشة على هذا المتصفح بعد. كل مشروع تصنعه داخل «إنشاء لعبة» سيظهر هنا تلقائيًا!'
      );
      const cta = document.createElement('a');
      cta.className = 'btn';
      cta.href = 'code.html?workshop=1';
      cta.textContent = tr('Ouvrir l’atelier de jeux →', 'افتح ورشة الألعاب ←');
      empty.append(p, cta);
      host.append(empty);
      return;
    }

    const grid = document.createElement('div');
    grid.className = 'grid';
    const colors = ['var(--teal)', 'var(--purple)', 'var(--pink)', 'var(--blue)'];

    projects.forEach((project, idx) => {
      const card = document.createElement('article');
      card.className = 'tile';
      card.style.setProperty('--c', colors[idx % colors.length]);

      const ico = document.createElement('div');
      ico.className = 'ico';
      ico.textContent = '🕹️';

      const title = document.createElement('h3');
      title.textContent = project.name || tr('Projet sans nom', 'مشروع بدون اسم');

      const count = Object.keys(project.files || {}).length;
      const dateStr = formatDate(project.updated);
      const meta = document.createElement('p');
      meta.textContent = tr(
        `${count} ${count > 1 ? 'fichiers' : 'fichier'}${dateStr ? ' · Modifié le ' + dateStr : ''}`,
        `${count} ${count === 1 ? 'ملف' : 'ملفات'}${dateStr ? ' · آخر تعديل: ' + dateStr : ''}`
      );

      const actions = document.createElement('div');
      actions.className = 'row';
      actions.style.marginTop = '.85rem';

      const playBtn = document.createElement('button');
      playBtn.type = 'button';
      playBtn.className = 'btn teal';
      playBtn.textContent = tr('▶ Jouer', '▶ تشغيل');
      playBtn.addEventListener('click', () => launchProject(project, 'index.html'));

      const editLink = document.createElement('a');
      editLink.className = 'btn';
      editLink.href = 'code.html?project=' + encodeURIComponent(project.id);
      editLink.textContent = tr('✏️ Modifier', '✏️ تعديل');

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn ghost';
      delBtn.textContent = tr('Supprimer', 'حذف');
      delBtn.addEventListener('click', () => {
        if (confirm(tr(`Supprimer « ${project.name} » de ce navigateur ?`, `هل تريد حذف «${project.name}» من هذا المتصفح؟`))) {
          const next = read().filter(p => p.id !== project.id);
          write(next);
          render();
        }
      });

      actions.append(playBtn, editLink, delBtn);
      card.append(ico, title, meta, actions);
      grid.append(card);
    });

    host.append(grid);
  }

  function init() {
    render();
    document.addEventListener('langchange', render);
    window.addEventListener('storage', e => { if (e.key === KEY) render(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
