import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./main.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";

import Home from "./pages/Home";
import Category from "./pages/Category";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Search from "./pages/Search";

import { CartProvider } from "./context/CartContext";


function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto"
    }; 
  },[drawerOpen]);
  
  return (
    <CartProvider>
      <BrowserRouter>
        {/* Header에 열기 함수 전달 */}
        <Header onOpenCart={() => setDrawerOpen(true)} /> {/* 공통 */}

        <main className="container">
          <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/category/:type" element={<Category />} />
            <Route
              path="/product/:id"
              element={<ProductDetail onOpenCart={() => setDrawerOpen(true)} />}
            />
            <Route path="/cart" element={<Cart />} />
            <Route path="/search" element={<Search />} />
          </Routes>
        </main>

        <Footer /> {/* 공통 */}
        
        {/* Drawer는 Routes 밖에 둬야 어디서든 뜸 */}
        <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
