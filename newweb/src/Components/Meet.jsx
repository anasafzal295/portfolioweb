import React, { useRef } from 'react';

const Meet = () => {
  const scrollContainerRef = useRef(null);

  // Function to scroll left
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  // Function to scroll right
  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  // Team Members Data (Updated for Web Development Roles)
  const teamMembers = [
    {
      id: 1,
      name: 'John Smith',
      role: 'Lead Full-Stack Developer',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 2,
      name: 'Sarah Lee',
      role: 'Senior UI/UX Designer',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 3,
      name: 'Carlos Rivera',
      role: 'Backend Architect',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 4,
      name: 'Jack Trevor',
      role: 'Frontend React Specialist',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 5,
      name: 'Emily Davis',
      role: 'DevOps Engineer',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 6,
      name: 'Michael Brown',
      role: 'QA Automation Lead',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400',
    },
  ];

  return (
    <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section: Text + Navigation Buttons */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
              Meet the <span className="relative inline-block">
                Masterminds
                {/* Decorative underline */}
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-blue-600" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00025 6.99997C25.7509 2.99999 83.2505 2.99999 125.001 5.49997C161.751 7.49995 198.502 3.99998 198.502 3.99998" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>
              </span> Behind <br /> Your Code
            </h2>
            <p className="text-gray-500 text-sm md:text-base">
              Our team of elite developers and designers is here to bring your digital vision to life. 
              From complex backend logic to pixel-perfect frontends, we have the experts you need.
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4">
            <button 
              onClick={scrollLeft}
              className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-all duration-300 text-gray-600 bg-white shadow-sm"
              aria-label="Scroll Left"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
              </svg>
            </button>
            <button 
              onClick={scrollRight}
              className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-all duration-300 text-gray-600 bg-white shadow-sm"
              aria-label="Scroll Right"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div 
          ref={scrollContainerRef}
          className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scrollbar-hide scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }} // Hide scrollbar for Firefox/IE
        >
          {teamMembers.map((member) => (
            <div 
              key={member.id} 
              className="min-w-[280px] md:min-w-[300px] flex-shrink-0 snap-start bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 group"
            >
              {/* Image Section */}
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Blue Content Section */}
              <div className="bg-blue-600 p-6 text-center relative">
                {/* Curve decoration top */}
                <div className="absolute -top-6 left-0 w-full h-6 bg-gradient-to-t from-blue-600 to-transparent opacity-20"></div>

                <h3 className="text-white text-lg font-bold">
                  {member.role}
                </h3>
                <p className="text-blue-200 text-sm mb-4">
                  {member.name}
                </p>

                {/* Social Icons */}
                <div className="flex justify-center gap-4">
                  {/* Twitter / X */}
                  <SocialIcon path="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  {/* LinkedIn */}
                  <SocialIcon path="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z M4 2a2 2 0 1 1-1.41.59A2 2 0 0 1 4 2z" />
                  {/* Instagram */}
                  <SocialIcon path="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z M17.5 6.5h.01" circle={true} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Reusable Social Icon Component
const SocialIcon = ({ path, circle = false }) => (
  <a href="#" className="bg-blue-500 bg-opacity-30 hover:bg-white hover:text-blue-600 text-white p-2 rounded-lg transition-colors duration-300">
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="16" 
      height="16" 
      viewBox="0 0 24 24" 
      fill={circle ? "none" : "currentColor"} 
      stroke={circle ? "currentColor" : "none"}
      strokeWidth={circle ? "2" : "0"}
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className="w-4 h-4"
    >
      {circle ? (
        <>
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="none" fill="none"/>
           <path d={path} stroke="none" fill="currentColor" />
        </>
      ) : (
         <path d={path} />
      )}
    </svg>
  </a>
);

export default Meet;