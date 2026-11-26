# Portfolio Xavier Adda (xavieradda.dev)
Site vitrine freelance : création de sites & SEO pour TPE, dev fullstack pour startups/ESN. Bilingue FR/EN, blog FR, prise de RDV.

## Tech Stack
- Next.js 16 App Router + React 19, Tailwind v4 + shadcn/ui (+ daisyui), `motion` pour les animations
- i18n `next-intl` : locales `fr` (défaut, sans préfixe) / `en`, middleware dans `proxy.ts` (convention Next 16)
- Resend (formulaire contact), Cal.com API v2 (widget de réservation), Vercel BotID
- Polices : Satoshi auto-hébergée (`public/fonts/satoshi/`, titres), Inter (texte), Geist Mono
- Déployé sur Vercel (projet `portfolio`)

## Commands
- `npm run dev` / `npm run build` / `npm run lint`
- `npx tsx lib/security.test.ts` - check des helpers sécurité (pas de framework de test)

## Important Files
- `lib/projects-data.ts` - études de cas (`/projets/[slug]`), champs FR + EN dans le même objet
- `lib/templates-data.ts` - maquettes démo (`/realisations/[slug]`)
- `lib/services-data.ts`, `lib/blog-data.ts`, `lib/experience.ts` - tout le contenu est en dur, pas de CMS
- `messages/fr.json` + `messages/en.json` - textes UI
- `lib/security.ts` - rate limit, validation email, escape HTML, normalisation locale
- `app/sitemap.ts` - construit depuis les `lib/*-data.ts`, routes statiques listées à la main
- `app/llms.txt/route.ts`, `app/opengraph-image.tsx`, `app/robots.ts` - SEO/GEO

## Rules
- **CRITICAL** : toute clé ajoutée dans `messages/fr.json` doit l'être aussi dans `messages/en.json` (mêmes clés)
- Exception : chaînes serveur-only (ex. mails de `app/api/contact/route.ts`) restent inline, sinon elles partent dans le bundle client
- Le blog et les ressources (`/ressources`, liens envoyés en DM Instagram, contenu dans `lib/ressources-data.ts`, PDF dans `public/ressources/`) sont FR-only : `app/blog/` et `app/ressources/` hors de `[locale]`, exclus du matcher de `proxy.ts`. Toute autre page va sous `app/[locale]/`
- Nouvelle route statique → l'ajouter dans `app/sitemap.ts` (le contenu des `lib/*-data.ts` y est déjà)
- Route API publique → TOUJOURS rate limit + validation via `lib/security.ts`, et `checkBotId()` sur les POST
- `src/` = reliquat de composants shadcn-io (utilisé par `hero.tsx`). Nouveaux composants dans `components/`
- Env : `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_EMAIL`, `CALCOM_API_KEY`, `NEXT_PUBLIC_CALCOM_EVENT_TYPE_ID`, `NEXT_PUBLIC_SITE_URL` (fallback `https://xavieradda.dev`)
- Textes du site : jamais de tiret cadratin, ton concret, pas de formulations « IA »
- Commits : `type(scope): message` en français sans accents (ex. `feat(blog): ...`, `fix(securite): ...`)

## Règles apprises

- **CRITICAL** : dépôt GitHub public. **NEVER** y écrire un audit ou un document client : copier `audit-template/` hors du dépôt pour chaque audit (rendu PDF et règles dans `audit-template/README.md`).
- Un push sur `master` part en preview Vercel, pas en production (pushes du 22/10/2026) : relancer en production (MCP Vercel `create_deployment` avec le `deploymentId` de la preview et `target: "production"`), puis vérifier sur xavieradda.dev.
- Deux fichiers de verrouillage (`package-lock.json`, `pnpm-lock.yaml`) et `node_modules` installé par npm : `pnpm add` échoue (store pnpm). Ajouter un paquet avec `npm install <paquet>`, puis `pnpm add <paquet> --lockfile-only` pour garder les deux à jour.
- **CRITICAL** : Vercel installe avec pnpm 10 depuis `pnpm-lock.yaml`, c'est lui qui fait foi en production. Après une mise à jour : `pnpm install --lockfile-only`, puis `pnpm audit --prod` (l'audit npm ne couvre que `package-lock.json`). Supprimer le `pnpm-workspace.yaml` que pnpm 11 crée parfois (jamais commité).
- Pages générées à l'avance (26/11/2026) : `app/layout.tsx` ne pose pas de `<html>`, c'est `components/root-document.tsx` (appelé par `[locale]`, blog, ressources et `not-found`). **NEVER** `getLocale()`, `headers()` ni `cookies()` dans un layout : tout le site repasse en rendu à chaque visite. Contrôler la table du build (○/● attendus, ƒ seulement pour les API et `opengraph-image`).
- Dates `AAAA-MM-JJ` : **ALWAYS** `timeZone: "UTC"` dans `toLocaleDateString`. Vercel rend en UTC, un visiteur à l'ouest de Greenwich voyait la veille et React levait l'erreur #418.
- Cookie `NEXT_LOCALE=en` : une adresse FR sans préfixe part vers `/en/...`. Toute page FR-only ou à slug traduit doit répondre sous `/en` (maquettes servies en FR avec canonical FR, services redirigés vers le slug de la bonne langue), sinon boucle ou 404.
- **NEVER** `pnpm run`, `pnpm exec` ni `gstack-checks run` ici : pnpm 11 relance un `pnpm install` qui remplace le `node_modules` npm et casse le serveur de dev. Vérifier avec `./node_modules/.bin/tsc --noEmit`, `./node_modules/.bin/eslint <fichiers>`, `./node_modules/.bin/next build`. Réparer : `rm pnpm-workspace.yaml && npm ci`.
- `npx next start -p 3001` échoue (« unknown option '-p' ») : `./node_modules/.bin/next start --port 3001`.
- **ALWAYS** `lsof -ti:3000` avant `npm run dev` : un autre projet tourne souvent sur 3000, et un 200 sur localhost:3000 peut venir d'un autre site. Sinon `npm run dev -- -p 3001`.
- Tiret cadratin : contrôler la page rendue, pas seulement `lib/*-data.ts`. Des composants en ajoutent : auteur de citation (`components/blog/blog-content.tsx`), témoignage (`app/[locale]/projets/[slug]/page.tsx`).
- Article de blog : après le bloc `lead`, une vraie intro de contexte pour un lecteur non technique (pourquoi le sujet, pour qui, ce qu'il y gagne), avant le premier `h2`.

## Tests et types

- `npm run lint` : 73 erreurs déjà présentes (26/11/2026), dont 66 `react/no-unescaped-entities` dans `components/mockups/` et 5 règles `react-hooks` plus strictes depuis eslint-config-next 16.4 (`vortex.tsx`, `mode-toggle.tsx`, `template-card.tsx`) : pas une régression, linter les fichiers touchés (`./node_modules/.bin/eslint <fichiers>`).
