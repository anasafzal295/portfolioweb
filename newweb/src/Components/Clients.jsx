import React from 'react';

const Clients = () => {
  // Data array for testimonials (Updated for Web Development)
  const testimonials = [
    {
      id: 1,
      name: 'Daniel M',
      role: 'CTO, TechFlow Solutions',
      image: 'https://i.pravatar.cc/150?img=11', 
      quote:
        "The code quality is outstanding. They built a scalable architecture that handled our massive traffic spike effortlessly without any downtime.",
    },
    {
      id: 2,
      name: 'Joel Peterson',
      role: 'Founder, NextGen Startups',
      image: 'https://i.pravatar.cc/150?img=33',
      quote:
        "Our platform needed a complex React frontend, and they delivered it perfectly. The UI is buttery smooth and fully responsive on mobile.",
    },
    {
      id: 3,
      name: 'Jennifer Harper',
      role: 'Product Owner, ShopifyPlus',
      image: 'https://i.pravatar.cc/150?img=5',
      quote:
        "They transformed our slow legacy site into a lightning-fast web app. Our conversion rates doubled thanks to the improved user experience and speed.",
    },
    {
      id: 4,
      name: 'Evelyn Martinez',
      role: 'Lead Engineer, DataSync',
      image: 'https://i.pravatar.cc/150?img=9',
      quote:
        "It's rare to find developers who understand both design and backend logic this well. The API integration was seamless and bug-free.",
    },
  ];

  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16 relative">
          {/* Background Faint Text */}
          <h2 className="text-6xl md:text-8xl font-extrabold text-transparent stroke-text opacity-10 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none w-full">
            Testimonials
          </h2>
          
          {/* Main Foreground Text */}
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Clients Are Saying
            </h3>
            <p className="max-w-2xl mx-auto text-gray-500 text-sm md:text-base leading-relaxed">
              We've partnered with innovative startups and enterprises to deliver 
              high-performance web solutions. Here's what our partners think about 
              our development standards.
            </p>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((client) => (
            <div 
              key={client.id} 
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 flex flex-col justify-between"
            >
              {/* Quote Text */}
              <div className="mb-6 relative">
                 {/* Decorative Quote Icon */}
                <span className="text-6xl text-blue-100 absolute -top-4 -left-2 font-serif -z-0">“</span>
                <p className="text-gray-600 italic relative z-10 pl-2">
                  {client.quote}
                </p>
              </div>

              {/* Client Info */}
              <div className="flex items-center gap-4">
                <img
                  className="h-12 w-12 rounded-full object-cover border-2 border-white shadow-sm"
                  src={client.image}
                  alt={client.name}
                />
                <div>
                  <h4 className="text-sm font-bold text-gray-900">
                    {client.name}
                  </h4>
                  <p className="text-xs text-gray-500">
                    {client.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Custom CSS for the outlined text effect */}
      <style>{`
        .stroke-text {
          -webkit-text-stroke: 2px #e5e7eb; /* Light gray outline */
          color: transparent;
        }
      `}</style>
    </section>
  );
};

export default Clients;