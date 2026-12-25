import "./App.css";
import React, { useState } from "react";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Cart from "./components/Cart.jsx";
import AddProduct from "./components/AddProduct";
import Product from "./components/Product";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./Context/Context";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("");

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  return (
    <AppProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Navbar onSelectCategory={handleCategorySelect} />
          <main className="app-main">
            <Routes>
              <Route
                path="/"
                element={
                  <Home
                    selectedCategory={selectedCategory}
                    onSelectCategory={handleCategorySelect}
                  />
                }
              />
              <Route path="/add_product" element={<AddProduct />} />
              <Route path="/product" element={<Product />} />
              <Route path="product/:id" element={<Product />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </main>
          <footer className="app-footer">
            <p>© 2026 ShopPulse • Built with Spring Boot &amp; React.</p>
          </footer>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
