import React from 'react'

const RecipeForm = () => {
  return (
    <div className="h-[91vh] w-[100vw] flex">
      <div
        className="h-full w-[50%] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/public/loginphoto.jpg')" }}>
        </div>

      <div className="h-full w-[50%]">
         <div className="h-[91vh] flex items-center justify-center bg-gradient-to-r  p-4">
      <div className="bg-white/80 backdrop-blur-md shadow-2xl rounded-2xl w-full max-w-md p-7">
        <h1 className="text-3xl font-bold text-center text-green-400 mb-3">
          🍽️ Add New Recipe
        </h1>

        <form className="space-y-4">
          {/* Recipe Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Recipe Name
            </label>
            <input
              type="text"
              placeholder="Enter recipe name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400"
            />
          </div>

          {/* Ingredients */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Ingredients
            </label>
            <textarea
              placeholder="List ingredients here..."
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400"
            ></textarea>
          </div>

          {/* Instructions */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Instructions
            </label>
            <textarea
              placeholder="Write the steps..."
              rows="4"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400"
            ></textarea>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Upload Image
            </label>
            <input
              type="file"
              accept="image/*"
              className="w-full border border-gray-300 rounded-lg p-2 cursor-pointer focus:outline-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-2 bg-green-400 hover:bg-green-500 text-white font-semibold rounded-lg transition duration-300"
          >
            Submit Recipe
          </button>
        </form>
      </div>
    </div>
      </div>
    </div>
  )
}

export default RecipeForm
