import React from "react";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiGithub
} from "react-icons/si";

const technologies = [
  { name: "HTML5", icon: SiHtml5 },
  { name: "CSS3", icon: SiCss3 },
  { name: "JavaScript", icon: SiJavascript },
  { name: "React JS", icon: SiReact },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express.js", icon: SiExpress },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Git", icon: SiGit },
  { name: "GitHub", icon: SiGithub },
];

const KnownTechnologies = () => {
  return (
    <div className="w-full py-16 bg-black text-white">
      
      {/* Section Title */}
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Known Technologies
      </h2>

      {/* Tech Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-5 gap-8 max-w-5xl mx-auto px-6">
        {technologies.map((tech, index) => {
          const Icon = tech.icon;
          return (
            <div
              key={index}
              className="flex flex-col items-center justify-center 
                         bg-zinc-900 p-6 rounded-2xl 
                         hover:scale-105 transition duration-300 
                         border border-white/10 hover:border-white/30"
            >
              <Icon className="text-4xl mb-4" />
              <p className="text-sm font-medium text-center">
                {tech.name}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default KnownTechnologies;