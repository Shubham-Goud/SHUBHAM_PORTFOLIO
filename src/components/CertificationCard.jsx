function CertificationCard({ cert }) {
  return (
    <article className="project-card certification-card">
      <span className="project-badge">{cert.issuer}</span>
      <h3 className="project-title">{cert.title}</h3>
    </article>
  );
}

export default CertificationCard;
