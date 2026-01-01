import React from 'react';
import { FaArrowRight, FaCheckCircle, FaCode } from 'react-icons/fa'; // Icon change kiya 'Rocket' ki jagah 'Code'

const Empowering = () => {
  // Bottom strip ka text (Developer ke hisaab se updated)
  const marqueeText = "FRONTEND DEVELOPMENT  *  UI/UX IMPLEMENTATION  *  REACT JS EXPERT  *  RESPONSIVE DESIGN  *  CLEAN CODE  *  PERFORMANCE OPTIMIZATION  *";

  return (
    <section className="relative w-full bg-white pt-16 md:pt-24 pb-0 overflow-hidden">
      
      {/* --- BACKGROUND WATERMARK TEXT --- */}
      <div className="absolute top-10 right-4 md:right-20 pointer-events-none select-none z-0">
        <h1 className="text-[60px] md:text-[120px] font-extrabold text-transparent stroke-text opacity-10 font-sans tracking-wide">
          Developer
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 pb-20">
        
        {/* --- LEFT SIDE: ILLUSTRATION --- */}
        <div className="flex justify-center lg:justify-start">
          {/* Note: Yahan aap apni coding karte hue ya laptop wali koi achi image laga lena */}
          <img 
            src="https://img.freepik.com/free-vector/business-team-brainstorming-discussing-startup-project_74855-6909.jpg"
            alt="Web Developer" 
            className="w-full max-w-lg h-auto object-contain drop-shadow-lg rounded-xl"
          />
        </div>

        {/* --- RIGHT SIDE: CONTENT (Updated Text) --- */}
        <div className="flex flex-col items-start space-y-6">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full">
            <span className="text-[#2E3F98] text-sm"><FaCode /></span>
            <span className="text-[#2E3F98] text-xs md:text-sm font-semibold tracking-wide">
              Building Next-Gen Interfaces
            </span>
          </div>

          {/* Heading - Catchy & Professional */}
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Turning Ideas Into <br />
            Interactive & Modern <br />
            Web Experiences
          </h2>

          {/* Paragraph - Impressive Description */}
          <p className="text-gray-500 text-base leading-relaxed">
            I craft responsive, high-speed, and visually stunning websites that make a difference. 
            Blending the art of design with the precision of code, I specialize in building 
            scalable frontend architectures that ensure seamless user journeys and 
            exceptional performance across all devices.
          </p>

          {/* Feature Checks */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 pt-2">
            <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-lg">
              <FaCheckCircle className="text-[#2E3F98]" />
              <span className="text-gray-700 font-medium text-sm">Pixel-Perfect Design</span>
            </div>
            <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-lg">
              <FaCheckCircle className="text-[#2E3F98]" />
              <span className="text-gray-700 font-medium text-sm">Clean & Scalable Code</span>
            </div>
          </div>

          {/* CTA Button */}
          <button className="mt-4 bg-[#2E3F98] text-white px-8 py-3.5 rounded-lg font-medium text-sm md:text-base flex items-center gap-2 hover:bg-blue-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            Let's Build Something
            <FaArrowRight className="text-xs" />
          </button>

        </div>
      </div>

      {/* --- BOTTOM SCROLLING STRIP (Marquee) --- */}
      <div className="w-full bg-[#2E3F98] py-4 overflow-hidden relative">
        {/* CSS for Scrolling Text */}
        <style>{`
          .stroke-text {
            -webkit-text-stroke: 2px #E5E7EB; 
          }
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            animation: marquee 20s linear infinite;
          }
        `}</style>
        
        <div className="flex whitespace-nowrap animate-marquee">
          {/* Text Set 1 */}
          <div className="flex items-center gap-8 mx-4">
            <span className="text-white font-bold text-lg md:text-xl tracking-widest uppercase flex items-center gap-8">
               {marqueeText}
            </span>
          </div>
          {/* Text Set 2 (Duplicate for Loop) */}
          <div className="flex items-center gap-8 mx-4">
             <span className="text-white font-bold text-lg md:text-xl tracking-widest uppercase flex items-center gap-8">
               {marqueeText}
            </span>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Empowering;