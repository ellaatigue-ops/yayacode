# Yaya AI — déploiement du serveur (Cloudflare Workers AI)

L’interface **Yaya AI** se trouve dans l’atelier de programmation (`site/code.html`). Le site GitHub Pages ne contient aucune clé secrète : les appels passent par ce Cloudflare Worker utilisant **Cloudflare Workers AI**.

## 1. Créer et configurer le Worker

1. Ouvre **Cloudflare Dashboard → Workers & Pages** et crée un Worker nommé `yayacode-ai`.
2. Colle le contenu de `worker/src/index.js` et déploie.
3. Dans **Settings → Bindings**, ajoute un lien **Workers AI** nommé `AI`.
4. Dans **Settings → Variables and Secrets**, ajoute :
   - `YAYACODE_ORIGIN` (Variable) : `https://yayacode.laatigue.com`
   - `YAYA_ACCESS_CODE` (**Secret**, recommandé) : un code privé choisi par le parent pour réserver le Worker à Ghaith.
   - Optionnel : `RATE_LIMIT_PER_MIN` (défaut `12`) et `IMAGE_RATE_LIMIT_PER_MIN` (défaut `4`).
5. Ou déploie via Wrangler depuis le dossier `worker/` :
   ```bash
   cp wrangler.toml.example wrangler.toml
   wrangler login
   wrangler secret put YAYA_ACCESS_CODE
   wrangler deploy
   ```

## 2. Connecter le site

1. Ouvre https://yayacode.laatigue.com/code.html puis **Créer un jeu / إنشاء لعبة**.
2. Ouvre un projet et clique sur **✨ Yaya AI** puis **⚙**.
3. Colle l’adresse du Worker (ex. `https://yayacode-ai.ton-compte.workers.dev`) et, si configuré, ton **Code d’accès**.
4. Enregistre et essaie la discussion puis la création d’images.

## Sécurité et maîtrise des coûts

- **Code d’accès (`YAYA_ACCESS_CODE`) :** CORS protège contre d’autres sites dans le navigateur, mais seul un code d’accès secret empêche des requêtes externes d’utiliser ton quota Workers AI.
- **Limites de requêtes :** le Worker applique une limite par minute (`429 Too Many Requests`), en complément des plafonds de facturation/alertes dans Cloudflare.
- **CSP stricte :** une fois l’URL exacte de ton Worker connue, remplace `connect-src https: http://localhost:*` dans `site/code.html` par `connect-src https://cloudflareinsights.com https://yayacode-ai.ton-compte.workers.dev`.
