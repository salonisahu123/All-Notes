import React, { useState } from 'react'

function Form({setData}) {

  const [formdata, setFormdata] = useState({    //step 1
    name:"",
    email:"",
    password:""
  })

  const handleChange = (e)=>{          //step -3
    setFormdata({...formdata , [e.target.name] : e.target.value});
    
  }

  const handleSubmit = (e)=>{       //step 5
    e.preventDefault();
  setData((prev) => {
      const updatedData = [...prev, formdata];
      // 2. localStorage me save karna
      // localStorage.setItem("formdata", JSON.stringify(updatedData));
      return updatedData;
    });
    setFormdata({
      name:"",
      email:"",
      password:""
    })

  }
  return (
    <div className='bg-white p-5 rounded-lg shadow-lg w-[300px]'>
      <h1 className='text-blue-500 font-bold text-xl text-center mb-5'>
        User Form
      </h1>
      <form  onSubmit={handleSubmit}        //step 4 
      className='space-y-3'>
        <div>
          <label className="block font-medium mb-1">Name :</label>
          <input  onChange={handleChange}         //step 2
            name='name' //step --3
            value={formdata.name}  //step ---3
            type="text"
            required
            placeholder='Enter your name'
            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400'
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Email :</label>
          <input onChange={handleChange}         //step 2
            name='email' //step 3
            value={formdata.email}  //step 3
            type="email"
            required
            placeholder='Enter your email'
            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400'
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Password :</label>
          <input onChange={handleChange}         //step 2
            name='password' //step 3
            value={formdata.password}  //step 3
            type="password"
            required
            placeholder='Enter your password'
            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400'
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className='w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition duration-200'
        >
          Submit
        </button>
      </form>
    </div>
  )
}

export default Form
