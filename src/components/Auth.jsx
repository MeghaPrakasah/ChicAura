import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import showToast from "../utils/toast";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\d{10}$/;

function saveUser(user) {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
}

export default function Auth() {
  const [mode, setMode] = useState("login"); // 'login' or 'register'
  const navigate = useNavigate();

  const [authUser, setAuthUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("authUser"));
    } catch (e) {
      return null;
    }
  });

  useEffect(() => {
    function onStorage(e) {
      if (e.key === "authUser") {
        try {
          setAuthUser(JSON.parse(e.newValue));
        } catch (err) {
          setAuthUser(null);
        }
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Login state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Register state
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirm, setRegConfirm] = useState("");
  const [regErrors, setRegErrors] = useState([]);

  function handleLogin(e) {
    e.preventDefault();
    setLoginError("");
    if (!emailRegex.test(loginEmail)) {
      setLoginError("Enter a valid email.");
      return;
    }
    if (!loginPassword) {
      setLoginError("Enter password.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find((u) => u.email === loginEmail && u.password === loginPassword);
    if (!user) {
      setLoginError("Invalid credentials (demo). Try registering first.");
      return;
    }
    localStorage.setItem("authUser", JSON.stringify({ email: loginEmail }));
    try {
      window.dispatchEvent(new Event("auth_updated"));
    } catch (e) {}
    showToast('Logged in (demo)', 'success');
    navigate("/");
  }

  function handleRegister(e) {
    e.preventDefault();
    const errors = [];
    if (!emailRegex.test(regEmail)) errors.push("Please enter a valid email.");
    if (!phoneRegex.test(regPhone)) errors.push("Phone must be 10 digits.");
    if (regPassword.length < 6) errors.push("Password must be at least 6 characters.");
    if (regPassword !== regConfirm) errors.push("Passwords do not match.");

    setRegErrors(errors);
    if (errors.length > 0) return;

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find((u) => u.email === regEmail)) {
      setRegErrors(["User with this email already exists."]);
      return;
    }

    saveUser({ email: regEmail, phone: regPhone, password: regPassword });
    showToast('Registered successfully (demo). You can now login.', 'success');
    setMode("login");
    setLoginEmail(regEmail);
    setLoginPassword("");
  }

  function logout() {
    localStorage.removeItem("authUser");
    setAuthUser(null);
    try {
      window.dispatchEvent(new Event("auth_updated"));
    } catch (e) {}
    navigate("/");
  }

  const profile = authUser
    ? (JSON.parse(localStorage.getItem("users") || "[]").find((u) => u.email === authUser.email) || { email: authUser.email })
    : null;

  return (
  <div className="container mx-auto py-12">
    <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded shadow p-6">

      {authUser ? (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Account</h2>
          <div className="text-sm">
            Email: <span className="font-medium">{profile?.email}</span>
          </div>
          {profile?.phone && (
            <div className="text-sm">
              Phone: <span className="font-medium">{profile.phone}</span>
            </div>
          )}
          {/* Orders list for the logged-in user */}
          <div className="pt-4">
            <h3 className="text-md font-semibold">My Orders</h3>
            <OrdersList userEmail={profile?.email} />
          </div>
          <div className="pt-4">
            <button onClick={logout} className="bg-[#660033] text-white px-4 py-2 rounded">
              Logout
            </button>
          </div>
        </div>
      ) : (

        <>
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => setMode("login")}
              className={`px-4 py-2 rounded ${
                mode === "login"
                  ? "bg-[#660033] text-white"
                  : "bg-gray-100 dark:bg-gray-700"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setMode("register")}
              className={`px-4 py-2 rounded ${
                mode === "register"
                  ? "bg-[#660033] text-white"
                  : "bg-gray-100 dark:bg-gray-700"
              }`}
            >
              Register
            </button>
          </div>

          {mode === "login" ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  type="email"
                  className="w-full border px-3 py-2 rounded bg-white dark:bg-gray-700"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Password</label>
                <input
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  type="password"
                  className="w-full border px-3 py-2 rounded bg-white dark:bg-gray-700"
                  placeholder="Password"
                />
              </div>

              {loginError && <div className="text-red-500">{loginError}</div>}

              <div className="flex items-center gap-3">
                <button className="bg-[#660033] text-white px-4 py-2 rounded">Login</button>
                <button
                  type="button"
                  onClick={() => setMode("register")}
                  className="text-sm text-gray-600 dark:text-gray-300"
                >
                  Create an account
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  type="email"
                  className="w-full border px-3 py-2 rounded bg-white dark:bg-gray-700"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Phone</label>
                <input
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  type="tel"
                  className="w-full border px-3 py-2 rounded bg-white dark:bg-gray-700"
                  placeholder="10-digit phone"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Password</label>
                <input
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  type="password"
                  className="w-full border px-3 py-2 rounded bg-white dark:bg-gray-700"
                  placeholder="Password (min 6)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Confirm Password</label>
                <input
                  value={regConfirm}
                  onChange={(e) => setRegConfirm(e.target.value)}
                  type="password"
                  className="w-full border px-3 py-2 rounded bg-white dark:bg-gray-700"
                  placeholder="Confirm password"
                />
              </div>

              {regErrors.length > 0 && (
                <div className="text-red-500 space-y-1">
                  {regErrors.map((err, i) => (
                    <div key={i}>{err}</div>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-3">
                <button className="bg-[#660033] text-white px-4 py-2 rounded">Register</button>
                <button
                  type="button"
                  onClick={() => setMode("login")}
                  className="text-sm text-gray-600 dark:text-gray-300"
                >
                  Already have an account?
                </button>
              </div>
            </form>
          )}
        </>
      )}

    </div>
  </div>
);

}

function OrdersList({ userEmail }) {
  const orders = (() => {
    try {
      return JSON.parse(localStorage.getItem("orders") || "[]");
    } catch (e) {
      return [];
    }
  })();

  const mine = orders.filter((o) => (userEmail ? o.user === userEmail : !o.user));

  if (!mine || mine.length === 0) {
    return <div className="text-sm text-gray-500">You have no orders yet.</div>;
  }

  return (
    <div className="space-y-3 mt-2">
      {mine.slice().reverse().map((o) => (
        <div key={o.id} className="border p-3 rounded bg-gray-50 dark:bg-gray-700">
          <div className="flex justify-between items-start">
            <div>
              <div className="text-sm font-medium">Order {o.id}</div>
              <div className="text-xs text-gray-600">{new Date(o.date).toLocaleString()}</div>
            </div>
            <div className="text-sm font-semibold">₹{o.total?.toFixed ? o.total.toFixed(2) : o.total}</div>
          </div>
          <div className="text-xs mt-2">Items: {o.items ? o.items.length : 0}</div>
          <details className="mt-2 text-sm">
            <summary className="cursor-pointer">View details</summary>
            <div className="mt-2 space-y-1">
              {o.items && o.items.map((it, i) => (
                <div key={i} className="flex items-center gap-3">
                  <img src={it.image} alt={it.name} className="w-10 h-10 object-cover rounded" />
                  <div className="flex-1">
                    <div className="text-sm font-medium">{it.name}</div>
                    <div className="text-xs text-gray-500">Qty {it.qty} • Size {it.size || "-"}</div>
                  </div>
                  <div className="text-sm">₹{((Number(it.price)||0)*(Number(it.qty)||1)).toFixed(2)}</div>
                </div>
              ))}
              <div className="text-xs mt-2">Delivery: {o.delivery?.name}, {o.delivery?.pincode}</div>
            </div>
          </details>
        </div>
      ))}
    </div>
  );
}
