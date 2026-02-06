import React from 'react'
import AppRouters from './routers/AppRouters'
import Navbar from './routers/Navbar'

const App = () => {
  return (
    <div> 
      <Navbar/>
      <AppRouters/>
      
    </div>
  )
}

export default App