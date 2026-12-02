# Portfolio — Ala Chaabouni

Portfolio personnel d'**Ala Chaabouni**, développeur full stack et data analyst à Sfax.

**Site en ligne :** https://ala012.github.io/portfolio/

## Contenu

- **Parcours** : baccalauréat, licence Big Data (ISIMS), master de recherche (ISIMS), cycle ingénieur (IPSAS)
- **Expérience** : stages chez Iovision (BI prédictive), ASM (Angular, Laravel) et Swiftcode (MERN)
- **Études de cas** avec captures d'écran des applications en fonctionnement :
  - **TunOVIT** — mémoire de master : détection des maladies de l'olivier, CNN + Vision Transformer
  - **Iovision Decision Center** — stage ingénieur : plateforme de Business Intelligence et d'analyse prédictive
  - **JobConnect** — application mobile de recrutement (Flutter, NestJS, MongoDB)
  - **DataShow Pro** — réservation de vidéoprojecteurs (React, Express, Prisma, MySQL)
  - **NOVA Store** — boutique en ligne (ASP.NET Core MVC, .NET 10)
- **DevOps & MLOps** : dérive et réentraînement automatique, pipeline MLflow/DVC, CI/CD Docker, Kubernetes/GitOps
- **Projets académiques publiés sur GitHub** : WebTours QA, CleanArchBank, MicroservicesApp, CleanArch, NOVA Store, JobConnect
- **Compétences, certificats et langues**
- Interface **français / anglais**, CV téléchargeable

## Stack

- Angular 20 (composants autonomes, signaux, zoneless)
- CSS pur, polices Bricolage Grotesque, Instrument Sans et JetBrains Mono
- Routage par hash, compatible GitHub Pages

## Lancer en local

```bash
npm install
npm start
```

Puis ouvrir http://localhost:4200.

## Construire

```bash
npm run build -- --base-href /portfolio/
```

Le site statique est généré dans `dist/ala-portfolio/browser`.

## Structure

```text
src/app/
├─ data/content.ts        # tout le contenu (FR/EN) : profil, parcours, projets, compétences
├─ components/navbar/     # barre de navigation, choix de langue, CV
├─ pages/home/            # accueil : hero, parcours, expérience, projets, compétences, contact
└─ pages/project/         # page d'étude de cas avec galerie
public/
├─ cv/                    # CV en PDF
└─ projects/              # captures d'écran des projets
```
