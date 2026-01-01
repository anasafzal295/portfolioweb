import React from 'react';

const Capter = () => {
  // Updated Data for Web Development Agency Trust
  const reviews = [
    {
      name: 'Clutch',
      score: '5.0/5',
      logoComponent: <LogoClutch />,
      label: 'Top Web Developers',
    },
    {
      name: 'GoodFirms',
      score: '4.9/5',
      logoComponent: <LogoGoodFirms />,
      label: 'Best IT Company',
    },
    {
      name: 'Google',
      score: '5.0/5',
      logoComponent: <LogoGoogle />,
      label: 'Customer Reviews',
    },
  ];

  return (
    <section className="bg-white py-12 border-t border-b border-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Heading Text */}
        <div className="text-center mb-10">
          <h3 className="text-gray-900 font-bold text-lg mb-2">
            Trusted by Innovation Leaders
          </h3>
          <p className="text-gray-500 text-sm sm:text-base font-medium">
            Recognized globally for high-quality code and creative web solutions
          </p>
        </div>

        {/* Logos & Ratings Grid */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-12 md:gap-24">
          {reviews.map((review, index) => (
            <div key={index} className="flex flex-col items-center group cursor-pointer">
              
              {/* Logo Area */}
              <div className="h-8 mb-2 grayscale group-hover:grayscale-0 transition-all duration-300 transform group-hover:scale-105">
                {review.logoComponent}
              </div>

              {/* Label (New) */}
              <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-2">
                {review.label}
              </span>

              {/* Stars & Score */}
              <div className="flex items-center gap-2 bg-gray-50 px-3 py-1 rounded-full">
                <div className="flex text-yellow-400 text-sm">
                  {[...Array(5)].map((_, i) => (
                    <svg 
                      key={i} 
                      xmlns="http://www.w3.org/2000/svg" 
                      viewBox="0 0 24 24" 
                      fill="currentColor" 
                      className="w-3.5 h-3.5"
                    >
                      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                    </svg>
                  ))}
                </div>
                <span className="text-gray-700 text-xs font-bold">
                  {review.score}
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

// --- Custom Logo Components (SVGs for Web Agencies) ---

const LogoClutch = () => (
  <svg viewBox="0 0 100 30" className="h-full w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Clutch "C" Red Dot */}
    <circle cx="85" cy="12" r="4" fill="#FF3D2E"/>
    {/* Text */}
    <text x="0" y="22" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="24" fill="#182A3A">Clutch</text>
  </svg>
);

const LogoGoodFirms = () => (
  <svg viewBox="0 0 140 30" className="h-full w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* GoodFirms Text Logo */}
    <text x="0" y="22" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="22" fill="#007BFF">Good</text>
    <text x="56" y="22" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="22" fill="#1c1c1c">Firms</text>
  </svg>
);

const LogoGoogle = () => (
  <svg viewBox="0 0 100 30" className="h-full w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Google G Logo */}
    <path d="M22.5 12.6H13V15.7H18.4C18.2 16.9 17 18.7 13 18.7C9.5 18.7 6.6 15.8 6.6 12.3C6.6 8.8 9.5 5.9 13 5.9C15 5.9 16.3 6.7 17.1 7.4L19.5 5.1C17.9 3.6 15.7 2.5 13 2.5C7.6 2.5 3.2 6.9 3.2 12.3C3.2 17.7 7.6 22.1 13 22.1C18.6 22.1 22.3 18.1 22.3 12.6V12.6Z" fill="#4285F4"/>
    {/* Text */}
    <text x="30" y="19" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="18" fill="#5F6368">Reviews</text>
  </svg>
);

export default Capter;