import React from 'react'
import { NavLink } from 'react-router'

const Navbaar = () => {
  return (
    <div className=' font-bold text-white text-[20px] bg-green-400 p-5 flex items-center justify-between'>
      <div>    
      <h1>Recipe</h1>
      </div>
    <nav className='flex gap-5'>
      
      <NavLink className={({isActive}) =>
      isActive ? "text-red-400" : "text-white"
      } to={'/'}>Home</NavLink>
      <NavLink className={({isActive}) =>
      isActive ? "text-red-400" : "text-white"
      } to={'/Chef'}>Chef</NavLink>
      <NavLink className={({isActive}) =>
      isActive ? "text-red-400" : "text-white"
      } to={'/RecipeForm'}>RecipeForm</NavLink>
    </nav>
    <div>
      <button>Singin</button>
    </div>
    </div>
  )
}

export default Navbaar