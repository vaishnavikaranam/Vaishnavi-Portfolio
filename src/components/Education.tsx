import { GraduationCap, Calendar } from 'lucide-react';

function Education() {
  const education = [
    {
      degree: "Bachelor of Engineering - Computer Science",
      institution: "Saveetha School of Engineering",
      period: "2021 - 2025",
      cgpa: "8.3",
      location: "Chennai"
    },
    {
      degree: "Intermediate - MPC",
      institution: "Narayana Junior College",
      period: "2019 - 2021",
      cgpa: "9.17",
      location: "Andhra Pradesh"
    },
    {
      degree: "X Standard",
      institution: "ZP High School",
      period: "2018 - 2019",
      cgpa: "8.2",
      location: "Andhra Pradesh"
    }
  ];

  return (
    <section id="education" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-slate-900 mb-4">
          Education
        </h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto mb-12"></div>

        <div className="max-w-4xl mx-auto space-y-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all border border-slate-200"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="text-white" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                      {edu.degree}
                    </h3>
                    <p className="text-blue-600 font-medium mb-2">{edu.institution}</p>
                    <p className="text-slate-600">{edu.location}</p>
                  </div>
                </div>

                <div className="md:text-right flex-shrink-0">
                  <div className="flex items-center gap-2 text-slate-600 mb-2 md:justify-end">
                    <Calendar size={16} />
                    <span>{edu.period}</span>
                  </div>
                  <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-semibold">
                    CGPA: {edu.cgpa}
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

export default Education;
