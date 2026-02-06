import React, { useState } from 'react'
import InputValue from './Components/InputValue'
import Todos from './Components/Todos'
import TextTodo from './Components/TextTodo'

const App = () => {
  const [todos, setTodos] = useState([])


  const addTodo = (newTodo) => {
    if (newTodo.trim() !== "") {
      setTodos([...todos, newTodo])
    }
  }

   const deleteTodo = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index)
    setTodos(updatedTodos)
  }


  return (
    <div className='h-screen w-screen flex flex-col items-center justify-center'>
      <TextTodo />
      <InputValue addTodo={addTodo} />
      <Todos todos={todos} deleteTodo={deleteTodo}  />
    </div>
  )
}
export default App
