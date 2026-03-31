import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("✔ Message Sent Successfully! We’ll get back to you soon.");
  };

  return (
    <div className="fade-in space-y-6">
      <h1 className="text-2xl font-bold">Contact Us</h1>

      <p className="text-gray-300 text-sm">
        Have a question, feedback, or partnership idea? We would love to hear from you.
        Reach out using the form below.
      </p>

      <form
        onSubmit={handleSubmit}
        className="bg-white/5 border border-white/10 rounded-2xl p-6 max-w-xl glass space-y-4"
      >
        <div>
          <label className="text-xs text-gray-300">Full Name</label>
          <input type="text" required placeholder="Enter your full name" className="w-full mt-1" />
        </div>

        <div>
          <label className="text-xs text-gray-300">Email</label>
          <input type="email" required placeholder="Enter your email" className="w-full mt-1" />
        </div>

        <div>
          <label className="text-xs text-gray-300">Message</label>
          <textarea
            required
            rows="4"
            placeholder="Write your message here…"
            className="w-full mt-1 resize-none"
          ></textarea>
        </div>

        <button
          type="submit"
          className="px-6 py-3 rounded-2xl bg-neonAqua text-black font-semibold shadow-lg hover:opacity-90 transition text-sm"
        >
          Send Message
        </button>

        {status && <p className="text-neonAqua text-xs mt-2">{status}</p>}
      </form>

      <div className="mt-10 text-center text-sm text-gray-300">
        Or reach us directly at:{" "}
        <span className="text-neonAqua font-semibold">support@speechscore.ai</span>
      </div>
    </div>
  );
}
