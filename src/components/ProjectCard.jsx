import { Code2, ExternalLink, Folder } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <article className="card project-card">
      <div className="project-top">
        <span className="project-icon" aria-hidden="true">
          <Folder size={20} />
        </span>
        <span className="project-category">{project.category}</span>
      </div>

      <h3 className="project-title">{project.title}</h3>
      <p className="project-description">{project.description}</p>

      <div className="project-tech">
        {project.tech.map((item) => (
          <span key={item} className="tech-pill">
            {item}
          </span>
        ))}
      </div>

      <div className="project-links">
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
            aria-label={`View source code for ${project.title}`}
          >
            <Code2 size={16} />
            Source Code
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
            aria-label={`View live demo of ${project.title}`}
          >
            <ExternalLink size={16} />
            Live Demo
          </a>
        )}
      </div>
    </article>
  );
}