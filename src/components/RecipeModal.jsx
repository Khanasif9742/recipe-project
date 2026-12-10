import React from "react";
import "./Styles/RecipeModal.css";

const RecipeModal = ({ recipe, onClose }) => {
  if (!recipe) return null;

  // Get ingredients
  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];

    if (ingredient && ingredient.trim() !== "") {
      ingredients.push(
        `${measure ? measure : ""} ${ingredient}`.trim()
      );
    }
  }

  // Get instructions
  const steps = recipe.strInstructions
    ? recipe.strInstructions
        .split(/\n+/)
        .flatMap((text) => text.split(/(?<=[.!?])\s+/))
        .map((step) => step.trim())
        .filter((step) => step.length > 3)
    : [];

  return (
    <div className="modal" onClick={onClose}>

      <div
        className="modal-full"
        onClick={(e) => e.stopPropagation()}
      >

        {/* Close Button */}
        <button
          className="close-btn"
          onClick={onClose}
        >
          X
        </button>

        <div className="modal-body">

          {/* Recipe Image */}
          <div className="modal-image">
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
            />
          </div>

          {/* Recipe Details */}
          <div className="modal-details">

            <h2>{recipe.strMeal}</h2>

            {/* Category */}
            {recipe.strCategory && (
              <p>
                <strong>Category:</strong>{" "}
                {recipe.strCategory}
              </p>
            )}

            {/* Area */}
            {recipe.strArea && (
              <p>
                <strong>Area:</strong>{" "}
                {recipe.strArea}
              </p>
            )}

            {/* Ingredients */}
            {ingredients.length > 0 && (
              <div className="ingredients-section">

                <h3>Ingredients:</h3>

                <ul>
                  {ingredients.map((item, index) => (
                    <li key={index}>
                      {item}
                    </li>
                  ))}
                </ul>

              </div>
            )}

            {/* Instructions */}
            {steps.length > 0 && (
              <div className="instructions">

                <h3>Process:</h3>

                <ol>
                  {steps.map((step, index) => (
                    <li key={index}>
                      {step}
                    </li>
                  ))}
                </ol>

              </div>
            )}

           
            {recipe.strYoutube && (
              <div className="video-section">

                <a
                  href={recipe.strYoutube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="youtube-link"
                >
                  Watch on YouTube
                </a>

              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeModal;

