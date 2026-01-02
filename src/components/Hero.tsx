import { Linkedin, Mail, Phone } from 'lucide-react';

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      <div className="absolute inset-0 bg-grid-slate-200 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.5))] -z-10"></div>

      <div className="container mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-4">
              Hi, I'm <span className="text-blue-600">Vaishnavi</span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-slate-700 mb-6">
              Computer Science Engineer
            </h2>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl">
              A passionate fresher ready to contribute skills with latest technologies
              and achieve organizational goals in a professional environment.
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start mb-8">
              <a
                href="mailto:karanamvaishnavi6@gmail.com"
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Mail size={20} />
                Get In Touch
              </a>
              <a
                href="https://www.linkedin.com/in/vaishnavikaranam/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
              >
                <Linkedin size={20} />
                LinkedIn
              </a>
            </div>

            <div className="flex flex-wrap gap-6 justify-center md:justify-start text-slate-600">
              <div className="flex items-center gap-2">
                <Phone size={18} />
                <span>+91 7416465035</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={18} />
                <span>karanamvaishnavi6@gmail.com</span>
              </div>
            </div>
          </div>

          <div className="flex-shrink-0">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-400 rounded-full blur-2xl opacity-20 animate-pulse"></div>
              <img
                src="https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Vaishnavi Karanam"
                className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-8 border-white shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
