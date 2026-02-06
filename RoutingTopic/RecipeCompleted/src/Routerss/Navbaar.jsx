import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
    
  return (
    <div>
      <nav className='h-20 bg-green-400 pl-10 pr-10 text-white flex items-center justify-between'>
        <div >
        <h1 className='text-4xl '>Recipes</h1>
        </div>
        <div className='flex gap-12 font-semibold text-2xl'>

        <NavLink to="/">Home</NavLink>
        <NavLink to="/Chef">Chef</NavLink>
        <NavLink to="/AddRecipe">Add Recipe</NavLink>

        </div>

        <button className='text-2xl'>Signin</button>
      </nav>
    </div>
  )
}

export default Navbar
