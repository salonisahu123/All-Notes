import React from 'react'
import { NavLink } from 'react-router'

const Navbaar = () => {
  return (
    <div className=" w-full bg-cyan-300 px-8 py-4 flex items-center justify-between shadow-md">
      {/* Left Logo or Icon */}
      <div className="flex items-center space-x-2">
        <div className="h-5 w-5 bg-red-600 rounded-full"></div>
        <h1 className="text-lg font-semibold text-gray-800">Recipe</h1>
      </div>

      {/* Navigation Links */}
      <nav className="flex space-x-6">
        <NavLink
          to={"/"}
          className={({ isActive }) =>
            isActive
              ? "text-red-500 font-bold border-b-2 border-red-500 pb-1"
              : "text-gray-800 hover:text-red-400 transition-colors duration-200"
          }
        >
          Home
        </NavLink>

        <NavLink
          to={"/Chef"}
          className={({ isActive }) =>
            isActive
              ? "text-red-500 font-bold border-b-2 border-red-500 pb-1"
              : "text-gray-800 hover:text-red-400 transition-colors duration-200"
          }
        >
          Chef
        </NavLink>

        <NavLink
          to={"/recipeForm"}
          className={({ isActive }) =>
            isActive
              ? "text-red-500 font-bold border-b-2 border-red-500 pb-1"
              : "text-gray-800 hover:text-red-400 transition-colors duration-200"
          }
        >
          Recipe Form
        </NavLink>
      </nav>
    </div>
  )
}

export default Navbaar
