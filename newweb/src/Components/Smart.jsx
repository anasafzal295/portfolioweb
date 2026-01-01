import React from 'react';
// React Icons import kar rahe hain (Unique web dev icons)
import { FaLayerGroup, FaCode, FaRocket, FaShieldAlt } from 'react-icons/fa';

const Smart = () => {
  // Updated Data for Web Development Services
  const services = [
    {
      title: 'Custom UI/UX Design',
      description: 'Crafting pixel-perfect, user-centric interfaces that reflect your brand identity.',
      icon: <FaLayerGroup size={24} />,
    },
    {
      title: 'Full-Stack Development',
      description: 'Building robust, scalable front-end and back-end architectures using modern frameworks.',
      icon: <FaCode size={24} />,
    },
    {
      title: 'Speed Optimization',
      description: 'Ensuring lightning-fast load times and core web vitals for superior performance.',
      icon: <FaRocket size={24} />,
    },
    {
      title: 'Security & Maintenance',
      description: 'Implementing SSL, firewalls, and regular updates to keep your data secure.',
      icon: <FaShieldAlt size={24} />,
    },
  ];

  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Services Grid */}
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {services.map((service, index) => (
                <div 
                  key={index} 
                  className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-start"
                >
                  <div className="mb-4 text-blue-700 bg-blue-50 p-3 rounded-lg">
                    {service.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Text Content */}
          <div className="w-full lg:w-1/2">
            <div className="text-left">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">
                INNOVATIVE ENGINEERING
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                High-Performance <br className="hidden md:block" />
                Web Ecosystems <br className="hidden md:block" />
                Built for Growth
              </h2>
              <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-6">
                We move beyond simple coding to create digital assets that drive business value. 
                Our development lifecycle integrates seamless functionality with aesthetic brilliance. 
                From complex web apps to dynamic corporate sites, we engineer solutions 
                that stand the test of time.
              </p>
              
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="flex-shrink-0 w-1.5 h-1.5 mt-2 bg-gray-400 rounded-full mr-3"></span>
                  <span className="text-sm text-gray-600">
                    Scalable Architecture: Systems designed to grow with your user base.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 w-1.5 h-1.5 mt-2 bg-gray-400 rounded-full mr-3"></span>
                  <span className="text-sm text-gray-600">
                    Clean Code Standards: Easy to maintain, debug, and upgrade in the future.
                  </span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Smart;