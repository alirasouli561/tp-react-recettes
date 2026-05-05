// Composant IngredientSelector
// Affiche les ingrédients disponibles sous forme de cases à cocher
// et notifie le parent à chaque modification via onIngredientChange.
import React, { Component } from 'react';

class IngredientSelector extends Component {
  gererChangement = (evenement) => {
    const ingredient = evenement.target.value;
    const estCoche = evenement.target.checked;
    this.props.onIngredientChange(ingredient, estCoche);
  };

  render() {
    const { ingredientsDisponibles, ingredientsSelectionnes } = this.props;

    return (
      <div className="ingredient-selector">
        <h2>Choisissez vos ingrédients</h2>
        <ul className="liste-ingredients">
          {ingredientsDisponibles.map((ingredient) => (
            <li key={ingredient} className="item-ingredient">
              <label>
                <input
                  type="checkbox"
                  value={ingredient}
                  checked={ingredientsSelectionnes.includes(ingredient)}
                  onChange={this.gererChangement}
                />
                <span className="nom-ingredient">{ingredient}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default IngredientSelector;
