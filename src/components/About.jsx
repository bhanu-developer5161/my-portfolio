import {
  GraduationCap,
  MapPin,
  BriefcaseBusiness,
  Code2,
} from "lucide-react";

function About() {
  return (
    <section id="about" className="about-section">
      <div className="section-container">

        {/* Section Heading */}
        <div className="section-heading">
          <span>01 — ABOUT ME</span>

          <h2>
            Turning ideas into <strong>web experiences.</strong>
          </h2>

          <p>
            A little bit about who I am, what I do and what I'm
            working towards.
          </p>
        </div>

        {/* About Grid */}
        <div className="about-grid">

          {/* About Text */}
          <div className="about-text">

            <p>
              I'm <strong>Bhanu Suma Sri</strong>, a Python Full Stack
              Developer focused on building modern, responsive and
              user-friendly web applications.
            </p>

            <p>
              I work across both frontend and backend development,
              creating practical applications using{" "}
              <strong>
                Python, Django, React, JavaScript, SQL
              </strong>{" "}
              and MongoDB.
            </p>

            <p>
              I strengthen my development skills through hands-on
              projects, coding practice and continuous learning. I
              also use Git and GitHub to manage and showcase my work.
            </p>

            {/* Highlights */}
            <div className="about-highlights">

              <div className="about-highlight">
                <Code2 size={21} />

                <div>
                  <h4>Full Stack Development</h4>
                  <p>Frontend + Backend</p>
                </div>
              </div>

              <div className="about-highlight">
                <BriefcaseBusiness size={21} />

                <div>
                  <h4>Project Focused</h4>
                  <p>Real-world applications</p>
                </div>
              </div>

            </div>

          </div>

          {/* Information Cards */}
          <div className="about-info">

            {/* Education */}
            <div className="info-card">

              <div className="info-icon">
                <GraduationCap size={22} />
              </div>

              <div>
                <span>EDUCATION</span>

                <h3>MCA</h3>

                <p>
                  S.D. College of Information Technology
                </p>
              </div>

            </div>

            {/* Technical Focus */}
            <div className="info-card">

              <div className="info-icon">
                <Code2 size={22} />
              </div>

              <div>
                <span>TECHNICAL FOCUS</span>

                <h3>Python Full Stack</h3>

                <p>
                  Python • Django • React • JavaScript
                </p>
              </div>

            </div>

            {/* Location */}
            <div className="info-card">

              <div className="info-icon">
                <MapPin size={22} />
              </div>

              <div>
                <span>LOCATION</span>

                <h3>India</h3>

                <p>
                  Open to development opportunities
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default About;