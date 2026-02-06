import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../Components/Home'
import About from '../Components/About'
import ProdectDetails from '../Components/ProdectDetails'
import Prodect from '../Components/Prodect'
import Details from '../Components/Details'

const AppRouters = () => {
  return (
    <Routes>
        {/* step 2 rountes ke ander route banana , agar childer ke bhi childer banane hai to selfclosing tag ki jagah tag me convert kr do*/}
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>} />
      <Route path='/prodectDetails/:id' element={<ProdectDetails/>} />
      <Route path='/prodect' element={<Prodect/>}>
        <Route path='dets' element={<Details/>}/>
      </Route>
      <Route path='/details/:id' element={<Details/>}/>
    </Routes>
  )
}

export default AppRouters


