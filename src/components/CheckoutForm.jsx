import { useState } from "react";
import { useNavigate } from "react-router-dom";
import products from "../data/products";
import showToast from "../utils/toast";

export default function CheckoutForm() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");

  const pending = (() => {
    try {
      return JSON.parse(localStorage.getItem("pendingCheckout") || "[]");
    } catch (e) {
      return [];
    }
  })();

  // detect pending items that require a size but don't have one selected
  const pendingMissingSize = (pending || []).filter((it) => {
    try {
      const p = products.find((pp) => String(pp.id) === String(it.id));
      return p && p.sizes && p.sizes.length > 0 && !it.size;
    } catch (e) {
      return false;
    }
  });

  function placeOrder() {
    if (!name || !phone || !address || !city || !pincode) {
      showToast('Please fill delivery details.', 'error');
      return;
    }

    if (pendingMissingSize && pendingMissingSize.length > 0) {
      showToast('Please choose size for all items before placing the order.', 'error');
      return;
    }

    // compute total
    const total = (pending || []).reduce((s, it) => s + (Number(it.price) || 0) * (Number(it.qty) || 1), 0);

    // persist order to `orders` in localStorage (tie to current authUser if present)
    try {
      const authUser = JSON.parse(localStorage.getItem("authUser") || "null");
      const orders = JSON.parse(localStorage.getItem("orders") || "[]");
      const order = {
        id: `ord_${Date.now()}`,
        user: authUser?.email || null,
        items: pending || [],
        total,
        delivery: { name, phone, address, city, state, pincode },
        date: new Date().toISOString(),
      };
      orders.push(order);
      localStorage.setItem("orders", JSON.stringify(orders));
    } catch (e) {
      // ignore
    }

    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const remaining = [...cart];
    (pending || []).forEach((pitem) => {
      const idx = remaining.findIndex((c) => String(c.id) === String(pitem.id) || c.name === pitem.name);
      if (idx >= 0) remaining.splice(idx, 1);
    });
    localStorage.setItem("cart", JSON.stringify(remaining));
    try { window.dispatchEvent(new Event("cart_updated")); } catch(e) {}
    localStorage.removeItem("pendingCheckout");
    showToast(`Order placed for ${pending.length} item(s)! Delivery to ${name}, ${pincode}`, 'success');
    navigate("/");
  }

  if (!pending || pending.length === 0) {
    return (
      <div className="container mx-auto py-12">
        <div className="text-center">
          <h2 className="text-2xl font-semibold">No items selected for checkout</h2>
          <div className="mt-4">
            <button onClick={() => navigate('/cart')} className="px-4 py-2 bg-pink-600 text-white rounded">Go to Cart</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-12">
      <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 p-6 rounded shadow">
        <h2 className="text-lg font-semibold mb-4">Delivery Details</h2>
        {pendingMissingSize && pendingMissingSize.length > 0 && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded">
            <div className="font-semibold">Please choose your size for the following item(s):</div>
            <div className="mt-2 space-y-2">
              {pendingMissingSize.map((it, i) => {
                const p = products.find((pp) => String(pp.id) === String(it.id));
                return (
                  <div key={i} className="flex items-center justify-between">
                    <div className="text-sm">{it.name || p?.name || 'Item'}</div>
                    <div className="flex gap-2">
                      <button onClick={() => navigate(`/product/${it.id}`)} className="text-sm underline">Choose size</button>
                      <button onClick={() => navigate('/cart')} className="text-sm">Back to cart</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
        <div className="space-y-3">
          <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Full name" className="w-full border px-3 py-2 rounded" />
          <input value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="Phone" className="w-full border px-3 py-2 rounded" />
          <textarea value={address} onChange={(e)=>setAddress(e.target.value)} placeholder="Address" className="w-full border px-3 py-2 rounded" />
          <div className="flex gap-2">
            <input value={city} onChange={(e)=>setCity(e.target.value)} placeholder="City" className="flex-1 border px-3 py-2 rounded" />
            <input value={state} onChange={(e)=>setState(e.target.value)} placeholder="State" className="w-32 border px-3 py-2 rounded" />
            <input value={pincode} onChange={(e)=>setPincode(e.target.value)} placeholder="Pincode" className="w-32 border px-3 py-2 rounded" />
          </div>
          <div className="flex justify-end gap-2">
            <button onClick={() => navigate('/cart')} className="px-4 py-2 border rounded">Back to Cart</button>
            <button disabled={pendingMissingSize && pendingMissingSize.length>0} onClick={placeOrder} className={`px-4 py-2 rounded ${pendingMissingSize && pendingMissingSize.length>0 ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-pink-600 text-white'}`}>
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
