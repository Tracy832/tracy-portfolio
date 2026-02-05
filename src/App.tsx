import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const skills = ["Frontend Developer", "React & TypeScript Specialist", "Blockchain Enthusiast", "Networking Professional"];
  const [index, setIndex] = useState(0);

  // Skill rotation logic
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % skills.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-midnight text-white selection:bg-vivid-purple/30">
      {/* --- Navigation Bar --- */}
      <nav className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        {/* Name on the left */}
        <div className="text-2xl font-bold tracking-tight">
          Tracy Kibue<span className="text-vivid-purple">.</span>
        </div>

        {/* Links on the right */}
        <ul className="flex gap-10 items-center font-medium">
          {['About', 'Projects', 'Contact'].map((item) => (
            <li 
              key={item} 
              className="cursor-pointer transition-all duration-300 hover:text-vivid-purple"
            >
              {item}
            </li>
          ))}
        </ul>
      </nav>

      {/* --- Hero Section --- */}
      <main className="flex flex-col items-center justify-center mt-20 px-4">
        {/* Profile Picture Placeholder */}
        <div className="w-32 h-32 rounded-full border-2 border-vivid-purple p-1 mb-8 shadow-2xl shadow-purple-500/20">
          <div className="w-full h-full rounded-full bg-zinc-800 overflow-hidden">
            <img 
              src="https://via.placeholder.com/150" 
              alt="Tracy Kibue" 
              className="w-full h-full object-cover" 
            />
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Hello, I'm <span className="text-vivid-purple">Tracy Kibue</span>
        </h1>

        {/* Animated Skills */}
        <div className="h-10 mb-12">
          <AnimatePresence mode="wait">
            <motion.p
              key={skills[index]}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="text-xl text-zinc-400 italic"
            >
              {skills[index]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Buttons */}
        <div className="flex gap-6">
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(155, 109, 255, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-vivid-purple text-white font-bold rounded-full"
          >
            View My Work
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.05, backgroundColor: "rgba(155, 109, 255, 0.1)" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border-2 border-vivid-purple text-vivid-purple font-bold rounded-full"
          >
            Hire Me
          </motion.button>
        </div>
      </main>
    </div>
  );
}
