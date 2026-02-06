// import React, { useContext } from "react";
// import { ProductContext } from "../context/ProductContext";

// const ProductCard = ({ product }) => {
//   const { addToCart } = useContext(ProductContext);

//   return (
//     <div className="bg-white shadow-md rounded-xl p-4 flex flex-col items-center text-center hover:shadow-lg transition">
//       <img
//         src={product.image}
//         alt={product.title}
//         className="h-40 object-contain mb-4"
//       />
//       <h3 className="font-semibold text-sm">{product.title}</h3>
//       <p className="text-gray-600 mt-1">₹{(product.price * 85).toFixed(0)}</p>
//       <button
//         onClick={() => addToCart(product)}
//         className="mt-3 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
//       >
//         Buy Now
//       </button>
//     </div>
//   );
// };

// export default ProductCard;