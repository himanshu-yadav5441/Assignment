import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from './pages/Home.js';
import AddProduct from './pages/AddProduct.js';
import Navbar from "./components/Navbar.js";
import ProductDetail from './pages/ProductDetail.js';

function App() {
  return (
    <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/add-product" element={<AddProduct />} />
                <Route path="/product/:id" element={<ProductDetail />}/>
            </Routes>
        </BrowserRouter>
  );
}

export default App;
