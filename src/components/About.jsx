const About = () => {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
            alt="profile"
            className="rounded-3xl border border-slate-800"
          />
        </div>

        <div>
          <h2 className="text-4xl font-bold mb-6 gradient-text">
            About Me
          </h2>

          <p className="text-slate-300 leading-relaxed text-lg">
            Fresh Graduate in Bachelor of Computer Science (Software Engineering)
            from Universiti Tun Hussein Onn Malaysia with internship experience
            in full-stack web development.
          </p>

          <p className="text-slate-400 mt-6 leading-relaxed">
            Passionate about building modern systems, responsive websites,
            and solving real-world problems through technology.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;