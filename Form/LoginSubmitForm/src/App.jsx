import React, { useState } from 'react'
import Register from './Components/Register'
import Login from './Components/Login'


const App = () => {

  const [toggleFrm, setToggleFrm] = useState(true)

  return (
    <div className='h-screen w-screen bg-gray-100 flex items-center justify-center'>
      {/* <Register/> */}
      {/* <Login/> */}

        {toggleFrm ? <Login setToggleFrm={setToggleFrm} /> : <Register setToggleFrm={setToggleFrm}/>}


    </div>
  )
}

export default App



// import React, { useState } from 'react';
// import Login from './Components/Login';
// import Register from './Components/Register';

// const App = () => {
//   const [isLogin, setIsLogin] = useState(true); // true = Login page

//   return (
//     <div className="h-screen w-screen bg-gray-100 flex items-center justify-center">
//       {isLogin ? (<Login setIsLogin={setIsLogin}/>) :( <Register setIsLogin={setIsLogin} />)}
//     </div>
//   );
// };

// export default App;
