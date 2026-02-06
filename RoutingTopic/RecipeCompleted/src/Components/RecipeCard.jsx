import React from "react";
import { useNavigate } from "react-router-dom";

const RecipeCard = ({ recipe }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/RecipeDetails/${recipe.Name}`)}
      className="max-w-sm bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition duration-300 ease-in-out cursor-pointer"
    >
      <div className="h-48 w-full overflow-hidden">
        <img
          src={recipe.Image || "https://via.placeholder.com/400x300"}
          alt={recipe.Name || "Recipe"}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-5 space-y-2">
        <h1 className="text-xl font-semibold text-gray-800">{recipe.Name}</h1>
        <p className="text-gray-600 text-sm line-clamp-2">Recipe Items: {recipe.Items}</p>
        <p className="text-gray-600 text-sm line-clamp-2">Ingredients: {recipe.Ints}</p>
        <p className="text-gray-700 font-medium">
          Cooking Time:{" "}
          <span className="text-emerald-600 font-semibold">{recipe.Time} mins</span>
        </p>
      </div>
    </div>
  );
};

export default RecipeCard;
