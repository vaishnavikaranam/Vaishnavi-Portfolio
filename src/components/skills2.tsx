function Skills2() {
  const skills = {
    "Programming": ["Java", "Python"],
    "Frontend": ["HTML", "CSS"],
    "Database": ["SQL"],
    "Soft Skills": ["Time Management", "Communication", "Teamwork"]
  };

  return (
    <section id="skills" className="bg-slate-950 text-white py-24 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold mb-16 tracking-tight">
          Skills
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="bg-slate-900 p-6 rounded-lg border border-slate-800">
              <h3 className="text-white font-bold mb-4 text-lg">{category}</h3>
              <div className="space-y-3">
                {items.map((skill) => (
                  <div key={skill} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-slate-500 rounded-full"></div>
                    <span className="text-slate-300">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills2;
