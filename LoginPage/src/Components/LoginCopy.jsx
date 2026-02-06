import React from 'react'
import { useForm } from 'react-hook-form';

const Login = (setToggle) => {
   
    let {register, handleSubmit,  reset} =  useForm()

    const onclick = (e)=>{
       console.log(e);
       reset()
       
        
    }
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gray-100">
      <div className=" w-[400px] bg-white shadow-lg rounded-2xl p-6 flex flex-col space-y-6">
        {/* Title */}
        <h1 className="text-2xl font-bold text-center  text-blue-500">Login here</h1>
        <form onSubmit={handleSubmit(onclick)}>
        {/* Inputs */}
        <div className="flex flex-col space-y-4">
          <input
          {...register("name")}
            type="text"
            placeholder="Name"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
          {...register("password")}
            type="password"
            placeholder="Password"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

        </div>

        {/* Button */}
        <button className="w-full bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-600 transition duration-200">
          Login
        </button>

        {/* Register link */}
        <p className="text-sm text-gray-600 text-center">
          Don't have an account?{" "}
          <span onClick={()=>setToggle((prev)=> !prev)} className="text-blue-500 hover:underline cursor-pointer">Register here</span>
        </p>
        </form>
      </div>
    </div>
  )
}

export default Login
