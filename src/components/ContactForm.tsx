"use client"

import { useState } from "react"

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      console.log("Form submitted:", formData)
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setSubmitMessage("✅ Message sent successfully! I'll get back to you soon.")
      setFormData({ name: "", email: "", message: "" })
    } catch (error) {
      setSubmitMessage("❌ Something went wrong. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
<div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
<form onSubmit={handleSubmit} className="space-y-6">
  
  {/* Name Field - Label Left, Field Full Width */}
  <div>
    <label htmlFor="name" className="block text-left text-sm font-medium text-gray-700 mb-2">
      Your Name
    </label>
    <input
      type="text"
      id="name"
      name="name"
      value={formData.name}
      onChange={handleChange}
      required
      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
      placeholder="Enter your name"
    />
  </div>

  {/* Email Field - Label Left, Field Full Width */}
  <div>
    <label htmlFor="email" className="block text-left text-sm font-medium text-gray-700 mb-2">
      Your Email
    </label>
    <input
      type="email"
      id="email"
      name="email"
      value={formData.email}
      onChange={handleChange}
      required
      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
      placeholder="Enter your email"
    />
  </div>

  {/* Message Field - Label Left, Field Full Width */}
  <div>
    <label htmlFor="message" className="block text-left text-sm font-medium text-gray-700 mb-2">
      Message
    </label>
    <textarea
      id="message"
      name="message"
      value={formData.message}
      onChange={handleChange}
      required
      rows={5}
      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
      placeholder="Enter your message"
    />
  </div>

  <button
    type="submit"
    disabled={isSubmitting}
    className="w-full h-12 bg-blue-600 text-white rounded-lg font-bold shadow-md transition-all hover:bg-blue-700 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
  >
    {isSubmitting ? "Sending..." : "Send Message"}
  </button>

  {submitMessage && (
    <div className={`p-4 rounded-lg text-center ${
      submitMessage.includes("✅") 
        ? "bg-green-100 text-green-800 border border-green-200"
        : "bg-red-100 text-red-800 border border-red-200"
    }`}>
      {submitMessage}
    </div>
  )}
</form>
    </div>
  )
}