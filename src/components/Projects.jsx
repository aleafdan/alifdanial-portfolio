const projects = [
  {
    title: "Sistem Rebat",
    description:
      "Laravel-based rebate management system with dashboard and chatbot integration.",
  },
  {
    title: "E-Commerce Inventory System",
    description:
      "Inventory and barcode management system built using PHP and MySQL.",
  },
  {
    title: "Portfolio Website",
    description:
      "Modern responsive portfolio built with React and TailwindCSS.",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-14 gradient-text">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:-translate-y-2 transition duration-300"
            >
              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-slate-400 leading-relaxed">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;