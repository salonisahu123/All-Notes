import React, { useState } from 'react'
import Form from './Components/Form'
import UserCard from './Components/UserCard'

const App = () => {
const [userdata, setuserData] = useState([])

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <Form setuserData={setuserData}/>
      <div className='flex gap-4 mt-8'>
        {userdata.map((data, index)=>(
          <UserCard key={index} data={data}/>
        ))}
      </div>
    </div>
  )
}

export default App
