import React, { useState } from 'react'
import InputValue from './components/InputValue';
import Todos from './components/Todos';


const App = () => {
  const [todos, setTodos] = useState([])
  return (

    <div className='h-screen w-screen flex flex-col items-center justify-center'>
      <h1 className='text-4xl font-bold text-blue-400 mb-4'>To-do List</h1>
    <InputValue setTodos={setTodos} todos={todos}/>
    <Todos todos={todos}/>
    </div>
  )
}

export default App





// import React, {useState} from 'react'
// import InputValue from './components/InputValue'
// import Todos from './components/Todos'

// const App = () => {
//   const [todos, setTodos] = useState([])
//   return (

//     <div className='h-screen w-screen flex flex-col items-center justify-center'>
//       <h1 className='text-4xl font-bold text-blue-400 mb-4'>To-do List</h1>
//     <InputValue setTodos={setTodos}/>
//     <Todos todos={todos}/>
//     </div>
//   )
// }

// export default App