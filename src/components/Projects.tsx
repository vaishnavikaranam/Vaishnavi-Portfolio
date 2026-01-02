import { Folder } from 'lucide-react';

function Projects() {
  const projects = [
    {
      title: "Secure Data Aggregation Using Optimistic End-to-End Fully Homomorphic Encryption",
      description: "An advanced security project implementing multiple encryption algorithms for calculating malicious nodes energy in distributed systems.",
      technologies: ["Python", "AI & ML", "ECC", "FHE", "Blockchain", "Post Quantum Encryption"],
      highlights: [
        "Implemented four advanced encryption algorithms (ECC, FHE, Blockchain encryption, Post Quantum encryption)",
        "Calculated malicious nodes energy using Python programming",
        "Worked as a key player in the project development",
        "Enhanced data security in distributed systems"
      ],
      image: "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      title: "Development of a Precision Single Seed Sowing Tool for Efficient Agriculture",
      description: "An innovative agricultural tool designed to improve farming efficiency and reduce seed waste for small and marginal farmers.",
      technologies: ["Agricultural Engineering", "Mechanical Design", "IoT"],
      highlights: [
        "Plants each seed at even spacing and correct depth automatically",
        "Leads to faster, healthier plant growth and reduces seed waste",
        "Cost-effective solution using simple local materials",
        "Saves time and reduces manual labor for farmers"
      ],
      image: "https://images.pexels.com/photos/2132171/pexels-photo-2132171.jpeg?auto=compress&cs=tinysrgb&w=400"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-slate-900 mb-4">
          Featured Projects
        </h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto mb-12"></div>

        <div className="max-w-6xl mx-auto space-y-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all border border-slate-200"
            >
              <div className="grid md:grid-cols-5 gap-6">
                <div className="md:col-span-2 h-64 md:h-auto">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="md:col-span-3 p-8">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Folder className="text-white" size={20} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 leading-tight">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-slate-700 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mb-4">
                    <h4 className="font-semibold text-slate-900 mb-2">Key Highlights:</h4>
                    <ul className="space-y-2">
                      {project.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-700 text-sm">
                          <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-white text-blue-700 rounded-lg text-sm font-medium border border-blue-200"
                      >
                        {tech}
                      </span>
                    ))}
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

export default Projects;
