import React, { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { MyStore } from '../Context/MyContext';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';

const RecipeForm = () => {
 const navigate =  useNavigate()
  const { recipes, setRecipes } = useContext(MyStore);
  const { register, handleSubmit, reset } = useForm();

  const formSubmit = (data) => {
    
    let updateRecipeArr = [...recipes, data]
    setRecipes(updateRecipeArr)
    // setRecipes((prev) => [...prev, data]);
    localStorage.setItem('recipes', JSON.stringify(updateRecipeArr))
    toast.success("Repice added successfully")
    navigate("/")
    reset();
     // Add a slight delay before navigation so toast is visible
    setTimeout(() => navigate("/"), 800);
  };

  return (
    <div className="h-[90vh] flex items-center justify-center bg-gradient-to-br ">
      <form
        onSubmit={handleSubmit(formSubmit)}
        className="bg-white mt-8 p-8 rounded-2xl shadow-xl w-[90%] max-w-md"
      >
        <h2 className="text-2xl font-bold text-center text-cyan-400 mb-4">
          Add a New Recipe
        </h2>

        {/* Recipe Name */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1 font-medium">Recipe Name</label>
          <input
            {...register('recipeName')}
            type="text"
            placeholder="Enter recipe name"
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
            required
          />
        </div>

        {/* Items Name */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1 font-medium">Items Name</label>
          <textarea
            {...register('itemsName')}
            placeholder="List items name..."
            className="w-full p-2 border border-gray-300 rounded-lg h-24 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            required
          ></textarea>
        </div>

        {/* Instructions */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1 font-medium">Instructions</label>
          <textarea
            {...register('instructions')}
            placeholder="Describe how to make the recipe..."
            className="w-full p-2 border border-gray-300 rounded-lg h-24 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            required
          ></textarea>
        </div>

        {/* Cooking Time */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1 font-medium">Cooking Time</label>
          <input
            {...register('cookingTime')}
            type="text"
            placeholder="Cooking Time (Minutes)"
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
            required
          />
        </div>

        {/* Image URL */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1 font-medium">Image URL</label>
          <input
            {...register('imageURL')}
            type="url"
            placeholder="Paste an image URL..."
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-cyan-400 text-white py-2 rounded-lg font-semibold hover:bg-cyan-600 transition-all"
        >
          Add Recipe
        </button>
      </form>
    </div>
  );
};

export default RecipeForm;
