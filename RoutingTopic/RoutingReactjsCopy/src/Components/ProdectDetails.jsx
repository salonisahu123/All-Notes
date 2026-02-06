import React, { useEffect, useState } from 'react';
import { useParams} from 'react-router';
import axios from 'axios';

const ProdectDetails = () => {
    
   let {id} =  useParams()
//    console.log(id);
    
    const [details, setDetails] = useState([])
    // console.log(details);

   let getDetail = async()=>{
    try {
        let res = await axios.get(`https://fakestoreapi.com/products/${id}`)
        if (res) {
            setDetails(res.data)
        }

    } catch (error) {
        console.log("error in detail",error);
        
    }
   }

   useEffect(()=>{
    getDetail()
   }, [id])
   

  return (
<div className="max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden m-4 hover:shadow-2xl transition-shadow duration-300">
  {/* Image Container */}
  <div className="w-full h-64 flex items-center justify-center bg-gray-100 overflow-hidden">
    <img 
      src={details.image} 
      alt={details.title} 
      className="w-auto h-full object-contain"
    />
  </div>

  {/* Content */}
  <div className="p-5">
    <h1 className="text-xl font-semibold text-gray-800 mb-2">{details.title}</h1>
    <p className="text-gray-600 mb-2 line-clamp-3">{details.description}</p>
    <h1 className="text-lg font-bold text-green-600 mb-2">₹{details.price}</h1>
    <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">{details.category}</span>
  </div>
</div>


  )
}

export default ProdectDetails