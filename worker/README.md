# Yaya AI — déploiement du serveur

L'interface Yaya AI se trouve dans l'atelier de programmation. Le site GitHub Pages ne contient aucune clé API : les appels passent par ce Cloudflare Worker.

## 1. Créer le Worker

1. Crée un compte Cloudflare et ouvre **Workers & Pages**.
2. Crée un Worker nommé `yayacode-ai`.
3. Dans l'éditeur du Worker, colle le contenu de `worker/src/index.js`, puis déploie.
4. Dans **Settings → Variables and Secrets**, ajoute :
   - `OPENAI_API_KEY` comme **Secret** (colle ta clé API OpenAI).
   - `YAYACODE_ORIGIN` comme variable : `https://yayacode.laatigue.com`.
   - `OPENAI_TEXT_MODEL` comme variable : `gpt-4.1-mini`.
   - `OPENAI_IMAGE_MODEL` comme variable : `gpt-image-1`.
5. Vérifie que le Worker est déployé et que son adresse affiche `{"ok":true,"service":"Yaya AI"}` à la route `/health`.

Tu peux aussi déployer avec Wrangler depuis le dossier `worker` :
```bash
npm install -g wrangler
wrangler login
wrangler secret put OPENAI_API_KEY
wrangler deploy
```
Configure les variables dans le tableau de bord Cloudflare ou dans `wrangler.toml` (copie `wrangler.toml.example`).

## 2. Connecter le site

1. Ouvre https://yayacode.laatigue.com/code.html.
2. Ouvre l'atelier de jeux et clique sur **✨ Yaya AI**.
3. Clique sur ⚙ et colle l'adresse du Worker, par exemple `https://yayacode-ai.ton-compte.workers.dev`.
4. Enregistre. Essaie la discussion, puis le mode **Créer une image**.

## Fonctionnalités

- Discussion en français ou arabe.
- Aide HTML, CSS et JavaScript avec le contexte du projet ouvert.
- Propositions de fichiers complets, appliquées seulement après clic sur **Appliquer**.
- Génération d'images, aperçu, téléchargement et insertion dans le code.

## Sécurité et coûts

- Ne mets jamais la clé OpenAI dans les fichiers du site ou dans le champ adresse du Worker.
- Garde le Worker privé à ton usage : configure des limites de requêtes et surveille les dépenses dans Cloudflare et OpenAI. CORS limite les navigateurs autorisés mais ne remplace pas une authentification.
- La génération d'images et les réponses IA peuvent entraîner des frais selon ton compte et les modèles utilisés. Vérifie les tarifs et active des limites de dépenses.
- Le site n'envoie au Worker que le message et les fichiers du projet actuellement ouvert, pour donner du contexte à l'assistant.
