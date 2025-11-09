import React, { useState } from "react";

const ContactInfoItem = ({ icon, title, value, href }) => (
  <div className="text-center md:text-left">
    <div className="flex justify-center md:justify-start items-center mb-2">
      <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-accent/20 text-accent rounded-full">
        {icon}
      </div>
    </div>
    <h3 className="font-bold text-text-header">{title}</h3>
    <a href={href} className="text-sm text-text-muted hover:text-primary transition-colors">{value}</a>
  </div>
);

const Timings = () => (
    <div className="bg-primary text-white p-8 rounded-lg shadow-lg">
        <h3 className="text-xl font-bold mb-4">Need Immediate Help?</h3>
        <p className="text-white/90 mb-6">Our customer service team is ready to assist you with any questions or concerns.</p>
        <div className="space-y-3 text-sm">
            <p className="flex justify-between"><span>Monday - Friday</span> <span>9:00 AM - 6:00 PM</span></p>
            <p className="flex justify-between"><span>Saturday</span> <span>10:00 AM - 4:00 PM</span></p>
            <p className="flex justify-between border-t border-white/20 pt-3 mt-3"><span>Public Holidays</span> <span>Closed</span></p>
        </div>
         <div className="mt-8">
            <p className="font-bold">Follow Us</p>
            {/* Add social media icons here */}
        </div>
    </div>
);

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-text-header mb-4">
            Get In Touch
          </h1>
          <p className="text-lg text-text-body max-w-3xl mx-auto">
            We’d love to hear from you. Fill out the form below or use our contact details to reach us.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Contact Form */}
          <form
            className="lg:col-span-2 flex flex-col gap-6 bg-background-alt p-8 rounded-xl border border-border"
            onSubmit={handleSubmit}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-bold text-text-header mb-2">Full Name*</label>
                    <input type="text" id="name" name="name" value={form.name} onChange={handleChange} required className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-white outline-none focus:ring-2 focus:ring-primary"/>
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-bold text-text-header mb-2">Email Address*</label>
                    <input type="email" id="email" name="email" value={form.email} onChange={handleChange} required className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-white outline-none focus:ring-2 focus:ring-primary"/>
                </div>
                 <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-text-header mb-2">Phone Number</label>
                    <input type="tel" id="phone" name="phone" value={form.phone} onChange={handleChange} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-white outline-none focus:ring-2 focus:ring-primary"/>
                </div>
                 <div>
                    <label htmlFor="subject" className="block text-sm font-bold text-text-header mb-2">Subject*</label>
                    <input type="text" id="subject" name="subject" value={form.subject} onChange={handleChange} required className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-white outline-none focus:ring-2 focus:ring-primary"/>
                </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-bold text-text-header mb-2">Message*</label>
              <textarea id="message" name="message" value={form.message} onChange={handleChange} required rows={5} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-white outline-none focus:ring-2 focus:ring-primary resize-none"/>
            </div>
            <button type="submit" className="w-full md:w-auto self-start py-3 px-8 bg-primary text-white font-bold rounded-lg hover:bg-primary-dark transition-colors">
              Send Message
            </button>
            {submitted && (
              <p className="text-green-600 text-sm font-medium">
                Thank you for your message! We’ll get back to you soon.
              </p>
            )}
          </form>
          
          {/* Timings */}
          <Timings />
        </div>
      </div>
    </div>
  );
}