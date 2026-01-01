import React from 'react';

const Footer = () => {
  // Dynamic Year
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white pt-16 pb-8 border-t border-gray-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section: Grid Layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          
          {/* Column 1: Brand Logo */}
          <div className="col-span-2 lg:col-span-1">
            <a href="#" className="flex flex-col items-start gap-1 mb-4">
              <span className="text-2xl font-serif font-bold text-[#2e1d66]">Anas Afzal</span>
              <span className="text-[10px] font-bold tracking-widest text-blue-600 uppercase bg-blue-50 px-2 py-1 rounded">
                Premium Web Solutions
              </span>
            </a>
            <p className="text-xs text-gray-400 leading-relaxed pr-4">
              Building scalable, high-performance web applications using modern technologies like React, Node.js, and Tailwind CSS.
            </p>
          </div>

          {/* Column 2: Explore Links */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Explore</h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:text-[#2e1d66] transition-colors">My Portfolio</a></li>
              <li><a href="#" className="hover:text-[#2e1d66] transition-colors">About Me</a></li>
              <li><a href="#" className="hover:text-[#2e1d66] transition-colors">Resume / CV</a></li>
              <li><a href="#" className="hover:text-[#2e1d66] transition-colors">Testimonials</a></li>
            </ul>
          </div>

          {/* Column 3: Services Links (Replaced Product) */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Services</h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:text-[#2e1d66] transition-colors">Custom Web Dev</a></li>
              <li><a href="#" className="hover:text-[#2e1d66] transition-colors">React Applications</a></li>
              <li><a href="#" className="hover:text-[#2e1d66] transition-colors">UI/UX Design</a></li>
              <li><a href="#" className="hover:text-[#2e1d66] transition-colors">API Integration</a></li>
            </ul>
          </div>

          {/* Column 4: Legal Links */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Legal</h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:text-[#2e1d66] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#2e1d66] transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#2e1d66] transition-colors">Code License</a></li>
              <li><a href="#" className="hover:text-[#2e1d66] transition-colors">Sitemap</a></li>
            </ul>
          </div>

          {/* Column 5: Connect With Us */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <h3 className="font-bold text-gray-900 mb-4">Let's Connect</h3>
            <a href="mailto:dev@anasafzal.com" className="text-sm text-gray-500 hover:text-[#2e1d66] transition-colors block mb-4 font-medium">
             anasafzal295@gmail.com
            </a>
            
            {/* Social Icons */}
            <div className="flex gap-3">
              {/* LinkedIn (Replaced Facebook) */}
              <SocialIcon>
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z M4 2a2 2 0 1 1-1.41.59A2 2 0 0 1 4 2z" />
              </SocialIcon>
              
              {/* Twitter / X */}
              <SocialIcon>
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
              </SocialIcon>
              
              {/* GitHub */}
              <SocialIcon>
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </SocialIcon>
              
              {/* Website / Globe */}
              <SocialIcon>
                 <circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              </SocialIcon>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Credits */}
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-gray-400">
          <p>
            &copy; {currentYear} Anas Afzal Dev. All rights reserved.
          </p>
          <div className="flex gap-1">
             <span>Designed & Developed by</span>
             <a href="#" className="text-blue-600 font-semibold hover:underline">Anas Afzal</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

// Reusable Social Icon Component
const SocialIcon = ({ children }) => (
  <a 
    href="#" 
    className="w-8 h-8 flex items-center justify-center rounded-full bg-[#2e1d66] text-white hover:bg-blue-600 hover:scale-110 transition-all duration-300 shadow-md"
  >
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="15" 
      height="15" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      {children}
    </svg>
  </a>
);

export default Footer;