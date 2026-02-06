import React, { useState } from 'react'
import Form from './Components/Form'
import Card from './Components/Card'

const App = () => {
  // Bas state rakhi hai, localStorage remove kar diya
  const [data, setData] = useState([]);

  return (
    <div className='h-screen w-screen flex flex-col items-center justify-center'>
      <div>
        {/* Form ko setData pass kiya */}
        <Form setData={setData}/>       
      </div>

      <div className='w-full flex gap-10 p-10 overflow-auto whitespace-nowrap'>
        {data.map((elem, i) => (
          <Card key={i} elem={elem} />
        ))}
      </div>
    </div>
  )
}

export default App
