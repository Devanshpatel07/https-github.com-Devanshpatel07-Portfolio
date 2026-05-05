import { motion } from 'motion/react';
import { Hero3D } from '../components/Hero3D';
import { ArrowRight, Code, Database, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="min-h-[90vh] flex flex-col md:flex-row items-center justify-between px-6 max-w-7xl mx-auto gap-12 relative">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 z-10"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-8 bg-blue-500" />
            <span className="text-blue-400 font-mono text-xs uppercase tracking-[0.4em]">B.Tech CS Student</span>
          </div>
          <h1 className="text-6xl md:text-[120px] font-bold tracking-tighter leading-[0.95] mb-8 font-serif italic">
            Building the <br />
            <span className="gradient-text">Decentralized</span> Future.
          </h1>
          <p className="text-lg md:text-xl text-brand-muted max-w-md mb-12 leading-relaxed font-light">
            Merging software engineering precision with the autonomy of blockchain networks.
          </p>
          <div className="flex flex-wrap gap-6 items-center">
            <Link to="/projects" className="group px-8 py-4 bg-white text-black font-bold flex items-center gap-3 hover:bg-blue-600 hover:text-white transition-all rounded-sm overflow-hidden relative">
              <span className="relative z-10">Explore Work</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform relative z-10" />
            </Link>
            <Link to="/contact" className="px-8 py-4 border border-white/10 text-white font-medium hover:bg-white/5 transition-all rounded-sm">
              Get in touch
            </Link>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="flex-1 flex justify-center h-full min-h-[400px]"
        >
          <Hero3D />
        </motion.div>
      </section>

      {/* Quick Stats/Features */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 border border-white/5">
          {[
            { icon: Code, title: "Modern Stack", desc: "Expertise in Java, React, and Solidity for robust application development." },
            { icon: Cpu, title: "Web3 Native", desc: "Architecture of decentralized systems and secure smart contract integration." },
            { icon: Database, title: "Scalable Thinking", desc: "Focused on building startups that can grow from MVP to global platforms." }
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ backgroundColor: "rgba(255,255,255,0.02)" }}
              className="p-12 glass transition-colors"
            >
              <item.icon className="text-blue-500 mb-8" size={32} strokeWidth={1.5} />
              <h3 className="text-xl font-bold mb-4 tracking-tight tracking-wider">{item.title}</h3>
              <p className="text-brand-muted text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
