import {
  GraduationCap,
  MapPin,
  BriefcaseBusiness,
  Code2,
  BrainCircuit,
  FolderKanban,
} from "lucide-react";

function About() {
  const highlights = [
    {
      icon: <Code2 size={21} />,
      label: "FULL STACK DEVELOPMENT",
      title: "Building web applications",
      description: "Python, Django, Django REST Framework, React and database-driven applications.",
    },
    {
      icon: <BrainCircuit size={21} />,
      label: "GENERATIVE AI",
      title: "Exploring intelligent solutions",
      description: "RAG, LLMs, LangChain, embeddings, prompt engineering and document question answering.",
    },
    {
      icon: <FolderKanban size={21} />,
      label: "PRACTICAL PROJECTS",
      title: "Learning by building",
      description: "RAG Research Assistant, AI Resume Analyzer and Student Management System.",
    },
  ];

  return (
    <section id="about" className="about-section">
      <div className="section-container">
        <div className="section-heading">
          <span>01 — ABOUT ME</span>
          <h2>Building useful apps with <strong>web & AI.</strong></h2>
          <p>A little about my background, technical interests and the work I enjoy building.</p>
        </div>

        <div className="about-intro-card">
          <div className="about-intro-copy">
            <span className="about-eyebrow">HELLO, I'M BHANU</span>
            <h3>Python Full Stack Developer <span>focused on Generative AI.</span></h3>
            <p>
              I'm <strong>Satti Bhanu Suma Sri</strong>, an MCA graduate with hands-on
              experience building web applications and exploring Generative AI.
              I enjoy turning ideas into practical applications, learning new
              technologies and improving my development skills through projects.
            </p>
          </div>
          <div className="about-profile-facts">
            <div><GraduationCap size={18} /><span><small>EDUCATION</small><strong>MCA · 80%</strong></span></div>
            <div><MapPin size={18} /><span><small>LOCATION</small><strong>Andhra Pradesh, India</strong></span></div>
            <div><BriefcaseBusiness size={18} /><span><small>CAREER INTEREST</small><strong>Python Full Stack / GenAI</strong></span></div>
          </div>
        </div>

        <div className="about-highlights-grid">
          {highlights.map((item) => (
            <article className="about-highlight-card" key={item.label}>
              <div className="about-highlight-icon">{item.icon}</div>
              <span>{item.label}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
