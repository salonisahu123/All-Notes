import React from 'react'
import { Outlet, useNavigate } from 'react-router'

const Prodect = () => {

  const naviget = useNavigate()

  return (
    <div>
      <h1>me Prodect hu</h1>
      <button onClick={()=> naviget("/prodect/dets")}>children ko dikhao</button>
      <Outlet/>
    </div>
  )
}

export default Prodect