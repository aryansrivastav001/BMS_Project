"use client"
import React, { useState } from 'react'

export default function ContactClient() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    class: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage("");
    setIsError(false);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setStatusMessage("Your message has been sent successfully!");
      setFormData({
        fullName: "",
        email: "",
        phoneNumber: "",
        class: "",
        message: "",
      });
    } catch (error: any) {
      setIsError(true);
      setStatusMessage(error.message || "Failed to submit form");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <div className="container mx-auto px-4">
      <h1 className="text-4xl font-bold py-10 fade-in-up">Let's Contact Us</h1>

      <div className="grid md:grid-cols-2 gap-16 mb-20">
        {/* 1st Column: Contact Form */}
        <div className="bg-gray-50 p-8 rounded-2xl shadow-lg border border-gray-100 fade-in-up h-fit">
          {statusMessage && (
            <div className={`mb-6 p-4 rounded-md text-sm font-medium ${isError ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-800'}`}>
              {statusMessage}
            </div>
          )}
          <form onSubmit={handleSubmit} className="flex flex-col">
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-800 focus:border-transparent outline-none bg-white text-black"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-800 focus:border-transparent outline-none bg-white text-black"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                required
                placeholder="Enter your phone number"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-800 focus:border-transparent outline-none bg-white text-black"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">Student Class</label>
              <select
                name="class"
                value={formData.class}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 pr-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-800 focus:border-transparent outline-none bg-white text-black"
              >
                <option value="" disabled>Select Class</option>
                <option value="Nursery">Nursery</option>
                <option value="KG">KG</option>
                <option value="1">Class 1</option>
                <option value="2">Class 2</option>
                <option value="3">Class 3</option>
                <option value="4">Class 4</option>
                <option value="5">Class 5</option>
                <option value="6">Class 6</option>
                <option value="7">Class 7</option>
                <option value="8">Class 8</option>
                <option value="9">Class 9</option>
                <option value="10">Class 10</option>
                <option value="11">Class 11</option>
                <option value="12">Class 12</option>
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea
                rows={4}
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="How can we help you?"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-800 focus:border-transparent outline-none bg-white text-black"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-[#8B0000] text-white py-3 px-6 rounded-md hover:bg-red-900 transition-colors font-semibold shadow-lg disabled:opacity-50"
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
          </form>
        </div>

        {/* 2nd Column: Social Media & Contact Boxes */}
        <div className="space-y-8">
          <div className="fade-in-up">
            <h1 className="text-2xl font-bold mb-6 text-[#354550]">Connect with us</h1>
            <div className="flex gap-6 text-[#354550]">
              <a href="#" className="hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" className="hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
            </div>
          </div>

          <div className="space-y-6 max-w-md ">
            {/* Box 1: Location */}
            <div className="border-2 border-[#354550] bg-[#EAF4FF] p-5 rounded-xl flex flex-col items-center text-center shadow-sm fade-in-up">
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="32" viewBox="0 0 24 24" fill="none" stroke="#354550" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-3"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              <p className="font-bold text-[#354550] text-lg">Our Location</p>
              <p className="text-gray-700 mt-1">BMS School Campus, Main Road, New Delhi, India</p>
            </div>

            {/* Box 2: Call */}
            <div className="border-2 border-[#354550] bg-[#EAF4FF] p-5 rounded-xl flex flex-col items-center text-center shadow-sm fade-in-up">
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="32" viewBox="0 0 24 24" fill="none" stroke="#354550" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-3"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.71 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <p className="font-bold text-[#354550] text-lg">Call Us Now</p>
              <p className="text-gray-700 mt-1 font-mono font-semibold">+91 98765 43210</p>
              <p className="text-xs text-gray-500 mt-2">Humari team aapki madad ke liye hamesha taiyar hai.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}
