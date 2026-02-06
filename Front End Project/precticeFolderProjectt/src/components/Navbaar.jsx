import React, { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { cart } = useContext(ProductContext);

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-white shadow">
      <Link to="/" className="text-2xl font-bold text-indigo-600">Shopify</Link>
      <div className="flex gap-4">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/cart" className="hover:underline">
          Cart ({cart.length})
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;