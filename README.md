# Portfolio

**Site en ligne : https://ala012.github.io/portfolio/**

## Stack

| Outil | Rôle |
| --- | --- |
| Angular 20 | Composants autonomes, signaux, détection de changements sans Zone.js |
| TypeScript 5.9 | Langage |
| CSS | Styles écrits à la main, variables CSS, thème clair et sombre |
| Google Fonts | Bricolage Grotesque, Instrument Sans, JetBrains Mono |
| GitHub Pages | Hébergement du site statique (branche `gh-pages`) |

Aucune bibliothèque d'interface ni de traduction : le français / anglais et le thème sont gérés par deux petits services Angular.

## Prérequis

- Node.js 20.19+ ou 22.12+
- npm 10+

## Serveur de développement

```bash
npm install
npm start
```

Puis ouvrir http://localhost:4200. La page se recharge à chaque modification.

Port différent :

```bash
npx ng serve --port 4300
```

## Construire

```bash
npm run build -- --base-href /portfolio/
```

Le site statique est généré dans `dist/ala-portfolio/browser`.

> Sous Git Bash (Windows), préfixer la commande par `MSYS_NO_PATHCONV=1`, sinon `/portfolio/` est converti en chemin Windows et le site déployé reste blanc.

## Déployer sur GitHub Pages

Le site est servi depuis la branche `gh-pages` :

```bash
cd dist/ala-portfolio/browser
cp index.html 404.html
touch .nojekyll
git init -b gh-pages
git add -A
git commit -m "Mise en ligne"
git push -f https://github.com/Ala012/portfolio.git gh-pages
```

Les URL sont propres, sans `#` (`/portfolio/projets/tunovit`) : `404.html`, copie de `index.html`, permet à GitHub Pages d'ouvrir directement n'importe quelle page.

## Structure

```text
portfolio/
├─ public/                  # fichiers copiés tels quels (images, CV, favicon)
├─ src/
│  ├─ index.html            # page hôte, polices, thème appliqué avant le premier affichage
│  ├─ main.ts               # démarrage de l'application, routeur
│  ├─ styles.css            # variables de design, thème sombre, styles partagés
│  └─ app/
│     ├─ app.ts             # composant racine, apparition des sections au défilement
│     ├─ app.routes.ts      # routes : accueil et pages de détail
│     ├─ lang.service.ts    # langue FR / EN, mémorisée dans le navigateur
│     ├─ theme.service.ts   # thème clair / sombre, mémorisé dans le navigateur
│     ├─ scroll.ts          # défilement vers une section
│     ├─ data/              # textes et données (FR / EN)
│     ├─ components/
│     │  └─ navbar/         # en-tête, langue, thème, bouton Matching, CV
│     └─ pages/
│        ├─ home/           # sections de la page d'accueil et panneau Matching
│        └─ project/        # page de détail avec galerie et visionneuse
├─ angular.json
├─ package.json
└─ tsconfig.json
```

## Modifier le contenu

Tous les textes sont centralisés dans `src/app/data/` sous la forme `{ fr: '...', en: '...' }` : il suffit de modifier ces fichiers, sans toucher aux composants.

## Fonctionnalités techniques

- Bilingue français / anglais, choix mémorisé
- Thème clair / sombre, suit le réglage du système à la première visite
- Animations au défilement, désactivées si l'utilisateur préfère réduire les mouvements
- Matching d'offres d'emploi par mots-clés, calculé dans le navigateur (aucune donnée envoyée)
- Responsive, du mobile au grand écran
