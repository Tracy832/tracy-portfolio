import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuItems = ['Home', 'About', 'Certifications', 'Projects', 'Contact'];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        <div className="text-xl font-bold text-zinc-900 tracking-tighter">
          Tracy Kibue<span className="text-purple-600">.</span>
        </div>

        <ul className="hidden md:flex gap-8 items-center font-medium text-sm">
          {menuItems.map((item) => (
            <li key={item}>
              <a 
                href={`#${item.toLowerCase()}`}
                className={`transition-all duration-300 ${activeSection === item.toLowerCase() ? 'text-purple-600 font-bold' : 'text-zinc-500 hover:text-zinc-900'}`}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-zinc-900">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16m-7 6h7" />}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="md:hidden bg-white border-b border-zinc-100 overflow-hidden">
            <ul className="flex flex-col p-6 gap-4 font-semibold text-zinc-900">
              {menuItems.map((item) => (
                <li key={item} onClick={() => setIsOpen(false)}>
                  <a href={`#${item.toLowerCase()}`} className="block w-full">{item}</a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}