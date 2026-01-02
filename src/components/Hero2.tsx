import { Menu, X, Linkedin, Mail } from 'lucide-react';
import { useState } from 'react';

function Hero2() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-slate-800 rounded-full blur-3xl opacity-20 -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-800 rounded-full blur-3xl opacity-20 -ml-48 -mb-48"></div>

      <nav className="relative z-50 flex items-center justify-between px-6 md:px-12 py-6 border-b border-slate-800">
        <div className="text-2xl font-bold tracking-tighter">
          <span className="text-white">VAISHNAVI</span>
          <span className="text-slate-500">.dev</span>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-400 hover:text-white transition-colors"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`${isOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row absolute md:relative top-full left-0 right-0 md:top-auto md:left-auto md:right-auto bg-black md:bg-transparent border-b md:border-b-0 border-slate-800 gap-8 px-6 md:px-0 py-6 md:py-0 md:gap-12`}>
          {['about', 'education', 'skills', 'projects', 'contact'].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="capitalize text-sm font-medium text-slate-400 hover:text-white transition-colors text-left"
            >
              {item}
            </button>
          ))}
        </div>
      </nav>

      <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-80px)] px-6 md:px-12">
        <div className="max-w-4xl text-center">
          <div className="mb-8">
            <img
              src="https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=300"
              alt="Vaishnavi"
              className="w-32 h-32 mx-auto rounded-full object-cover border-2 border-slate-700"
            />
          </div>

          <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-300 to-slate-500">Vaishnavi</span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-slate-400 mb-8 font-light">
            Computer Science Engineer & Tech Enthusiast
          </h2>

          <p className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto leading-relaxed">
            Fresh graduate ready to contribute skills with cutting-edge technologies
            and drive innovation in professional environments
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="mailto:karanamvaishnavi6@gmail.com"
              className="px-8 py-3 bg-white text-black rounded-lg font-medium hover:bg-slate-100 transition-colors"
            >
              Get In Touch
            </a>
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-3 border border-slate-700 text-white rounded-lg font-medium hover:bg-slate-900 transition-colors"
            >
              View My Work
            </button>
          </div>

          <div className="flex gap-6 justify-center mt-12">
            <a
              href="https://www.linkedin.com/in/vaishnavikaranam/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:karanamvaishnavi6@gmail.com"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 text-center pb-12">
        <p className="text-slate-600 text-sm">Scroll to explore more</p>
        <div className="w-6 h-10 border border-slate-600 rounded-full mx-auto mt-4 flex items-center justify-center">
          <div className="w-1 h-2 bg-slate-600 rounded-full animate-bounce"></div>
        </div>
      </div>
    </div>
  );
}

export default Hero2;
