import { FaGithub } from 'react-icons/fa';

function ProjectCard({ project, githubUrl, featured }) {
  return (
    <article className={`project-card ${featured ? 'featured' : ''}`}>
      <div className="project-card-top">
        <span className="project-badge">{project.badge}</span>
        <p className="project-status">{project.status}</p>
      </div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-description">{project.description}</p>
      <div className="project-tags">
        {project.tags.map((tag) => (
          <span key={tag} className="project-tag">{tag}</span>
        ))}
      </div>
      <div className="project-footer">
        {project.demo ? (
          <a href={project.demo} target="_blank" rel="noreferrer" className="project-link">
            View project →
          </a>
        ) : (
          <span className="project-cta-muted">Coming Soon</span>
        )}
        {githubUrl ? (
          <a href={githubUrl} target="_blank" rel="noreferrer" className="project-icon-link" aria-label="GitHub">
            <FaGithub />
          </a>
        ) : null}
      </div>
    </article>
  );
}

export default ProjectCard;
