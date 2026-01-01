import React from 'react';
import { FaArrowRight, FaBullseye } from 'react-icons/fa';

const Services = () => {
  // Data Array: Web Development Technologies (HTML, CSS, Tailwind, JS, Bootstrap, React)
  const servicesData = [
    {
      id: 1,
      title: "HTML5 Structure",
      desc: "The backbone of every website. We build semantic, SEO-friendly, and accessible page structures using the latest HTML5 standards.",
      img: "https://cdn-icons-png.flaticon.com/512/732/732212.png"
    },
    {
      id: 2,
      title: "CSS3 Styling",
      desc: "Crafting beautiful and responsive layouts with modern CSS3. We ensure your website looks stunning on every device size.",
      img: "https://cdn-icons-png.flaticon.com/512/732/732190.png"
    },
    {
      id: 3,
      title: "Tailwind CSS",
      desc: "Utilizing this utility-first framework to rapidly build custom user interfaces without leaving your HTML, ensuring speed and consistency.",
      img: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg"
    },
    {
      id: 4,
      title: "JavaScript Logic",
      desc: "Adding interactivity and dynamic behavior to your site. From animations to complex logic, we make your web pages come alive.",
      img: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png"
    },
    {
      id: 5,
      title: "Bootstrap Framework",
      desc: "Building fast, responsive sites using the world's most popular front-end open source toolkit for rapid prototyping and design.",
      img: "https://upload.wikimedia.org/wikipedia/commons/b/b2/Bootstrap_logo.svg"
    },
    {
      id: 6,
      title: "React Development",
      desc: "Creating powerful single-page applications (SPAs) with component-based architecture for a seamless and fast user experience.",
      img: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
    }
  ];

  return (
    <section className="relative w-full bg-[#F8F9FD] py-20 px-6 md:px-12 lg:px-20 overflow-hidden">
      
      {/* --- BACKGROUND WATERMARK TEXT --- */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 pointer-events-none select-none z-0 w-full text-center">
        <h1 className="text-[60px] md:text-[100px] font-extrabold text-transparent stroke-text opacity-10 font-sans tracking-wide whitespace-nowrap">
          Web Skills
        </h1>
      </div>

      <style>{`
        .stroke-text {
          -webkit-text-stroke: 2px #E5E7EB; /* Outline Text Style */
        }
      `}</style>

      {/* --- HEADER CONTENT --- */}
      <div className="relative z-10 text-center mb-16">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-blue-100 px-4 py-1.5 rounded-full mb-4">
            <FaBullseye className="text-[#2E3F98] text-xs" />
            <span className="text-[#2E3F98] text-xs md:text-sm font-semibold tracking-wide">
              Frontend Development
            </span>
        </div>

        {/* Main Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Web Development <br /> Technologies
        </h2>
      </div>

      {/* --- CARDS GRID --- */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        
        {servicesData.map((service) => (
          <div 
            key={service.id} 
            className="group bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 relative flex flex-col items-center text-center border border-gray-100"
          >
            
            {/* Illustration Image */}
            <div className="w-40 h-32 mb-6 flex items-center justify-center">
               <img 
                 src={service.img} 
                 alt={service.title} 
                 className="w-24 h-24 object-contain" 
               />
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              {service.desc}
            </p>

            {/* --- FLOATING BUTTON (Hanging at Bottom) --- */}
            <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2">
              <button className="w-10 h-10 bg-[#2E3F98] rounded-full flex items-center justify-center text-white shadow-lg group-hover:bg-blue-700 transition-colors cursor-pointer">
                {/* Arrow rotated -45deg to point top-right diagonal */}
                <FaArrowRight className="transform -rotate-45 text-sm" />
              </button>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Services;