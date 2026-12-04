import {
  Code2, Database, Globe, Server, GitBranch, BrainCircuit,
  BarChart3,
} from "lucide-react";

function Skills() {
  const groups = [
    { title: "Programming Languages", icon: <Code2 size={21} />, items: ["Python", "JavaScript", "SQL"] },
    { title: "Generative AI & NLP", icon: <BrainCircuit size={21} />, items: ["Generative AI", "LLMs", "RAG", "Prompt Engineering", "NLP", "LangChain", "Embeddings", "Vector Databases", "Deep Learning"] },
    { title: "Frontend Development", icon: <Globe size={21} />, items: ["HTML5", "CSS3", "Bootstrap", "React.js"] },
    { title: "Backend Development", icon: <Server size={21} />, items: ["Django", "Django REST Framework", "FastAPI"] },
    { title: "Databases", icon: <Database size={21} />, items: ["MySQL", "MongoDB"] },
    { title: "AI & Data", icon: <BarChart3 size={21} />, items: ["NumPy", "Pandas", "Matplotlib", "Seaborn"] },
    { title: "Tools & Concepts", icon: <GitBranch size={21} />, items: ["Git", "GitHub", "VS Code", "Vite", "OOP", "REST APIs", "CRUD", "Responsive Design"] },
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <div className="section-heading">
          <span>02 — TECHNICAL SKILLS</span>
          <h2>Technologies I use to <strong>build.</strong></h2>
          <p>My toolkit across full-stack development, Generative AI and data technologies.</p>
        </div>
        <div className="skills-grid">
          {groups.map((group) => (
            <article className="skill-card" key={group.title}>
              <div className="skill-icon">{group.icon}</div>
              <div className="skill-info">
                <span>TECHNOLOGY STACK</span>
                <h3>{group.title}</h3>
                <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
        <div className="tech-strip">
          <span>CORE FOCUS</span>
          <div>Python <b>•</b> Django <b>•</b> React <b>•</b> Generative AI <b>•</b> RAG <b>•</b> LangChain <b>•</b> FastAPI</div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
