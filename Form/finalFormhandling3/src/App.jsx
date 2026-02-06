import React, { useState } from 'react'
import Form from './Components/Form'
import UserCard from './Components/UserCard'

const App = () => {
  const [userdata, setUserdata] = useState([])
  console.log(userdata);

  const handleDelete = (id)=>{
    let filteredUserdata = userdata.filter((elem, i) => i !== id)
    setUserdata(filteredUserdata)
  }
  
  return (
    <div >
     <div>
      <Form setUserdata={setUserdata}/>
      <div className='w-full flex gap-10 bg-gray-100 p-10 overflow-auto whitespace-nowrap'>
        {userdata.map((data, index)=>{
          return  <UserCard key={index} data={data} id={index} handleDelete={handleDelete}/>
})}
      </div>
     </div>
    </div>
  )
}

export default App