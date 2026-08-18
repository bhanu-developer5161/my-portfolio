import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";

import "./App.css";

function App() {
  return (
    <>
      {/* Navigation */}
      <Navbar />

      {/* Main Portfolio */}
      <main>

        {/* 01 — Home */}
        <Hero />

        {/* 02 — About */}
        <About />

        {/* 03 — Skills */}
        <Skills />

        {/* 04 — Projects */}
        <Projects />

        {/* 05 — Education & Experience */}
        <Education />

        {/* 06 — Contact & Footer */}
        <Contact />

      </main>
    </>
  );
}

export default App;