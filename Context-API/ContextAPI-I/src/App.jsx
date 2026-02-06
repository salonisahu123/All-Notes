import React, { createContext, useState } from 'react'
import Comp1 from './Components/Comp1'
import Comp2 from './Components/Comp2'

export const DataContext = createContext(null)

const App = () => {

      const [data, setData] = useState("this is my important data")

  return (
    <DataContext.Provider value={[data, setData]}>
    <div className='p-10 bg-zinc-100 w-[70%] m-auto mt-[5%]'>
        <h1 className='text-2xl'>App Components</h1>
        <Comp1/>
        <Comp2/>
    </div>
    </DataContext.Provider>
  )
}

export default App