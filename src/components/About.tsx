"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="relative bg-black overflow-hidden py-24 px-8 md:px-24 z-20 border-t border-neutral-800 text-neutral-300">
      {/* Premium Background Glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/[0.02] blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/[0.01] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 relative z-10">
        
        {/* Left Column: Summary & Contact */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="md:col-span-5 space-y-12"
        >
          <div>
            <h2 className="text-3xl font-bold text-white mb-6 tracking-tight">About Me</h2>
            <p className="text-lg leading-relaxed text-neutral-400">
              Motivated Computer Science Engineering student with strong skills in Java, Python, and Django. 
              Experienced in building AI-driven applications, face-recognition features, and voice-controlled system agents. 
              Skilled in using modern AI tools and technologies to create practical, efficient, and user-centric software solutions 
              with clean architecture and reliable performance.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-4 text-neutral-400">
              <li>
                <a href="tel:+919404599835" className="hover:text-white transition-colors flex items-center gap-3">
                  <span>📞</span> +91 9404599835
                </a>
              </li>
              <li>
                <a href="mailto:ayushsupekar531@gmail.com" className="hover:text-white transition-colors flex items-center gap-3">
                  <span>📧</span> ayushsupekar531@gmail.com
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/ayush-supekar-38a893256/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-3">
                  <span>💼</span> LinkedIn Profile
                </a>
              </li>
              <li>
                <a href="https://github.com/ayushsupekar" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-3">
                  <span>💻</span> GitHub Profile
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span>📍</span> Vadodara, Gujarat
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Right Column: Skills, Education, Volunteering */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="md:col-span-7 space-y-12"
        >
          
          {/* Skills */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6 tracking-tight">Skills</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md">
                <h4 className="text-white font-medium mb-3">Technical</h4>
                <ul className="space-y-2 text-sm text-neutral-400">
                  <li><strong className="text-neutral-300">Languages:</strong> Java, C, Python</li>
                  <li><strong className="text-neutral-300">Web & Backend:</strong> Django, Spring, Spring Boot</li>
                  <li><strong className="text-neutral-300">Databases:</strong> MySQL, MongoDB</li>
                  <li><strong className="text-neutral-300">AI & ML:</strong> OpenAI GPT, Scikit-learn, NumPy, Pandas</li>
                </ul>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md">
                <h4 className="text-white font-medium mb-3">Soft Skills</h4>
                <ul className="space-y-2 text-sm text-neutral-400">
                  <li>Problem Solving</li>
                  <li>Team Collaboration & Communication</li>
                  <li>Time Management & Prioritization</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Education & Certs */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6 tracking-tight">Education & Achievements</h3>
            <div className="space-y-6">
              <div className="border-l border-neutral-700 pl-6 relative">
                <div className="absolute w-3 h-3 bg-neutral-500 rounded-full -left-[6.5px] top-1.5 ring-4 ring-[#121212]" />
                <h4 className="text-lg font-semibold text-white">Bachelor of Technology (CSE)</h4>
                <p className="text-neutral-400">Parul Institute of Technology, Vadodara (2023 - 2027)</p>
              </div>
              
              <div className="border-l border-neutral-700 pl-6 relative">
                <div className="absolute w-3 h-3 bg-neutral-700 rounded-full -left-[6.5px] top-1.5 ring-4 ring-[#121212]" />
                <h4 className="text-lg font-semibold text-white">Certifications & Volunteering</h4>
                <ul className="list-disc list-inside mt-2 text-neutral-400 text-sm space-y-1">
                  <li>Spring Boot Value-Added Course & iOS Dev Program (Parul Univ)</li>
                  <li>SunHacks Hackathon - Certificate of Participation</li>
                  <li>Tech Event Volunteer (2023 - Present) - Organizing hackathons</li>
                </ul>
              </div>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
