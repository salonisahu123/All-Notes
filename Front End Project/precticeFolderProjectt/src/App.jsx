import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ProductProvider } from "./context/ProductContext";

import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Navbar from "./components/Navbaar";

const App = () => {
  return (

      <Router>
        <Navbar/>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </Router>

  );
};

export default App;