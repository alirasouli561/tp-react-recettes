# TP React — Mes Recettes

Application React permettant de sélectionner des ingrédients et d'afficher la recette de cuisine correspondante.

## Contraintes du TP

- Utilisation **exclusive** de **composants de classe** (pas de hooks)
- Tout le code et les commentaires sont en **français**

## Structure du projet

```
recettes-app/
├── package.json
├── public/
│   └── index.html
└── src/
    ├── index.js               (point d'entrée React)
    ├── index.css              (styles globaux)
    ├── App.js                 (composant principal — classe)
    ├── App.css                (styles de l'application)
    ├── IngredientSelector.js  (composant de sélection — classe)
    ├── Recipe.js              (composant d'affichage de recette — classe)
    └── recettes.js            (données : ingrédients et recettes)
```

## Composants

### `App` (composant de classe)
- Gère l'état `ingredientsSelectionnes` via `this.state`
- Implémente `handleChange(ingredient, estCoche)` pour ajouter/retirer un ingrédient
- Transmet les données aux composants enfants via les `props`

### `IngredientSelector` (composant de classe)
- Reçoit la liste des ingrédients disponibles via les props
- Affiche une liste de cases à cocher
- Appelle `onIngredientChange` à chaque modification

### `Recipe` (composant de classe)
- Reçoit les ingrédients sélectionnés via les props
- Détermine et affiche la recette correspondant à la combinaison

## Recettes implémentées

| Recette | Ingrédients requis |
|---|---|
| Gâteau au chocolat | farine, sucre, chocolat, oeufs |
| Gâteau classique | farine, sucre, oeufs |
| Pâtes sauce tomate | tomate, pates |
| Pâtes carbonara | pates, oeufs, jambon, fromage |
| Omelette au fromage | oeufs, fromage |
| Croque-monsieur | fromage, jambon, beurre |
| Crêpes | farine, oeufs, lait |

## Lancer le projet

```bash
cd recettes-app
npm install
npm start
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000).
