// YayaCode — page « La langue des outils » (FR / AR).
// Un seul exercice : retrouver le message qui répond à la demande numéro 3.
(function () {
  'use strict';
  var tr = function (fr, ar) { return window.LANG === 'ar' ? ar : fr; };
  var picked = null; // 'a' | 'b' | 'c'

  var CHOICES = [
    {
      key: 'a',
      id: 2,
      snippet: '{ "id": 2, "result": { "tools": [ { "name": "get_weather", … } ] } }',
      label: function () { return tr('Message reçu · id 2', 'رسالة واردة · رقم 2'); },
      why: function () {
        return tr(
          'Non : le numéro 2 est celui de la demande « montre-moi tes outils ». C’est le catalogue, il ne parle pas de Paris.',
          'لا: الرقم 2 يخصّ طلب «أرني أدواتك». هذا هو الفهرس، ولا يذكر باريس.'
        );
      }
    },
    {
      key: 'b',
      id: 3,
      snippet: '{ "id": 3, "result": { "content": [ { "text": "Paris : 11 °C, ciel dégagé" } ] } }',
      label: function () { return tr('Message reçu · id 3', 'رسالة واردة · رقم 3'); },
      why: function () {
        return tr(
          'Oui : même numéro que la demande, et le contenu est la ligne de texte de get_weather. C’est la réponse attendue.',
          'نعم: الرقم نفسه، والمحتوى هو سطر نص get_weather. هذا هو الرد المطلوب.'
        );
      }
    },
    {
      key: 'c',
      id: 1,
      snippet: '{ "id": 1, "result": { "supportedVersions": ["2026-07-28"], … } }',
      label: function () { return tr('Message reçu · id 1', 'رسالة واردة · رقم 1'); },
      why: function () {
        return tr(
          'Non : le numéro 1 est la toute première réponse, celle qui dit quelles versions le serveur parle. Elle est arrivée avant la question.',
          'لا: الرقم 1 هو أول رد، الذي يقول أي نسخ يتكلمها الخادم. وصل قبل السؤال.'
        );
      }
    }
  ];

  var box = document.getElementById('ioQuizBox');
  var fb = document.getElementById('ioFeedback');

  function render() {
    if (!box) return;
    box.innerHTML = '';
    CHOICES.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'io-choice';
      if (picked === c.key) {
        b.className += c.id === 3 ? ' ok' : ' no';
      }
      b.setAttribute('data-key', c.key);

      var title = document.createElement('strong');
      title.textContent = c.label();
      b.appendChild(title);

      var code = document.createElement('span');
      code.className = 'code';
      code.textContent = c.snippet;
      b.appendChild(code);

      b.addEventListener('click', function () {
        picked = c.key;
        render();
      });
      box.appendChild(b);
    });

    if (picked) {
      var chosen = CHOICES.filter(function (c) { return c.key === picked; })[0];
      fb.textContent = chosen.why();
      fb.className = 'io-feedback ' + (chosen.id === 3 ? 'ok' : 'no');
    } else {
      fb.textContent = '';
      fb.className = 'io-feedback';
    }
  }

  render();
  document.addEventListener('langchange', render);
})();
