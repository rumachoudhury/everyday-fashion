import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

import { Home } from "./components/Home";
import { ProductPage } from "./components/ProductPage";
import { Shop } from "./components/Shop";
import { Cart } from "./components/Cart";
import { Checkout } from "./components/Checkout";
import { Wishlist } from "./components/Wishlist";
import { Account } from "./components/Account";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Story } from "./components/Story";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/account" element={<Account />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/story" element={<Story />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
