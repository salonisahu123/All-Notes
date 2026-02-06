import React, { useState } from 'react';

const InputValue = ({setTodos, todos}) => {
const [inpValue, setInpValue] = useState("")

const getInput = (e)=>{
  // console.log(e.target.value);
  setInpValue(e.target.value);
  
}

const getData =()=>{
  console.log(inpValue);
  setTodos(prev =>[...todos, inpValue])
  setInpValue("")
}


  return (
    <div className="flex items-center justify-center gap-3 p-4">
      <input
        onChange={getInput}
        value={inpValue}
        type="text"
        placeholder="Enter your todos..."
        className="w-64 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button onClick={getData}
       className="flex flex-col px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-600 transition"
      >
        Add now
      </button>
    </div>
  );
};

export default InputValue;



// import React, { useState } from 'react';

// const InputValue = ({ setTodos }) => {
//   const [inpValue, setInpValue] = useState('');

//   const getData = () => { 
//     console.log(inpValue)
//     setTodos(chcha =>[...chcha ,inpValue]);
//     setInpValue("");
//   };

//   return (
//     <div className="flex items-center justify-center gap-3 p-4">
//       <input
//         onChange={(e) => setInpValue(e.target.value)}
//         value={inpValue}
//         type="text"
//         placeholder="Enter your todos..."
//         className="w-64 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//       />

//       <button
//         onClick={getData}
//         className="px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-600 transition"
//       >
//         Add now
//       </button>
//     </div>
//   );
// };

// export default InputValue;
