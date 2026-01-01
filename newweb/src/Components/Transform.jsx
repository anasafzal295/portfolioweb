import React from 'react';
import { FaArrowRight, FaHtml5, FaCss3Alt, FaReact, FaJs, FaBootstrap, FaCode } from 'react-icons/fa';

const Transform = () => {
  return (
    <section className="w-full bg-white py-16 md:py-24 px-6 md:px-12 lg:px-20">
      
      {/* --- TOP HEADING SECTION --- */}
      <div className="text-center max-w-4xl mx-auto mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
          Transforming static designs into <br className="hidden md:block" />
          interactive digital experiences.
        </h2>
        <p className="text-gray-500 text-base md:text-lg">
          I build high-performance, scalable, and visually stunning websites using modern 
          frontend technologies to elevate your brand's online presence.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* --- LEFT SIDE: FLOATING TECH STACK (VISUALS) --- */}
        <div className="relative h-[400px] md:h-[500px] w-full flex items-center justify-center">
            
            {/* Background Blob */}
            <div className="absolute w-[300px] h-[300px] bg-blue-50 rounded-full blur-3xl -z-10"></div>

            {/* Card 1: HTML5 (Top Left) */}
            <div className="absolute top-0 left-4 md:left-10 bg-white p-4 rounded-2xl shadow-xl animate-bounce-slow">
              <div className="flex items-center gap-2 mb-2">
                 <FaHtml5 className="text-orange-500 text-xl" />
                 <span className="text-gray-400 text-xs font-semibold">Structure</span>
              </div>
              <p className="text-lg font-bold text-gray-800">HTML5</p>
              <div className="w-16 h-1 bg-gray-100 rounded mt-2">
                 <div className="w-full h-full bg-orange-400 rounded"></div>
              </div>
            </div>

            {/* Card 2: CSS3 (Top Right) */}
            <div className="absolute top-4 right-4 md:right-16 bg-white p-5 rounded-2xl shadow-xl transform rotate-3 hover:rotate-0 transition duration-300 group">
               <FaCss3Alt className="text-5xl text-blue-500 group-hover:scale-110 transition-transform" />
               <p className="text-xs text-center text-gray-400 mt-2">Styling</p>
            </div>

            {/* Card 3: React JS (Middle Left - Main Focus) */}
            <div className="absolute top-32 left-0 md:left-4 bg-white p-6 rounded-2xl shadow-2xl z-20">
                <div className="relative flex justify-center items-center">
                    <FaReact className="text-6xl text-cyan-400 animate-spin-slow" />
                </div>
                <div className="mt-4 text-center text-sm font-bold text-gray-700">React JS</div>
                <div className="mt-1 text-center text-xs text-gray-400">Component Based</div>
                <div className="w-24 h-1.5 bg-gray-100 rounded-full mt-2 mx-auto overflow-hidden">
                    <div className="w-[90%] h-full bg-cyan-400"></div>
                </div>
            </div>

            {/* Card 4: JavaScript (Center) */}
            <div className="absolute top-40 left-1/2 transform -translate-x-1/2 bg-white p-4 rounded-xl shadow-lg z-10">
                <div className="bg-yellow-100 p-3 rounded-lg">
                    <FaJs className="text-3xl text-yellow-500" />
                </div>
            </div>

            {/* Card 5: Bootstrap (Middle Right) */}
            <div className="absolute top-36 right-0 md:right-10 bg-white p-5 rounded-2xl shadow-xl">
               <FaBootstrap className="text-5xl text-purple-600" />
               <span className="block text-center text-sm font-bold text-gray-700 mt-2">Responsive</span>
            </div>

            {/* Card 6: Tailwind/Code (Bottom Left) */}
            <div className="absolute bottom-10 left-12 md:left-24 bg-white p-6 rounded-2xl shadow-xl transform -rotate-6 hover:rotate-0 transition duration-300">
                <div className="bg-teal-50 p-3 rounded-full">
                    {/* Tailwind ke liye Code icon use kar rahe hain kyunki standard FA mein nahi hota */}
                    <FaCode className="text-3xl text-teal-500" />
                </div>
                <p className="text-xs text-center text-gray-500 mt-2">Clean Code</p>
            </div>

            {/* Card 7: Optimization Score (Bottom Right) */}
            <div className="absolute bottom-4 right-10 md:right-28 bg-white p-4 rounded-2xl shadow-lg">
                <div className="w-12 h-12 rounded-full border-4 border-green-400 border-t-transparent flex items-center justify-center">
                    <span className="text-xs font-bold">100%</span>
                </div>
                <p className="text-[10px] text-center text-gray-400 mt-1">Performance</p>
            </div>

        </div>

        {/* --- RIGHT SIDE: TEXT CONTENT (Developer Focused) --- */}
        <div className="flex flex-col space-y-10">
          
          {/* Section 1 */}
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
              Modern Tech Stack & Best Practices
            </h3>
            <p className="text-gray-500 leading-relaxed text-sm md:text-base">
              I specialize in using industry-leading technologies like <strong>React, Tailwind CSS, and JavaScript</strong> to 
              create websites that are not only visually appealing but also fast, secure, 
              and easy to maintain.
            </p>
          </div>

          {/* Section 2 */}
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
              Pixel-Perfect & Responsive Layouts
            </h3>
            <p className="text-gray-500 leading-relaxed text-sm md:text-base mb-4">
              Your website needs to look perfect on every device. I craft fluid, 
              mobile-first designs that adapt seamlessly from large desktop screens 
              to mobile phones, ensuring a superior user experience.
            </p>
            
            {/* Bullet Points */}
            <ul className="space-y-3 text-gray-500 text-sm md:text-base">
                <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                    <span><strong className="text-gray-700">Clean Code:</strong> Well-structured and scalable codebase.</span>
                </li>
                <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                    <span><strong className="text-gray-700">Speed Optimized:</strong> Fast loading times for better SEO rankings.</span>
                </li>
            </ul>
          </div>

          {/* Button */}
          <div>
            <button className="bg-[#2E3F98] text-white px-8 py-3.5 rounded-lg font-medium text-sm md:text-base flex items-center gap-2 hover:bg-blue-800 transition-all shadow-md">
                View My Portfolio
                <FaArrowRight className="text-xs" />
            </button>
          </div>

        </div>

      </div>
      
      {/* Custom CSS for Animations */}
      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s infinite ease-in-out;
        }
        .animate-spin-slow {
          animation: spin-slow 10s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Transform;