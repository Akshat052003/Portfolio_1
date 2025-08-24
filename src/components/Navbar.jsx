import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { name: 'Home', to: 'home' },
    { name: 'About', to: 'about' },
    { name: 'Projects', to: 'projects' },
    { name: 'Skills', to: 'skills' },
    { name: 'Contact', to: 'contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full px-[8%] py-[16px] bg-bg-color z-50 flex justify-between items-center transition-all duration-300 ${isSticky ? 'border-b border-black/20' : ''}`}>
      <a href="#" className="text-white text-xl font-semibold animate-slide-right">
        PORTFOLIO.<span className="text-main-color"></span>
      </a>

      <div onClick={toggleMenu} className="text-3xl text-white cursor-pointer md:hidden">
        {isMenuOpen ? <FaTimes /> : <FaBars />}
      </div>

      <nav className={`${isMenuOpen ? 'flex' : 'hidden'} md:flex absolute md:static top-full left-0 w-full md:w-auto p-[1rem_3%] md:p-0 bg-bg-color md:bg-transparent border-t md:border-none border-black/20 shadow-[0_0.5rem_1rem_rgba(0,0,0,0.2)] md:shadow-none transition-all duration-400 flex-col md:flex-row`}>
        {navLinks.map((link, index) => (
          <Link
            key={link.to}
            to={link.to}
            spy={true}
            smooth={true}
            offset={-100}
            duration={500}
            className={`block md:inline-block text-white text-base md:text-md md:ml-16 my-7 md:my-0 hover:text-main-color cursor-pointer animate-[slideTop_0.5s_ease_forwards] opacity-0`}
            style={{ animationDelay: `${0.2 * (index + 1)}s` }}
          >
            {link.name}
          </Link>
        ))}
      </nav>
    </header>
  );
};

export default Navbar;