"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Coding Platform",
    description: "Built a coding challenge platform similar to LeetCode/CodeChef with real-time code execution using the Judge0 API.",
    tags: ["Web App", "Judge0 API", "Full-Stack"],
    link: "#",
  },
  {
    id: 2,
    title: "Voice-Controlled AI Agent",
    description: "System assistant performing tasks using voice commands, GPT-based understanding, reducing manual execution time by 30%.",
    tags: ["Python", "OpenAI GPT", "Voice UI"],
    link: "#",
  },
  {
    id: 3,
    title: "Women's Safety Companion",
    description: "Safety-focused application with alert mechanisms; created full SRS documentation following software engineering standards.",
    tags: ["Software Engineering", "Safety App"],
    link: "#",
  },
  {
    id: 4,
    title: "Driver Emotion Detection",
    description: "Developed a basic model focused on facial expression recognition for driver safety concepts inspired by EADAS.",
    tags: ["Machine Learning", "Face Detection", "Python"],
    link: "#",
  },
];

export default function Projects() {
  return (
    <section className="relative bg-black py-32 px-8 md:px-24 z-20 border-t border-neutral-800 overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.015] blur-[200px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            Technical Projects
          </h2>
          <p className="text-xl text-neutral-400 max-w-2xl">
            A curated collection of projects focused on AI-driven applications, system automation, and web platforms.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
              key={project.id}
              className="group relative p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md overflow-hidden hover:bg-white/10 transition-colors duration-500 ease-out"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-12">
                  <h3 className="text-3xl font-semibold text-white tracking-tight">
                    {project.title}
                  </h3>
                  <a 
                    href={project.link} 
                    className="p-3 rounded-full bg-white/10 text-white backdrop-blur-sm group-hover:bg-white group-hover:text-black transition-colors duration-300"
                  >
                    <ArrowUpRight size={24} />
                  </a>
                </div>
                
                <div className="mt-auto">
                  <p className="text-lg text-neutral-300 mb-8">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-3">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-1.5 rounded-full text-sm font-medium border border-white/20 text-neutral-300 bg-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
