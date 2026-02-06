import React from 'react'


const Register = () => {
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gray-100">
      <div className=" w-[400px] bg-white shadow-lg rounded-2xl p-6 flex flex-col space-y-6">
        {/* Title */}----------------------------
        <h1 className="text-2xl font-bold text-center  text-blue-500">Register here</h1>

        {/* Inputs */}
        <div className="flex flex-col space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="email"
            placeholder="email"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="password"
            placeholder="Password"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

        </div>

        {/* Button */}
        <button className="w-full bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-600 transition duration-200">
          Register
        </button>

        {/*Login link */}
        <p className="text-sm text-gray-600 text-center">
          Already have an account ? {" "}
          <span className="text-blue-500 hover:underline cursor-pointer">Login here</span>
        </p>
      </div>
    </div>
  )
}

export default Register