import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import showToast from "../utils/toast";
import products from "../data/products";

function saveToLocal(key, item) {
  const existing = JSON.parse(localStorage.getItem(key) || "[]");
  existing.push(item);
  localStorage.setItem(key, JSON.stringify(existing));
  try {
    window.dispatchEvent(new Event("cart_updated"));
  } catch (e) {}
}

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => String(p.id) === String(id));

  const [mainImage, setMainImage] = useState(product?.images?.[0] || product?.image);
  const [selectedSize, setSelectedSize] = useState(null);
  const [sizeError, setSizeError] = useState(false);
  const [qty, setQty] = useState(1);
  const [authUser, setAuthUser] = useState(null);

  useEffect(() => {
    try {
      setAuthUser(JSON.parse(localStorage.getItem("authUser")));
    } catch (e) {
      setAuthUser(null);
    }
  }, []);

  if (!product) return <div className="container mx-auto py-12">Product not found.</div>;

  function addToCart() {
    if (!authUser) {
        showToast('Please login to add items to cart', 'warning');
      navigate("/auth");
      return;
    }
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      setSizeError(true);
      return;
    }
    const item = { id: product.id, name: product.name, price: product.price, qty, size: selectedSize, image: mainImage || product.image };
    saveToLocal("cart", item);
    showToast('Added to cart', 'success');
  }

  function addToWishlist() {
    if (!authUser) {
      showToast('Please login to add items to wishlist', 'warning');
      navigate("/auth");
      return;
    }
    const item = { id: product.id, name: product.name, price: product.price, image: product.image };
    const existing = JSON.parse(localStorage.getItem("wishlist") || "[]");
    existing.push(item);
    localStorage.setItem("wishlist", JSON.stringify(existing));
    try {
      window.dispatchEvent(new Event("wishlist_updated"));
    } catch (e) {}
    showToast('Added to wishlist', 'success');
  }

  function buyNow() {
    if (!authUser) {
      showToast('Please login to purchase', 'warning');
      navigate("/auth");
      return;
    }
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      setSizeError(true);
      return;
    }
    // Save this item to pendingCheckout and navigate to /checkout for delivery details
    const item = { id: product.id, name: product.name, price: product.price, qty, size: selectedSize, image: mainImage || product.image };
    localStorage.setItem("pendingCheckout", JSON.stringify([item]));
    // also ensure cart contains the item so counts remain consistent
    try {
      const c = JSON.parse(localStorage.getItem("cart") || "[]");
      c.push(item);
      localStorage.setItem("cart", JSON.stringify(c));
    } catch (e) {}
    try {
      window.dispatchEvent(new Event("cart_updated"));
    } catch (e) {}
    navigate("/checkout");
  }

  return (
    <div className="container mx-auto py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
            <img src={mainImage} alt={product.name} className="w-full h-96 object-cover rounded" />
            <div className="mt-3 flex gap-2">
              {(product.images || [product.image]).map((img, i) => (
                <button key={i} onClick={() => setMainImage(img)} className="w-16 h-16 rounded overflow-hidden border">
                  <img src={img} alt={`thumb-${i}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">{product.name}</h1>
            <div className="mt-2 text-pink-600 dark:text-pink-400 font-bold text-xl">₹{product.price}</div>
            <div className="mt-2 text-sm text-gray-600 dark:text-gray-300">Rating: {product.rating || 4.2} ★</div>

            <p className="mt-4 text-gray-700 dark:text-gray-200">{product.description || "No description available."}</p>

            {product.sizes && product.sizes.length > 0 && (
              <div className="mt-4">
                <div className="font-semibold mb-2">Select Size</div>
                <div className="flex gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => { setSelectedSize(s); setSizeError(false); }}
                      className={`px-3 py-1 border rounded ${selectedSize === s ? "bg-[#660033] text-white" : "bg-white dark:bg-gray-700"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                {!selectedSize && (
                  <div className="text-sm text-red-500 mt-2">Select size</div>
                )}
              </div>
            )}

            <div className="mt-4 flex items-center gap-4">
              <div>
                <div className="font-semibold">Quantity</div>
                <div className="flex items-center gap-2 mt-1">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3 py-1 border rounded">-</button>
                  <div className="w-8 text-center">{qty}</div>
                  <button onClick={() => setQty((q) => q + 1)} className="px-3 py-1 border rounded">+</button>
                </div>
              </div>

              <div className="flex-1 flex gap-3 mt-2">
                <button onClick={addToCart} disabled={product.sizes && product.sizes.length>0 && !selectedSize} className={`flex-1 py-3 rounded ${product.sizes && product.sizes.length>0 && !selectedSize ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-[#ff2d6d] text-white'}`}>
                  Add to Cart
                </button>
                <button onClick={addToWishlist} className="bg-white dark:bg-gray-700 border py-3 px-4 rounded">Wishlist</button>
                <button onClick={buyNow} disabled={product.sizes && product.sizes.length>0 && !selectedSize} className={`py-3 px-4 rounded ${product.sizes && product.sizes.length>0 && !selectedSize ? 'bg-gray-800 text-gray-400 cursor-not-allowed' : 'bg-[#660033] text-white'}`}>
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
