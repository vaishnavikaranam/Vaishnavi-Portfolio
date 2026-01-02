function About2() {
  return (
    <section id="about" className="bg-slate-950 text-white py-24 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold mb-16 tracking-tight">
          About Me
        </h2>

        <div className="grid md:grid-cols-3 gap-16">
          <div className="md:col-span-2">
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              I'm a computer science engineer with a passion for building innovative solutions.
              With a strong foundation in programming and a commitment to continuous learning,
              I'm ready to tackle real-world challenges and contribute meaningfully to projects.
            </p>

            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              My career objective is to work in a professional environment where I can leverage
              my technical skills alongside the latest technologies to achieve organizational goals
              and deliver impactful solutions.
            </p>

            <div className="space-y-4 mt-8">
              <div className="flex items-start gap-4">
                <span className="text-slate-500 font-bold text-2xl">01</span>
                <div>
                  <h3 className="text-white font-semibold mb-2">Goal-Oriented</h3>
                  <p className="text-slate-400">Focused on achieving excellence in every project</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-slate-500 font-bold text-2xl">02</span>
                <div>
                  <h3 className="text-white font-semibold mb-2">Tech Enthusiast</h3>
                  <p className="text-slate-400">Passionate about latest technologies and innovations</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-slate-500 font-bold text-2xl">03</span>
                <div>
                  <h3 className="text-white font-semibold mb-2">Team Player</h3>
                  <p className="text-slate-400">Strong collaborator with excellent communication skills</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 p-8 rounded-lg border border-slate-800 h-fit">
            <h3 className="text-white font-bold mb-6 text-xl">Quick Facts</h3>
            <div className="space-y-6">
              <div>
                <p className="text-slate-500 text-sm uppercase tracking-wider mb-2">Location</p>
                <p className="text-white font-medium">Annamayya, Andhra Pradesh</p>
              </div>
              <div>
                <p className="text-slate-500 text-sm uppercase tracking-wider mb-2">Phone</p>
                <p className="text-white font-medium">+91 7416465035</p>
              </div>
              <div>
                <p className="text-slate-500 text-sm uppercase tracking-wider mb-2">Email</p>
                <a href="mailto:karanamvaishnavi6@gmail.com" className="text-slate-300 hover:text-white transition-colors">
                  karanamvaishnavi6@gmail.com
                </a>
              </div>
              <div>
                <p className="text-slate-500 text-sm uppercase tracking-wider mb-2">Status</p>
                <p className="text-white font-medium">Open for Opportunities</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About2;
