const skills = [
  "ReactJS",
  "TailwindCSS",
  "Laravel",
  "PHP",
  "JavaScript",
  "MySQL",
  "Python",
  "Java",
  "Git",
  "REST API",
];

const Skills = () => {
  return (
    <section id="skills" className="section-padding bg-slate-900/40">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12 gradient-text">
          Skills
        </h2>

        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="px-6 py-3 rounded-2xl bg-slate-800 border border-slate-700 hover:border-cyan-400 transition"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;