import { motion } from 'motion/react';

const SKILL_CATEGORIES = [
  {
    title: "Programming",
    skills: [
      { name: "Java", level: 85 },
      { name: "C Language", level: 80 },
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 75 }
    ]
  },
  {
    title: "Web Technologies",
    skills: [
      { name: "React", level: 90 },
      { name: "HTML / CSS", level: 95 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Node.js", level: 70 }
    ]
  },
  {
    title: "Blockchain & Tools",
    skills: [
      { name: "Solidity", level: 65 },
      { name: "Git / GitHub", level: 85 },
      { name: "PostgreSQL", level: 70 },
      { name: "Docker", level: 50 }
    ]
  }
];

export const Skills = () => {
  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <h1 className="text-5xl font-bold mb-16">Stack_</h1>

      <div className="grid md:grid-cols-3 gap-16">
        {SKILL_CATEGORIES.map((cat, i) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <h2 className="text-xl font-mono uppercase tracking-widest text-blue-400 mb-8 border-b border-white/10 pb-4">
              {cat.title}
            </h2>
            <div className="space-y-8">
              {cat.skills.map(skill => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="font-bold">{skill.name}</span>
                    <span className="text-brand-muted text-xs">{skill.level}%</span>
                  </div>
                  <div className="h-1 bg-white/10 w-full rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
                      className="h-full bg-blue-400"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
