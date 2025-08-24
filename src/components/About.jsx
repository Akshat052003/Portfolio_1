import React from 'react';
import { 
  SiHtml5, 
  SiCss3, 
  SiJavascript, 
  SiReact, 
  SiTailwindcss, 
  SiNodedotjs,
  SiCplusplus
} from 'react-icons/si';

const TechStackIcon = ({ Icon, index, total }) => {
  const angle = (index / total) * 360;
  return (
    <div
      className="absolute"
      style={{
        animation: 'orbit 20s linear infinite',
        transformOrigin: '50% 50%',
        left: 'calc(50% - 25px)',
        top: 'calc(50% - 25px)',
        animationDelay: `${-index * (20 / total)}s`
      }}
    >
      <div
        className="bg-[#1f242d] p-4 rounded-full border-2 border-[#0ef] hover:bg-[#0ef] hover:text-[#1f242d] transition-all duration-300 hover:scale-110"
        style={{
          transform: `rotate(${angle}deg) translateX(220px) rotate(-${angle}deg)` // Increased from 180px to 250px
        }}
      >
        <Icon size={30} />
      </div>
    </div>
  );
};

const About = () => {
  const techStack = [
    SiHtml5,
    SiCss3,
    SiJavascript,
    SiReact,
    SiTailwindcss,
    SiNodedotjs,
    SiCplusplus
  ];

  return (
    <section
      className="min-h-screen bg-second-bg-color py-24 px-[9%] flex items-center justify-between gap-16"
      id="about"
    >
      {/* Image section with rotating tech stack */}
      <div className="relative w-[630px] h-[630px] flex justify-center items-center"> {/* Increased from 600px to 700px */}
        <div className="relative w-[350px] h-[350px]">
          <img
            src="/images/about.png"
            alt="About"
            className="w-full h-full object-cover clip-pentagon opacity-0"
            style={{
              animation: 'zoomIn 1s ease forwards 2.5s, floatImage 4s ease-in-out infinite 3.5s',
            }}
          />
          {/* Rotating tech stack icons */}
          {techStack.map((Icon, index) => (
            <TechStackIcon
              key={index}
              Icon={Icon}
              index={index}
              total={techStack.length}
            />
          ))}
        </div>
      </div>

      {/* Text content section */}
      <div className="flex-1">
        <h2 className="text-5xl font-bold mb-8">
          About <span className="text-[#0ef]">Me</span>
        </h2>
        <h3 className="text-3xl font-bold mb-6">Frontend Developer</h3>
        <p className="text-md text-gray-300 leading-relaxed mb-12 max-w-[600px]">
          As a dedicated and enthusiastic Computer Science undergraduate
          student, I have strong foundation in programming languages such as
          C/C++, Java. With a keen interest in problem solving and latest
          technologies, I try to continuously expand my skills and knowledge in
          the field.
        </p>
        <a 
          href="#" 
          className="inline-block px-8 py-4 bg-[#0ef] text-[#1f242d] rounded-full text-lg font-semibold hover:shadow-[0_0_20px_#0ef] transition-all duration-300"
        >
          Read more
        </a>
      </div>
    </section>
  );
};

export default About;