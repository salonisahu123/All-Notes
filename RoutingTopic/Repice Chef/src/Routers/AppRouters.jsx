import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Home from '../Components/Home'
import Chef from '../Components/chef'
import RecipeForm from '../Components/RecipeForm'


const AppRouters = () => {
  return (
    
    <div>
      <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/Chef' element={<Chef/>} />
          <Route path='/RecipeForm' element={<RecipeForm/>} />
      </Routes>
    </div>
    
  )
}

export default AppRouters