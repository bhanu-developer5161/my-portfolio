import {
  ArrowDown,
  ExternalLink,
  Download,
  Code2,
  Database,
  GitBranch,
} from "lucide-react";

function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-glow glow-one"></div>
      <div className="hero-glow glow-two"></div>

      <div className="hero-container">

        {/* LEFT - INTRODUCTION */}
        <div className="hero-content">

          <div className="availability">
            <span className="status-dot"></span>
            Open to development opportunities
          </div>

          <p className="hero-small-text">
            PYTHON FULL STACK & GENERATIVE AI DEVELOPER
          </p>

          <h1>
           Satti Bhanu
            <br />
            <span>Suma Sri</span>
          </h1>

          <h2>
            I build <span>web apps & AI-powered solutions.</span>
          </h2>

          <p className="hero-description">
            MCA graduate and developer building practical web applications and
            Generative AI solutions with Python, Django, React, LangChain
            and Retrieval-Augmented Generation (RAG).
          </p>

          <div className="hero-buttons">

            <a
              href="#projects"
              className="btn btn-primary"
            >
              View My Projects
              <ArrowDown size={17} />
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              View Resume
              <ExternalLink size={16} />
            </a>

            <a
              href="/resume.pdf"
              download="Satti_Bhanu_Suma_Sri_Resume.pdf"
              className="btn btn-secondary"
              aria-label="Download latest resume PDF"
            >
              Download Resume
              <Download size={16} />
            </a>

          </div>

          <div className="hero-social">

            <a
              href="https://github.com/bhanu-developer5161"
              target="_blank"
              rel="noreferrer"
            >
              <span className="social-text-icon">
                GH
              </span>
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/satti-bhanu-suma-sri-7294a7380/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="social-text-icon">
                IN
              </span>
              LinkedIn
            </a>

          </div>

        </div>

        {/* RIGHT - PROFILE PHOTO */}
        <div className="hero-profile">

          <div className="hero-profile-glow"></div>

          <div className="profile-orbit orbit-one"></div>
          <div className="profile-orbit orbit-two"></div>

          {/* PHOTO */}
          <div className="hero-profile-image">

            <img
              src="/images/profile.jpg"
              alt="Bhanu Suma Sri"
            />

          </div>

          {/* FLOATING SKILLS */}
          <div className="profile-floating-card profile-card-one">
            <Code2 size={17} />
            <span>Python + Django</span>
          </div>

          <div className="profile-floating-card profile-card-two">
            <Database size={17} />
            <span>LLMs + RAG</span>
          </div>

          <div className="profile-floating-card profile-card-three">
            <GitBranch size={17} />
            <span>LangChain + FastAPI</span>
          </div>

        </div>

      </div>

      <div className="scroll-indicator">
        <span></span>
        Scroll to explore
      </div>

    </section>
  );
}

export default Hero;