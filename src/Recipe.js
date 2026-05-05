// Composant Recipe
// Reçoit la liste des ingrédients sélectionnés via les props
// et affiche la recette correspondante en fonction de la combinaison.
import React, { Component } from 'react';
import { recettes } from './recettes';

class Recipe extends Component {
  // Cherche la recette dont TOUS les ingrédients requis sont sélectionnés.
  // En cas de plusieurs correspondances, on retient la plus précise
  // (celle qui demande le plus d'ingrédients).
  trouverRecette() {
    const { ingredientsSelectionnes } = this.props;

    const recettesValides = recettes.filter((recette) =>
      recette.ingredientsRequis.every((ingredient) =>
        ingredientsSelectionnes.includes(ingredient)
      )
    );

    if (recettesValides.length === 0) {
      return null;
    }

    recettesValides.sort(
      (a, b) => b.ingredientsRequis.length - a.ingredientsRequis.length
    );

    return recettesValides[0];
  }

  render() {
    const { ingredientsSelectionnes } = this.props;

    // Cas où aucun ingrédient n'a encore été sélectionné
    if (ingredientsSelectionnes.length === 0) {
      return (
        <div className="recipe vide">
          <h2>Aucune recette pour l'instant</h2>
          <p>Sélectionnez au moins un ingrédient pour découvrir une recette.</p>
        </div>
      );
    }

    const recetteTrouvee = this.trouverRecette();

    // Cas où aucune recette ne correspond aux ingrédients sélectionnés
    if (!recetteTrouvee) {
      return (
        <div className="recipe vide">
          <h2>Aucune recette ne correspond</h2>
          <p>
            Aucune recette ne correspond à votre combinaison d'ingrédients.
            Essayez une autre sélection.
          </p>
          <p className="ingredients-courants">
            Ingrédients sélectionnés : {ingredientsSelectionnes.join(', ')}
          </p>
        </div>
      );
    }

    // Affichage de la recette trouvée
    return (
      <div className="recipe">
        <h2 className="titre-recette">{recetteTrouvee.nom}</h2>
        <p className="description-recette">{recetteTrouvee.description}</p>

        <h3>Ingrédients nécessaires :</h3>
        <ul className="liste-ingredients-requis">
          {recetteTrouvee.ingredientsRequis.map((ingredient) => (
            <li key={ingredient}>{ingredient}</li>
          ))}
        </ul>

        <h3>Étapes de préparation :</h3>
        <ol className="liste-etapes">
          {recetteTrouvee.etapes.map((etape, index) => (
            <li key={index}>{etape}</li>
          ))}
        </ol>
      </div>
    );
  }
}

export default Recipe;
