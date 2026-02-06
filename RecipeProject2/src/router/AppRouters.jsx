import React from 'react'
import { Route, Routes } from 'react-router'
import Home from '../Components/Home'
import Chef from '../Components/Chef'
import RecipeForm from '../Components/RecipeForm'
import RecipeDetail from '../Components/RecipeDetail'
import ChefForm from '../Components/ChefForm'


const AppRouters = () => {
  return (
    <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Chef' element={<Chef/>}/>
        <Route path='/ChefForm' element={<ChefForm/>}/>
        <Route path='/RecipeForm' element={<RecipeForm/>}/>
<Route path="/RecipeDetail/:name" element={<RecipeDetail />} />

    </Routes>
  )
}

export default AppRouters