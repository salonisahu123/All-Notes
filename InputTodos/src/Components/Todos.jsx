import React from 'react'

const Todos = ({ todos, deleteTodo } ) => {
  
  return (
    <div className="flex flex-col items-center justify-start w-[25%] min-h-[300px] border-2 border-gray-300 rounded-lg shadow-md p-4 overflow-y-auto">
      <h1 className="text-xl font-bold text-gray-800 mb-4 text-center">Todos</h1>
      
     
      {todos.length === 0 ? ( <p className=" text-gray-500">No todos yet....</p>): ( <ul className="w-full  gap-5 space-y-2">{todos.map((todos, index) =>(
        <li key={index} className=" px-4 py-2 bg-blue-100 flex items-center justify-between text-gray-800 rounded-lg shadow-sm">{todos} <button onClick={() => deleteTodo(index)} className='bg-red-500 px-4 py-1 text-white rounded text-[13px]'>Delete</button></li>
      ))}</ul> )}


    </div>
  )
}

export default Todos
