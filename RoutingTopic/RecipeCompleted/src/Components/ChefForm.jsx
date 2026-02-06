import React from 'react'
import { useState } from "react";
import { useNavigate } from "react-router";

const ChefForm =({setChefCardData}) => {
  const navigate =  useNavigate()

  const [data, setData] = useState({
    Name: "",
    Ints: "",
    Items: "",
    Time: "",
    Image: "",
  });

  const ClickEvenet = (e)=>{
    setData({...data, [e.target.name ]: e.target.value});  
  }
const handleSubmit = (e) => {
  e.preventDefault();
  setChefCardData((prev) => [...prev, data]);
  
  // ✅ After adding, go back to Chef list
  navigate("/Chef");

  // 🧹 Clear form fields
  setData({
    Name: "",
    Ints: "",
    Items: "",
    Time: "",
    Image: "",
  });
};


  return (
    <div className="h-[80vh] flex items-center justify-center bg-gradient-to-br m-5 ">
      <div className="h-full md:w-[30%] bg-white shadow-2xl rounded-2xl p-8 ">
        <h1 className="text-3xl font-bold text-green-500 text-center mb-5">
          Add a New Chef
        </h1>

        <form onSubmit={handleSubmit} className="space-y-2">
          {/* Recipe Name */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Chef Name
            </label>
            <input
              onChange={ClickEvenet}
              value={data.Name}
              name="Name"
              type="text"
              placeholder="Enter chef name"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Recipe Items */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">
               Chef Speacility
            </label>
            <textarea
              rows={3}
              onChange={ClickEvenet}
              value={data.Items}
              name="Items"

              placeholder="speciality"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Experience */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Experience
            </label>
            <textarea
              rows={2}
              onChange={ClickEvenet}
              value={data.Ints}
              name="Ints"
              placeholder="Experience "
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Ratings */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">
               Ratings
            </label>
            <input
              type="number"
              onChange={ClickEvenet}
              value={data.Time}
              name="Time"
              placeholder="Ratings"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Image URL */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Chef Image URL
            </label>
            <input
              type="url"
              onChange={ClickEvenet}
              value={data.Image}
              name="Image"
              placeholder="Image URL"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Submit Button */}
          <div className="text-center mb-2">
            <button
              type="submit"
              className="bg-green-400 hover:bg-green-500 text-white font-bold py-2 px-6 rounded-lg transition duration-300 "
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};


export default ChefForm