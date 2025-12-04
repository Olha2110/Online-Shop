import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AllProducts from "./components/AllProducts";
import ProductDetail from "./components/ProductDetail";
import OrderForm from "./components/OrderForm";

import Header from "./layout/Header";
import Footer from "./layout/Footer";
import GlobalStyles from "./components/GlobalStyles";
import CategoriesPage from "./Pages/CategoriesPage";
import CartPage from "./Pages/CartPage";

import AllProductsPage from "./Pages/AllProductsPage";
import DiscountProductsPage from "./Pages/DiscountProductsPage";
import CategorieProductsPage from "./Pages/CategorieProductsPage";
import NotFound from "./Pages/NotFound";
import HomePage from "./Pages/HomePage";

function App() {
  return (
    <Router>
      <GlobalStyles />
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/all-products" element={<AllProductsPage />} />
        <Route path="/discount-products" element={<DiscountProductsPage />} />
        <Route
          path="/category/:categoryId"
          element={<CategorieProductsPage />}
        />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/order" element={<OrderForm />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
