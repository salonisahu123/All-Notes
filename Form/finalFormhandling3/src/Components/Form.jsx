import React, { useState } from "react";

const Form = ({setUserdata}) => {
    const [formdata, setFormdata] = useState({
        name: "",
        email: "",
        password: "",
        mobile: "",
        image: ""
    })

    const handlechange = (e)=>{
        setFormdata({...formdata, [e.target.name] : e.target.value})
        // console.log(formdata);    
    }
const [submitted, setSubmitted] = useState("")
    const handleSubmit =(e)=>{
        e.preventDefault()
        // setSubmitted([...submitted, formdata])
        setUserdata((prev)=>[...prev, formdata]  )
        setFormdata({
        name: "",
        email: "",
        password: "",
        mobile: "",
        image: ""
    })
    }

  return (
    <div className="h-screen  flex justify-center items-center bg-gray-100">
      <form  onSubmit={handleSubmit}
      className="bg-white shadow-lg rounded-2xl p-8 w-96 space-y-5">
        <h1 className="text-2xl font-bold text-center text-gray-700">
          Register Form
        </h1>

        {/* Name */}
        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium text-gray-600">Name:</label>
          <input 
          onChange={handlechange}    
          name="name"
          value={formdata.name}
            type="text"
            placeholder="Enter your name"
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Email */}
        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium text-gray-600">Email:</label>
          <input
          onChange={handlechange}
          value={formdata.email}
          
          name="email"
            type="email"
            placeholder="Enter your email"
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Password */}
        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium text-gray-600">
            Password:
          </label>
          <input
          onChange={handlechange} 
          value={formdata.password}

          name="password"
            type="password"
            placeholder="Enter your password"
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Mobile */}
        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium text-gray-600">
            Mobile:
          </label>
          <input
          onChange={handlechange}
          value={formdata.mobile}

          name="mobile"
            type="text"
            placeholder="Enter your mobile"
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Image */}
        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium text-gray-600">
            Image URL:
          </label>
          <input
          onChange={handlechange}
          value={formdata.image}
          name="image"
            type="url"
            placeholder="Enter your image URL"
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg font-medium hover:bg-blue-600 transition-all duration-200"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default Form;
