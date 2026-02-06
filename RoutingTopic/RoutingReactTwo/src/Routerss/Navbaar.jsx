import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
    
  return (
    <div>
      <nav className='h-20 bg-black pl-10 pr-10 text-white flex items-center justify-between'>
        <div >
        <h1 className='text-5xl font-bold'>Food <span className='text-yellow-300 text-6xl  '>.</span> </h1>
        </div>
        <div className='flex gap-12 uppercase  font-semibold text-2xl'>

        <NavLink to="/">Recipes</NavLink>
        <NavLink to="/popular">Popular</NavLink>
        <NavLink to="/meatSeafood">Meat & Seafood</NavLink>
        <NavLink to="/healthyDiet">Healthy & Diet</NavLink>
        <NavLink to="/holidays">Holidays</NavLink>
        <NavLink to="/cuisine">Cuisine</NavLink>
        <NavLink to="/seasonal">Seasonal</NavLink>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
