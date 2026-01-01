import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom'; // useNavigate add kiya search ke liye
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaSearch, FaBars, FaTimes } from 'react-icons/fa';
import { MdEmail, MdAccessTime } from 'react-icons/md';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false); // Search box show/hide state
  const [searchQuery, setSearchQuery] = useState(""); // Search text state
  
  const location = useLocation();
  const navigate = useNavigate(); // Page change karne ke liye hook

  // --- 1. SEARCH LOGIC ---
  const handleSearchSubmit = (e) => {
    e.preventDefault(); // Page reload roko
    if (searchQuery.trim()) {
      // User ko search page par bhejo query ke sath
      // Example: /search?q=my-search-text
      navigate(`/search?q=${searchQuery}`); 
      setShowSearch(false); // Search box band kar do
      setSearchQuery(""); // Text clear kar do
    }
  };

  // --- 2. ACTIVE LINK LINE LOGIC ---
  // Is function se hum check karte hain ki konsa link active hai
  // Aur active hone par 'before:scale-x-100' class lagate hain jo line dikhati hai
  const getLinkClasses = (path) => {
    const baseStyle = "relative transition-colors duration-300 font-medium \
      before:content-[''] before:absolute before:-top-3 before:left-0 before:w-full before:h-[2px] \
      before:bg-[#2E3F98] before:transition-transform before:duration-300 \
      hover:text-[#2E3F98] hover:before:scale-x-100";
    
    // Agar current path match kare, to Line show karo (scale-x-100), warna hide karo (scale-x-0)
    const activeStyle = location.pathname === path 
      ? "text-[#2E3F98] before:scale-x-100" 
      : "text-gray-700 before:scale-x-0";

    return `${baseStyle} ${activeStyle}`;
  };

  return (
    <header className="w-full font-sans sticky top-0 z-50 bg-white">
      
      {/* --- TOP BAR (Blue Section) --- */}
      <div className="bg-[#2E3F98] text-white text-xs md:text-sm py-2 px-4 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-2">
          
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="flex items-center gap-2">
              <MdEmail />
              <span>anasafzal295@gmail.com</span>
            </div>
            <span className="hidden sm:block">|</span>
            <div className="flex items-center gap-2">
              <MdAccessTime />
              <span>Working: 8:00am - 5:00pm</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex gap-4 font-medium">
              <Link to="/services" className="hover:text-gray-300">Company news</Link>
              {/* <Link to="/Home" className="hover:text-gray-300">Faq</Link> */}
              <Link to="/contact" className="hover:text-gray-300">Contact</Link>
            </div>
            <span className="hidden md:block">|</span>
            <div className="flex gap-3">
              <a href="#" className="hover:text-gray-300"><FaFacebookF /></a>
              <a href="#" className="hover:text-gray-300"><FaTwitter /></a>
              <a href="#" className="hover:text-gray-300"><FaInstagram /></a>
              <a href="#" className="hover:text-gray-300"><FaLinkedinIn /></a>
            </div>
          </div>

        </div>
      </div>

      {/* --- MAIN NAVBAR --- */}
      <div className="bg-white py-4 px-4 md:px-12 shadow-sm relative">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <Link to="/" className="flex flex-col leading-tight cursor-pointer">
            <h1 className="text-3xl font-serif text-[#2E3F98] font-bold">Anas Afzal</h1>
            <span className="text-[10px] tracking-[0.2em] font-bold text-gray-600 uppercase">WebSite Developer</span>
          </Link>

          {/* Desktop Nav Links (Updated with Line Logic) */}
          <nav className="hidden lg:flex gap-8">
            <Link to="/" className={getLinkClasses('/')}>Home</Link>
            <Link to="/about" className={getLinkClasses('/about')}>About</Link>
            <Link to="/services" className={getLinkClasses('/services')}>Service</Link>
            <Link to="/blog" className={getLinkClasses('/blog')}>Blog</Link>
            <Link to="/contact" className={getLinkClasses('/contact')}>Contact Us</Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4 relative">
            
            {/* Search Toggle Button */}
            <button 
              onClick={() => setShowSearch(!showSearch)} 
              className="bg-gray-100 p-3 rounded-full hover:bg-gray-200 text-gray-600 transition"
            >
              {showSearch ? <FaTimes /> : <FaSearch />}
            </button>

            {/* --- SEARCH INPUT POPUP --- */}
            {/* Jab showSearch true hoga, ye box dikhega */}
            {showSearch && (
              <div className="absolute top-14 right-0 w-72 bg-white shadow-xl border border-gray-100 p-3 rounded-lg z-50 animate-fade-in-down">
                <form onSubmit={handleSearchSubmit} className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Search anything..." 
                    className="w-full border border-gray-300 px-3 py-2 rounded-md text-sm focus:outline-none focus:border-[#2E3F98]"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                  />
                  <button type="submit" className="bg-[#2E3F98] text-white px-3 py-2 rounded-md text-sm hover:bg-blue-800">
                    Go
                  </button>
                </form>
              </div>
            )}

            <Link to="/contact" className="hidden sm:block bg-[#2E3F98] text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-800 transition">
              Get Quote
            </Link>

            <button 
              className="bg-gray-100 p-3 rounded-md hover:bg-gray-200 text-gray-800 lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
               {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {/* --- MOBILE MENU --- */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-lg z-40">
          <nav className="flex flex-col p-4 space-y-4 font-medium text-gray-700">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className={location.pathname === '/' ? "text-[#2E3F98]" : ""}>Home</Link>
            <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className={location.pathname === '/about' ? "text-[#2E3F98]" : ""}>About</Link>
            <Link to="/services" onClick={() => setIsMobileMenuOpen(false)} className={location.pathname === '/services' ? "text-[#2E3F98]" : ""}>Service</Link>
            <Link to="/blog" onClick={() => setIsMobileMenuOpen(false)} className={location.pathname === '/blog' ? "text-[#2E3F98]" : ""}>Blog</Link>
            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className={location.pathname === '/contact' ? "text-[#2E3F98]" : ""}>Contact Us</Link>
          </nav>
        </div>
      )}

    </header>
  );
};

export default Header;