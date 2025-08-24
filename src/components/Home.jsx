import React, { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import { FaTwitter, FaLinkedin, FaInstagram, FaGithub } from 'react-icons/fa';

const Home = () => {
  const typedRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: ["Fullstack Developer", "C++ Enthusiast", "Problem Solver"],
      typeSpeed: 100,
      backSpeed: 100,
      backDelay: 1000,
      loop: true
    });

    return () => typed.destroy();
  }, []);

  return (
    <section id="home" className="min-h-screen py-32 px-[9%] bg-[#1f242d] flex items-center justify-between  ">
      <div className="max-w-[600px]">
        <h3 className="text-3xl font-bold mb-5 opacity-0 animate-slide-bottom" style={{animationDelay: '0.7s'}}>Hello, I am</h3>
        <h1 className="text-5xl font-bold mb-3 opacity-0 animate-slide-right" style={{ animationDelay: '1s' }}>
          <span className="text-[#0ef]">AKSHAT</span> GIRI
        </h1>
        <h3 className="text-[28px] font-bold mb-8  opacity-0 animate-slide-top" style={{ animationDelay: '0.7s' }}>
          And, I'm a <span ref={typedRef} className="text-[#0ef]"></span>
        </h3>
        <p className="text-md text-white mb-12 max-w-[600px] leading-relaxed  opacity-0 animate-slide-left" style={{ animationDelay: '1s' }}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero reprehenderit natus minus dolor atque in, tenetur omnis facilis? Dicta quas dolores laudantium sapiente deleniti quisquam dolorem dolore eum veniam atque.
        </p>

        <div className="flex gap-8 mb-12">
          {[
            { icon: <FaTwitter size={20} />, href: "https://x.com/Akshat_Giri29" },
            { icon: <FaLinkedin size={20} />, href: "https://www.linkedin.com/in/akshat-giri-8a66b2232" },
            { icon: <FaInstagram size={20} />, href: "https://www.instagram.com/akshat._.giri29/" },
            { icon: <FaGithub size={20} />, href: "https://github.com/Akshat052003" }
          ].map((social, index) => (
            <a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border-2 border-[#0ef] rounded-full flex items-center justify-center text-[#0ef] hover:bg-[#0ef] hover:text-[#1f242d] transition-all duration-300 hover:shadow-[0_0_20px_#0ef] opacity-0 animate-slide-left"
              style={{ animationDelay: `${social.delay}s` }}
            >
              {social.icon}
            </a>
          ))}
        </div>

        <a
          href="https://drive.google.com/file/d/1yAKyxSR_cgzJUF_PvWT4kh-WLzSsOyWe/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-4 bg-[#0ef] text-[#1f242d] rounded-full text-md font-semibold hover:shadow-[0_0_20px_#0ef] transition-all duration-300 opacity-0 animate-slide-top"
          style={{ animationDelay: '2s' }}
        >
          Download CV
        </a>
      </div>

      <div className="w-[500px] h-[500px] relative">
        <img
          src="/images/image new.png"
          alt="profile"
          className="w-full h-full opacity-0"
          style={{
            animation: 'zoomIn 1s ease forwards 2.5s, floatImage 4s ease-in-out infinite 3.5s'
          }}
        />
      </div>
    </section>
  );
};

export default Home;