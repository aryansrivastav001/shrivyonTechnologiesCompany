"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<{
    submitting: boolean;
    success?: boolean;
    error?: string;
  }>({ submitting: false });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ submitting: true, error: undefined, success: false });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to send message");
      }

      setStatus({ submitting: false, success: true });
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (err: any) {
      setStatus({ submitting: false, error: err.message || "Something went wrong" });
    }
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-12 bg-white space-y-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side: Headings + Info Div */}
        <div className="lg:col-span-6 space-y-8 text-left">
          <div className="space-y-4">
            <p className="text-xs sm:text-sm font-bold tracking-widest text-[#133373]">
              CONTACT US
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0e2246] leading-tight">
              Let’s build something amazing together
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-2 max-w-xl">
              Have an idea or a project in mind? Tell us what you’re planning and let’s talk.
            </p>
          </div>

          {/* New Div underneath content */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#133373] text-white shadow-md space-y-4 text-left">
            <h5 className="text-lg sm:text-xl font-extrabold tracking-tight">
              Let’s talk about your project.
            </h5>
            <p className="text-gray-200 text-sm sm:text-base leading-relaxed">
              Reach out to discuss your website, web application, or SEO requirements.
            </p>
            <div className="space-y-2 pt-2 text-sm sm:text-base text-gray-100">
              <p>
                <strong className="text-white">Phone:</strong> +91 7991915131
              </p>
              <p>
                <strong className="text-white">Email:</strong> shrivyontechnology@gmail.com
              </p>
              <p>
                <strong className="text-white">Location:</strong> Basti UP India
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#F5F9FC] shadow-md text-left space-y-6">
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#0e2246]">
            Send us a message
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs sm:text-sm font-bold text-[#0e2246] mb-1">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#133373]"
              />
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-bold text-[#0e2246] mb-1">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#133373]"
              />
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-bold text-[#0e2246] mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="+91"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#133373]"
              />
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-bold text-[#0e2246] mb-1">
                Message
              </label>
              <textarea
                rows={4}
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell us about your project..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#133373]"
              ></textarea>
            </div>

            {status.success && (
              <p className="text-green-600 text-sm font-medium">
                Message sent successfully!
              </p>
            )}
            {status.error && (
              <p className="text-red-600 text-sm font-medium">{status.error}</p>
            )}

            <button
              type="submit"
              disabled={status.submitting}
              className="w-full py-3 px-6 rounded-xl bg-[#133373] text-white font-bold text-sm tracking-wider hover:bg-[#0e2246] transition-colors shadow-md disabled:opacity-50"
            >
              {status.submitting ? "SENDING..." : "SEND MESSAGE"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
