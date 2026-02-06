import {Route, Routes } from 'react-router'
import MeatSeafood from '../Components/MeatSeafood'
import Popular from '../Components/Popular'
import HealthyDiet from '../Components/HealthyDiet'
import Holidays from '../Components/Holidays'
import Cuisine from '../Components/Cuisine'
import Seasonal from '../Components/Seasonal'
import Recipes from '../Components/Recipes'

const RoutesRoute = () => {
    
  return (
    <div>
    <Routes>
      <Route path='/' element={<Recipes/>}/> 
      <Route path='/Popular' element={<Popular/>} />
      <Route path='/MeatSeafood' element={<MeatSeafood/>}/>
      <Route path='/HealthyDiet' element={<HealthyDiet/>}/>
      <Route path='/Holidays' element={<Holidays/>}/>
      <Route path='/Cuisine' element={<Cuisine/>}/>
      <Route path='/Seasonal' element={<Seasonal/>}/>     
    </Routes>
    </div>
  )
}

export default RoutesRoute