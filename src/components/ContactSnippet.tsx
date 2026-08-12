"use client";
import { FaPhone, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa';
import { useState } from 'react';

export default function ContactSnippet() {
  const [formData, setFormData] = useState({ name: '', company: '', email: '', phone: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for contacting us!');
    setFormData({ name: '', company: '', email: '', phone: '', message: '' });
  }

  return (
    <section id="contact" className="py-24 bg-light">
      <div className="container">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16">
          
          <div className="w-full md:w-2/5">
            <h3 className="text-2xl font-bold mb-10 text-darker uppercase">CONTACT US</h3>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="text-3xl text-primary mt-1"><FaPhone /></div>
                <div>
                  <h4 className="text-xl font-bold mb-2 text-dark">Phone</h4>
                  <p className="text-gray-600">+1 (815) 935-9819</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl text-primary mt-1"><FaMapMarkerAlt /></div>
                <div>
                  <h4 className="text-xl font-bold mb-2 text-dark">Address</h4>
                  <p className="text-gray-600">10685-B Hazelhurst Dr. # 33093 Houston.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl text-primary mt-1"><FaEnvelope /></div>
                <div>
                  <h4 className="text-xl font-bold mb-2 text-dark">Email</h4>
                  <p className="text-gray-600">contact@biketourpro.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full md:w-3/5">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-xl border border-gray-100 max-w-lg">
              <div className="flex flex-col md:flex-row gap-4 mb-4">
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name" 
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded focus:border-blue-500 focus:bg-white outline-none transition-colors" 
                  required 
                />
                <input 
                  type="text" 
                  name="company" 
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Company Name" 
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded focus:border-blue-500 focus:bg-white outline-none transition-colors" 
                />
              </div>
              <div className="mb-4">
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email" 
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded focus:border-blue-500 focus:bg-white outline-none transition-colors" 
                  required 
                />
              </div>
              <div className="mb-4">
                <input 
                  type="tel" 
                  name="phone" 
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number" 
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded focus:border-blue-500 focus:bg-white outline-none transition-colors" 
                />
              </div>
              <div className="mb-6">
                <textarea 
                  name="message" 
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message..." 
                  className="w-full h-32 p-3 bg-gray-50 border border-gray-200 rounded focus:border-blue-500 focus:bg-white outline-none transition-colors resize-none"
                  required
                />
              </div>
              <button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded transition-colors"
                style={{ backgroundColor: '#007bff' }}
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
