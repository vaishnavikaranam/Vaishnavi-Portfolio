import { Target, Zap, Users } from 'lucide-react';

function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-slate-900 mb-4">
          About Me
        </h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto mb-12"></div>

        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-slate-600 text-center mb-12 leading-relaxed">
            I am a Computer Science Engineering student at Saveetha School of Engineering,
            passionate about leveraging technology to solve real-world problems. My career
            objective is to work in a professional environment where I can contribute my
            skills according to the latest technologies and achieve organizational goals.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-xl text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Goal-Oriented</h3>
              <p className="text-slate-600">
                Focused on achieving organizational goals with dedication and commitment
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-xl text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Tech Enthusiast</h3>
              <p className="text-slate-600">
                Always learning and adapting to the latest technologies and trends
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-xl text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Team Player</h3>
              <p className="text-slate-600">
                Strong communication and teamwork skills for collaborative success
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
