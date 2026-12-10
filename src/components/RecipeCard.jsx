import React from "react";
import "./Styles/RecipeCard.css";

const RecipeCard = ({ Recipe , selected}) => {
  return (
    <div className="recipe-card" onClick={() => selected(Recipe)}>
       <img  src={Recipe.strMealThumb}
        alt={Recipe.strMeal}/>
     

      <h3>{Recipe.strMeal}</h3>

      <p>{Recipe.strCategory}</p>
    </div>
  );
};

export default RecipeCard;



