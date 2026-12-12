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

## Sécurité, vie privée et maîtrise des coûts

- **Usage privé (`YAYA_ACCESS_CODE`) :** CORS protège contre d’autres sites dans le navigateur, mais seul un code d’accès secret réserve le Worker à la famille.
- **Usage public (`TURNSTILE_SECRET_KEY`) :** pour ouvrir Yaya AI à tous les visiteurs sans que des bots n’épuisent le quota gratuit (10 000 Neurons/jour), ajoute le secret `TURNSTILE_SECRET_KEY` (Cloudflare Turnstile gratuit). Le Worker vérifie automatiquement l’en-tête `X-Turnstile-Token` (ou `turnstileToken`).
- **Domaine personnalisé (vie privée) :** dans Cloudflare Dashboard → Worker → **Settings → Domains & Routes**, attache un sous-domaine neutre comme `ai.yayacode.laatigue.com` afin de ne pas exposer de nom personnel dans l’adresse `*.workers.dev`.
- **Limites de requêtes :** le Worker applique une limite par minute (`429 Too Many Requests`), en complément du plan gratuit Cloudflare sans carte bancaire.
