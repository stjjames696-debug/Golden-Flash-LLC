import React, { useState } from "react";
import { COMPANY } from "../../constants/company";

const Form = () => {
  const [form, setForm] = useState({ Name: "", Email: "", Message: "" });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", text: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.Name,
          email: form.Email,
          message: form.Message,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus({ type: "success", text: data.message });
        setForm({ Name: "", Email: "", Message: "" });
      } else {
        setStatus({
          type: "error",
          text: data.error || "Something went wrong. Please try again.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: "Could not reach the server. Run: npm run server",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card p-6 sm:p-8 lg:p-10 w-full">
      <h2 className="font-bold text-xl text-gray-900 mb-2">Send us a message</h2>
      <p className="text-sm text-gray-500 mb-6">
        Fill out the form below and we&apos;ll get back to you shortly.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="contact-name" className="block text-sm font-semibold text-gray-700 mb-2">
              Your Name *
            </label>
            <input
              id="contact-name"
              className="w-full py-3 px-4 rounded-xl bg-white border border-blue-100 text-gray-900 outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
              type="text"
              name="Name"
              value={form.Name}
              onChange={handleChange}
              placeholder="John Smith"
              required
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-sm font-semibold text-gray-700 mb-2">
              Your Email *
            </label>
            <input
              id="contact-email"
              className="w-full py-3 px-4 rounded-xl bg-white border border-blue-100 text-gray-900 outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
              type="email"
              name="Email"
              value={form.Email}
              onChange={handleChange}
              placeholder="you@company.com"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-sm font-semibold text-gray-700 mb-2">
            Your Message *
          </label>
          <textarea
            id="contact-message"
            className="w-full py-3 px-4 rounded-xl bg-white border border-blue-100 text-gray-900 h-40 outline-none resize-y focus:ring-2 focus:ring-blue-400 focus:border-transparent"
            name="Message"
            value={form.Message}
            onChange={handleChange}
            placeholder="Tell us about your project..."
            required
          />
        </div>

        {status.text && (
          <p
            className={`text-center text-sm font-medium ${
              status.type === "success" ? "text-green-600" : "text-red-600"
            }`}
            role="alert"
          >
            {status.text}
          </p>
        )}

        <p className="text-center text-xs text-gray-400">
          Messages are sent to{" "}
          <a href={`mailto:${COMPANY.email}`} className="text-blue-600 hover:underline">
            {COMPANY.email}
          </a>
        </p>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full py-4 disabled:opacity-60"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
};

export default Form;
