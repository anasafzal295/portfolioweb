import React from 'react';

const Easily = () => {
  const tools = [
    {
      name: 'HTML5',
      img: 'https://cdn-icons-png.flaticon.com/512/732/732212.png',
    },
    {
      name: 'Tailwind CSS',
      img: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg',
    },
    {
      name: 'JavaScript',
      img: 'https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png',
    },
    {
      name: 'Bootstrap',
      img: 'https://upload.wikimedia.org/wikipedia/commons/b/b2/Bootstrap_logo.svg',
    },
    {
      name: 'React',
      img: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
    },
  ];

  return (
    <section className="bg-[#fcfdff] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        
        {/* Heading Section */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
            Built With Modern <br /> Technologies
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            We leverage the industry's most powerful languages and frameworks to build your website. 
            From structure to styling and interactivity, our tech stack ensures your project is 
            fast, responsive, and scalable.
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
          {tools.map((tool, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] hover:shadow-[0_8px_25px_-5px_rgba(0,0,0,0.1)] transition-all duration-300 border border-gray-50 flex flex-col items-center justify-center group cursor-pointer"
            >
              {/* Icon Container (Images) */}
              <div className="h-16 w-16 mb-6 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                <img 
                  src={tool.img} 
                  alt={tool.name} 
                  className="w-full h-full object-contain"
                />
              </div>
              
              {/* Tool Name */}
              <h3 className="text-gray-900 font-semibold text-sm md:text-base">
                {tool.name}
              </h3>
            </div>
          ))}
        </div>

        {/* Button */}
        <div>
          <button className="bg-blue-900 text-white px-8 py-4 rounded-lg font-medium text-sm transition-all duration-300 hover:bg-blue-800 hover:shadow-lg flex items-center gap-2 mx-auto">
            View Full Tech Stack
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth={2} 
              stroke="currentColor" 
              className="w-4 h-4"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </button>
        </div>

      </div>
    </section>
  );
};

export default Easily;