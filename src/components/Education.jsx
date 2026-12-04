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
                  2024 — 2026 · 80%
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
                Completed MCA with 80%, building knowledge in computer applications,
                software development and modern technologies.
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
                  2021 — 2024 · 87.4%
                </span>

                <span className="timeline-type">
                  EDUCATION
                </span>
              </div>

              <h3>
                B.Sc. Computer Science
              </h3>

              <h4>
                S.K.S.D. Kalasala, Adikavi Nannaya University
              </h4>

              <p>
                Built a strong foundation in programming,
                databases, computer fundamentals and software
                development.
              </p>

            </div>

          </div>

          {/* Intermediate */}
          <div className="timeline-item">
            <div className="timeline-dot"><BookOpen size={18} /></div>
            <div className="timeline-card">
              <div className="timeline-header">
                <span className="timeline-date">2019 — 2021 · 91.6%</span>
                <span className="timeline-type">EDUCATION</span>
              </div>
              <h3>Intermediate</h3>
              <h4>SASI Junior College, Tanuku</h4>
            </div>
          </div>

          {/* School */}
          <div className="timeline-item">
            <div className="timeline-dot"><BookOpen size={18} /></div>
            <div className="timeline-card">
              <div className="timeline-header">
                <span className="timeline-date">2019 · 90%</span>
                <span className="timeline-type">EDUCATION</span>
              </div>
              <h3>10th Class</h3>
              <h4>Montessori School</h4>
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
                Naresh i Technologies, Hyderabad
              </h4>

              <p>
                Python Full Stack Developer training covering Python, Django,
                frontend technologies, databases and web application development.
              </p>

            </div>

          </div>

          {/* Internship */}
          <div className="timeline-item">
            <div className="timeline-dot"><Award size={18} /></div>
            <div className="timeline-card">
              <div className="timeline-header">
                <span className="timeline-date">2 Weeks</span>
                <span className="timeline-type">INTERNSHIP</span>
              </div>
              <h3>AI Web Development Intern</h3>
              <h4>InAmigos Foundation</h4>
              <p>Worked on AI and web development tasks and gained practical exposure to applying AI concepts in web-based development activities.</p>
            </div>
          </div>

          {/* Certification */}
          <div className="timeline-item">
            <div className="timeline-dot"><Award size={18} /></div>
            <div className="timeline-card">
              <div className="timeline-header">
                <span className="timeline-date">Professional Certification</span>
                <span className="timeline-type">CERTIFICATION</span>
              </div>
              <h3>Python Full Stack Developer</h3>
              <h4>Naresh i Technologies, Hyderabad</h4>
              <p>Python Full Stack Developer certification listed in my resume.</p>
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