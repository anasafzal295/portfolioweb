import React from 'react';
import { FaArrowRight, FaCode, FaLaptopCode, FaServer, FaCheckCircle } from 'react-icons/fa';

const Strategic = () => {
  return (
    <section className="w-full bg-white py-16 md:py-24 px-6 md:px-12 lg:px-20">
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
        
        {/* --- LEFT SIDE: TEXT CONTENT --- */}
        <div className="flex flex-col items-start space-y-6">
          
          {/* Small Badge/Pill */}
          <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-1.5 rounded-full">
            <span className="text-blue-700 text-xs font-semibold tracking-wide">
              WEB DEVELOPMENT MASTERY
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
            Architecting Robust <br />
            & Scalable Web <br />
            Solutions
          </h2>

          {/* Paragraph 1 */}
          <p className="text-gray-500 text-base leading-relaxed">
            We don't just write code; we engineer digital experiences. Our web development 
            approach focuses on building clean, semantic, and highly efficient code structures. 
            From seamless front-end animations to complex back-end logic, we ensure your 
            website is built on a solid foundation.
          </p>

          {/* Paragraph 2 */}
          <p className="text-gray-500 text-base leading-relaxed">
            Performance and responsiveness are at the core of our development strategy. 
            We utilize modern frameworks and best practices to create fast-loading, 
            secure, and mobile-friendly websites that not only look great but perform 
            flawlessly across all devices and browsers.
          </p>

          {/* CTA Button */}
          <button className="bg-[#2E3F98] text-white px-8 py-3.5 rounded-lg font-medium text-sm md:text-base flex items-center gap-2 hover:bg-blue-800 transition-all shadow-lg transform hover:-translate-y-1 cursor-pointer">
            Start Developing
            <FaArrowRight className="text-xs" />
          </button>
        </div>

        {/* --- RIGHT SIDE: IMAGE WITH FLOATING CODING ICONS --- */}
        <div className="relative flex justify-center lg:justify-end">
          
          {/* Background Blob/Circle */}
          <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] md:w-[400px] md:h-[400px] bg-blue-100 rounded-full blur-3xl opacity-50 -z-10"></div>
          
          {/* Main Image (Updated to Coding/Web Dev Image) */}
          <img 
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop" 
            alt="Web Development Workspace" 
            className="w-full max-w-sm lg:max-w-md h-auto object-cover relative z-10 rounded-xl shadow-2xl"
          />

          {/* Floating Element 1 (Top Right): Code Brackets */}
          <div className="absolute top-10 right-5 md:-right-4 bg-white p-4 rounded-xl shadow-lg flex items-center gap-3 z-20 animate-float border border-gray-100">
             <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                 <FaCode className="text-indigo-600 text-lg" />
             </div>
             <div className="flex flex-col">
                 <span className="text-xs text-gray-400 font-medium">Structure</span>
                 <span className="text-gray-800 text-sm font-bold">Clean Code</span>
             </div>
          </div>

          {/* Floating Element 2 (Bottom Left): Backend/Server Icon */}
          <div className="absolute bottom-20 left-0 md:-left-8 bg-white p-3 rounded-xl shadow-lg z-20 animate-float-delay border border-gray-100 flex items-center gap-2">
             <div className="w-8 h-8 bg-green-100 rounded-md flex items-center justify-center">
                <FaServer className="text-green-600 text-sm" />
             </div>
             <div>
                <div className="text-[10px] text-gray-500 ">Website</div>
                <div className=" text-green-500 text-xs  ">Development</div>
             </div>
          </div>

          {/* Floating Element 3 (Bottom Right): Laptop/Success */}
          <div className="absolute -bottom-6 right-10 md:right-10 bg-white p-3 px-5 rounded-xl shadow-lg z-20 animate-float border border-gray-100">
             <div className="flex items-center gap-2">
                 <FaLaptopCode className="text-blue-600 text-xl" />
                 <div className="flex flex-col">
                    <span className="text-[10px] text-gray-500">Project Status</span>
                    <div className="flex items-center gap-1">
                        <span className="text-green-500 text-xs font-bold">Deployed</span>
                        <FaCheckCircle className="text-green-500 text-[10px]" />
                    </div>
                 </div>
             </div>
          </div>
          
          {/* Decorative Elements (Small Code Tags in Background) */}
          <div className="absolute -top-4 left-0 text-gray-300 font-mono text-xl font-bold opacity-40 select-none">
             {`<html>`}
          </div>
          <div className="absolute bottom-0 -right-4 text-purple-300 font-mono text-xl font-bold opacity-40 select-none">
              {`const`}
          </div>

        </div>

      </div>
      
      {/* Custom CSS for floating animation */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-12px) rotate(2deg); }
        }
        .animate-float {
          animation: float 5s infinite ease-in-out;
        }
        .animate-float-delay {
          animation: float 6s infinite ease-in-out;
          animation-delay: -2s; 
        }
      `}</style>
    </section>
  );
};

export default Strategic;