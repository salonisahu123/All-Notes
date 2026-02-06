import React, { useState } from 'react'

const Login = ({setToggleFrm}) => {

  const [loginFrm, setLoginFrm] = useState({
  email : "",
    password:""
  })
  const loginChange = (e)=>{
    // setLoginFrm(e.target.value);
    setLoginFrm({...loginFrm, [e.target.name]: e.target.value})  
  }
    const  loginSubmit = (e)=>{
      e.preventDefault()
      console.log(loginFrm);
    
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find((u)=> u.email === loginFrm.email && u.password === loginFrm.password);
      if(user){
        alert("Login Successful!");
        localStorage.setItem("loggedInUser", JSON.stringify(user))
      }else{
        alert("Invalid Credentials!")
      } 
  }
  
  return (
    <div className='w-[360px] bg-white rounded-2xl'>
        <form onSubmit={loginSubmit}>
      <div>
        <div className="h-13 bg-blue-500 text-white flex items-center justify-center">
          <h1 className="text-2xl font-bold">Login</h1>
        </div>

        <div className='m-5 border-2 border-gray-200 rounded pl-3 pr-3 pt-2 pb-2'>
          
          <div className='flex flex-col space-y-4'>

            <div className='flex flex-col'>
              <label className='text-[vw]'>Email address</label>
              <input onChange={loginChange}
              name='email'
              value={loginFrm.email}
                className='p-2 border-2 border-gray-200 rounded' type="email" placeholder='Enter email' />
              <p className='text-[14.5px] text-gray-400'>
                We"ll never share your email with anyone else.
              </p>
            </div>

            <div className='flex flex-col'>
              <label className='text-[vw]'>Password</label>
              <input onChange={loginChange}
              name='password'
              value={loginFrm.password}
               className='p-2 border-2 border-gray-200 w-full rounded' type="password" placeholder='Password' />
            </div>

            <div className='text-center'>
              <button className='bg-blue-500 p-2 text-white rounded font-extralight cursor-pointer'>
                Submit
              </button>
            </div>
            <p className='text-[vw]'>
              Don't have an accound? 
              <span  
              onClick={()=>setToggleFrm(false)}
              // onClick={() => setIsLogin(false)} 
              className='text-blue-500 font-semibold cursor-pointer'>Register</span></p>

          </div>
        </div>
      </div>
      </form>
    </div>
  )
}

export default Login



// import React, { useState } from 'react';

// const Login = ({ setIsLogin }) => {
//   const [data, setData] = useState({
//     email: "",
//     password: ""
//   });

//   const handleChange = (e) => {
//     setData({ ...data, [e.target.name]: e.target.value });
//   };

//     const handleSubmit = (e) => {
//     e.preventDefault();

//     const users = JSON.parse(localStorage.getItem("users")) || [];

//     // User find karein
//     const user = users.find(
//       (u) => u.email === data.email && u.password === data.password
//     );

//     if (user) {
//       alert("Login Successful!");
//       localStorage.setItem("loggedInUser", JSON.stringify(user)); // ✅ current user save
//     } else {
//       alert("Invalid Credentials!");
//     }
//   };

 
//   return (
//     <div className="w-[360px] bg-white p-6 rounded-2xl shadow-md">
//       <h1 className="text-2xl font-bold text-center mb-4">Login</h1>
//       <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
//         <input
//           type="email"
//           name="email"
//           placeholder="Enter Email"
//           value={data.email}
//           onChange={handleChange}
//           className="border p-2 rounded"
//         />
//         <input
//           type="password"
//           name="password"
//           placeholder="Enter Password"
//           value={data.password}
//           onChange={handleChange}
//           className="border p-2 rounded"
//         />
//         <button className="bg-blue-500 text-white p-2 rounded">Login</button>
//       </form>
//       <p className="text-center mt-3">
//         Don’t have an account?{" "}
//         <span 
//           onClick={() => setIsLogin(false)} 
//           className="text-blue-500 cursor-pointer">
//           Register here
//         </span>
//       </p>
//     </div>
//   );
// };

// export default Login;
