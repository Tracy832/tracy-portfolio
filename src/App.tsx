import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import BentoGrid from './components/BentoGrid';
import Contact from './components/Contact';
import { CertificationCard } from './components/CertificationCard';

const certifications = [
  {
    title: "Hedera Hashgraph Association",
    org: "Hedera",
    year: "2025",
    desc: "Specialized in Decentralized Ledgers, Smart Contracts, and Consensus Services."
  },
  {
    title: "Cisco Packet Tracer",
    org: "Cisco",
    year: "2026",
    desc: "Proficient in network topology, routing protocols, and infrastructure simulation."
  }
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  // Intersection Observer handles the "Scroll-Spy" 
  // This makes the Nav links light up as you scroll past each section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 } // Triggers when 30% of the section is visible
    );

    document.querySelectorAll('section, main').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-white min-h-screen selection:bg-purple-100 selection:text-purple-600 scroll-smooth">
      {/* 1. Header & Navigation */}
      <Navbar activeSection={activeSection} />

      {/* 2. Hero Section (Home) */}
      <Hero />

      {/* 3. About Section */}
      <About />

      {/* 4. Certifications Section */}
      <section id="certifications" className="py-32 px-6 md:px-20 max-w-7xl mx-auto border-t border-zinc-50">
        <div className="text-center mb-16">
          <h2 className="text-zinc-400 uppercase tracking-[0.3em] text-[10px] font-black mb-4">
            Academic & Professional
          </h2>
          <p className="text-3xl font-bold text-zinc-900">Validated Certifications</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <CertificationCard 
              key={index}
              title={cert.title}
              org={cert.org}
              year={cert.year}
              desc={cert.desc}
            />
          ))}
        </div>
      </section>

      {/* 5. Projects Section (Bento Grid) */}
      <BentoGrid />

      {/* 6. Contact & Footer Section */}
      <Contact />
    </div>
  );
}