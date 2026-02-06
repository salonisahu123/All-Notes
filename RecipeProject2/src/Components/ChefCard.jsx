import React from 'react'

const ChefCard = ({el}) => {
  return (
    <div className="max-w-sm bg-white shadow-lg rounded-2xl  overflow-y-hidden scrollbar-hide transform">
      <div className="h-48 w-full">
        <img
          src={el.ChefImageURL || "https://via.placeholder.com/300x200"}
          alt="Chef"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="p-5 space-y-2">
        <h1 className="text-xl font-semibold text-gray-800">
          👨‍🍳 Chef Name: <span className="font-normal">{el.chefName}</span>
        </h1>
        <h2 className="text-gray-700 line-clamp-2">
          🍽️ Specialty: <span className="font-medium">{el.Specialty}</span>
        </h2>
        <h2 className="text-gray-700 line-clamp-2">
          ⏳ Experience: <span className="font-medium">{el.Experience}</span>
        </h2>
        <h2 className="text-gray-700 line-clamp-2">
          ⭐ Ratings: <span className="font-medium">{el.Ratings}</span>
        </h2>
        <div className="pt-3">
          <button className="w-full bg-gradient-to-r from-cyan-400 to-cyan-500 text-white font-semibold py-2 rounded-xl hover:bg-cyan-600 transition-all duration-300 cursor-pointer">
            Hire
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChefCard
  