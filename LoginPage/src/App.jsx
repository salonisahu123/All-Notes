import React from 'react'


import { useState } from 'react'
import LoginCopy from './Components/LoginCopy'
import RegisterCopy from './Components/RegisterCopy'

const App = () => {
  const [toggle, setToggle] = useState(true)
  const [userdata, setUserData] = useState([])
  return (
    <div className='h-screen w-screen flex items-center justify-center bg-gray-100'>
      {toggle ? (
        <LoginCopy setToggle={setToggle}/>

      ) : (
        <RegisterCopy setToggle={setToggle} />
        
      )}
    </div>
  )
}

export default App