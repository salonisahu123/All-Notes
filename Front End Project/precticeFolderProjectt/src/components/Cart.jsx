// import React, { useContext } from "react";
// import { ProductContext } from "../context/ProductContext";

// const Cart = () => {
//   const { cart, removeFromCart } = useContext(ProductContext);

//   const total = cart.reduce((sum, item) => sum + item.price * 85, 0);

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
//       {cart.length === 0 ? (
//         <p>No items in cart</p>
//       ) : (
//         <>
//           <ul className="space-y-4">
//             {cart.map((item) => (
//               <li key={item.id} className="flex justify-between items-center border-b pb-2">
//                 <div className="flex items-center gap-4">
//                   <img src={item.image} alt={item.title} className="h-12 w-12 object-contain" />
//                   <span>{item.title}</span>
//                 </div>
//                 <button
//                   onClick={() => removeFromCart(item.id)}
//                   className="text-red-600 hover:underline"
//                 >
//                   Remove
//                 </button>
//               </li>
//             ))}
//           </ul>
//           <h3 className="mt-4 font-semibold">Total: ₹{total.toFixed(0)}</h3>
//         </>
//       )}
//     </div>
//   );
// };

// export default Cart;