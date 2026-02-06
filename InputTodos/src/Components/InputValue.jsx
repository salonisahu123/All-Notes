import React, { useState } from 'react'

const InputValue = ({ addTodo }) => {
  const [input, setInput] = useState("")

  const handleAdd = () => {
    addTodo(input)
    setInput("") // clear after adding
  }

  return (
    <div className="flex items-center justify-center gap-3 p-5">
      <input type="text" value={input} onChange={(e) => setInput(e.target.value)}
        placeholder="Enter your todo..." 
        className="w-[300px] px-4 py-3 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md text-black placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-lg"
      />
      
      <button 
        onClick={handleAdd}
        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 active:scale-95 font-semibold rounded-2xl text-white shadow-md transition-all duration-200"
      >
        Add Now
      </button>
    </div>
  )
}

export default InputValue
