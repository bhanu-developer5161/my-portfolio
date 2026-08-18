import {
  Code2,
  Database,
  Globe,
  Server,
  GitBranch,
  BarChart3,
} from "lucide-react";

function Skills() {
  const skills = [
    {
      icon: <Code2 size={22} />,
      title: "Python",
      category: "Programming",
      level: "Advanced",
    },
    {
      icon: <Server size={22} />,
      title: "Django",
      category: "Backend",
      level: "Advanced",
    },
    {
      icon: <Globe size={22} />,
      title: "React",
      category: "Frontend",
      level: "Intermediate",
    },
    {
      icon: <Code2 size={22} />,
      title: "JavaScript",
      category: "Frontend",
      level: "Intermediate",
    },
    {
      icon: <Globe size={22} />,
      title: "HTML5",
      category: "Frontend",
      level: "Advanced",
    },
    {
      icon: <Globe size={22} />,
      title: "CSS3",
      category: "Frontend",
      level: "Advanced",
    },
    {
      icon: <Database size={22} />,
      title: "SQL",
      category: "Database",
      level: "Intermediate",
    },
    {
      icon: <Database size={22} />,
      title: "MongoDB",
      category: "Database",
      level: "Intermediate",
    },
    {
      icon: <GitBranch size={22} />,
      title: "Git & GitHub",
      category: "Tools",
      level: "Intermediate",
    },
    {
      icon: <BarChart3 size={22} />,
      title: "NumPy / Pandas",
      category: "Data",
      level: "Intermediate",
    },
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="section-container">

        {/* Section Heading */}
        <div className="section-heading">
          <span>02 — SKILLS</span>

          <h2>
            Tools I use to <strong>build.</strong>
          </h2>

          <p>
            Technologies and tools I use to create responsive,
            practical and modern web applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>

              {/* Icon */}
              <div className="skill-icon">
                {skill.icon}
              </div>

              {/* Skill Information */}
              <div className="skill-info">
                <span>{skill.category}</span>

                <h3>{skill.title}</h3>
              </div>

              {/* Skill Level */}
              <div className="skill-level">
                {skill.level}
              </div>

            </div>
          ))}
        </div>

        {/* Technology Strip */}
        <div className="tech-strip">

          <span>TECH STACK</span>

          <div>
            Python <b>•</b> Django <b>•</b> React <b>•</b>{" "}
            JavaScript <b>•</b> HTML5 <b>•</b> CSS3 <b>•</b>{" "}
            SQL <b>•</b> MongoDB <b>•</b> Git
          </div>

        </div>

      </div>
    </section>
  );
}

export default Skills;