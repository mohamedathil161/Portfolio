import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white selection:bg-blue-500/30 pb-20">
      {/* Background Glow Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Navbar with Centered Name */}
      <nav className="relative z-10 p-6 grid grid-cols-3 items-center max-w-6xl mx-auto">
        {/* Left Side (Empty to balance the grid) */}
        <div></div>

        {/* Centered Name */}
        <div className="text-2xl font-bold tracking-tighter italic text-center whitespace-nowrap">
          MOHAMED ATHIL.
        </div>

        {/* Right-aligned Menu */}
        <ul className="hidden md:flex gap-8 text-sm font-medium text-slate-400 justify-self-end items-center">
          <li><a href="#projects" className="hover:text-blue-400 transition">Projects</a></li>
          <li><a href="#about" className="hover:text-blue-400 transition">Skills</a></li>
          <li><a href="#contact" className="hover:text-blue-400 transition">Contact</a></li>
          <li>
  <a
    href="/resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
  >
    Resume
  </a>
</li>
</ul>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center pt-32 px-6 text-center mb-32">
        <span className="text-blue-400 font-mono text-sm mb-4 border border-blue-400/30 px-3 py-1 rounded-full bg-blue-400/5">
          Available for Hire
        </span>
        
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight mb-6 leading-tight">
          I build <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">digital products.</span>
        </h1>
        
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl leading-relaxed mb-10">
          Full Stack Developer specializing in high-performance Java backends 
          and interactive React frontends.
        </p>

        <div className="flex gap-4">
          <a href="#projects" className="bg-white text-slate-900 px-8 py-4 rounded-xl font-bold hover:bg-slate-200 transition">
            View My Work
          </a>
          <a href="#contact" className="border border-slate-700 px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition">
            Get in Touch
          </a>
        </div>
      </main>

      {/* Projects Section */}
      <section id="projects" className="relative z-10 py-20 px-6 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-bold italic">Featured Work</h2>
          <div className="h-[1px] flex-1 bg-slate-800 ml-8"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Project 1: Vehicle Mechanic Locator */}
          <div className="group bg-slate-800/40 border border-slate-700/50 p-8 rounded-3xl hover:border-orange-500/50 transition-all shadow-2xl">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-2xl font-bold">Mechanic Locator</h3>
              <span className="text-[10px] bg-orange-500/20 text-orange-400 px-2 py-1 rounded uppercase tracking-widest font-bold">Spatial Logic</span>
            </div>
            <p className="text-slate-400 mb-6 text-sm leading-relaxed">
              Real-time mechanic finder using Azure Maps SDK and Firebase. 
              Implemented Haversine Formula and KNN algorithm to calculate precise proximity.
            </p>
            <div className="flex flex-wrap gap-2 text-[11px] font-mono">
              <span className="bg-slate-900 text-orange-300 px-2 py-1 rounded border border-orange-500/20">Azure Maps</span>
              <span className="bg-slate-900 text-orange-300 px-2 py-1 rounded border border-orange-500/20">Firebase</span>
              <span className="bg-slate-900 text-orange-300 px-2 py-1 rounded border border-orange-500/20">KNN</span>
              <span className="bg-slate-900 text-orange-300 px-2 py-1 rounded border border-orange-500/20">React</span>
            </div>
          </div>

          {/* Project 2: Instagram Clone */}
          <div className="group bg-slate-800/40 border border-slate-700/50 p-8 rounded-3xl hover:border-pink-500/50 transition-all">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-2xl font-bold">Instagram Clone</h3>
              <span className="text-[10px] bg-pink-500/20 text-pink-400 px-2 py-1 rounded uppercase tracking-widest font-bold">Full Stack</span>
            </div>
            <p className="text-slate-400 mb-6 text-sm leading-relaxed">
              A complex social media architecture featuring real-time image uploads, dynamic feed rendering, liking systems, and profile management.
            </p>
            <div className="flex flex-wrap gap-2 text-[11px] font-mono">
              <span className="bg-slate-900 text-pink-300 px-2 py-1 rounded border border-pink-500/20">React JS</span>
              <span className="bg-slate-900 text-pink-300 px-2 py-1 rounded border border-pink-500/20">SpringBoot</span>
              <span className="bg-slate-900 text-pink-300 px-2 py-1 rounded border border-pink-500/20">Firebase</span>
              <span className="bg-slate-900 text-pink-300 px-2 py-1 rounded border border-pink-500/20">Tailwind</span>
            </div>
          </div>

          {/* Project 3: CarPortal */}
          <div className="group bg-slate-800/40 border border-slate-700/50 p-8 rounded-3xl hover:border-blue-500/50 transition-all">
            <h3 className="text-2xl font-bold mb-2">CarPortal</h3>
            <p className="text-slate-400 mb-6 text-sm">Automotive marketplace built with Spring Boot and React. Features real-time filtering and secure authentication.</p>
            <div className="flex flex-wrap gap-2 text-[11px] font-mono">
              <span className="bg-blue-500/10 text-blue-300 px-2 py-1 rounded">Spring Boot</span>
              <span className="bg-blue-500/10 text-blue-300 px-2 py-1 rounded">MySQL</span>
              <span className="bg-blue-500/10 text-blue-300 px-2 py-1 rounded">Hibernate</span>
            </div>
          </div>

          {/* Project 4: MiniChatGPT */}
          <div className="group bg-slate-800/40 border border-slate-700/50 p-8 rounded-3xl hover:border-emerald-500/50 transition-all">
            <h3 className="text-2xl font-bold mb-2">MiniChatGPT</h3>
            <p className="text-slate-400 mb-6 text-sm">Custom LLM interface with tool integration. Focused on clean UX and responsive message streaming using Java backends.</p>
            <div className="flex flex-wrap gap-2 text-[11px] font-mono">
              <span className="bg-emerald-500/10 text-emerald-300 px-2 py-1 rounded">Java</span>
              <span className="bg-emerald-500/10 text-emerald-300 px-2 py-1 rounded">OpenAI API</span>
              <span className="bg-emerald-500/10 text-emerald-300 px-2 py-1 rounded">Vite</span>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="about" className="relative z-10 py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold italic mb-4">Tech Stack</h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full"></div>
        </div>

        <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
          {[
            { name: 'HTML5', color: 'hover:border-orange-500/50 text-orange-400' },
            { name: 'CSS3', color: 'hover:border-blue-500/50 text-blue-400' },
            { name: 'JavaScript', color: 'hover:border-yellow-500/50 text-yellow-400' },
            { name: 'React', color: 'hover:border-cyan-400/50 text-cyan-400' },
            { name: 'MySQL', color: 'hover:border-blue-600/50 text-blue-500' },
            { name: 'Core Java', color: 'hover:border-red-500/50 text-red-500' },
            { name: 'SpringBoot', color: 'hover:border-green-500/50 text-green-500' }
          ].map((skill) => (
            <div 
              key={skill.name} 
              className={`px-8 py-4 bg-slate-800/40 rounded-2xl border border-slate-700 ${skill.color} transition-all duration-300 hover:-translate-y-2 cursor-default group`}
            >
              <span className="text-lg font-bold tracking-wide group-hover:scale-110 block">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="relative z-10 py-20 text-center border-t border-slate-800 mt-20">
        <h2 className="text-4xl font-bold mb-6">Let's connect.</h2>
        <p className="text-slate-400 mb-8 max-w-md mx-auto">
          I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        <div className="flex justify-center gap-6 items-center">
          {/* Email: mailto link opens default email app */}
          <a href="mailto:mohamedathilmohamedathil61@gmail.com" className="text-blue-400 hover:underline transition">
            Email
          </a>
          
          {/* LinkedIn: target="_blank" opens in new tab */}
          <a 
            href="https://www.linkedin.com/in/mohamed-athil-m-612696248/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BS73qHzbuRferzsAR2IGzBw%3D%3D" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-slate-400 hover:text-white transition"
          >
            LinkedIn
          </a>
          
          {/* GitHub: Fixed structure */}
          <a 
            href="https://github.com/mohamedathil161" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-slate-400 hover:text-white transition"
          >
            GitHub
          </a>
        </div>
        <p className="text-slate-600 text-xs mt-12">© 2026 Developed by MOHAMED ATHIL.</p>
      </footer>
    </div>
  );
}

export default App;