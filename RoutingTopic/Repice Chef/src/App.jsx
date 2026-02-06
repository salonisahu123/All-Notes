import React from 'react'
import AppRouters from './Routers/AppRouters'
import Navbaar from './Routers/Navbaar'

const App = () => {
  return (
    <div>
      <Navbaar/>
      <AppRouters/>
    </div>
  )
}

export default App