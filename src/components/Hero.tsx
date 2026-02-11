import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import HireMeModal from './HireMeModal';

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const fullName = "Tracy Kibue";

  // React Feature: Typewriter Logic
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayName(fullName.slice(0, i));
      i++;
      if (i > fullName.length) clearInterval(interval);
    }, 150); // Speed of typing (150ms per letter)

    return () => clearInterval(interval);
  }, []);

  return (
    <main id="home" className="relative flex items-center justify-center min-h-screen px-8 md:px-20 overflow-hidden pt-20 bg-white">
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_30%,_rgba(147,51,234,0.08),transparent_50%)] -z-10" />
      
      <div className="grid md:grid-cols-2 gap-12 items-center w-full max-w-7xl">
        <div className="space-y-6">
          <motion.h1 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="text-6xl md:text-8xl font-black text-zinc-900 tracking-tighter leading-[0.9] min-h-[1.8em]"
          >
            Hello, I’m <br /> 
            <span className="text-purple-600">
              {displayName}
              <span className="animate-pulse border-r-4 border-purple-600 ml-1"></span>
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 1.5 }}
            className="text-xl md:text-2xl text-zinc-600 font-semibold italic"
          >
            Freelance UI/UX Designer & Developer
          </motion.p>
          
          <div className="flex gap-4 pt-4">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="px-10 py-4 bg-purple-600 text-white font-bold rounded-2xl shadow-xl hover:bg-purple-700 transition-all"
            >
              Hire Me
            </button>
            <a 
              href="/CV.pdf" 
              target="_blank" 
              rel="noreferrer"
              className="px-10 py-4 border-2 border-zinc-100 text-zinc-900 font-bold rounded-2xl hover:bg-zinc-50 transition-all"
            >
              View CV
            </a>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="relative w-full max-w-[450px] aspect-square rounded-[3.5rem] overflow-hidden shadow-2xl border-[12px] border-white">
            <img src="/your-photo.jpeg" alt="Tracy Kibue" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
      <HireMeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  );
}