import {
  Mail,
  MapPin,
  ArrowUpRight,
  Download,
} from "lucide-react";

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="section-container">

        {/* Section Heading */}
        <div className="section-heading">
          <span>05 — CONTACT</span>

          <h2>
            Let's build something <strong>great.</strong>
          </h2>

          <p>
            I'm currently looking for internship and entry-level
            opportunities where I can contribute, learn and grow as
            a full-stack developer.
          </p>
        </div>

        {/* Contact Content */}
        <div className="contact-grid">

          {/* Left Side */}
          <div className="contact-intro">

            {/* Email */}
            <div className="contact-card">

              <div className="contact-icon">
                <Mail size={22} />
              </div>

              <div>
                <span>Email</span>

                <a href="mailto:sbhanusumasri@gmail.com">
                  sbhanusumasri@gmail.com
                </a>
              </div>

            </div>

            {/* Location */}
            <div className="contact-card">

              <div className="contact-icon">
                <MapPin size={22} />
              </div>

              <div>
                <span>Location</span>

                <p>
                  Andhra Pradesh, India
                </p>
              </div>

            </div>

            {/* GitHub */}
            <div className="contact-card">

              <div className="contact-github-icon">
                GH
              </div>

              <div>
                <span>GitHub</span>

                <a
                  href="https://github.com/bhanu-developer5161"
                  target="_blank"
                  rel="noreferrer"
                >
                  github.com/bhanu-developer5161
                </a>
              </div>

            </div>

            {/* LinkedIn */}
            <div className="contact-card">

              <div className="contact-linkedin-icon">
                in
              </div>

              <div>
                <span>LinkedIn</span>

                <a
                  href="https://www.linkedin.com/in/satti-bhanu-suma-sri-7294a7380/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn Profile
                </a>
              </div>

            </div>

          </div>

          {/* Right Side */}
          <div className="contact-cta">

            <div className="cta-content">

              <span className="cta-label">
                OPEN TO OPPORTUNITIES
              </span>

              <h3>
                Have a project or opportunity?
              </h3>

              <p>
                Whether you're looking for a developer,
                discussing a project or simply want to connect,
                feel free to reach out.
              </p>

              {/* Get In Touch */}
              <a
                href="mailto:sbhanusumasri@gmail.com"
                className="contact-button"
              >
                Get In Touch
                <ArrowUpRight size={18} />
              </a>

              {/* Resume */}
              <a
                href="/resume.pdf"
                download
                className="resume-button"
              >
                <Download size={17} />
                Download Resume
              </a>

            </div>

          </div>

        </div>

      </div>

      {/* Footer */}
      <footer className="footer">

        <div className="footer-container">

          {/* Logo */}
          <div className="footer-logo">
            Bhanu<span>.</span>
          </div>

          {/* Footer Text */}
          <p>
            Designed & built with React.
          </p>

          {/* Social Links */}
          <div className="footer-social">

            <a
              href="https://github.com/bhanu-developer5161"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              GH
            </a>

            <a
              href="https://www.linkedin.com/in/satti-bhanu-suma-sri-7294a7380/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              in
            </a>

          </div>

        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          © 2026 Bhanu Suma Sri. All rights reserved.
        </div>

      </footer>

    </section>
  );
}

export default Contact;