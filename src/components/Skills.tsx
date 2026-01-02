import { Code, Layout, Database, MessageSquare } from 'lucide-react';

function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code,
      skills: ["Java", "Python"],
      color: "blue"
    },
    {
      title: "Front-end Development",
      icon: Layout,
      skills: ["HTML", "CSS"],
      color: "cyan"
    },
    {
      title: "Back-end Development",
      icon: Database,
      skills: ["SQL"],
      color: "blue"
    },
    {
      title: "Soft Skills",
      icon: MessageSquare,
      skills: ["Time Management", "Effective Communication", "Team Work"],
      color: "cyan"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-slate-900 mb-4">
          Skills & Expertise
        </h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto mb-12"></div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-6 hover:shadow-lg transition-all border border-slate-200"
              >
                <div className="w-14 h-14 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  {category.title}
                </h3>
                <div className="space-y-2">
                  {category.skills.map((skill, idx) => (
                    <div
                      key={idx}
                      className="bg-white px-3 py-2 rounded-lg text-slate-700 text-sm font-medium border border-slate-200"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
