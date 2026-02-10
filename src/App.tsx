import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const certifications = [
  { title: "Hedera Hashgraph Association", year: "2025", org: "Hedera Network", description: "Specialized in Decentralized Ledgers, Smart Contracts, and Consensus Services.", color: "group-hover:shadow-green-500/30", border: "group-hover:border-green-500/50" },
  { title: "Cisco Packet Tracer", year: "2026", org: "Cisco Academy", description: "Proficient in network topology, routing protocols, and infrastructure simulation.", color: "group-hover:shadow-blue-500/30", border: "group-hover:border-blue-500/50" }
];

const projects = [
  { title: "SheriaFlow", tech: ["React", "TypeScript", "Vite"], desc: "A payroll & compliance dashboard featuring automated Housing Levy and SHIF calculations.", link: "https://github.com/Tracy832/SheriaFlow-Frontend" },
  { title: "Premium Whiskey", tech: ["Next.js", "Tailwind CSS"], desc: "A luxury e-commerce interface focusing on high-end typography and smooth animations.", link: "#" },
  { title: "Super Metro Booking", tech: ["JavaScript", "HTML/CSS"], desc: "A travel booking tool for local transport, featuring seat selection and route management.", link: "#" }
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('section, main').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-midnight text-white selection:bg-vivid-purple/30 pb-10 font-sans scroll-smooth">
      
      {/* --- Sticky Navigation --- */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-midnight/80 backdrop-blur-lg border-b border-white/5">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <div className="text-xl font-bold tracking-tight">
            Tracy Kibue<span className="text-vivid-purple">.</span>
          </div>
          <ul className="flex gap-8 items-center font-medium text-sm">
            {['Home', 'About', 'Certifications', 'Projects', 'Contact'].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} className={`transition-all duration-300 ${activeSection === item.toLowerCase() ? 'text-vivid-purple' : 'text-zinc-500 hover:text-white'}`}>
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* --- Home Section --- */}
      <main id="home" className="flex items-center justify-center min-h-screen px-8 md:px-20 max-w-7xl mx-auto pt-20">
        <div className="grid md:grid-cols-2 gap-12 items-center w-full">
          <div className="text-left space-y-6">
            <motion.h1 initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="text-5xl md:text-7xl font-black tracking-tight leading-tight">
              Hello, I’m <br />
              <span className="text-vivid-purple">Tracy Kibue</span>
            </motion.h1>
            <p className="text-xl md:text-2xl text-white font-semibold italic">Freelance UI/UX Designer & Developer</p>
            <p className="text-zinc-400 text-lg leading-relaxed max-w-lg">Based in Nairobi, Kenya. I strive to build immersive and beautiful web applications through carefully crafted code and user-centric design.</p>
            
            <div className="flex gap-4 pt-4">
              <a href="mailto:tracyjoel05@gmail.com" className="px-8 py-3 bg-vivid-purple text-white font-bold rounded-xl hover:shadow-[0_0_20px_rgba(155,109,255,0.4)] transition-all">
                Hire Me
              </a>
              {/* Ensure you name your file 'CV.pdf' in the public folder */}
              <a href="/CV.pdf" download className="px-8 py-3 border border-zinc-700 text-white font-bold rounded-xl hover:bg-white/5 transition-all">
                Download CV
              </a>
            </div>
          </div>
          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-vivid-purple/20 blur-[100px] rounded-full"></div>
            <div className="relative w-72 h-72 md:w-[400px] md:h-[400px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <img src="/your-photo.jpeg" alt="Tracy Kibue" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </main>

      {/* --- About Section --- */}
      <section id="about" className="flex items-center justify-center py-32 px-8 md:px-20 max-w-7xl mx-auto border-t border-white/5">
        <div className="grid md:grid-cols-2 gap-16 items-center w-full">
          <div className="relative order-2 md:order-1 flex justify-center">
            <div className="relative w-64 h-64 md:w-[350px] md:h-[350px] rounded-full overflow-hidden border border-vivid-purple/30 shadow-xl">
              <img src="/your-photo.jpeg" alt="Tracy Kibue" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="text-left space-y-6 order-1 md:order-2">
            <p className="text-white text-2xl font-bold leading-snug">I am a Professional User Experience Designer.</p>
            <p className="text-zinc-400 text-lg leading-relaxed">I design and develop services for customers specializing in creating stylish, modern websites, web services and online stores. My passion is to design digital user experiences.</p>
            <p className="text-zinc-400 text-lg leading-relaxed border-l-2 border-vivid-purple pl-4 italic">I design and develop services for customers specializing in creating stylish, modern websites, web services.</p>
          </div>
        </div>
      </section>

      {/* --- Certifications Section --- */}
      <section id="certifications" className="max-w-6xl mx-auto px-8 py-32 border-t border-white/5">
        <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">Certifications <span className="h-px flex-1 bg-white/10"></span></h2>
        <div className="grid md:grid-cols-2 gap-8">
          {certifications.map((cert, i) => (
            <div key={i} className={`group bg-white/5 border border-white/10 p-8 rounded-3xl transition-all duration-500 shadow-2xl ${cert.color} ${cert.border}`}>
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-vivid-purple">{cert.org}</span>
                <span className="text-sm text-zinc-500">{cert.year}</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">{cert.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{cert.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- Projects Section --- */}
      <section id="projects" className="max-w-6xl mx-auto px-8 py-32 border-t border-white/5">
        <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">Featured Projects <span className="h-px flex-1 bg-white/10"></span></h2>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-3xl flex flex-col justify-between hover:bg-white/10 transition-colors">
              <div>
                <div className="flex gap-2 mb-4">
                  {project.tech.map(t => <span key={t} className="text-[10px] uppercase tracking-widest bg-vivid-purple/20 text-vivid-purple px-2 py-1 rounded-md font-bold">{t}</span>)}
                </div>
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-zinc-400 text-sm mb-6">{project.desc}</p>
              </div>
              <a href={project.link} className="text-sm font-bold text-vivid-purple hover:underline">View Repository →</a>
            </div>
          ))}
        </div>
      </section>

      {/* --- Get In Touch Section --- */}
      <section id="contact" className="max-w-4xl mx-auto px-8 py-32 border-t border-white/5 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-4xl md:text-5xl font-black mb-6">Let’s Work <span className="text-vivid-purple">Together.</span></h2>
          <p className="text-zinc-400 text-lg mb-10 max-w-xl mx-auto">
            Currently available for freelance work and collaborations. If you have a project in mind, let's build something amazing.
          </p>
          <a href="mailto:tracyjoel05@gmail.com" className="text-2xl md:text-4xl font-bold text-white hover:text-vivid-purple transition-colors break-all underline decoration-vivid-purple/30 underline-offset-8">
            tracyjoel05@gmail.com
          </a>
          
          <div className="flex justify-center gap-8 mt-12 text-zinc-500 font-medium">
            <a href="https://github.com/Tracy832" target="_blank" className="hover:text-white transition-colors">GitHub</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Dribbble</a>
          </div>
        </motion.div>
      </section>

      {/* --- Footer --- */}
      <footer className="text-center py-10 border-t border-white/5 text-zinc-600 text-sm">
        © {new Date().getFullYear()} Tracy Kibue. Built with React & Framer Motion.
      </footer>

    </div>
  );
}