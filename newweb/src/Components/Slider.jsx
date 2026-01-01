import React from 'react';

const Slider = () => {
  // Logos ka data
  const logos = [
    { name: "HTML", url: "https://cdn-icons-png.flaticon.com/512/174/174854.png" },
    { name: "CSS", url: "https://cdn-icons-png.flaticon.com/512/732/732190.png" },
    { name: "Tailwind", url: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg" },
    { name: "JS", url: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png" },
    // Neeche wale logos Mobile/Tab par chup jayenge (Logic niche map function mein hai)
    { name: "Bootstrap", url: "https://upload.wikimedia.org/wikipedia/commons/b/b2/Bootstrap_logo.svg" },
    { name: "React", url: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" },
    { name: "Node", url: "https://cdn-icons-png.flaticon.com/512/5968/5968322.png" },
    { name: "Github", url: "https://cdn-icons-png.flaticon.com/512/25/25231.png" },
  ];

  return (
    <div className="w-full bg-white py-12">
      
      {/* Animation Style */}
      <style>{`
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-100%); }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 30s linear infinite;
        }
      `}</style>

      {/* --- Heading --- */}
      <div className="text-center mb-10 px-4">
        <p className="text-gray-600 font-medium text-lg md:text-xl">
          We use modern technologies to build your product
        </p>
      </div>

      {/* --- Slider Container --- */}
      <div className="flex flex-nowrap overflow-hidden relative w-full group">
        
        {/* --- Logo Set 1 --- */}
        <div className="flex items-center justify-around space-x-8 md:space-x-16 animate-infinite-scroll min-w-full shrink-0 px-4 md:px-0">
          {logos.map((logo, index) => (
            <img 
              key={index} 
              src={logo.url} 
              alt={logo.name} 
              // LOGIC: 'index > 3' wale logos ko 'hidden' rakho, aur sirf 'lg' (Laptop) screen par 'block' karo.
              className={`
                h-10 md:h-12 w-auto max-w-[100px] md:max-w-[150px] 
                object-contain opacity-60 grayscale hover:grayscale-0 
                transition-all duration-300 select-none
                ${index > 3 ? 'hidden lg:block' : 'block'} 
              `}
            />
          ))}
        </div>

        {/* --- Logo Set 2 (Duplicate) --- */}
        <div className="flex items-center justify-around space-x-8 md:space-x-16 animate-infinite-scroll min-w-full shrink-0 px-4 md:px-0" aria-hidden="true">
          {logos.map((logo, index) => (
            <img 
              key={`dup-${index}`} 
              src={logo.url} 
              alt={logo.name} 
              // Same LOGIC yahan bhi taaki loop smooth rahe
              className={`
                h-10 md:h-12 w-auto max-w-[100px] md:max-w-[150px] 
                object-contain opacity-60 grayscale hover:grayscale-0 
                transition-all duration-300 select-none
                ${index > 3 ? 'hidden lg:block' : 'block'}
              `}
            />
          ))}
        </div>

      </div>

    </div>
  );
};

export default Slider;