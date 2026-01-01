import React from 'react';
import { FaArrowRight, FaBullseye } from 'react-icons/fa';

// 1. Image ko yahan import karein (Path check kar lein)
// Agar aap Vite use kar rahe hain to yahi best tareeqa hai.
import AnasImage from '../assets/img/anas.jfif'; 

const Driven = () => {
  return (
    <section className="w-full bg-[#F8F9FD] py-16 px-6 md:px-12 lg:px-20 overflow-hidden relative flex items-center justify-center">
      
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* --- LEFT SIDE: TEXT CONTENT --- */}
        <div className="z-10 flex flex-col items-start space-y-6">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 rounded-full shadow-sm">
            <span className="text-[#2E3F98] text-sm"><FaBullseye /></span>
            <span className="text-gray-600 text-xs md:text-sm font-semibold tracking-wide">
              Anas Afzal Frontend Developer
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-5xl font-bold leading-[1.1] text-gray-900">
            Anas Afzal
            <br />
            <span className="text-[#2E3F98]">I am a Frontend Developer</span>
          </h2>

          {/* Subtext Paragraph */}
          <p className="text-gray-500 text-base md:text-lg max-w-lg leading-relaxed">
           Hi, I’m Anas — a frontend developer specializing in building modern, responsive, and user-friendly websites using React and Tailwind CSS. I have 8 months of experience in modern web development.
          </p>

          {/* CTA Button */}
          <button className="mt-4 bg-[#2E3F98] text-white px-8 py-3.5 rounded-lg font-medium text-sm md:text-base flex items-center gap-2 hover:bg-blue-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            Contact Me
            <FaArrowRight className="text-xs" />
          </button>
        </div>

        {/* --- RIGHT SIDE: IMAGE ADJUSTMENT --- */}
        <div className="relative flex justify-center items-center h-full min-h-[400px]">
          
          {/* Background Concentric Circles */}
          {/* Ye circles image ke peeche decorative hain */}
          <div className="absolute w-[320px] h-[320px] md:w-[480px] md:h-[480px] bg-purple-100/60 rounded-full blur-xl z-0"></div>
          <div className="absolute w-[280px] h-[280px] md:w-[400px] md:h-[400px] bg-white rounded-full shadow-inner z-0"></div>
          
          {/* --- MAIN IMAGE --- */}
          <div className="relative z-10 flex justify-center items-center">
             <div className="relative w-[250px] h-[250px] md:w-[350px] md:h-[350px] rounded-full p-2 bg-white shadow-2xl">
               <img 
                 src={AnasImage} // Imported variable yahan use karein
                 alt="Anas Afzal" 
                 // 'object-cover' zaroori hai taake chehra kharab na ho
                 className="w-full h-full object-cover rounded-full border-4 border-gray-50"
               />
               
               {/* Optional: Online Status Dot */}
               <div className="absolute bottom-6 right-6 w-6 h-6 bg-green-500 border-4 border-white rounded-full"></div>
             </div>
          </div>

          {/* Floating Icons */}
          <div className="absolute top-10 right-10 md:right-20 text-yellow-400 text-3xl animate-bounce">✨</div>
          <div className="absolute bottom-10 left-10 md:left-20 text-blue-500 text-2xl animate-pulse">⚛️</div>

        </div>

      </div>
    </section>
  );
};

export default Driven;