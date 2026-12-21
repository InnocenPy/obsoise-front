# Atelier 1 — Initialiser ObsOISE

Séance 1 · environ 70 minutes · à faire ensemble, chacun sur sa machine.

Ce dépôt est le **corrigé**. Pendant la formation, on reconstruit le même résultat étape par étape. Si quelqu’un bloque, on compare avec le fichier indiqué.

## Objectif

À la fin de l’atelier, chaque participant a :

- un dépôt Git ;
- un projet Angular qui compile, avec le routage et SCSS ;
- les dossiers `core`, `shared` et `features/dashboard` ;
- le premier écran : un titre, quatre cartes d’indicateurs statiques, un tableau des taux par région ;
- les interfaces `IndicateurValeur`, `Collectivite` et `PageResponse<T>` ;
- un premier commit.

Les données restent **fictives**. L’API arrive à l’atelier 4.

## Avant de commencer

Chacun vérifie ses outils :

```bash
node --version
npm --version
npx ng version
git --version
```

Versions utilisées pour ce corrigé : Node.js 22, npm 10, Angular CLI 19.

Si le CLI n’est pas installé :

```bash
npm install -g @angular/cli
ng version
```

On se place dans le dossier de travail de la formation :

```bash
cd C:\Users\DIAKITE\programming\formation
```

## Déroulé

| Temps | On fait | On s’arrête quand |
| --- | --- | --- |
| 10 min | Dépôt Git et projet Angular | `ng serve` ouvre une page |
| 10 min | Dossiers et interfaces | Les trois contrats TypeScript existent |
| 30 min | Données, composant, template | Les 4 cartes et le tableau s’affichent |
| 10 min | Habillage responsive | Les cartes passent sur une colonne en écran étroit |
| 10 min | Revue et commit | Le message de commit est lisible |

---

## Étape 1 — Créer le dépôt et le projet

Le cours nomme le projet `obsoise-front`. Dans cette formation, le dossier s’appelle **ObsOISE**.

```bash
ng new ObsOISE --routing --style=scss --ssr=false --defaults
cd ObsOISE
git init
git status
```

`--routing` prépare `app.routes.ts`. `--style=scss` prépare les feuilles de style. `--ssr=false` garde une application monopage classique, celle du chapitre 1.

On lance le serveur et on le laisse ouvert pendant tout l’atelier :

```bash
npm start
```

Le navigateur ouvre `http://localhost:4200`. La page d’accueil générée par Angular suffit pour cette étape. On la remplacera à l’étape 5.

### Fichiers à montrer ensemble

| Fichier | Rôle |
| --- | --- |
| `angular.json` | Configuration du projet, styles, préfixe `app` |
| `tsconfig.json` | Règles TypeScript, mode strict |
| `src/main.ts` | Démarre l’application |
| `src/app/app.config.ts` | Branche le routeur |
| `src/app/app.routes.ts` | Liste des adresses, encore vide |
| `.gitignore` | Empêche de versionner `node_modules` |

Phrase à retenir : le CLI est le couteau suisse. Il crée le projet, génère les composants et lance le serveur.

---

## Étape 2 — Ranger par fonctionnalité

On crée trois dossiers dans `src/app`.

```text
src/app/
  core/                 la salle des machines
  shared/               la boîte à outils
  features/dashboard/   le salon : le tableau de bord
```

- `core` recevra plus tard l’authentification et les appels HTTP communs.
- `shared` recevra les composants et fonctions réutilisés par plusieurs écrans.
- `features` contient une pièce par fonctionnalité. Aujourd’hui, une seule : le tableau de bord.

On range **par fonctionnalité**, pas par type de fichier. Ainsi, faire évoluer le tableau de bord ne déplace pas les collectivités ni les notes.

---

## Étape 3 — Écrire les contrats TypeScript

Une interface décrit la forme des données. Elle ne crée pas de table et elle n’appelle pas l’API. Le compilateur refuse une faute de frappe dans l’appréciation : `'BON' | 'MOYEN' | 'FAIBLE'`, jamais `'Bonne'`.

Corrigé : `src/app/core/models/`.

### Appréciation

`src/app/core/models/appreciation.model.ts`

```typescript
export type Appreciation = 'BON' | 'MOYEN' | 'FAIBLE';
```

Seuils du cours, pour un taux :

- `BON` si la valeur est supérieure ou égale à 80 % ;
- `MOYEN` si elle est supérieure ou égale à 50 % ;
- `FAIBLE` en dessous.

### Collectivité

`src/app/core/models/collectivite.model.ts`

```typescript
export type TypeCollectivite = 'COMMUNE' | 'CONSEIL_REGIONAL' | 'DISTRICT';

export interface Collectivite {
  id: number;
  code: string;
  nom: string;
  type: TypeCollectivite;
  regionCode: string;
  cercleCode: string | null;
}
```

821 communes et 20 conseils régionaux ou district : 841 collectivités. On ne s’en sert pas encore à l’écran. Le contrat est posé pour l’atelier 2.

### Valeur d’indicateur

`src/app/core/models/indicateur-valeur.model.ts`

```typescript
export interface IndicateurValeur {
  code: string;
  libelle: string;
  niveau: 'NATIONAL' | 'REGION' | 'CERCLE' | 'COMMUNE';
  territoireCode: string;
  territoireNom: string;
  annee: number;
  valeur: number;
  unite: 'POURCENT' | 'JOURS' | 'NOMBRE';
  appreciation: Appreciation;
}
```

`valeur` est un nombre brut : `0.72` pour 72 %, `841` pour un effectif. L’affichage « 72,0 % » se fait plus tard, dans le composant.

### Page de résultats

`src/app/core/models/page-response.model.ts`

```typescript
export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}
```

`T` est le contenu du carton : des collectivités, des notes, des indicateurs. Le bordereau (`page`, `size`, `totalElements`, `totalPages`) reste le même. On l’utilisera quand l’API paginera les listes.

On regroupe les exports dans `src/app/core/models/index.ts` pour écrire ensuite :

```typescript
import { IndicateurValeur } from '../../core/models';
```

---

## Étape 4 — Préparer les données statiques

Fichier : `src/app/features/dashboard/dashboard.data.ts`.

On reprend l’histoire du cours : en 2024, Sikasso est à 2 % de sessions saisies. Les effectifs de collectivités viennent de l’édition OISE « Nombre de collectivités territoriales par région ». Les autres taux sont fictifs.

Quatre cartes nationales :

| Code | Libellé | Valeur affichée |
| --- | --- | --- |
| `NB_CT` | Collectivités territoriales | 841 |
| `TX_SESSIONS` | Sessions tenues | moyenne pondérée des régions, 57,4 % |
| `CA_31MARS` | CA au 31 mars | 71,0 % |
| `DISPO_DONNEES` | Complétude des données | 84,0 % |

Le taux national de sessions est la moyenne des taux régionaux, pondérée par le nombre de collectivités. Ce calcul vit dans `dashboard.data.ts`, pas dans le HTML.

```typescript
export function appreciationTaux(valeur: number): Appreciation {
  if (valeur >= 0.8) {
    return 'BON';
  }
  if (valeur >= 0.5) {
    return 'MOYEN';
  }
  return 'FAIBLE';
}
```

Le tableau liste les 20 régions. Chaque ligne est un `IndicateurValeur` de code `TX_SESSIONS`.

---

## Étape 5 — Créer l’écran

On peut générer le composant :

```bash
npx ng generate component features/dashboard/dashboard --skip-tests=false
```

Le corrigé est écrit à la main dans :

- `dashboard.component.ts`
- `dashboard.component.html`
- `dashboard.component.scss`

### La classe prépare l’affichage

Le template ne calcule rien. La classe transforme chaque `IndicateurValeur` en carte ou en ligne déjà prête :

- `valeurAffichee` : `841` ou `57,4 %` ;
- `appreciationLibelle` : `Bon`, `Moyen` ou `Faible`.

Les fonctions de formatage sont dans `src/app/shared/format.ts`. Elles utilisent `Intl.NumberFormat('fr-FR')`, donc la virgule française vient de là, pas d’une concaténation dans le HTML.

### Le template affiche

Règles qu’on vérifie à voix haute :

- `{{ }}` affiche une valeur déjà préparée ;
- `@for (carte of cartes; track carte.code)` répète les cartes ;
- `@if` affiche le badge seulement pour un taux, pas pour l’effectif 841 ;
- la couleur du badge accompagne toujours le libellé. La couleur seule ne suffit pas.

Extrait du corrigé :

```html
@for (carte of cartes; track carte.code) {
  <article class="kpi-card">
    <h2>{{ carte.libelle }}</h2>
    <p>{{ carte.valeurAffichee }}</p>
    @if (carte.montrerAppreciation) {
      <span class="badge">{{ carte.appreciationLibelle }}</span>
    }
  </article>
}
```

Le tableau suit le même principe : `@for (ligne of lignesRegions; track ligne.territoireCode)`.

### Brancher la route

`src/app/app.routes.ts`

```typescript
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'tableau-de-bord' },
  {
    path: 'tableau-de-bord',
    loadComponent: () =>
      import('./features/dashboard/dashboard.component').then(
        (m) => m.DashboardComponent,
      ),
  },
];
```

`loadComponent` charge le tableau de bord seulement quand on y va. L’adresse `/` redirige vers `/tableau-de-bord`.

Dans `app.component.html`, on garde un en-tête ObsOISE et on place `<router-outlet />` dans le contenu. C’est l’emplacement où Angular insère l’écran de la route.

On recharge `http://localhost:4200`. On doit voir :

- l’en-tête vert ObsOISE ;
- le titre « Tableau de bord » ;
- 841, 57,4 % Moyen, 71,0 % Moyen, 84,0 % Bon ;
- Sikasso à 2,0 % avec le libellé Faible.

---

## Étape 6 — Rendre les cartes lisibles

Bonus de la séance pour ceux qui ont fini : les cartes restent lisibles sur un écran étroit.

Dans `dashboard.component.scss`, la grille a 4 colonnes, puis 2 sous 960 px, puis 1 sous 560 px. Le tableau défile horizontalement (`overflow-x: auto`) au lieu de casser la page.

Vérification ensemble : réduire la fenêtre du navigateur. Les quatre cartes passent l’une sous l’autre, le tableau reste consultable.

---

## Étape 7 — Première revue

On passe dans les rangs avec cette liste. C’est la revue demandée par l’atelier.

| Question | Réponse attendue dans ce corrigé |
| --- | --- |
| Les noms sont-ils explicites ? | `DashboardComponent`, `IndicateurValeur`, `appreciationTaux` |
| Où est le métier ? | Seuils et moyenne dans `dashboard.data.ts` |
| Où est l’affichage ? | `format.ts` et la classe du composant |
| Le template calcule-t-il un taux ? | Non. Il affiche `valeurAffichee` et `appreciationLibelle` |
| L’appréciation est-elle une union ? | `'BON' \| 'MOYEN' \| 'FAIBLE'` |
| `node_modules` est-il ignoré ? | Oui, via `.gitignore` |
| L’application compile-t-elle ? | `npx ng build` se termine sans erreur |

Commandes de contrôle :

```bash
npx ng build
npx ng test --watch=false --browsers=ChromeHeadless
```

Le corrigé contient 5 tests : création de l’application, titre ObsOISE, quatre cartes, vingt régions, présence de Sikasso et du libellé Faible.

---

## Étape 8 — Premier commit

```bash
git add .
git status
git commit -m "Initialise ObsOISE : structure et premier tableau de bord."
```

Avant `git add`, on relit `git status`. On versionne le code source. On ne versionne pas `node_modules` ni un fichier `.env`.

Un message de commit dit **pourquoi** : initialiser l’observatoire, pas « update files ».

---

## Carte du corrigé

```text
src/app/
  app.component.html          en-tête et router-outlet
  app.routes.ts               / redirige vers /tableau-de-bord
  core/models/
    appreciation.model.ts     BON | MOYEN | FAIBLE
    collectivite.model.ts     contrat Collectivite
    indicateur-valeur.model.ts
    page-response.model.ts    PageResponse<T>
    index.ts
  shared/format.ts            pourcentages et libellés
  features/dashboard/
    dashboard.data.ts         chiffres fictifs 2024
    dashboard.component.ts    prépare cartes et lignes
    dashboard.component.html  titre, cartes, tableau
    dashboard.component.scss  grille responsive
```

## Ce qu’on laisse pour les séances suivantes

| Sujet | Séance |
| --- | --- |
| `CollectiviteService`, cartes réutilisables, liste et fiche | Atelier 2 |
| Routes login, territoires, indicateurs, notes, page 404 | Atelier 3 |
| Remplacement des données fictives par l’API | Atelier 4 |
| Connexion, jeton, erreurs HTTP, tests HTTP | Atelier 5 |

## Pièges vus en séance

- Node.js trop ancien : le CLI affiche un message clair. On installe une version LTS.
- Oublier `--routing` ou `--style=scss` à la création : on le voit tout de suite dans `app.routes.ts` et dans l’extension des styles.
- Écrire `{{ valeur * 100 }}` ou un `if` métier dans le HTML : on déplace le calcul dans la classe ou dans `dashboard.data.ts`.
- Taper `'Bonne'` au lieu de `'BON'` : TypeScript doit souligner l’erreur. On la montre volontairement, puis on corrige.
- Le serveur `npm start` est déjà lancé : on ne le relance pas. La page se recharge quand on enregistre un fichier.
