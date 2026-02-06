import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ use react-router-dom (not 'react-router')

const RecipeCard = ({ elem }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/RecipeDetail/${elem.name}`)} // ✅ corrected path and property case
      className="max-w-sm bg-white rounded-2xl shadow-xl overflow-hidden  cursor-pointer"
    >
      <div className="h-48 w-full overflow-hidden">
        <img
          src={elem.imageURL || "https://via.placeholder.com/300x200"}
          alt={elem.name || "Recipe Image"}
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className="p-5 space-y-2">
        <h1 className="text-xl font-semibold text-gray-800">
          🍲 Recipe Name: <span className="font-normal">{elem.recipeName}</span>
        </h1>
        <p className="text-gray-600 text-sm">
          🧂 Items: <span className="font-medium">{elem.itemsName}</span>
        </p>
        <p className="text-gray-600 text-sm">
          📖 Instructions:{" "}
          <span className="font-medium">{elem.instructions}</span>
        </p>
        <p className="text-gray-700 font-medium">
          ⏱️ Cooking Time:{" "}
          <span className="text-emerald-600 font-semibold">
            {elem.cookingTime} mins
          </span>
        </p>
      </div>
    </div>
  );
};

export default RecipeCard;
