import { motion } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: "SheriaFlow",
    category: "Full Stack Development",
    desc: "A Kenyan payroll engine built to automate SHIF, NSSF, and Housing Levy compliance.",
    tech: ["React", "TypeScript", "Node.js"],
    link: "https://github.com/Tracy832/SheriaFlow-Frontend"
  },
  {
    id: 2,
    title: "Frisking Website",
    category: "UI/UX Design",
    desc: "A high-security themed digital experience focusing on sleek, minimal dark mode aesthetics.",
    tech: ["Figma", "Next.js", "Tailwind"],
    link: "https://dribbble.com/tracy-joel"
  },
  {
    id: 3,
    title: "Super Metro Booking",
    category: "Mobile Design",
    desc: "A mobile transport solution for real-time commuter booking and seat reservation.",
    tech: ["React Native", "Firebase", "UX"],
    link: "https://dribbble.com/tracy-joel"
  }
];

export default function BentoGrid() {
  return (
    <section id="projects" className="py-32 px-6 md:px-20 max-w-7xl mx-auto bg-white">
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-zinc-900 tracking-tighter">
          Selected <span className="text-purple-600">Works.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            whileHover={{ y: -15 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="group relative rounded-[3.5rem] p-10 min-h-[420px] bg-zinc-900 overflow-hidden shadow-2xl flex flex-col justify-between border border-zinc-800"
          >
            {/* React Feature: The "SheriaFlow" Purple Glow */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 blur-[100px] opacity-0 group-hover:opacity-30 bg-purple-600 transition-opacity duration-700" />

            <div className="relative z-10">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-purple-400 mb-6 block">
                {project.category}
              </span>
              <h3 className="text-3xl font-bold text-white mb-4 tracking-tight leading-tight">
                {project.title}
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed max-w-[250px]">
                {project.desc}
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between mt-8 pt-6 border-t border-white/5">
              <div className="flex gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="text-[9px] px-3 py-1 rounded-full border border-white/10 text-zinc-500 font-bold uppercase group-hover:border-purple-500/30 group-hover:text-purple-300 transition-colors">
                    {t}
                  </span>
                ))}
              </div>
              <a 
                href={project.link} 
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-full bg-white flex items-center justify-center hover:scale-110 transition-all shadow-xl group/btn"
              >
                <span className="text-zinc-900 text-2xl font-bold group-hover/btn:rotate-[-45deg] transition-transform">
                  →
                </span>
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}