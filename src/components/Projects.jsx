import React from 'react';
import { FaCode } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: "Code Cosm",
      description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Asperiores, vero debitis ratione architecto, quia corrupti dolorum nulla accusamus repellat ad nemo atque nihil? Officiis tenetur maiores quas consequuntur rerum. Quaerat."
    },
    {
      title: "Password Generator",
      description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatum magnam corrupti vel quasi aperiam exercitationem, rerum perspiciatis tenetur cum blanditiis facilis! Sit suscipit veritatis exercitationem vel aut aliquid. Soluta, obcaecati!"
    },
    {
      title: "Weather Application",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta maiores facilis nulla. Illo, expedita animi? Neque delectus cumque commodi similique beatae repellendus molestias distinctio! Tempore laudantium aperiam quasi ab officiis"
    }
  ];

  return (
    <section className="section-padding" id="projects">
      <h2 className="heading text-center mb-10">My <span>Projects</span></h2>
       
      <div className="flex justify-center items-center flex-wrap gap-16">
        {projects.map((project, index) => (
          <div 
            key={index}
            className="flex-1 min-w-[300px] bg-second-bg-color p-8 rounded-2xl text-center border-2 border-bg-color transition-all duration-500 hover:border-main-color hover:scale-[1.02] opacity-0 animate-[slideTop_1s_ease_forwards] animate-delay-1000"
          >
            <FaCode className="text-6xl text-main-color mb-8 mx-auto" />
            <h3 className="text-2xl font-bold mb-8">{project.title}</h3>
            <p className="text-base font-medium leading-7 tracking-wider mb-8">{project.description}</p>
            <a href="#" className="btn">Read more</a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;