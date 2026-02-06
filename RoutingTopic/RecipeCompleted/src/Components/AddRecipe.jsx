import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddRecipe = ({ setFormDetail }) => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    Name: "",
    Ints: "",
    Items: "",
    Time: "",
    Image: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormDetail((prev) => [...prev, data]);
    localStorage.setItem("recipes", JSON.stringify([...JSON.parse(localStorage.getItem("recipes") || "[]"), data]));
    navigate("/");
    setData({
      Name: "",
      Ints: "",
      Items: "",
      Time: "",
      Image: "",
    });
  };

  return (
    <div className="h-[80vh] flex items-center justify-center bg-gradient-to-br m-5">
      <div className="h-full md:w-[30%] bg-white shadow-2xl rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-green-500 text-center mb-5">
          Add a New Recipe
        </h1>

        <form onSubmit={handleSubmit} className="space-y-2">
          {["Name", "Items", "Ints", "Time", "Image"].map((field) => (
            <div key={field}>
              <label className="block mb-1 font-medium text-gray-700">
                {field === "Ints"
                  ? "Ingredients"
                  : field === "Items"
                  ? "Recipe Items"
                  : field === "Time"
                  ? "Cooking Time (Minutes)"
                  : field === "Image"
                  ? "Recipe Image URL"
                  : "Recipe Name"}
              </label>

              {field === "Items" || field === "Ints" ? (
                <textarea
                  rows={field === "Items" ? 3 : 2}
                  name={field}
                  value={data[field]}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                  placeholder={`Enter ${field.toLowerCase()}`}
                />
              ) : (
                <input
                  type={field === "Time" ? "number" : field === "Image" ? "url" : "text"}
                  name={field}
                  value={data[field]}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                  placeholder={`Enter ${field.toLowerCase()}`}
                />
              )}
            </div>
          ))}

          <div className="text-center mb-2">
            <button
              type="submit"
              className="bg-green-400 hover:bg-green-500 text-white font-bold py-2 px-6 rounded-lg transition duration-300"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddRecipe;
