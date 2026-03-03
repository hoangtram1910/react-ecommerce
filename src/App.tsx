import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/NavBar";
import ProductListing from "./pages/ProductListing";
import CartPage from "./pages/CartPage";
import { useState } from "react";

function App() {
  const [query, setQuery] = useState("phone");

  const handleSearch = (value: string) => {
    setQuery(value);
    console.log('TEST SEARCH VALUE',value);
  };

  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar onSearch={handleSearch} />
        
        <Routes>
          <Route path="/" element={<ProductListing query={query} />}/>
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;