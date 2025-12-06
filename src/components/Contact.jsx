import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="container mx-auto py-12">
      <div className="bg-white dark:bg-gray-800 p-8 rounded shadow max-w-xl mx-auto">
        <h1 className="text-2xl font-bold text-[#660033] mb-4">Contact Us</h1>
        {!sent ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input required className="w-full border px-3 py-2 rounded" placeholder="Your name" />
            <input required type="email" className="w-full border px-3 py-2 rounded" placeholder="Email" />
            <textarea required className="w-full border px-3 py-2 rounded" placeholder="Message" rows={4} />
            <button className="bg-[#660033] text-white px-4 py-2 rounded">Send</button>
          </form>
        ) : (
          <div className="text-green-600">Thanks! Your message has been sent (demo).</div>
        )}
      </div>
    </div>
  );
}
