export default function Contact() {
  // Utilizing React features to handle navigation safely
  const handleContact = () => {
    window.location.href = "mailto:tracyjoel05@gmail.com";
  };

  return (
    <section id="contact" className="py-32 px-6 md:px-20 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="bg-zinc-900 rounded-[3.5rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter">
              Let's create something <br /> 
              <span className="text-purple-400 italic font-serif">extraordinary.</span>
            </h2>
            
            <button 
              onClick={handleContact}
              className="px-12 py-5 bg-white text-zinc-900 font-bold rounded-2xl hover:bg-purple-50 hover:scale-105 transition-all mb-12 shadow-xl shadow-black/20"
            >
              Get in touch
            </button>

            <div className="flex justify-center gap-10 text-sm font-bold uppercase tracking-[0.2em] text-zinc-500">
              <a href="https://github.com/Tracy832" target="_blank" rel="noreferrer" className="hover:text-purple-400 transition-colors">GitHub</a>
              <a href="https://www.linkedin.com/in/tracy-joel-41742b341" target="_blank" rel="noreferrer" className="hover:text-purple-400 transition-colors">LinkedIn</a>
              <a href="https://dribbble.com/tracy-joel" target="_blank" rel="noreferrer" className="hover:text-purple-400 transition-colors">Dribbble</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}