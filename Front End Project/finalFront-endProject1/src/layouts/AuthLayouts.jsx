import React, { useState } from 'react'
import Login from '../Components/Login'
import Register from '../Components/Register'

const AuthLayouts = () => {

    const [toggle, setToggle] = useState(false)
    

  return (
    <div>
        {
        toggle ? <Login setToggle={setToggle}/> : <Register setToggle={setToggle}/> 
        }
    </div>
  )
}

export default AuthLayouts