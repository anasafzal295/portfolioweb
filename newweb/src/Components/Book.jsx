import React from 'react';

const Book = () => {
  return (
    <section className="w-full py-16 px-4 md:px-12 flex justify-center items-center bg-white">
      
      {/* --- Main Container Box --- */}
      <div className="w-full max-w-6xl bg-[#F8F7FF] rounded-2xl p-8 md:p-12 shadow-sm">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          
          {/* --- LEFT SIDE: Heading & Contact Info --- */}
          <div className="lg:col-span-2 flex flex-col justify-between">
            
            {/* Heading & Subtext */}
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Frontend developer crafting modern web interfaces.
              </h2>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                 I’m Anas, a frontend developer with 8 months of experience, building modern,
  responsive, and user-friendly web interfaces.
              </p>
            </div>

            {/* Inputs Grid (2 columns on desktop) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Full Name */}
              <input 
                type="text" 
                placeholder="Full Name *" 
                className="w-full p-4 rounded-md bg-white border border-transparent focus:border-[#2E3F98] focus:ring-1 focus:ring-[#2E3F98] outline-none text-gray-700 placeholder-gray-400 shadow-sm"
              />
              
              {/* Company Name */}
              <input 
                type="text" 
                placeholder="Company Name (optional)" 
                className="w-full p-4 rounded-md bg-white border border-transparent focus:border-[#2E3F98] focus:ring-1 focus:ring-[#2E3F98] outline-none text-gray-700 placeholder-gray-400 shadow-sm"
              />

              {/* Phone Number */}
              <input 
                type="tel" 
                placeholder="Phone number *" 
                className="w-full p-4 rounded-md bg-white border border-transparent focus:border-[#2E3F98] focus:ring-1 focus:ring-[#2E3F98] outline-none text-gray-700 placeholder-gray-400 shadow-sm"
              />

              {/* Email Address */}
              <input 
                type="email" 
                placeholder="Email address *" 
                className="w-full p-4 rounded-md bg-white border border-transparent focus:border-[#2E3F98] focus:ring-1 focus:ring-[#2E3F98] outline-none text-gray-700 placeholder-gray-400 shadow-sm"
              />
            </div>
          </div>

          {/* --- RIGHT SIDE: Message & Submit --- */}
          <div className="lg:col-span-1 flex flex-col h-full">
            
            {/* Text Area */}
            <textarea 
              placeholder="How can we help you?" 
              className="w-full flex-grow min-h-[160px] p-4 rounded-md bg-white border border-transparent focus:border-[#2E3F98] focus:ring-1 focus:ring-[#2E3F98] outline-none text-gray-700 placeholder-gray-400 shadow-sm resize-none mb-6"
            ></textarea>

            {/* Privacy Checkbox */}
            <div className="flex items-start gap-3 mb-6">
              <input 
                type="checkbox" 
                id="privacy" 
                className="mt-1 w-4 h-4 text-[#2E3F98] border-gray-300 rounded focus:ring-[#2E3F98] cursor-pointer"
              />
              <label htmlFor="privacy" className="text-xs text-gray-500 leading-snug cursor-pointer">
                I agree to the privacy policy and understand my data will be used to contact me about this request.
              </label>
            </div>

            {/* Submit Button */}
            <button className="w-full bg-[#2E3F98] text-white font-medium py-3.5 rounded-md hover:bg-blue-800 transition-colors shadow-md">
              Submit request
            </button>
            
          </div>

        </div>
      </div>
    </section>
  );
};

export default Book;