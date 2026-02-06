import React, { useState } from 'react'
import Login from '../Components/Login'
import Register from '../Components/Register'

const AuthLayout = () => {

    const [toggle, setToggle] = useState(true)

  return (
    <div>
        {toggle ? <Login /> : <Register/>
            
        }
    </div>
  )
}

export default AuthLayout