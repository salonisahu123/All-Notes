// import React, { useContext } from "react";
// import { ProductContext } from "../context/ProductContext";
// import ProductCard from "./ProductCard";

// const ProductList = () => {
//   const { products } = useContext(ProductContext);

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-4">Products</h2>
//       <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
//         {products.length === 0 ? (
//           <p>Loading products...</p>
//         ) : (
//           products.map((item) => <ProductCard key={item.id} product={item} />)
//         )}
//       </div>
//     </div>
//   );
// };

// export default ProductList;