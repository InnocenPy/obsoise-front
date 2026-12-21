# ObsOISE — Observatoire de la base OISE

Frontend Angular du projet fil rouge de la formation DGCT
« Développer des applications web avec Angular ».

Ce dépôt est le corrigé de l’**atelier pratique 1 : Initialiser ObsOISE**.

## Pendant la formation

On reconstruit le projet ensemble, étape par étape. Le guide de séance est ici :

**[docs/atelier-01-initialiser-obsoise.md](docs/atelier-01-initialiser-obsoise.md)**

Il contient le minutage (70 minutes), les commandes, les contrats TypeScript, la revue de code et le premier commit. Ce dossier sert de corrigé si un participant bloque.

## Lancer le corrigé

Prérequis : Node.js LTS, npm, Git. Angular CLI 19 est fourni avec le projet.

```bash
cd C:\Users\DIAKITE\programming\formation\ObsOISE
npm start
```

Ouvrir [http://localhost:4200](http://localhost:4200). L’adresse `/` redirige vers `/tableau-de-bord`.

```bash
npm run build
npm test
```

## Ce que l’écran montre

Données fictives de 2024, en attendant l’API :

- 841 collectivités territoriales ;
- 57,4 % de sessions tenues (appréciation Moyen) ;
- 71,0 % de comptes administratifs adoptés au 31 mars ;
- 84,0 % de complétude des données ;
- le taux `TX_SESSIONS` des 20 régions. Sikasso est à 2,0 %, comme dans l’exemple du cours.

Les effectifs par région viennent de l’édition OISE. Les taux, eux, sont fictifs.

## Où regarder dans le code

```text
src/app/
  core/models/          IndicateurValeur, Collectivite, PageResponse<T>
  shared/format.ts      affichage français des nombres et des appréciations
  features/dashboard/   premier écran
  app.routes.ts         redirection vers le tableau de bord
```

Le template n’effectue aucun calcul. Les seuils (Bon ≥ 80 %, Moyen ≥ 50 %) et la moyenne nationale sont dans `features/dashboard/dashboard.data.ts`.

## Suite du cours

L’atelier 2 ajoute la liste des collectivités, les cartes réutilisables et un service de données locales.
