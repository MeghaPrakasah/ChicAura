import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import showToast from "../utils/toast";
import { FiHeart, FiShoppingCart, FiMenu, FiX, FiSun, FiMoon } from "react-icons/fi";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    // Initialize from localStorage
    const storedTheme = localStorage.getItem("theme");
    return storedTheme === "dark";
  });

  // Update html class and localStorage when darkMode changes
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // Auth user state
  const [authUser, setAuthUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("authUser"));
    } catch (e) {
      return null;
    }
  });
  const [cartCount, setCartCount] = useState(() => {
    try {
      const c = JSON.parse(localStorage.getItem("cart") || "[]");
      return c.length || 0;
    } catch (e) {
      return 0;
    }
  });
  const [wishlistCount, setWishlistCount] = useState(() => {
    try {
      const wl = JSON.parse(localStorage.getItem("wishlist") || "[]");
      return wl.length || 0;
    } catch (e) {
      return 0;
    }
  });
  const navigate = useNavigate();
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef();

  // Close dropdown when clicking outside
  useEffect(() => {
    function onDocClick(e) {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  // Listen for auth changes in other tabs
  useEffect(() => {
    function onStorage(e) {
      if (e.key === "authUser") {
        try {
          setAuthUser(JSON.parse(e.newValue));
        } catch (_) {
          setAuthUser(null);
        }
      }
      if (e.key === "cart") {
        try {
          const c = JSON.parse(e.newValue || "[]");
          setCartCount(c.length || 0);
        } catch (_) {
          setCartCount(0);
        }
      }
      if (e.key === "wishlist") {
        try {
          const wl = JSON.parse(e.newValue || "[]");
          setWishlistCount(wl.length || 0);
        } catch (_) {
          setWishlistCount(0);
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
        const c = JSON.parse(localStorage.getItem("cart") || "[]");
        setCartCount(c.length || 0);
        const wl = JSON.parse(localStorage.getItem("wishlist") || "[]");
        setWishlistCount(wl.length || 0);
      } catch (e) {
        setAuthUser(null);
        setCartCount(0);
        setWishlistCount(0);
      }
    }
    window.addEventListener("auth_updated", onAuthUpdated);
    return () => window.removeEventListener("auth_updated", onAuthUpdated);
  }, []);

  const menuItems = ["Women", "Men", "Kids", "Accessories", "About", "Contact"];

  // Listen for cart updates in the same tab
  useEffect(() => {
    function onCartUpdated() {
      try {
        const c = JSON.parse(localStorage.getItem("cart") || "[]");
        setCartCount(c.length || 0);
      } catch (e) {
        setCartCount(0);
      }
    }
    window.addEventListener("cart_updated", onCartUpdated);
    return () => window.removeEventListener("cart_updated", onCartUpdated);
  }, []);

  // Listen for wishlist updates in the same tab
  useEffect(() => {
    function onWishlistUpdated() {
      try {
        const wl = JSON.parse(localStorage.getItem("wishlist") || "[]");
        setWishlistCount(wl.length || 0);
      } catch (e) {
        setWishlistCount(0);
      }
    }
    window.addEventListener("wishlist_updated", onWishlistUpdated);
    return () => window.removeEventListener("wishlist_updated", onWishlistUpdated);
  }, []);

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md fixed w-full z-50 transition-colors duration-500">
      <div className="container mx-auto flex justify-between items-center py-4 px-4 md:px-0">
        <Link to="/" className="text-2xl font-bold text-[#660033] cursor-pointer">ChicAura</Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 font-semibold">
          {menuItems.map((item) => (
            <li key={item}>
              <Link
                to={`/${item.toLowerCase()}`}
                className="text-gray-700 dark:text-gray-200 hover:text-[#660033] dark:hover:text-[#660033] cursor-pointer transition-colors duration-300"
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>

        {/* Icons & Theme Toggle */}
        <div className="hidden md:flex items-center gap-4">
          <input
            type="text"
            placeholder="Search products..."
            className="border border-gray-300 dark:border-gray-600 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-[#660033] transition-colors duration-300 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200"
          />
          <button
            onClick={() => {
              if (!authUser) {
                showToast('Please login to view wishlist', 'warning');
                navigate("/auth");
              } else {
                navigate("/wishlist");
              }
            }}
            className="relative text-2xl cursor-pointer hover:text-[#660033] dark:hover:text-[#660033] transition-colors duration-300 text-gray-700 dark:text-gray-200 bg-transparent border-none"
          >
            <FiHeart />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">{wishlistCount}</span>
            )}
          </button>
          <button
            onClick={() => {
              if (!authUser) {
                showToast('Please login to view cart', 'warning');
                navigate("/auth");
              } else {
                navigate("/cart");
              }
            }}
            className="relative text-2xl cursor-pointer hover:text-[#660033] dark:hover:text-[#660033] transition-colors duration-300 text-gray-700 dark:text-gray-200 bg-transparent border-none"
          >
            <FiShoppingCart />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">{cartCount}</span>
            )}
          </button>
          {authUser ? (
            <div className="relative" ref={accountRef}>
              <button
                onClick={() => setAccountOpen((s) => !s)}
                className="flex items-center gap-2 px-3 py-1 border rounded text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800"
              >
                <span className="text-sm">{authUser.email}</span>
              </button>
              {accountOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded shadow z-50">
                  <div className="px-3 py-2 text-sm text-gray-700 dark:text-gray-200">Signed in as</div>
                  <div className="px-3 py-1 text-sm font-semibold text-gray-800 dark:text-gray-100">{authUser.email}</div>
                  <div className="border-t border-gray-100 dark:border-gray-700"></div>
                  <Link to="/auth" className="block w-full text-left px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700">Account</Link>
                  <button
                    onClick={() => {
                      localStorage.removeItem("authUser");
                      setAuthUser(null);
                      setAccountOpen(false);
                      try {
                        window.dispatchEvent(new Event("auth_updated"));
                      } catch (e) {}
                      navigate("/");
                    }}
                    className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/auth" className="text-sm px-3 py-1 border rounded text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">Account</Link>
          )}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-xl text-gray-700 dark:text-gray-200"
          >
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-2xl text-gray-700 dark:text-gray-200"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 shadow-md border-t border-gray-200 dark:border-gray-700 transition-colors duration-500">
          <ul className="flex flex-col p-4 gap-3 font-semibold">
            {menuItems.map((item) => (
              <li key={item}>
                <Link
                  to={`/${item.toLowerCase()}`}
                  className="text-gray-700 dark:text-gray-200 hover:text-[#660033] dark:hover:text-[#660033] cursor-pointer transition-colors duration-300"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
