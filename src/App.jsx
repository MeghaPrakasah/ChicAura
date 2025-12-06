import { Routes, Route, useParams } from "react-router-dom";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import ProductGrid from "./components/ProductGrid";
import ProductDetails from "./components/ProductDetails";
import Checkout from "./components/CheckoutForm";
import Cart from "./components/Cart";
import Wishlist from "./components/Wishlist";
import About from "./components/About";
import Contact from "./components/Contact";
import Auth from "./components/Auth";
import Footer from "./components/Footer";

function CategoryPage() {
  const { category } = useParams();
  return (
    <>
      <Banner category={category} />
      <ProductGrid category={category} />
    </>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <div className="pt-20 bg-white dark:bg-gray-950 transition-colors duration-500 min-h-screen flex flex-col">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Banner />
                <ProductGrid />
              </>
            }
          />
          <Route path="/:category" element={<CategoryPage />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
}

export default App;
