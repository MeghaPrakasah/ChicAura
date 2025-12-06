import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Wishlist() {
  const navigate = useNavigate();
  const [authUser, setAuthUser] = useState(null);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    try {
      setAuthUser(JSON.parse(localStorage.getItem("authUser")));
    } catch (e) {
      setAuthUser(null);
    }
  }, []);

  // Listen for auth changes in other tabs or same tab
  useEffect(() => {
    function onStorage(e) {
      if (e.key === "authUser") {
        try {
          setAuthUser(JSON.parse(e.newValue));
        } catch (_) {
          setAuthUser(null);
        }
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Listen for auth updates in same tab
  useEffect(() => {
    function onAuthUpdated() {
      try {
        const au = JSON.parse(localStorage.getItem("authUser"));
        setAuthUser(au);
        if (au) {
          const stored = JSON.parse(localStorage.getItem("wishlist") || "[]");
          setWishlist(stored);
        }
      } catch (e) {
        setAuthUser(null);
      }
    }
    window.addEventListener("auth_updated", onAuthUpdated);
    return () => window.removeEventListener("auth_updated", onAuthUpdated);
  }, []);

  // Load wishlist on mount and listen for wishlist changes in same tab
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("wishlist") || "[]");
      setWishlist(stored);
    } catch (e) {
      setWishlist([]);
    }

    function onWishlistUpdated() {
      try {
        const wl = JSON.parse(localStorage.getItem("wishlist") || "[]");
        setWishlist(wl);
      } catch (e) {
        setWishlist([]);
      }
    }
    window.addEventListener("wishlist_updated", onWishlistUpdated);
    return () => window.removeEventListener("wishlist_updated", onWishlistUpdated);
  }, []);

  if (!authUser) {
    return (
      <div className="container mx-auto py-12">
        <div className="bg-white dark:bg-gray-800 p-6 rounded shadow text-center">
          <h2 className="text-2xl font-bold mb-4">Please Login</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">You need to login to view your wishlist.</p>
          <button onClick={() => navigate("/auth")} className="bg-pink-600 text-white px-6 py-2 rounded">Go to Login</button>
        </div>
      </div>
    );
  }

  function removeItem(idx) {
    const next = [...wishlist];
    next.splice(idx, 1);
    localStorage.setItem("wishlist", JSON.stringify(next));
    setWishlist(next);
    try {
      window.dispatchEvent(new Event("wishlist_updated"));
    } catch (e) {}
  }

  function addToCart(idx) {
    const item = wishlist[idx];
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push({ ...item, qty: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    try {
      window.dispatchEvent(new Event("cart_updated"));
    } catch (e) {}
    showToast('Added to cart', 'success');
  }

  if (!wishlist || wishlist.length === 0)
    return (
      <div className="container mx-auto py-12">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Your Wishlist is Empty</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Add items to your wishlist to keep track of products you love.
          </p>
          <Link to="/" className="inline-block bg-pink-600 text-white px-6 py-2 rounded">
            Continue Shopping
          </Link>
        </div>
      </div>
    );

  const placeholder = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="100%" height="100%" fill="%23e5e7eb" /><text x="50%" y="50%" font-size="20" text-anchor="middle" fill="%23999">No image</text></svg>';

  return (
    <div className="container mx-auto py-8">
      <h2 className="text-2xl font-bold mb-6">Wishlist ({wishlist.length})</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {wishlist.map((item, idx) => (
          <div key={idx} className="bg-white dark:bg-gray-800 rounded shadow overflow-hidden hover:shadow-lg transition">
            <div className="relative">
              <div className="w-full h-64 bg-gray-100 overflow-hidden">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = placeholder;
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-sm text-gray-500">
                    No image
                  </div>
                )}
              </div>
              <button
                onClick={() => removeItem(idx)}
                className="absolute top-2 right-2 bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-red-700"
              >
                ✕
              </button>
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-2">
                <Link to={`/product/${item.id}`} className="hover:text-pink-600">
                  {item.name}
                </Link>
              </h3>
              <div className="text-pink-600 font-bold mb-3">₹{item.price}</div>
              <button
                onClick={() => addToCart(idx)}
                className="w-full bg-pink-600 text-white py-2 rounded hover:bg-pink-700 transition"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
