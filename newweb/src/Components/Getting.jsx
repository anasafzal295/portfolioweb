import React from 'react';

const Getting = () => {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      {/* Main Card Container */}
      <div className="max-w-6xl mx-auto">
        <div className="bg-[#2e1d66] rounded-[2rem] py-16 px-6 md:px-12 text-center relative overflow-hidden shadow-2xl">
          
          {/* Subtle Background Pattern (Optional for texture) */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <div className="absolute top-[-50%] left-[-10%] w-[500px] h-[500px] bg-purple-500 rounded-full blur-[100px]"></div>
             <div className="absolute bottom-[-50%] right-[-10%] w-[500px] h-[500px] bg-blue-500 rounded-full blur-[100px]"></div>
          </div>

          {/* Content Wrapper */}
          <div className="relative z-10 max-w-4xl mx-auto">
            
            {/* Heading */}
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Starting Your Web Development <br />
              Journey Is Simple and <br />
              Risk-Free
            </h2>

            {/* Description Text */}
            <p className="text-indigo-200 text-sm md:text-base mb-10 max-w-2xl mx-auto leading-relaxed">
              No technical jargon or confusing workflows. Just a streamlined consultation 
              to discuss your architecture, define your tech stack (React, Node, etc.), 
              and create a roadmap for your digital success.
            </p>

            {/* CTA Button */}
            <div className="mb-6">
              <button className="bg-[#4f46e5] text-white font-medium text-lg px-8 py-4 rounded-lg shadow-lg hover:bg-[#4338ca] hover:scale-105 transition-all duration-300">
                Book Free Consultation
              </button>
            </div>

            {/* Footer Text with Icon */}
            <div className="flex justify-center items-center gap-2 text-sm text-indigo-200">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 24 24" 
                fill="currentColor" 
                className="w-5 h-5 text-white"
              >
                <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 0 1 1.04-.208Z" clipRule="evenodd" />
              </svg>
              <span>
                Free project estimation, no commitment required.
              </span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Getting;