import { motion } from "framer-motion";

const projects = [
  {
    title: "AI Chatmate",
    description: "Context-aware chatbot using MERN + RAG architecture.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    tech: ["React", "Node", "MongoDB", "OpenAI"],
  },
  {
    title: "Calorie Tracker",
    description: "Smart nutrition tracking with activity-based suggestions.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
    tech: ["React", "Express", "MongoDB"],
  },
  {
    title: "Portfolio Website",
    description: "Modern animated personal portfolio with smooth transitions.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    tech: ["React", "Tailwind", "Framer Motion"],
  },
  {
    title: "AI Chatmate",
    description: "Context-aware chatbot using MERN + RAG architecture.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    tech: ["React", "Node", "MongoDB", "OpenAI"],
  },
  {
    title: "Calorie Tracker",
    description: "Smart nutrition tracking with activity-based suggestions.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
    tech: ["React", "Express", "MongoDB"],
  },
  {
    title: "Portfolio Website",
    description: "Modern animated personal portfolio with smooth transitions.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    tech: ["React", "Tailwind", "Framer Motion"],
  },
  {
    title: "AI Chatmate",
    description: "Context-aware chatbot using MERN + RAG architecture.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    tech: ["React", "Node", "MongoDB", "OpenAI"],
  },
  {
    title: "Calorie Tracker",
    description: "Smart nutrition tracking with activity-based suggestions.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
    tech: ["React", "Express", "MongoDB"],
  },
  {
    title: "Portfolio Website",
    description: "Modern animated personal portfolio with smooth transitions.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    tech: ["React", "Tailwind", "Framer Motion"],
  },
  {
    title: "AI Chatmate",
    description: "Context-aware chatbot using MERN + RAG architecture.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    tech: ["React", "Node", "MongoDB", "OpenAI"],
  },
  {
    title: "Calorie Tracker",
    description: "Smart nutrition tracking with activity-based suggestions.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
    tech: ["React", "Express", "MongoDB"],
  },
  {
    title: "Portfolio Website",
    description: "Modern animated personal portfolio with smooth transitions.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    tech: ["React", "Tailwind", "Framer Motion"],
  },
  {
    title: "AI Chatmate",
    description: "Context-aware chatbot using MERN + RAG architecture.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    tech: ["React", "Node", "MongoDB", "OpenAI"],
  },
  {
    title: "Calorie Tracker",
    description: "Smart nutrition tracking with activity-based suggestions.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
    tech: ["React", "Express", "MongoDB"],
  },
  {
    title: "Portfolio Website",
    description: "Modern animated personal portfolio with smooth transitions.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    tech: ["React", "Tailwind", "Framer Motion"],
  },
  {
    title: "AI Chatmate",
    description: "Context-aware chatbot using MERN + RAG architecture.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    tech: ["React", "Node", "MongoDB", "OpenAI"],
  },
  {
    title: "Calorie Tracker",
    description: "Smart nutrition tracking with activity-based suggestions.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
    tech: ["React", "Express", "MongoDB"],
  },
  {
    title: "Portfolio Website",
    description: "Modern animated personal portfolio with smooth transitions.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    tech: ["React", "Tailwind", "Framer Motion"],
  },
  {
    title: "AI Chatmate",
    description: "Context-aware chatbot using MERN + RAG architecture.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    tech: ["React", "Node", "MongoDB", "OpenAI"],
  },
  {
    title: "Calorie Tracker",
    description: "Smart nutrition tracking with activity-based suggestions.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
    tech: ["React", "Express", "MongoDB"],
  },
  {
    title: "Portfolio Website",
    description: "Modern animated personal portfolio with smooth transitions.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    tech: ["React", "Tailwind", "Framer Motion"],
  },
  {
    title: "AI Chatmate",
    description: "Context-aware chatbot using MERN + RAG architecture.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    tech: ["React", "Node", "MongoDB", "OpenAI"],
  },
  {
    title: "Calorie Tracker",
    description: "Smart nutrition tracking with activity-based suggestions.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
    tech: ["React", "Express", "MongoDB"],
  },
  {
    title: "Portfolio Website",
    description: "Modern animated personal portfolio with smooth transitions.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    tech: ["React", "Tailwind", "Framer Motion"],
  },
];

const Projects = () => {
  return (
    <div className=" w-full h-full overflow-x-hidden bg-[url('../public/bg-1.jpg')]">
    
    <div className=" min-h-screen  text-white px-10 py-20  ">
      
      <motion.h1
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-6xl font-bold mb-16"
      >
        My Projects
      </motion.h1>

      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-10">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -10 }}
            className="group relative bg-zinc-900 rounded-2xl overflow-hidden shadow-lg"
          >
            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h2 className="text-2xl font-semibold mb-3">
                {project.title}
              </h2>

              <p className="text-zinc-400 text-sm mb-4">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((item, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 bg-zinc-800 rounded-full text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center">
              <button className="px-6 py-3 bg-amber-500 text-black rounded-full font-semibold hover:bg-amber-400 transition">
                View Details
              </button>
            </div>

          </motion.div>
        ))}
      </div>
    </div>
    </div>
  );
};

export default Projects;