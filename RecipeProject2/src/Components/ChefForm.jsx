import React, { useContext } from "react"; 
import { useForm } from "react-hook-form"; 
import { useNavigate } from "react-router-dom"; 
import { MyStore } from "../Context/MyContext"; 
import { toast } from "react-toastify";

const ChefForm = () => { 
  const navigate = useNavigate(); 
  const { chefdata, setChefData } = useContext(MyStore); 
  const { register, handleSubmit, reset } = useForm(); 
  
  const onSubmit = (data) => { 
    console.log(data); 

    const updateChefdata = [...chefdata, data]; // ✅ safe because chefdata is []
    setChefData(updateChefdata);
    // ✅ Corrected localStorage method
    localStorage.setItem("chefdata", JSON.stringify(updateChefdata));
    navigate("/chef");
    toast.success("Chef added successfully")
    reset();
  }; 

  return ( 
    <div className="h-[92 vh]  flex items-center justify-center bg-gradient-to-br p-8 overflow-y-hidden scrollbar-hide"> 
      <form 
        onSubmit={handleSubmit(onSubmit)} 
        className="bg-white w-full max-w-md shadow-2xl rounded-2xl p-6 space-y-6"
      > 
        <h1 className="text-3xl font-bold text-center text-cyan-600 mb-4">
          👨‍🍳 Add Chef Details
        </h1> 

        {/* Chef Name */}
        <div> 
          <label className="block text-gray-700 font-semibold mb-2">Chef Name:</label> 
          <input {...register("chefName")} type="text" placeholder="Enter Chef Name" 
            className="w-full border border-gray-300 rounded-lg px-4 py-1 focus:outline-none focus:ring-2 focus:ring-cyan-400" 
          /> 
        </div>

        {/* Specialty */}
        <div>
          <label className="block text-gray-700 font-semibold mb-1">Specialty:</label> 
          <textarea {...register("Specialty")} placeholder="Enter Chef's Specialty"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 h-20 resize-none focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div> 

        {/* Experience */}
        <div>
          <label className="block text-gray-700 font-semibold mb-1">Experience:</label> 
          <textarea {...register("Experience")} placeholder="Enter Experience"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 h-20 resize-none focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div> 

        {/* Ratings */}
        <div> 
          <label className="block text-gray-700 font-semibold mb-1">Ratings:</label> 
          <input {...register("Ratings")} type="text" placeholder="Enter Ratings (1–5)"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          /> 
        </div>

        {/* Image URL */}
        <div>
          <label className="block text-gray-700 font-semibold mb-1">Chef Image URL:</label> 
          <input {...register("ChefImageURL")} type="url" placeholder="Enter Image URL"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          /> 
        </div> 

        {/* Submit Button */}
        <div className="text-center"> 
          <button type="submit" 
            className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-all duration-300 cursor-pointer"
          >
            Submit
          </button> 
        </div>
      </form> 
    </div> 
  );
}; 

export default ChefForm;



// import React, { useContext } from "react"; 
// import { useForm } from "react-hook-form"; 
// import { useNavigate } from "react-router-dom"; 
// import { MyStore } from "../Context/MyContext"; 

// const ChefForm = () => { 
//   const navigate = useNavigate(); 
//   const {chefdata, setChefData } = useContext(MyStore); 
//   const { register, handleSubmit, reset } = useForm(); 
  
//   const onSubmit = (data) => { 
//     console.log(data); 
//     // setChefData((prev) => [...prev, data]); // ✅ add new form data navigate("/Chef"); // ✅ navigate after submission 
//     const updateChefdata = [...chefdata, data]
//     setChefData(updateChefdata);
//     localStorage.getItem("chefdata", JSON.stringify(updateChefdata))
    
//     navigate("/chef");
//     reset();
// }; 
//   return ( 
  
// <div className="h-[92vh] flex items-center justify-center bg-gradient-to-br p-8 "> 
//   <form onSubmit={handleSubmit(onSubmit)} 
//   className="bg-white w-full max-w-md shadow-2xl rounded-2xl p-6 space-y-6" > 
  
//   <h1 className="text-3xl font-bold text-center text-cyan-600 mb-4"> 
//     👨‍🍳 Add Chef Details </h1> 
//   {/* Chef Name */} 
//   <div> 
//   <label className="block text-gray-700 font-semibold mb-2"> Chef Name: </label> 
//   <input {...register("chefName")} type="text" placeholder="Enter Chef Name" 
//   className="w-full border border-gray-300 rounded-lg px-4 py-1 focus:outline-none focus:ring-2 focus:ring-cyan-400" /> 
//   </div>
//   {/* Specialty */} 
//   <div>
//      <label className="block text-gray-700 font-semibold mb-1"> 
//       Specialty: </label> 
//     <textarea 
//     {...register("Specialty")} 
//     placeholder="Enter Chef's Specialty" 
    
//     className="w-full border border-gray-300 rounded-lg px-4 py-2 h-20 resize-none focus:outline-none focus:ring-2 focus:ring-cyan-400" >
//     </textarea> 
//     </div> 
    
//   {/* Experience */} 
//   <div>
//    <label className="block text-gray-700 font-semibold mb-1"> Experience: </label> 
//    <textarea 
//    {...register("Experience")} 
//    placeholder="Enter Experience" 
//    className="w-full border border-gray-300 rounded-lg px-4 py-2 h-20 resize-none focus:outline-none focus:ring-2 focus:ring-cyan-400" >
//   </textarea> 
//   </div> 
  
//   {/* Ratings */} 
//   <div> 
//     <label className="block text-gray-700 font-semibold mb-1"> Ratings: </label> 
//     <input {...register("Ratings")} 
//     type="number" 
//     placeholder="Enter Ratings (1–5)" 
//     className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400" /> 
//     </div>
//  {/* Image URL */} 
//  <div>
//  <label 
//  className="block text-gray-700 font-semibold mb-1"> Chef Image URL: </label> 
//  <input {...register("ChefImageURL")} 
//  type="url" 
//  placeholder="Enter Image URL" 
//  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400" /> 
//  </div> 
 
//  {/* Submit Button */} 
//  <div className="text-center"> 
//   <button type="submit" className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-all duration-300" > Submit </button> 
//   </div>
//    </form> 
//    </div> 
//   );
// }; 

// export default ChefForm;
