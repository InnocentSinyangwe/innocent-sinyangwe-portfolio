
import Link from "next/link";
import { notFound } from "next/navigation";

const projects = {
  "ai-digital-assistance": {
    number: "01",
    name: "AI Digital Assistance",
    category: "Artificial Intelligence & Mobile Development",
    description:
      "AI Digital Assistance is a project exploring how artificial intelligence and mobile technology can provide useful digital assistance to users.",
    technologies: ["Flutter", "Python", "FastAPI"],
    role: "Project Developer",
    status: "Under Development",
  },
  "unique-digital-id": {
    number: "02",
    name: "Unique Digital ID",
    category: "Digital Identity Management",
    description:
      "Unique Digital ID is a digital identity system designed to make identity information easier to access and verify through a digital platform.",
    technologies: ["React", "Node.js", "Database Management"],
    role: "Project Developer",
    status: "Under Development",
  },
  "job-hub": {
    number: "03",
    name: "Job-Hub",
    category: "Employment & Digital Opportunities",
    description:
      "Job-Hub is a project focused on connecting job seekers with employment opportunities through a digital platform.",
    technologies: ["Web Development", "JavaScript", "Database Management"],
    role: "Project Developer",
    status: "Project Concept",
  },
  "smartbiz-location": {
    number: "04",
    name: "SmartBiz Location",
    category: "Artificial Intelligence & Business Intelligence",
    description:
      "SmartBiz Location is an AI-based business location selection system designed to help entrepreneurs assess potential business locations using factors such as customer demand, competition, accessibility and nearby facilities.",
    technologies: ["Next.js", "Python", "AI", "Google Maps"],
    role: "Project Developer",
    status: "Under Development",
  },
};

type ProjectSlug = keyof typeof projects;

// Generate all four project pages during the production build.
export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({
    slug,
  }));
}

export default async function ProjectDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!Object.prototype.hasOwnProperty.call(projects, slug)) {
    notFound();
  }

  const project = projects[slug as ProjectSlug];

  return (
    <main className="project-details-page">
      <header className="navbar">
        <div className="container nav-content">
          <Link href="/" className="logo">
            INNOCENT<span>.</span>
          </Link>

          <Link href="/#projects" className="nav-button">
            Back to Projects ↗
          </Link>
        </div>
      </header>

      <section className="project-details-hero">
        <div className="container">
          <p className="eyebrow">
            PROJECT / {project.number}
          </p>

          <h1>{project.name}</h1>

          <p className="project-detail-category">
            {project.category}
          </p>

          <p className="project-detail-description">
            {project.description}
          </p>

          <div className="project-detail-status">
            {project.status}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container project-information">
          <div>
            <p className="eyebrow">PROJECT OVERVIEW</p>
            <h2>About this project</h2>
            <p>
              This project forms part of my journey in software
              development and technology. It gives me an
              opportunity to apply my knowledge, develop practical
              solutions and improve my technical skills.
            </p>
          </div>

          <div>
            <p className="eyebrow">MY CONTRIBUTION</p>
            <h2>My Role</h2>
            <p>{project.role}</p>
          </div>

          <div>
            <p className="eyebrow">TECHNOLOGY</p>
            <h2>Technologies</h2>

            <div className="project-tags">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="project-details-footer">
        <div className="container">
          <h2>Interested in my work?</h2>

          <p>
            Explore my other projects or get in touch.
          </p>

          <div className="hero-actions">
            <Link href="/#projects" className="primary-button">
              View All Projects ↗
            </Link>

            <Link href="/#contact" className="secondary-button">
              Contact Me
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
