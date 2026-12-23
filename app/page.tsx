
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    number: "01",
    name: "AI Digital Assistance",
    slug: "ai-digital-assistance",
    category: "Artificial Intelligence & Mobile Development",
    description:
      "A digital assistance project exploring AI-powered services through a mobile application and backend system.",
    tags: ["Flutter", "Python", "FastAPI"],
  },
  {
    number: "02",
    name: "Unique Digital ID",
    slug: "unique-digital-id",
    category: "Digital Identity Management",
    description:
      "A digital identity system designed to simplify identity verification and access to digital services.",
    tags: ["React", "Node.js", "Database"],
  },
  {
    number: "03",
    name: "Job-Hub",
    slug: "job-hub",
    category: "Employment & Digital Opportunities",
    description:
      "A digital platform concept focused on connecting job seekers with employment opportunities.",
    tags: ["Web Development", "JavaScript", "Database"],
  },
  {
    number: "04",
    name: "SmartBiz Location",
    slug: "smartbiz-location",
    category: "AI & Business Intelligence",
    description:
      "An AI-based business location selection system that helps entrepreneurs assess locations using demand, competition and accessibility.",
    tags: ["Next.js", "Python", "AI", "Google Maps"],
  },
];

const skills = [
  {
    icon: "⌨",
    title: "Python Programming",
    description: "Programming and software development using Python.",
  },
  {
    icon: "◇",
    title: "HTML & CSS",
    description: "Creating and styling structured web pages.",
  },
  {
    icon: "⌘",
    title: "JavaScript Fundamentals",
    description: "Programming fundamentals and interactive web functionality.",
  },
  {
    icon: "▤",
    title: "Database Management Fundamentals",
    description: "Understanding databases, data storage and database operations.",
  },
  {
    icon: "▣",
    title: "Microsoft Office",
    description: "Using Microsoft Office productivity applications.",
  },
  {
    icon: "◈",
    title: "Web Development",
    description: "Building websites and exploring web technologies.",
  },
  {
    icon: "▣",
    title: "Mobile Application Development",
    description: "Exploring the development of mobile applications.",
  },
  {
    icon: "▥",
    title: "Data Analysis Fundamentals",
    description: "Understanding data and basic information analysis.",
  },
  {
    icon: "✳",
    title: "Computer Literacy",
    description: "Using computer systems, software and digital tools.",
  },
];

export default function Home() {
  return (
    <main>
      {/* NAVIGATION */}
      <header className="navbar">
        <div className="container nav-content">
          <a href="#home" className="logo">
            INNOCENT<span>.</span>
          </a>

          <nav className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#education">Education</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>

          <a href="#contact" className="nav-button">
            Let's Talk ↗
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              WELCOME TO MY PORTFOLIO
            </div>

            <p className="eyebrow">HELLO, I'M</p>

            <h1>
              Innocent
              <br />
              <span>Sinyangwe.</span>
            </h1>

            <h2>
              Software Developer <span>&</span> Technology Enthusiast.
            </h2>

            <p className="hero-description">
              I am passionate about technology, software development
              and creating digital solutions that solve real-world
              problems. Explore my work, skills and professional journey.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-button">
                Explore My Work ↗
              </a>

              <a
                href="/Innocent-Sinyangwe-CV.pdf"
                download
                className="secondary-button"
              >
                Download My CV ↓
              </a>
            </div>

            <div className="hero-footer">
              <span>BASED IN ZAMBIA</span>
              <span>CREATIVE THINKER · PROBLEM SOLVER</span>
            </div>
          </div>

          {/* PROFILE CARD */}
          <div className="hero-visual">
            <div className="visual-glow"></div>

            <div className="profile-card">
              <div className="card-top">
                <span>PERSONAL PROFILE</span>
                <span className="online-indicator">● ONLINE</span>
              </div>

              <div
                className="profile-avatar"
                style={{
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <Image
                  src="/profile.jpg"
                  alt="Innocent Sinyangwe"
                  fill
                  priority
                  sizes="110px"
                  style={{
                    objectFit: "cover",
                    objectPosition: "center 20%",
                    borderRadius: "50%",
                  }}
                />
              </div>

              <h3>Innocent Sinyangwe</h3>
              <p>Software Developer</p>

              <div className="profile-divider"></div>

              <div className="profile-detail">
                <span>LOCATION</span>
                <strong>Zambia</strong>
              </div>

              <div className="profile-detail">
                <span>INTEREST</span>
                <strong>Technology & Innovation</strong>
              </div>

              <div className="profile-detail">
                <span>FOCUS</span>
                <strong>Digital Solutions</strong>
              </div>

              <div className="profile-bottom">
                <span>BUILDING THE FUTURE</span>
                <span>✳</span>
              </div>
            </div>

            <div className="floating-tag tag-one">
              ✳ Innovation
            </div>

            <div className="floating-tag tag-two">
              ⌘ Development
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about-section" id="about">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">GET TO KNOW ME</p>
            <h2>
              About <span>Me.</span>
            </h2>
          </div>

          <div className="about-grid">
            <div className="about-number">
              <span>01</span>
              <div className="about-line"></div>
              <p>MY JOURNEY</p>
            </div>

            <div className="about-content">
              <h3>
                Technology is more than writing code.
                It is about creating solutions.
              </h3>

              <p>
                My name is Innocent Sinyangwe. I have a strong
                interest in information technology, software
                development and digital innovation.
              </p>

              <p>
                I enjoy learning new technologies, developing
                applications and exploring how software can
                address everyday challenges. My interests include
                web development, databases, mobile applications
                and artificial intelligence.
              </p>

              <p>
                I believe in continuous learning, practical
                experience and building solutions that make
                a meaningful difference.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="section education-section" id="education">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">MY ACADEMIC BACKGROUND</p>
            <h2>
              My <span>Education.</span>
            </h2>
          </div>

          <div className="education-card">
            <div className="education-icon">🎓</div>

            <div className="education-details">
              <p className="project-category">HIGHER EDUCATION</p>

              <h3>Bachelor's Degree in Computer Science</h3>

              <h4>DMI St. Eugene University</h4>

              <p>
                Academic studies in computer science, software
                development, information technology, databases
                and computing.
              </p>

              <span className="education-status">
                Awaiting Graduation
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* PROFESSIONAL EXPERIENCE */}
      <section className="section experience-section" id="experience">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">MY PROFESSIONAL JOURNEY</p>
            <h2>
              Professional <span>Experience.</span>
            </h2>
          </div>

          <div className="education-card experience-card">
            <div className="education-icon">💻</div>

            <div className="education-details">
              <p className="project-category">INTERNSHIP</p>

              <h3>Software Developer Intern</h3>

              <h4>Robotic City Technologies</h4>

              <p className="experience-year">2024</p>

              <p>
                Gained practical exposure to software development
                in a professional technology environment.
                Developed experience in applying programming
                knowledge and strengthening technical skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section skills-section" id="skills">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">WHAT I CAN DO</p>

            <h2>
              My Technical <span>Skills.</span>
            </h2>

            <p className="section-description">
              My technical knowledge and areas of professional development.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.title}>
                <div className="skill-icon">{skill.icon}</div>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
                <span className="card-arrow">↗</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section projects-section" id="projects">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">SELECTED WORK</p>

            <h2>
              My <span>Projects.</span>
            </h2>

            <p className="section-description">
              Explore some of my software development projects
              and digital solution concepts.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <Link
                href={`/projects/${project.slug}`}
                className="project-link"
                key={project.number}
              >
                <article className="project-card">
                  <div className="project-top">
                    <span>PROJECT / {project.number}</span>
                    <span className="project-symbol">↗</span>
                  </div>

                  <p className="project-category">
                    {project.category}
                  </p>

                  <h3>{project.name}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <p className="project-view">
                    View Project Details →
                  </p>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact-section" id="contact">
        <div className="container contact-content">
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

          <h2>
            Let's create something
            <br />
            <span>meaningful.</span>
          </h2>

          <p>
            I am interested in connecting with people, exploring
            opportunities and working on innovative technology projects.
          </p>

          <div className="social-links">
            <a
              href="https://github.com/InnocentSinyangwe"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/innocent-smooth-a0b76436b"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>

          <a
            href="/Innocent-Sinyangwe-CV.pdf"
            download
            className="primary-button"
          >
            Download My CV ↓
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-content">
          <a href="#home" className="logo">
            INNOCENT<span>.</span>
          </a>

          <p>
            Designed and developed by Innocent Sinyangwe.
          </p>

          <div className="footer-socials">
            <a
              href="https://github.com/InnocentSinyangwe"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/innocent-smooth-a0b76436b"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>

          <a href="#home" className="back-top">
            Back to top ↑
          </a>
        </div>
      </footer>
    </main>
  );
}
