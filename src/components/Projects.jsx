import {
  GitBranch,
  ExternalLink,
  Sparkles,
  Users,
  Calculator,
  CloudSun,
} from "lucide-react";

function Projects() {
  const projects = [
    {
      icon: <Sparkles size={24} />,
      type: "MAJOR PROJECT",
      title: "AI Resume Analyzer",
      description:
        "A Django-based resume analysis application that extracts resume content, evaluates skills and generates an ATS-style score with missing-skill analysis.",
      tech: [
        "Python",
        "Django",
        "HTML",
        "CSS",
        "JavaScript",
        "SQLite",
      ],
      github: "https://github.com/bhanu-developer5161",
      demo: "https://ai-resume-analzer.onrender.com/",
      featured: true,
    },

    {
      icon: <Users size={24} />,
      type: "MINOR PROJECT",
      title: "Student Management System",
      description:
        "A responsive React dashboard for managing student records, academic information, attendance and subject marks with CRUD functionality.",
      tech: ["React", "JavaScript", "CSS", "Vite"],
      github:
        "https://github.com/bhanu-developer5161/student-management-system",
      demo:
        "https://student-management-system-ten-ochre.vercel.app/",
      featured: true,
    },

    {
      icon: <Calculator size={24} />,
      type: "MINI PROJECT",
      title: "Calculator App",
      description:
        "A clean and responsive calculator application built to practice JavaScript events, functions and DOM manipulation.",
      tech: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/bhanu-developer5161",
      demo: "#",
      featured: false,
    },

    {
      icon: <CloudSun size={24} />,
      type: "MINI PROJECT",
      title: "Weather App",
      description:
        "A responsive weather application that displays weather information using a clean and user-friendly interface.",
      tech: ["HTML", "CSS", "JavaScript", "API"],
      github: "https://github.com/bhanu-developer5161",
      demo: "#",
      featured: false,
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="section-container">

        {/* Section Heading */}
        <div className="section-heading">
          <span>03 — PROJECTS</span>

          <h2>
            Things I've <strong>built.</strong>
          </h2>

          <p>
            A selection of projects that showcase my development skills,
            technical knowledge and practical experience.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">

          {projects.map((project, index) => (
            <article
              className={`project-card ${
                project.featured ? "featured-project" : ""
              }`}
              key={index}
            >

              {/* Project Header */}
              <div className="project-top">

                <div className="project-icon">
                  {project.icon}
                </div>

                <span className="project-type">
                  {project.type}
                </span>

              </div>

              {/* Project Title */}
              <h3>{project.title}</h3>

              {/* Project Description */}
              <p className="project-description">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="project-tech">
                {project.tech.map((item, techIndex) => (
                  <span key={techIndex}>
                    {item}
                  </span>
                ))}
              </div>

              {/* Project Links */}
              <div className="project-links">

                {/* GitHub */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  <GitBranch size={17} />
                  GitHub
                </a>

                {/* Live Demo */}
                {project.demo !== "#" && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link project-live"
                  >
                    <ExternalLink size={17} />
                    Live Demo
                  </a>
                )}

              </div>

            </article>
          ))}

        </div>

        {/* GitHub Footer */}
        <div className="projects-footer">

          <p>
            More projects and coding experiments are available on my GitHub.
          </p>

          <a
            href="https://github.com/bhanu-developer5161"
            target="_blank"
            rel="noreferrer"
            className="view-github"
          >
            View GitHub
            <ExternalLink size={17} />
          </a>

        </div>

      </div>
    </section>
  );
}

export default Projects;