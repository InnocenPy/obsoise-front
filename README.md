# ObsOISE — Observatoire de la base OISE

Frontend Angular du projet fil rouge de la formation DGCT
« Développer des applications web avec Angular ».

Ce dépôt correspond au livrable de l’**atelier pratique 1 : Initialiser ObsOISE**.

## Prérequis

- Node.js LTS (22.x utilisé ici)
- npm
- Angular CLI (fourni en dépendance du projet)

## Démarrer

```bash
cd C:\Users\DIAKITE\programming\formation\ObsOISE
npm start
```

Puis ouvrir [http://localhost:4200](http://localhost:4200).
L’application redirige vers `/tableau-de-bord`.

Autres commandes utiles :

```bash
npm run build
npm test
```

## Structure

```
src/app/
  core/                 modèles TypeScript (et plus tard services transverses)
    models/
      collectivite.model.ts
      indicateur-valeur.model.ts
      page-response.model.ts
  shared/               utilitaires d’affichage réutilisables
  features/
    dashboard/          premier écran : cartes + tableau régional
```

## Livrable de l’atelier 1

- Projet Angular standalone, avec routage et SCSS
- Dossiers `core`, `shared` et `features/dashboard`
- Tableau de bord : titre, quatre cartes d’indicateurs statiques, tableau fictif des taux par région
- Interfaces `IndicateurValeur`, `Collectivite` et `PageResponse<T>`
- Aucune logique métier dans le template : formatage et libellés préparés dans la classe

Les chiffres du tableau de bord sont fictifs. Les effectifs de collectivités par région reprennent l’édition OISE (841 CT).
L’API NestJS sera branchée lors des ateliers suivants.

## Prochaine étape

Atelier 2 : liste et détail des collectivités (`CollectiviteListComponent`, `KpiCardComponent`, `CollectiviteService`).
