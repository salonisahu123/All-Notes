import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="h-20 flex items-center  bg-gray-800 p-4 shadow-md">
      <ul className="flex  space-x-9 text-[25px] ">
        <li>
          <NavLink 
            to="/" 
            className={({ isActive }) =>
              isActive ? "text-red-400 font-bold" : "text-white hover:text-red-300"
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/about" 
            className={({ isActive }) =>
              isActive ? "text-red-400 font-bold" : "text-white hover:text-red-300"
            }
          >
            About
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/prodect" 
            className={({ isActive }) =>
              isActive ? "text-red-400 font-bold" : "text-white hover:text-red-300"
            }
          >
            Prodect
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
