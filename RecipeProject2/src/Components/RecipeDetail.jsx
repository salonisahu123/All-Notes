import { useNavigate } from 'react-router';

const RecipeDetail = ({name}) => {

  const navigate = useNavigate()
  

  return (
      <div className="min-h-[80vh] flex justify-center items-center bg-gradient-to-br p-6">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden w-[70vw]  hover:shadow-3xl transition-all duration-300">
        {/* Image Section */}
        <div
          className= "" >
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4U6xIqgBC9JATv8COFdROqqt90U0rnvoJRg&s"
            alt="image"
            className="w-[20] p-5   h-full object-cover object-center hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Details Section */}
        <div className="p-6 space-y-3">
          <h1 className="text-2xl font-bold text-gray-800">
            Recipe Name: <span className="text-cyan-600"></span>
          </h1>

          <p className="text-gray-600 text-base">
            <span className="font-semibold text-gray-700">Items:</span> 
          </p>

          <p className="text-gray-600 text-base leading-relaxed">
            <span className="font-semibold text-gray-700">Instructions:</span>{" "}
        
          </p>

          <p className="text-gray-700 font-medium">
            Cooking Time:{" "}
            <span className="text-emerald-600 font-semibold"> </span>
          </p>

          <button onClick={()=>navigate ("/")} className="py-1 px-6 bg-sky-300 rounded font-semibold text-[15px] hover:bg-sky-400">Back</button>
        </div>
      </div>
    </div> 
   );
};   
export default RecipeDetail;