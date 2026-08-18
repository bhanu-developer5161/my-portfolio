import {
  GraduationCap,
  BookOpen,
  Award,
  Code2,
} from "lucide-react";

function Education() {
  return (
    <section id="education" className="education-section">
      <div className="section-container">

        {/* Section Heading */}
        <div className="section-heading">
          <span>04 — EDUCATION & EXPERIENCE</span>

          <h2>
            My <strong>journey.</strong>
          </h2>

          <p>
            My academic background, technical training and continuous
            development journey.
          </p>
        </div>

        {/* Timeline */}
        <div className="timeline">

          {/* MCA */}
          <div className="timeline-item">

            <div className="timeline-dot">
              <GraduationCap size={18} />
            </div>

            <div className="timeline-card">

              <div className="timeline-header">
                <span className="timeline-date">
                  2024 — 2026
                </span>

                <span className="timeline-type">
                  EDUCATION
                </span>
              </div>

              <h3>
                Master of Computer Applications
              </h3>

              <h4>
                S.D. College of Information Technology
              </h4>

              <p>
                Pursuing MCA with a focus on computer science,
                software development and modern web technologies.
              </p>

            </div>

          </div>

          {/* BSc */}
          <div className="timeline-item">

            <div className="timeline-dot">
              <BookOpen size={18} />
            </div>

            <div className="timeline-card">

              <div className="timeline-header">
                <span className="timeline-date">
                  Completed
                </span>

                <span className="timeline-type">
                  EDUCATION
                </span>
              </div>

              <h3>
                B.Sc. Computer Science
              </h3>

              <h4>
                Computer Science
              </h4>

              <p>
                Built a strong foundation in programming,
                databases, computer fundamentals and software
                development.
              </p>

            </div>

          </div>

          {/* Python Full Stack */}
          <div className="timeline-item">

            <div className="timeline-dot">
              <Code2 size={18} />
            </div>

            <div className="timeline-card">

              <div className="timeline-header">
                <span className="timeline-date">
                  Professional Training
                </span>

                <span className="timeline-type">
                  TRAINING
                </span>
              </div>

              <h3>
                Python Full Stack Developer
              </h3>

              <h4>
                Naresh IT Technologies, Hyderabad
              </h4>

              <p>
                Hands-on training in Python, Django, HTML,
                CSS, JavaScript, React, SQL and full-stack
                web application development.
              </p>

            </div>

          </div>

          {/* Self Development */}
          <div className="timeline-item">

            <div className="timeline-dot">
              <Award size={18} />
            </div>

            <div className="timeline-card">

              <div className="timeline-header">
                <span className="timeline-date">
                  Ongoing
                </span>

                <span className="timeline-type">
                  DEVELOPMENT
                </span>
              </div>

              <h3>
                Continuous Learning & Projects
              </h3>

              <h4>
                Self-Driven Development
              </h4>

              <p>
                Building real-world projects, improving frontend
                and backend skills, maintaining GitHub repositories
                and continuously learning modern development practices.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Education;