import React from 'react'
import {useForm} from 'react-hook-form'

const Form = ({setuserData}) => {
  const {register, handleSubmit, reset} = useForm()

  const onsubmit = (data)=>{
    // console.log(data);
    setuserData((prev)=>[...prev, data])
    reset()
    
  }

  return (
    <div className="flex items-center justify-center">
      <div className="w-[350px] bg-white p-6 rounded-2xl shadow-lg space-y-5">
        <form onSubmit={handleSubmit(onsubmit)}>
            <h1 className="text-2xl font-bold text-center text-gray-700">Register Form</h1>

            {/* Name */}
            <div className="flex flex-col space-y-1">
              <label className="text-gray-600 font-medium">Name:</label>
              <input 
                {...register("name")}
                type="text"
                required
                placeholder="Enter your name"
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col space-y-1">
              <label className="text-gray-600 font-medium">Email:</label>
              <input
                {...register("email")}
                type="email"
                required
                placeholder="Enter your email"
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />

            </div>

            {/* Password */}
            <div className="flex flex-col space-y-1 mb-4">
              <label className="text-gray-600 font-medium">Password:</label>
              <input
                {...register("password")}
                type="password"
                required
                placeholder="Enter your password"
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Submit Button */}
            <button className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">
              Submit
            </button>
        </form>
      </div>
    </div>
  )
}

export default Form
