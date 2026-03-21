import React, { useRef } from "react";
import { motion, useAnimationFrame } from "framer-motion";
import {
  SiReact,
  SiTailwindcss,
  SiJavascript,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiHtml5,
  SiCss3,
  SiGit,
  SiGithub,
} from "react-icons/si";

const techStack = [
  { icon: <SiReact className="text-[#61DAFB]" />, name: "React" },
  { icon: <SiJavascript className="text-[#F7DF1E]" />, name: "JavaScript" },
  { icon: <SiTailwindcss className="text-[#38BDF8]" />, name: "Tailwind" },
  { icon: <SiNodedotjs className="text-[#339933]" />, name: "Node.js" },
  { icon: <SiExpress className="text-white" />, name: "Express" },
  { icon: <SiMongodb className="text-[#47A248]" />, name: "MongoDB" },
  { icon: <SiHtml5 className="text-[#E34F26]" />, name: "HTML" },
  { icon: <SiCss3 className="text-[#1572B6]" />, name: "CSS" },
  { icon: <SiGit className="text-[#F05032]" />, name: "Git" },
  { icon: <SiGithub className="text-white" />, name: "GitHub" },
];

export default function TechStackMarquee() {
  const x = useRef(0);
  const containerRef = useRef(null);

  useAnimationFrame((_, delta) => {
    if (!containerRef.current) return;

    const width = containerRef.current.scrollWidth / 2;
    x.current -= delta * 0.05; // speed

    if (Math.abs(x.current) >= width) {
      x.current = 0;
    }

    containerRef.current.style.transform = `translateX(${x.current}px)`;
  });

  const duplicated = [...techStack, ...techStack];

  return (
    <div className="relative w-full overflow-hidden bg-orange-700 py-10 rounded-tl-4xl rounded-tr-4xl">

      {/* Fade edges */}
      <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-neutral-950 to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-neutral-950 to-transparent z-10 pointer-events-none"></div>

      <div
        ref={containerRef}
        className="flex gap-16 w-max"
      >
        {duplicated.map((tech, index) => (
          <div
            key={index}
            className="flex items-center gap-3 text-amber-50 font-[Neue]  cursor-pointer
                       hover:scale-110 transition duration-300"
          >
            <div className="text-4xl">{tech.icon}</div>
            <span className="text-sm md:text-base font-medium tracking-wide">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}