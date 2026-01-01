import React from 'react';
import { FaLaptopCode, FaBullhorn, FaPaintBrush, FaSearch } from 'react-icons/fa';
import Transform from '../Components/Transform'; // Import kiya hua hai

const Services = () => {
  const services = [
    { title: "Web Development", icon: <FaLaptopCode />, desc: "High-quality responsive websites tailored to your needs." },
    { title: "Digital Marketing", icon: <FaBullhorn />, desc: "Boost your brand presence with our strategic marketing." },
    { title: "UI/UX Design", icon: <FaPaintBrush />, desc: "User-friendly designs that convert visitors into customers." },
    { title: "SEO Optimization", icon: <FaSearch />, desc: "Rank higher on Google and get organic traffic." },
  ];

  return (
    <> 
    

      <section className="py-16 px-4 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2E3F98] mb-4">Our Services</h2>
            <p className="text-gray-500">Everything you need to grow your business.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((item, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl border hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                <div className="text-4xl text-[#2E3F98] mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      <Transform /> 

    </>
  );
};

export default Services;