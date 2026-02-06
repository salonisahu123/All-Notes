import React, { useState } from 'react'

const Register = ({setToggleFrm}) => {
  const [data, setData] = useState({
    email: "",
    password : "",
    comfirmPassword : ""
  })

 const handleEvent = (e) => {
  setData((prev) => ({
    ...prev,[e.target.name]: e.target.value  }));
};

  const handleSubmit = (e)=>{
   e.preventDefault()
    console.log(data);
    setData({email: "",
    password : "",
    comfirmPassword : ""})

    if(data.password !== data.comfirmPassword){
      alert("Passwords do not match")
      return;
    }
    
    const users = JSON.parse(localStorage.getItem("users")) || [];
  
    
//     // New user add karein
    users.push({ email: data.email, password: data.password });

    localStorage.setItem("users", JSON.stringify(users));
    alert("Registeation successful! Please login.");
    setToggleFrm(true);

    const userExists = users.find((e)=> e.email === data.email);
    if(userExists){
      alert("user already exists!");
      return;

    }
 

    
  }


  return (
    <div className='w-[360px] bg-white rounded-2xl'>
      <div>
        <form onSubmit={handleSubmit}>
        <div className="h-13 bg-blue-500 text-white flex items-center justify-center">
          <h1 className="text-2xl font-bold">Register</h1>
        </div>

        <div className='m-5 border-2 border-gray-200 rounded pl-3 pr-3 pt-2 pb-2'>
          
          <div className='flex flex-col space-y-4'>
            <div className='flex flex-col'>
              <label className='text-[vw]'>Email address</label>
              <input onChange={handleEvent}
              value={data.email}
              name='email'
               className='p-2 border-2 border-gray-200 rounded' type="email" placeholder='Enter email' />
              <p className='text-[14.5px] text-gray-400'>
                We"ll never share your email with anyone else.
              </p>
            </div>

            <div className='flex flex-col'>
              <label className='text-[vw]'>Password</label>
              <input onChange={handleEvent}
              value={data.password}
              name='password'
               className='p-2 border-2 border-gray-200 w-full rounded' type="password" placeholder='Password' />
            </div>

            <div className='flex flex-col'>
              <label className='text-[vw]'>ConfirmPassword</label>
              <input onChange={handleEvent}
              value={data.comfirmPassword}
              name='comfirmPassword'
               className='p-2 border-2 border-gray-200 w-full rounded' type="text" placeholder='Confirm Password' />
            </div>

            <div className='text-center'>
              <button className='bg-blue-500 p-2 text-white rounded font-extralight cursor-pointer'>
                Register
              </button>
            </div>
            <p className='text-[vw]'>Already have an accound?
            <span onClick={()=>setToggleFrm(true)} 
            //  onClick={() => setIsLogin(true)}  
            className='text-blue-500 font-semibold cursor-pointer'>Login here</span></p>

          </div>
        </div>
        </form>
      </div>
    </div>
  )
}

export default Register




// import React, { useState } from 'react';

// const Register = ({ setIsLogin }) => {

//   const [data, setData] = useState({
//     email: "",
//     password: "",
//     confirmPassword: ""
//   });

//   const handleChange = (e) => {
//     setData({ ...data, [e.target.name]: e.target.value });
//   };

//    const handleSubmit = (e) => {
//     e.preventDefault();

//     if (data.password !== data.confirmPassword) {
//       alert("Passwords do not match!");
//       return;
//     }
  
//     // Pehle se saved users nikale
//     const users = JSON.parse(localStorage.getItem("users")) || [];

//     // Check agar user already exist hai
//     const userExists = users.find((u) => u.email === data.email);
//     if (userExists) {
//       alert("User already exists!");
//       return;    
//     }

//     // New user add karein
//     users.push({ email: data.email, password: data.password });

//     // Save localStorage me
//     localStorage.setItem("users", JSON.stringify(users));

//     alert("Registration successful! Please login.");
//     setIsLogin(true); // login page par bhej do
//   };

//   return (
//     <div className="w-[360px] bg-white p-6 rounded-2xl shadow-md">
//       <h1 className="text-2xl font-bold text-center mb-4">Register</h1>
//       <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
//         <input
//           type="email"
//           name="email"
//           value={data.email}
//           onChange={handleChange}
//           placeholder="Enter Email"className="border p-2 rounded"/>
//         <input
//           type="password"
//           name="password"
//           value={data.password}
//           onChange={handleChange}
//           placeholder="Enter Password"className="border p-2 rounded"/>
//         <input
//           type="password"
//           name="confirmPassword"
//           value={data.confirmPassword}
//           onChange={handleChange}
//           placeholder="Confirm Password"className="border p-2 rounded"/>

//         <button className="bg-blue-500 text-white p-2 rounded">Register</button>
//       </form>
//       <p className="text-center mt-3">
//         Already have an account?{" "}
//         <span 
//           onClick={() => setIsLogin(true)} 
//           className="text-blue-500 cursor-pointer">
//           Login here
//         </span>
//       </p>
//     </div>
//   );
// };

// export default Register;
