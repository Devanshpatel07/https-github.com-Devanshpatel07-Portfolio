import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export const About = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto" ref={containerRef}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid md:grid-cols-2 gap-16 items-start"
      >
        <div className="order-2 md:order-1">
          <h1 className="text-5xl font-bold mb-12">The Journey_</h1>
          
          <div className="space-y-8 text-lg text-brand-muted leading-relaxed">
            <p>
              I am a second-year Computer Science engineering student with a deep fascination for how technology can reshape financial systems and individual autonomy. My journey started with a curiosity for how gaming engines work, which quickly evolved into a passion for software architecture and decentralized networks.
            </p>
            
            <p>
              Currently, I spend most of my time exploring the Ethereum ecosystem, writing smart contracts, and building full-stack applications that integrate web3 capabilities. My goal is to bridge the gap between traditional software engineering and the nascent world of blockchain.
            </p>

            <div className="py-12 border-l-2 border-blue-400 pl-8">
              <h3 className="text-white font-bold text-2xl mb-4 italic">Vision</h3>
              <p>
                Beyond technical proficiency, I aim to become a founder who builds products that matter. I believe the future belongs to those who can master the complexities of distributed systems while maintaining a relentless focus on user experience.
              </p>
            </div>

            <p>
              When I'm not coding, you'll find me reading about startup growth strategies, participating in hackathons, or contributing to open-source projects.
            </p>
          </div>
        </div>

        <div className="order-1 md:order-2 sticky top-32 h-[600px] flex items-center justify-center">
          <motion.div 
            style={{ y, rotate }}
            className="relative group w-full max-w-sm mx-auto"
          >
            <div className="absolute -inset-2 bg-gradient-to-tr from-blue-600/30 to-purple-600/30 blur-2xl group-hover:from-blue-600/50 group-hover:to-purple-600/50 transition-all duration-700" />
            <div className="relative overflow-hidden aspect-[3/4] border border-white/10 rounded-sm shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1974&auto=format&fit=crop" 
                alt="Developer Portrait" 
                className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent opacity-80" />
            </div>
            
            {/* Context Widget */}
            <div className="absolute -bottom-6 -left-6 right-6 p-6 glass border-white/10 rounded-sm">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-[9px] font-mono uppercase tracking-[0.3em] text-blue-400 mb-1">Status</p>
                  <p className="font-bold text-xs tracking-tight">Active Contributor</p>
                </div>
                <div className="h-6 w-px bg-white/10" />
                <div className="text-right">
                  <p className="text-[9px] font-mono uppercase tracking-[0.3em] text-brand-muted mb-1">Specialization</p>
                  <p className="font-bold text-xs tracking-tight">EVM Networks</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};
