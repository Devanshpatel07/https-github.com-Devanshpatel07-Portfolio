import { motion } from "motion/react";
import { Github, Linkedin, Mail, ExternalLink, Code2, Palette, Globe, Terminal } from "lucide-react";

export const Navbar = () => (
  <motion.nav 
    initial={{ y: -20, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.5 }}
    className="fixed top-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-6 px-6 py-3 rounded-full glass"
  >
    <a href="#hero" className="text-sm font-medium hover:text-brand-muted transition-colors">Intro</a>
    <a href="#projects" className="text-sm font-medium hover:text-brand-muted transition-colors">Work</a>
    <a href="#skills" className="text-sm font-medium hover:text-brand-muted transition-colors">Tools</a>
    <a href="#contact" className="text-sm font-medium hover:text-brand-muted transition-colors">Talk</a>
  </motion.nav>
);

interface ProjectCardProps {
  key?: number | string;
  title: string;
  description: string;
  tags: string[];
  index: number;
}

export const ProjectCard = ({ title, description, tags, index }: ProjectCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="group relative p-8 border border-brand-border hover:bg-white hover:text-brand-bg transition-all duration-300 cursor-pointer"
  >
    <div className="flex justify-between items-start mb-12">
      <span className="font-mono text-xs opacity-50">0{index + 1}</span>
      <ExternalLink size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
    <h3 className="text-3xl font-serif mb-4 italic">{title}</h3>
    <p className="text-sm opacity-60 group-hover:opacity-100 mb-8 max-w-sm">{description}</p>
    <div className="flex gap-4">
      {tags.map(tag => (
        <span key={tag} className="text-[10px] uppercase tracking-widest opacity-40 group-hover:opacity-100">{tag}</span>
      ))}
    </div>
  </motion.div>
);

export const SkillBadge = ({ icon: Icon, label }: { icon: any, label: string }) => (
  <div className="flex items-center gap-3 p-4 border border-brand-border hover:border-white/40 transition-colors">
    <Icon size={20} className="text-brand-muted" />
    <span className="text-sm font-mono tracking-tighter">{label}</span>
  </div>
);
