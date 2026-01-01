import React from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
  return (
    <section className="py-16 px-4 md:px-12 bg-white">
      <div className="max-w-5xl mx-auto">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2E3F98] mb-2">Get in Touch</h2>
          <p className="text-gray-500">We would love to hear from you.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-gray-50 rounded-2xl p-8 shadow-sm border">
          
          {/* Form Side */}
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input type="text" className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2E3F98]" placeholder="Your Name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input type="email" className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2E3F98]" placeholder="you@example.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Message</label>
              <textarea rows="4" className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2E3F98]" placeholder="How can we help?"></textarea>
            </div>
            <button className="w-full bg-[#2E3F98] text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition">
              Send Message
            </button>
          </form>

          {/* Info Side */}
          <div className="flex flex-col justify-center space-y-6 md:pl-8 md:border-l">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-full text-[#2E3F98]"><FaMapMarkerAlt /></div>
              <div>
                <h4 className="font-bold text-gray-800">Our Location</h4>
                <p className="text-sm text-gray-600">123 Business Street, Tech City, Pakistan</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-full text-[#2E3F98]"><FaPhoneAlt /></div>
              <div>
                <h4 className="font-bold text-gray-800">Phone</h4>
                <p className="text-sm text-gray-600">+92 300 1234567</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-full text-[#2E3F98]"><FaEnvelope /></div>
              <div>
                <h4 className="font-bold text-gray-800">Email</h4>
                <p className="text-sm text-gray-600">support@gilmore-m.com</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;