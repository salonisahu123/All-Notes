// import React from 'react'
// import { Outlet, useNavigate } from 'react-router'

// const Prodect = () => {

//   const naviget = useNavigate()

//   return (
//     <div>
//       <h1>me Prodect hu</h1>
//       <button onClick={()=> naviget("/prodect/dets")}>children ko dikhao</button>
//       <Outlet/>
//     </div>
//   )
// }

// export default Prodect

import React, { useState, useEffect } from "react";
import axios from "axios";

const Prodect = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://api.escuelajs.co/api/v1/categories")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-center mb-10">Our Products</h1>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-lg p-4 flex flex-col items-center text-center
                       hover:shadow-2xl transition-shadow duration-300"
          >
            <div className="w-full h-48 flex items-center justify-center bg-gray-100 mb-4 rounded-lg overflow-hidden">
              <img
                src={product.image}
                alt={product.title}
                className="h-full object-contain"
              />
            </div>
            <h2 className="text-lg font-semibold mb-2">{product.title}</h2>
            <p className="text-gray-600 text-sm mb-2 line-clamp-2">{product.description}</p>
            <p className="text-green-600 font-bold mb-2">₹{product.price}</p>
            <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
              {product.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Prodect;
