// ChefCard.jsx
import React from 'react'

const ChefCard = ({ chef }) => {
  return (  // ✅ added return
    <div className="w-80 bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition duration-300 ease-in-out cursor-pointer">
      <div className="h-48 w-full overflow-hidden">
        <img
          src={chef.Image || "https://via.placeholder.com/400x300"}
          alt={chef.Name || "Chef"}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-5 space-y-2">
        <h1 className="text-xl font-semibold text-gray-800">{chef.Name}</h1>
        <p className="text-gray-600 text-sm">Speciality: {chef.Items}</p>
        <p className="text-gray-600 text-sm">Experience: {chef.Ints}</p>
        <p className="text-gray-700 font-medium">
          Ratings:{" "}
          <span className="text-emerald-600 font-semibold">{chef.Time}</span>
        </p>
        <button className="px-4 py-2 text-xl text-white bg-green-600/70 rounded-xl w-full">
          Hire now
        </button>
      </div>
    </div>
  )
}

export default ChefCard
