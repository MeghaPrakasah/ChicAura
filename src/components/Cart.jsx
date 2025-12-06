import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import showToast from "../utils/toast";

export default function Cart() {
  const navigate = useNavigate();
  const [authUser, setAuthUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [selected, setSelected] = useState(new Set());
  const [selectAll, setSelectAll] = useState(true);
  const [couponCode, setCouponCode] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [donation, setDonation] = useState(0);

  useEffect(() => {
    try {
      setAuthUser(JSON.parse(localStorage.getItem("authUser")));
    } catch (e) {
      setAuthUser(null);
    }
  }, []);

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

  useEffect(() => {
    function onAuthUpdated() {
      try {
        const au = JSON.parse(localStorage.getItem("authUser"));
        setAuthUser(au);
        if (au) {
          const stored = JSON.parse(localStorage.getItem("cart") || "[]");
          setCart(stored);
        }
      } catch (e) {
        setAuthUser(null);
      }
    }
    window.addEventListener("auth_updated", onAuthUpdated);
    return () => window.removeEventListener("auth_updated", onAuthUpdated);
  }, []);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("cart") || "[]");
      setCart(stored);
    } catch (e) {
      setCart([]);
    }

    function onCartUpdated() {
      try {
        const c = JSON.parse(localStorage.getItem("cart") || "[]");
        setCart(c);
      } catch (e) {
        setCart([]);
      }
    }
    window.addEventListener("cart_updated", onCartUpdated);
    return () => window.removeEventListener("cart_updated", onCartUpdated);
  }, []);

  useEffect(() => {
    const all = new Set();
    cart.forEach((c, i) => all.add(c.id ?? `${c.name}-${i}`));
    setSelected(all);
    setSelectAll(all.size > 0);
  }, [cart.length]);

  function persist(newCart) {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    try {
      window.dispatchEvent(new Event("cart_updated"));
    } catch (e) {}
  }

  function updateQty(idx, qty) {
    const next = [...cart];
    next[idx] = { ...next[idx], qty };
    persist(next);
  }

  function updateSize(idx, size) {
    const next = [...cart];
    next[idx] = { ...next[idx], size };
    persist(next);
  }

  function removeItem(idx) {
    const next = [...cart];
    next.splice(idx, 1);
    persist(next);
  }

  function moveToWishlist(idx) {
    const item = cart[idx];
    const wl = JSON.parse(localStorage.getItem("wishlist") || "[]");
    wl.push(item);
    localStorage.setItem("wishlist", JSON.stringify(wl));
    try {
      window.dispatchEvent(new Event("wishlist_updated"));
    } catch (e) {}
    removeItem(idx);
  }

  function toggleSelect(id) {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelected(next);
    setSelectAll(next.size === cart.length);
  }

  function toggleSelectAll() {
    if (selectAll) {
      setSelected(new Set());
      setSelectAll(false);
    } else {
      const all = new Set();
      cart.forEach((c, i) => all.add(c.id ?? `${c.name}-${i}`));
      setSelected(all);
      setSelectAll(true);
    }
  }

  function applyCoupon() {
    if (!couponCode) return;
    setCouponApplied(true);
  }

  // when user clicks Checkout, save selected items and navigate
  function goToCheckout() {
    const toCheckout = cart.filter((it, idx) => selected.has(it.id ?? `${it.name}-${idx}`));
    if (!toCheckout || toCheckout.length === 0) {
      showToast('Please select items to checkout.', 'warning');
      return;
    }
    localStorage.setItem("pendingCheckout", JSON.stringify(toCheckout));
    navigate("/checkout");
  }

  const placeholder = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="100%" height="100%" fill="%23e5e7eb" /><text x="50%" y="50%" font-size="20" text-anchor="middle" fill="%23999">No image</text></svg>';

  // pricing for selected items
  const totalMRP = cart.reduce((s, it, idx) => {
    const id = it.id ?? `${it.name}-${idx}`;
    if (!selected.has(id)) return s;
    const mrp = it.mrp ?? (it.price ? it.price + 60 : 0);
    return s + mrp * (it.qty || 1);
  }, 0);
  const totalPrice = cart.reduce((s, it, idx) => {
    const id = it.id ?? `${it.name}-${idx}`;
    if (!selected.has(id)) return s;
    return s + (it.price || 0) * (it.qty || 1);
  }, 0);
  const discountOnMRP = totalMRP - totalPrice;
  const couponDiscount = couponApplied ? (couponCode === "FIRST" ? Math.min(300, totalPrice) : 60) : 0;
  const platformFee = 23;
  const totalAmount = Math.max(0, totalPrice - couponDiscount + platformFee + donation);

  if (!authUser) {
    return (
      <div className="container mx-auto py-12">
        <div className="bg-white dark:bg-gray-800 p-6 rounded shadow text-center">
          <h2 className="text-2xl font-bold mb-4">Please Login</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">You need to login to view your cart and checkout.</p>
          <button onClick={() => navigate("/auth")} className="bg-pink-600 text-white px-6 py-2 rounded">Go to Login</button>
        </div>
      </div>
    );
  }

  if (!cart || cart.length === 0) return (
    <div className="container mx-auto py-12">
      <div className="text-center text-lg">Your cart is empty.</div>
      <div className="mt-4 text-center"><Link to="/" className="text-pink-600">Continue Shopping</Link></div>
    </div>
  );

  return (
    <div className="container mx-auto py-8">
      <h2 className="text-2xl font-bold mb-6">Bag</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 p-4 rounded shadow mb-4">
            <div className="flex justify-between items-center">
              <div className="text-sm font-medium">Check delivery time & services</div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
            <div className="flex items-center justify-between mb-4">
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" checked={selectAll} onChange={toggleSelectAll} />
                <span className="font-semibold">{selected.size}/{cart.length} ITEMS SELECTED</span>
              </label>
            </div>

            {cart.map((it, idx) => {
              const itemId = it.id ?? `${it.name}-${idx}`;
              return (
                <div key={itemId} className="flex gap-4 py-4 border-t first:border-t-0">
                  <div className="flex items-start">
                    <input
                      type="checkbox"
                      checked={selected.has(itemId)}
                      onChange={() => toggleSelect(itemId)}
                      className="mr-3 mt-4"
                    />
                  </div>
                  <div className="w-24 h-24 bg-gray-100 rounded overflow-hidden">
                    {it.image ? (
                      <img src={it.image} alt={it.name} className="w-full h-full object-cover" onError={(e)=>{e.currentTarget.src=placeholder}} />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-sm text-gray-500">No image</div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <div>
                        <div className="font-semibold">{it.name}</div>
                        <div className="text-sm text-gray-500">Sold by: {it.seller || "Landmark Online India Pvt Ltd"}</div>
                      </div>
                      <button onClick={() => removeItem(idx)} className="text-gray-400">✕</button>
                    </div>

                    <div className="mt-3 flex items-center gap-4">
                      <div>
                        <label className="text-sm text-gray-600">Size:</label>
                        <select value={it.size || ""} onChange={(e)=>updateSize(idx,e.target.value)} className="ml-2 border rounded px-2 py-1 text-sm">
                          <option value="">Select</option>
                          {it.sizes ? it.sizes.map((s)=><option key={s} value={s}>{s}</option>) : ["XS","S","M","L","XL"].map(s=> <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>

                      <div>
                        <label className="text-sm text-gray-600">Qty:</label>
                        <select value={it.qty || 1} onChange={(e)=>updateQty(idx,Number(e.target.value))} className="ml-2 border rounded px-2 py-1 text-sm">
                          {[1,2,3,4,5].map(n=> <option key={n} value={n}>{n}</option>)}
                        </select>
                      </div>

                      <div className="text-sm text-gray-500">{it.stockLeft ? `${it.stockLeft} left` : "In stock"}</div>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="text-sm text-green-600">7 days return available</div>
                      <div className="text-right">
                        <div className="font-semibold">₹{(it.price * (it.qty || 1)).toFixed(0)}</div>
                        <div className="text-sm text-gray-500 line-through">₹{((it.mrp ?? (it.price + 60)) * (it.qty || 1)).toFixed(0)}</div>
                        <div className="text-sm text-pink-600">₹{((it.mrp ?? (it.price + 60)) - it.price).toFixed(0)} OFF</div>
                      </div>
                    </div>

                    <div className="mt-2 text-sm flex gap-4">
                      <button onClick={()=>moveToWishlist(idx)} className="text-sm text-pink-600">MOVE TO WISHLIST</button>
                      <button onClick={()=>removeItem(idx)} className="text-sm text-gray-500">REMOVE</button>
                    </div>
                  </div>
                </div>
              );
            })}

          </div>
        </div>

        <div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded shadow mb-4">
            <div className="flex justify-between items-center">
              <div className="font-semibold">Coupons</div>
              <button className="text-sm text-pink-600">Apply</button>
            </div>
            <div className="mt-3">
              <input value={couponCode} onChange={(e)=>setCouponCode(e.target.value)} placeholder="Enter coupon code" className="w-full border px-3 py-2 rounded text-sm" />
              <div className="mt-2 text-sm text-gray-500">Login to get upto ₹300 OFF on first order</div>
              <div className="mt-2">
                <button onClick={applyCoupon} className={`px-3 py-1 rounded text-white ${couponApplied ? 'bg-green-600' : 'bg-pink-600'}`}>{couponApplied ? 'Applied' : 'Apply'}</button>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 rounded shadow mb-4">
            <div className="font-semibold">Support transformative social work in India</div>
            <div className="mt-3 text-sm text-gray-600">Donate and make a difference</div>
            <div className="mt-3 flex gap-2">
              {[10,20,50,100].map((amt) => (
                <button key={amt} onClick={() => setDonation(amt)} className={`px-3 py-1 border rounded ${donation===amt? 'bg-pink-600 text-white' : 'text-gray-700'}`}>₹{amt}</button>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
            <div className="font-semibold mb-3">PRICE DETAILS ({selected.size} Item)</div>
            <div className="text-sm flex justify-between text-gray-600 mb-1"><span>Total MRP</span><span>₹{totalMRP.toFixed(0)}</span></div>
            <div className="text-sm flex justify-between text-gray-600 mb-1"><span>Discount on MRP</span><span className="text-green-600">- ₹{discountOnMRP.toFixed(0)}</span></div>
            <div className="text-sm flex justify-between text-gray-600 mb-1"><span>Coupon Discount</span><span>{couponApplied ? `- ₹${couponDiscount}` : <button onClick={applyCoupon} className="text-pink-600">Apply Coupon</button>}</span></div>
            <div className="text-sm flex justify-between text-gray-600 mb-3"><span>Platform Fee</span><span>₹{platformFee}</span></div>

            <div className="border-t pt-3 flex justify-between items-center">
              <div className="font-bold">Total Amount</div>
              <div className="text-2xl font-extrabold">₹{totalAmount.toFixed(0)}</div>
            </div>

            <div className="mt-4">
              <button onClick={goToCheckout} disabled={selected.size===0} className={`w-full bg-pink-600 text-white py-3 rounded ${selected.size===0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-pink-700'}`}>
                Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
