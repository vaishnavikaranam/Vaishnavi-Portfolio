function Education2() {
  const education = [
    {
      degree: "B.E. Computer Science",
      institution: "Saveetha School of Engineering",
      period: "2021 - 2025",
      cgpa: "8.3"
    },
    {
      degree: "Intermediate (MPC)",
      institution: "Narayana Junior College",
      period: "2019 - 2021",
      cgpa: "9.17"
    },
    {
      degree: "X Standard",
      institution: "ZP High School",
      period: "2018 - 2019",
      cgpa: "8.2"
    }
  ];

  return (
    <section id="education" className="bg-black text-white py-24 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold mb-16 tracking-tight">
          Education
        </h2>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className="border-l-2 border-slate-700 pl-8 py-4 hover:border-slate-500 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-3">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{edu.degree}</h3>
                  <p className="text-slate-400">{edu.institution}</p>
                </div>
                <div className="text-right">
                  <p className="text-slate-500 text-sm mb-2">{edu.period}</p>
                  <div className="inline-block px-4 py-2 bg-slate-900 border border-slate-700 rounded">
                    <p className="text-white font-semibold">CGPA: {edu.cgpa}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education2;
