import React from 'react'
import  { useState } from 'react'

const Counter = () => {
  const [count, setcount] = useState(0)

  return (
    <div className="h-[300px] w-[320px] bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl shadow-xl flex flex-col items-center justify-between p-6">  
      <h1 className="text-8xl font-extrabold text-white drop-shadow-md">
        {count}
      </h1>
      <div className="flex gap-6 mt-4">
        <button onClick={()=>setcount(count + 1) } className="bg-green-500 hover:bg-green-600 text-white font-bold px-5 py-2 rounded-xl shadow-md transition">
          +
        </button>
        <button onClick={()=>setcount(count - 1) } className="bg-red-500 hover:bg-red-600 text-white font-bold px-5 py-2 rounded-xl shadow-md transition">
          -
        </button>   
      </div>
    <button onClick={()=>setcount(0) } className="bg-gray-00 hover:bg-blue-600 text-white font-bold px-20 py-1 rounded-xl shadow-xl transition">
         reset 
        </button>
     
    </div>
  )
}

export default Counter
