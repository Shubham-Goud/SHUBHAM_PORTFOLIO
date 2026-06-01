function SectionHeading({ id, title, subtitle }) {
  return (
    <section id={id} className="section-heading animate-on-scroll">
      <div className="section-container section-header">
        <p className="section-eyebrow">{id.toUpperCase()}</p>
        <h2 className="section-title">{title}</h2>
        <p className="section-copy">{subtitle}</p>
      </div>
    </section>
  );
}

export default SectionHeading;
