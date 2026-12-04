import {
  GitBranch,
  ExternalLink,
  Sparkles,
  Users,
  FileSearch,
} from "lucide-react";

const projects = [
  {
    icon: <Sparkles size={24} />,
    category: "GENERATIVE AI",
    badge: "Featured",
    title: "AI Research Assistant (RAG)",
    description:
      'Ask questions about research papers and get answers with page-level source citations. When the documents do not contain the answer, the assistant says “I don’t know” instead of guessing.', 
    tech: ["Python", "LangChain", "LLMs", "Embeddings", "Vector Database", "FastAPI"],
    github: "https://github.com/bhanu-developer5161/rag-research-assistant",
    demo: "https://bhanu-research-assistant.streamlit.app",
  },
  {
    icon: <FileSearch size={24} />,
    category: "PYTHON FULL STACK",
    badge: "Web Application",
    title: "AI Resume Analyzer",
    description:
      "A web application that extracts resume details, compares candidate skills with job requirements and provides an ATS-style score, missing-skill analysis and improvement suggestions.",
    tech: ["Python", "Django", "Django REST Framework", "MySQL", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/bhanu-developer5161/AI-RESUME-ANALZER",
    demo: "https://ai-resume-analzer.onrender.com/",
  },
  {
    icon: <Users size={24} />,
    category: "FRONTEND DEVELOPMENT",
    badge: "React Project",
    title: "Student Management System",
    description:
      "A responsive React dashboard for managing student records and academic information, with CRUD functionality and reusable components.",
    tech: ["React.js", "JavaScript", "HTML5", "CSS3", "Bootstrap", "Vite"],
    github: "https://github.com/bhanu-developer5161/student-management-system",
    demo: "https://student-management-system-ten-ochre.vercel.app/",
  },
];

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        <div className="section-heading">
          <span>03 — FEATURED PROJECTS</span>
          <h2>
            Selected work & <strong>experiments.</strong>
          </h2>
          <p>
            A selection of projects demonstrating my practical work in
            full-stack development and Generative AI.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card featured-project" key={project.title}>
              <div className="project-top">
                <div className="project-icon">{project.icon}</div>
                <div className="project-badges" aria-label="Project category">
                  <span className="project-category-badge">{project.category}</span>
                  <span className="project-status-badge">{project.badge}</span>
                </div>
              </div>

              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>

              <div className="project-tech" aria-label="Technologies used">
                {project.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                  aria-label={`View ${project.title} source code on GitHub`}
                >
                  <GitBranch size={17} /> GitHub
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link project-live"
                    aria-label={`Open ${project.title} live demo`}
                  >
                    <ExternalLink size={17} /> Live Demo
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="projects-footer">
          <p>Explore more of my code and ongoing work.</p>
          <a
            href="https://github.com/bhanu-developer5161"
            target="_blank"
            rel="noopener noreferrer"
            className="view-github"
          >
            View GitHub <ExternalLink size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;
