import { useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Hero2 from './components/Hero2';
import About2 from './components/About2';
import Education2 from './components/Education2';
import Skills2 from './components/skills2';
import Experience2 from './components/Experience2';
import Projects2 from './components/Projects2';
import Achievements2 from './components/Achievements2';
import Contact2 from './components/Contact2';

function App() {
  const [design, setDesign] = useState<'light' | 'dark'>('light');

  const PortfolioLight = () => (
    <div className="min-h-screen bg-white">
      <Hero />
      <About />
      <Education />
      <Skills />
      <Experience />
      <Projects />
      <Achievements />
      <Contact />
    </div>
  );

  const PortfolioDark = () => (
    <div className="min-h-screen bg-black">
      <Hero2 />
      <About2 />
      <Education2 />
      <Skills2 />
      <Experience2 />
      <Projects2 />
      <Achievements2 />
      <Contact2 />
    </div>
  );

  return (
    <div>
      <div className="fixed top-0 right-0 z-50 m-6 flex gap-2">
        <button
          onClick={() => setDesign('light')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            design === 'light'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          }`}
        >
          Light
        </button>
        <button
          onClick={() => setDesign('dark')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            design === 'dark'
              ? 'bg-slate-700 text-white'
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          }`}
        >
          Dark
        </button>
      </div>
      {design === 'light' ? <PortfolioLight /> : <PortfolioDark />}
    </div>
  );
}

export default App;
