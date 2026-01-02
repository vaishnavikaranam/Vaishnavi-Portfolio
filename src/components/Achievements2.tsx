function Achievements2() {
  const achievements = [
    {
      title: "Micronex 24 Certification",
      description: "Certification of Appreciation for Active Participation",
      subtext: "Technical events: Paper Presentation, Robomaze, Technical Connection"
    }
  ];

  const certifications = [
    { title: "Java Programming", issuer: "Great Learning" },
    { title: "Data Analytics", issuer: "CISCO" },
    { title: "Python Programming", issuer: "Great Learning" }
  ];

  return (
    <section className="bg-black text-white py-24 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold mb-16 tracking-tight">
          Achievements
        </h2>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-8">Awards & Recognitions</h3>
          <div className="space-y-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-slate-900 p-8 rounded-lg border border-slate-800">
                <h4 className="text-xl font-bold text-white mb-2">{achievement.title}</h4>
                <p className="text-slate-300 mb-2">{achievement.description}</p>
                <p className="text-slate-500 text-sm">{achievement.subtext}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-white mb-8">Certifications</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-slate-900 p-6 rounded-lg border border-slate-800 text-center">
                <h4 className="text-lg font-bold text-white mb-2">{cert.title}</h4>
                <p className="text-slate-400">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Achievements2;
