import React from 'react'
import RecipeForm from './Components/RecipeForm'
import AppRouters from './router/AppRouters'
import Navbaar from './router/Navbaar'
const App = () => {
  return (
    <div >
      <Navbaar />
      <AppRouters/>
    </div>
  )
}

export default App