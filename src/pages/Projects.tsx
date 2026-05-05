import { motion } from 'motion/react';
import { Github, ExternalLink } from 'lucide-react';

const PROJECTS = [
  {
    title: "Student Notes Sharing",
    desc: "A full-stack collaborative platform for students to upload and peer-review academic resources.",
    tech: ["Java", "Spring Boot", "MySQL", "React"],
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?q=80&w=2069&auto=format&fit=crop",
    github: "#",
    live: "#"
  },
  {
    title: "Ride-Sharing Concept",
    desc: "A decentralized approach to urban mobility, focusing on p2p transaction security using blockchain.",
    tech: ["JavaScript", "Solidity", "Node.js", "Web3.js"],
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop",
    github: "#",
    live: "#"
  },
  {
    title: "Blockchain Learning Lab",
    desc: "A series of educational modules and smart contract templates for onboarding developers to Web3.",
    tech: ["Solidity", "Hardhat", "Ether.js", "React"],
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2232&auto=format&fit=crop",
    github: "#",
    live: "#"
  }
];

export const Projects = () => {
  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <h1 className="text-5xl font-bold mb-4">Work_</h1>
      <p className="text-brand-muted mb-16 max-w-xl">A selection of projects that showcase my technical versatility and problem-solving mindset.</p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group glass flex flex-col hover:border-blue-400/50 transition-all cursor-default overflow-hidden"
          >
            <div className="relative h-48 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-bg/40 group-hover:bg-transparent transition-colors" />
            </div>
            
            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-2xl font-bold mb-4 italic group-hover:text-blue-400 transition-colors">{project.title}</h3>
              <p className="text-brand-muted text-sm mb-8 flex-grow leading-relaxed">
                {project.desc}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map(t => (
                  <span key={t} className="text-[10px] font-mono border border-white/10 px-2 py-1 uppercase tracking-tighter opacity-60">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a href={project.github} className="p-2 hover:bg-white/10 transition-colors rounded-full"><Github size={18} /></a>
                <a href={project.live} className="p-2 hover:bg-white/10 transition-colors rounded-full"><ExternalLink size={18} /></a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
