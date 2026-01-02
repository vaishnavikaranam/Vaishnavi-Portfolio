import { Award, FileCheck } from 'lucide-react';

function Achievements() {
  const achievements = [
    {
      title: "Certification of Appreciation - Micronex 24",
      description: "Active participation in technical events including Paper Presentation, Robomaze, and Technical Connection"
    }
  ];

  const certifications = [
    {
      title: "Java Programming",
      issuer: "Great Learning",
      icon: "☕"
    },
    {
      title: "Data Analytics",
      issuer: "CISCO",
      icon: "📊"
    },
    {
      title: "Python Programming",
      issuer: "Great Learning",
      icon: "🐍"
    }
  ];

  return (
    <section id="achievements" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-slate-900 mb-4">
          Achievements & Certifications
        </h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto mb-12"></div>

        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <Award className="text-blue-600" size={28} />
              Achievements
            </h3>
            <div className="grid gap-6">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all border border-slate-200"
                >
                  <h4 className="text-xl font-bold text-slate-900 mb-2">
                    {achievement.title}
                  </h4>
                  <p className="text-slate-700">{achievement.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <FileCheck className="text-blue-600" size={28} />
              Certifications
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all border border-slate-200 text-center"
                >
                  <div className="text-5xl mb-4">{cert.icon}</div>
                  <h4 className="text-lg font-bold text-slate-900 mb-2">
                    {cert.title}
                  </h4>
                  <p className="text-blue-600 font-medium">{cert.issuer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Achievements;
