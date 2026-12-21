# core

Salle des machines d’ObsOISE.

À l’atelier 1, ce dossier ne contient que les contrats TypeScript dans `models/` :

- `Appreciation` : `BON`, `MOYEN`, `FAIBLE` ;
- `Collectivite` : une collectivité telle que l’API la décrira ;
- `IndicateurValeur` : la valeur d’un indicateur pour un territoire et une année ;
- `PageResponse<T>` : une page de résultats, le `T` change selon le contenu.

Ces interfaces ne parlent pas à PostgreSQL. Elles décrivent ce que le navigateur manipule.

Les séances suivantes y ajouteront l’authentification, le client HTTP et les gardes de routes.
