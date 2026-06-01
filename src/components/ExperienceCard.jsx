function ExperienceCard({ item }) {
  return (
    <article className="project-card experience-card">
      <div className="experience-card-top">
        <div>
          <h3 className="project-title">{item.role}</h3>
          <p className="project-meta">{item.company}</p>
        </div>
        <span className="project-tag">{item.period}</span>
      </div>
      <p className="project-description">{item.area}</p>
    </article>
  );
}

export default ExperienceCard;
