import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { GravityStarsBackground } from "./components/animate-ui/components/backgrounds/gravity-stars";

function App() {
  return (
    <div className="bg-slate-950 text-white min-h-screen relative overflow-hidden">
      {/* The GravityStarsBackground is placed at the top level of the app.
        - 'fixed' ensures it stays in the viewport regardless of scrolling.
        - 'inset-0' makes it cover the full width and height.
        - '-z-10' sends it behind your sections and content.
      */}
      <GravityStarsBackground 
        className="fixed inset-0 -z-0" 
        starsCount={120}
        movementSpeed={0.25}
        mouseInfluence={150}
        gravityStrength={80}
        starsOpacity={0.6}
      />

      <Navbar />

      <main className="relative z-10 overflow-x-hidden">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;