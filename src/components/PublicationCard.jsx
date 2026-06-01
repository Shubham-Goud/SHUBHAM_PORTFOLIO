function PublicationCard({ publication }) {
  return (
    <article className="project-card publication-card">
      <span className="project-badge">Publication</span>
      <h3 className="project-title">{publication.title}</h3>
      <p className="project-description">{publication.description}</p>
    </article>
  );
}

export default PublicationCard;
