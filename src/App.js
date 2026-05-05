// Composant principal App
// C'est un composant de classe qui :
//  - gère l'état contenant la liste des ingrédients sélectionnés
//  - implémente la méthode handleChange pour ajouter/retirer un ingrédient
//  - transmet les données aux composants IngredientSelector et Recipe via les props
import React, { Component } from 'react';
import './App.css';
import IngredientSelector from './IngredientSelector';
import Recipe from './Recipe';
import { ingredientsDisponibles } from './recettes';

class App extends Component {
  constructor(props) {
    super(props);

    // État initial : aucun ingrédient n'est sélectionné au démarrage
    this.state = {
      ingredientsSelectionnes: []
    };

    // Liaison du contexte (this) pour la méthode handleChange
    this.handleChange = this.handleChange.bind(this);
  }

  // Méthode handleChange
  // Appelée quand l'utilisateur coche ou décoche un ingrédient.
  // - Si estCoche est vrai : on ajoute l'ingrédient à la liste.
  // - Sinon : on le retire de la liste.
  handleChange(ingredient, estCoche) {
    this.setState((etatPrecedent) => {
      let nouvelleListe;

      if (estCoche) {
        // Ajout de l'ingrédient (en évitant les doublons)
        nouvelleListe = [...etatPrecedent.ingredientsSelectionnes, ingredient];
      } else {
        // Retrait de l'ingrédient
        nouvelleListe = etatPrecedent.ingredientsSelectionnes.filter(
          (i) => i !== ingredient
        );
      }

      return { ingredientsSelectionnes: nouvelleListe };
    });
  }

  render() {
    const { ingredientsSelectionnes } = this.state;

    return (
      <div className="App">
        <header className="entete">
          <h1>Mes Recettes</h1>
          <p>
            Cochez les ingrédients que vous avez et découvrez la recette à préparer !
          </p>
        </header>

        <main className="contenu-principal">
          {/* Composant pour afficher la liste des ingrédients à cocher */}
          <IngredientSelector
            ingredientsDisponibles={ingredientsDisponibles}
            ingredientsSelectionnes={ingredientsSelectionnes}
            onIngredientChange={this.handleChange}
          />

          {/* Composant pour afficher la recette correspondante */}
          <Recipe ingredientsSelectionnes={ingredientsSelectionnes} />
        </main>

        <footer className="pied-de-page">
          <p>TP React - Composants de classe (sans hooks)</p>
        </footer>
      </div>
    );
  }
}

export default App;
