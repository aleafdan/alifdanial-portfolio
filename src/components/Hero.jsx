import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center section-padding relative">
      <div className="absolute inset-0 from-cyan-500/10 to-transparent blur-3xl"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-4xl relative z-10"
      >
        <p className="text-cyan-400 mb-4 uppercase tracking-widest text-sm">
          Fresh Graduate Software Engineer
        </p>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
          Hi, I'm <span className="gradient-text">Daneal</span>
        </h1>

        <p className="text-slate-300 text-lg md:text-xl leading-relaxed mb-10">
          I build modern web applications using React, Laravel,
          TailwindCSS, and MySQL.
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="#projects"
            className="bg-cyan-500 hover:bg-cyan-400 px-6 py-3 rounded-xl font-semibold transition"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="border border-slate-700 hover:border-cyan-400 px-6 py-3 rounded-xl font-semibold transition"
          >
            Contact Me
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;