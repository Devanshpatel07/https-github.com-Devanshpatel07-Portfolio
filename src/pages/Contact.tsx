import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Send } from 'lucide-react';

export const Contact = () => {
  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-24">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-5xl font-bold mb-8">Let's Talk_</h1>
          <p className="text-brand-muted text-lg mb-12 leading-relaxed max-w-md">
            Whether you have a question about blockchain development, startup ideas, or just want to say hi, my inbox is always open.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4 text-brand-muted hover:text-white transition-colors cursor-pointer">
              <div className="w-12 h-12 glass flex items-center justify-center rounded-full">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest font-mono">Email</p>
                <p className="font-bold">hello@devportfolio.com</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-brand-muted hover:text-white transition-colors cursor-pointer">
              <div className="w-12 h-12 glass flex items-center justify-center rounded-full">
                <Github size={20} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest font-mono">Github</p>
                <p className="font-bold">github.com/username</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-brand-muted hover:text-white transition-colors cursor-pointer">
              <div className="w-12 h-12 glass flex items-center justify-center rounded-full">
                <Linkedin size={20} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest font-mono">Linkedin</p>
                <p className="font-bold">linkedin.com/in/username</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass p-10 border-white/5"
        >
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-xs uppercase tracking-[0.2em] text-brand-muted mb-4">Your Name</label>
              <input 
                type="text" 
                className="w-full bg-white/5 border border-white/10 p-4 focus:border-blue-400 outline-none transition-all placeholder:text-white/20"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.2em] text-brand-muted mb-4">Email Address</label>
              <input 
                type="email" 
                className="w-full bg-white/5 border border-white/10 p-4 focus:border-blue-400 outline-none transition-all placeholder:text-white/20"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.2em] text-brand-muted mb-4">Message</label>
              <textarea 
                rows={5}
                className="w-full bg-white/5 border border-white/10 p-4 focus:border-blue-400 outline-none transition-all placeholder:text-white/20 resize-none"
                placeholder="How can I help you?"
              />
            </div>
            <button className="w-full py-5 bg-white text-black font-bold uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-blue-400 hover:text-white transition-all">
              Send Message <Send size={18} />
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};
