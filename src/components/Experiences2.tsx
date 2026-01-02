function Experience2() {
  return (
    <section className="bg-black text-white py-24 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold mb-16 tracking-tight">
          Experience
        </h2>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-8 md:p-12">
          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div>
                <h3 className="text-3xl font-bold text-white mb-2">Android Developer</h3>
                <p className="text-slate-400 text-lg">National Small Industries Corporation (NSIC)</p>
              </div>
              <span className="text-slate-500 font-medium">Mar 2024 - Apr 2024</span>
            </div>

            <p className="text-slate-300 mb-6 leading-relaxed">
              Completed an internship in Android application development where I gained practical experience
              in building mobile applications and understanding the Android ecosystem.
            </p>

            <div className="space-y-3 mb-8">
              <div className="flex items-start gap-3">
                <span className="text-slate-500 mt-1">→</span>
                <span className="text-slate-300">Learned Kotlin programming language for Android development</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-slate-500 mt-1">→</span>
                <span className="text-slate-300">Implemented UI screens and layouts using Kotlin</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-slate-500 mt-1">→</span>
                <span className="text-slate-300">Understood Android application architecture and lifecycle</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {['Kotlin', 'Android Studio', 'UI Development'].map((tech) => (
                <span key={tech} className="px-4 py-2 bg-slate-800 border border-slate-700 rounded text-sm text-slate-300">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience2;
