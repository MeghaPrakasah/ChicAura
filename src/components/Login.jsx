import { useState } from "react";
import { useNavigate } from "react-router-dom";
import showToast from "../utils/toast";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find((u) => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem("authUser", JSON.stringify({ email }));
      showToast('Logged in (demo)', 'success');
      navigate("/");
    } else {
      showToast('Invalid credentials (demo). Try registering first.', 'error');
    }
  }

  return (
    <div className="container mx-auto py-12">
      <div className="bg-white dark:bg-gray-800 p-8 rounded shadow max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-[#660033] mb-4">Login</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input value={email} onChange={(e) => setEmail(e.target.value)} required type="email" className="w-full border px-3 py-2 rounded" placeholder="Email" />
          <input value={password} onChange={(e) => setPassword(e.target.value)} required type="password" className="w-full border px-3 py-2 rounded" placeholder="Password" />
          <button className="bg-[#660033] text-white px-4 py-2 rounded">Login</button>
        </form>
      </div>
    </div>
  );
}
