import React from 'react';
import Strategic from '../Components/Strategic';

const About = () => {
  return (
    <> 
      {/* 1. Strategic Component ko yahan call karein */}
      <Strategic />

      {/* 2. Aapka About Section */}
      <section className="py-16 px-4 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          
          {/* Heading */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2E3F98] mb-4">About Us</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We are a team of passionate developers and marketers dedicated to growing your business online.
            </p>
          </div>

          {/* Content Section */}
          <div className="flex flex-col md:flex-row items-center gap-10 bg-white p-8 rounded-2xl shadow-sm">
            <div className="w-full md:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
                alt="Team" 
                className="rounded-xl shadow-md w-full h-64 object-cover"
              />
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Who We Are?</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Founded in 2024, our agency has helped over 100+ clients achieve their digital goals. 
                We believe in clean code, creative design, and data-driven marketing strategies.
              </p>
              
              {/* Stats */}
              <div className="flex gap-8 border-t pt-6">
                <div>
                  <h4 className="text-3xl font-bold text-[#2E3F98]">5+</h4>
                  <span className="text-sm text-gray-500">Years Exp.</span>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-[#2E3F98]">120+</h4>
                  <span className="text-sm text-gray-500">Projects</span>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-[#2E3F98]">98%</h4>
                  <span className="text-sm text-gray-500">Satisfaction</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default About;