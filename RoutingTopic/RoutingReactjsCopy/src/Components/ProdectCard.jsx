import { useNavigate } from "react-router"


const ProdectCard = ({ elem }) => {
  let naviget = useNavigate()

  return (
    <div 
    className="w-[300px] bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      {/* Image Section */}
      <div className="overflow-hidden bg-gray-50">
        <img
      onClick={()=>naviget(`/prodectDetails/ ${elem.id}`)} 
          src={elem.image}
          alt={elem.title}
          className="w-full h-60 object-contain p-6 transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Content Section */}
      <div className="p-5 flex flex-col gap-3">
        {/* Title */}
        <h2 className="text-lg font-semibold text-gray-800 line-clamp-2">
          {elem.title}
        </h2>

        {/* Price */}
        <p className="text-xl font-bold text-gray-900">₹{elem.price}</p>

        {/* Buttons */}
        <div className="flex flex-col gap-2 mt-2">
          <button 
          onClick={()=>naviget(`/details/ ${elem.id}`)} 
          className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-md hover:shadow-lg">
            
            Buy Now
          </button>
          <button className="w-full bg-green-600 text-white py-2 rounded-xl hover:bg-green-700 transition-all duration-300 shadow-md hover:shadow-lg">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProdectCard
