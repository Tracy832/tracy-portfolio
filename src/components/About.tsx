export default function About() {
  return (
    <section id="about" className="py-32 px-8 md:px-20 bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <div className="flex justify-center order-2 md:order-1">
          <div className="w-full max-w-[400px] aspect-square rounded-full overflow-hidden border-8 border-zinc-50 shadow-inner">
            <img src="/your-photo.jpeg" alt="Tracy UI/UX" className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="space-y-8 order-1 md:order-2">
          <div className="space-y-4">
            <p className="text-purple-600 font-bold tracking-widest uppercase text-xs">Professional Profile</p>
            <h2 className="text-4xl font-black text-zinc-900 leading-tight">I design and develop digital experiences.</h2>
          </div>
          <p className="text-zinc-500 text-lg leading-relaxed">
            I specialize in creating stylish, modern websites and online stores. My passion is to design user experiences that are not only beautiful but solve real business problems.
          </p>
          <div className="p-6 bg-zinc-50 rounded-3xl border-l-4 border-purple-600 italic text-zinc-600">
            "Good design is obvious. Great design is transparent."
          </div>
        </div>
      </div>
    </section>
  );
}