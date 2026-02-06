import React from 'react'

const Todos = ({ todos }) => {
  return (
    <div className="flex flex-col w-80 min-h-40 bg-white shadow-lg rounded-2xl p-4 border border-gray-200">
      <h1 className="text-xl font-bold text-gray-800 mb-3 text-center">Todos</h1>

      {todos.length === 0 ? (
        <p className="text-gray-500 text-center">No todos yet....</p>
      ) : (
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          {todos.map((todo, index) => (
            <li key={index}>{todo}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Todos












// import React from 'react';

// const Todos = ({ todos }) => {
//   return (
//     <div className="flex flex-col w-80 min-h-40 bg-white shadow-lg rounded-2xl p-4 border border-gray-200 ">
//       <h1 className="text-xl font-bold text-gray-800 mb-3 text-center">Todos</h1>
//       <ul className="list-disc pl-5 space-y-1 text-gray-700">
//         {todos.length === 0 ? (
//           <li className="text-gray-400 italic">No todos yet</li>
//         ) : (
//           todos.map((todo, index) => <li key={index}>{todo}</li>)
//         )}
//       </ul>
//     </div>
//   );
// };

// export default Todos;
