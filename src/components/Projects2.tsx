// removed unused ExternalLink import

function Projects2() {
  const projects = [
    {
      title: "Secure Data Aggregation Using FHE",
      description: "Advanced encryption project implementing multiple algorithms for secure data computation",
      image: "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=500",
      tags: ["Python", "AI/ML", "Cryptography"],
      highlights: [
        "Implemented ECC, FHE, Blockchain, and Post Quantum encryption",
        "Calculated malicious nodes energy using algorithms",
        "Key contributor to project development"
      ]
    },
    {
      title: "Precision Single Seed Sowing Tool",
      description: "Agricultural innovation for efficient farming and seed planting",
      image: "https://images.pexels.com/photos/2132171/pexels-photo-2132171.jpeg?auto=compress&cs=tinysrgb&w=500",
      tags: ["Agricultural Tech", "Innovation", "Engineering"],
      highlights: [
        "Automatic seed planting at precise depth and spacing",
        "Reduces seed waste and manual labor",
        "Affordable solution for small farmers"
      ]
    }
  ];

  return (
    <section id="projects" className="bg-slate-950 text-white py-24 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold mb-16 tracking-tight">
          Projects
        </h2>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <div key={index} className="grid md:grid-cols-2 gap-8 items-center">
              <div className={`${index % 2 === 1 ? 'md:order-2' : ''}`}>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 md:h-96 object-cover rounded-lg"
                />
              </div>

              <div className={`${index % 2 === 1 ? 'md:order-1' : ''}`}>
                <h3 className="text-3xl font-bold text-white mb-4">{project.title}</h3>
                <p className="text-slate-300 text-lg mb-6 leading-relaxed">{project.description}</p>

                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-slate-400">
                        <span className="text-slate-500 mt-1">▸</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-4 py-2 bg-slate-900 border border-slate-700 rounded-full text-sm text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects2;
