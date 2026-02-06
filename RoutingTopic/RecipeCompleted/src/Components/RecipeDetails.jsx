import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const RecipeDetails = ({ formDetail }) => {
  const { name } = useParams();
  const navigate = useNavigate();

  // Find the clicked recipe by name
  const recipe = formDetail.find((e) => e.Name === name);

  if (!recipe) {
    return <div className="text-center mt-10 text-red-500 text-xl">Recipe not found!</div>;
  }

  return (
    <div className="h-[89.5vh] bg-red-100 p-4 flex flex-col items-center">
      <div className="w-full h-fit max-w-3xl bg-white rounded-2xl shadow-xl mt-8 p-6 space-y-4">
        {/* Recipe Image */}
        <div className="w-fit h-[250px] rounded-2xl overflow-hidden shadow-lg mx-auto">
          <img
            src={recipe.Image}
            alt={recipe.Name}
            className="w-[300px] h-full object-cover object-bottom"
          />
        </div>

        <h1 className="text-3xl font-bold text-gray-800 text-center">{recipe.Name}</h1>
        <p className="text-gray-700 text-lg">
          <span className="font-semibold">Recipe Items:</span> {recipe.Items}
        </p>
        <p className="text-gray-700 text-lg">
          <span className="font-semibold">Ingredients:</span> {recipe.Ints}
        </p>
        <p className="text-gray-700 text-lg">
          <span className="font-semibold">Cooking Time:</span>{" "}
          <span className="text-emerald-600 font-semibold">{recipe.Time} min</span>
        </p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 px-6 py-2 bg-green-400 text-white font-semibold rounded-lg hover:bg-emerald-500 transition"
        >
          Go Back
        </button>
      </div>
    </div>
  );
};

export default RecipeDetails;
