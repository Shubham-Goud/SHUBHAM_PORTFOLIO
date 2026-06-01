import { useState, useEffect } from 'react';
import {
  FaDownload,
  FaGithub,
  FaLinkedin,
  FaChevronDown,
} from 'react-icons/fa';
import { hero, about, skills, experience, projects, publications, certifications, contact } from './data/content';
import SectionHeading from './components/SectionHeading';
import ProjectCard from './components/ProjectCard';
import PublicationCard from './components/PublicationCard';
import CertificationCard from './components/CertificationCard';
import ExperienceCard from './components/ExperienceCard';
import SkillBadge from './components/SkillBadge';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isEntryOpen, setIsEntryOpen] = useState(true);

  useEffect(() => {
    const elements = document.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isEntryOpen) {
      const heroVideo = document.getElementById('hero-video');
      if (heroVideo) {
        heroVideo.muted = false;
        heroVideo.loop = false;
        heroVideo
          .play()
          .catch(() => {
            // allow fallback if browser still blocks autoplay
          });
      }
    }
  }, [isEntryOpen]);

  const handleEnterExperience = () => {
    setIsEntryOpen(false);
  };

  const heroSuffix = hero.title.includes('AI Developer')
    ? hero.title.split('AI Developer')[1]
    : '';

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-container section-container">
          <a href="#hero" className="brand-logo">{hero.name}</a>

          <button
            className={`nav-toggle ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
            <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>

          <a href="#contact" className="header-cta">Hire me</a>
        </div>
      </header>

      <main>
        <section id="hero" className="hero">
          <video id="hero-video" className="hero-video" playsInline preload="auto" autoPlay>
            <source src={hero.introVideo} type="video/mp4" />
          </video>
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <div className="hero-copy animate-on-scroll">
              <p className="hero-eyebrow">AI DEVELOPER</p>
              <h1 className="hero-title">
                Building Intelligent
                <br />
                Systems with <span className="accent">AI</span>
              </h1>
              <p className="hero-subtitle">
                AI and Data Science student passionate about Machine Learning,
                NLP, Automation, and building real-world intelligent products.
              </p>

              <div className="hero-actions">
                <a href={hero.resumeUrl} className="btn btn-primary" download>
                  <FaDownload /> Download Resume
                </a>
                <a href="#projects" className="btn btn-secondary">
                  Explore Work
                </a>
                <span className="hero-hint">Scroll to explore ↓</span>
              </div>
            </div>

            <div className="hero-hud">
              <span className="hud-item hud-left" id="hud-time">00:00</span>
              <span className="hud-item hud-center">{hero.name}</span>
              <span className="hud-item hud-right">Est. 2024</span>
            </div>
          </div>

          {isEntryOpen && (
            <div className="splash-gate" onClick={handleEnterExperience}>
              <div className="splash-card">
                <h2 className="splash-title">Welcome to Shubham Goud</h2>
                <p className="splash-copy">
                  Tap anywhere to enter the site with sound-enabled video and cinematic motion.
                </p>
                <button className="splash-button" type="button">
                  Enter Experience
                </button>
              </div>
            </div>
          )}
        </section>

        <section id="about" className="section section-about animate-on-scroll">
          <div className="section-container about-grid">
            <div className="about-copy">
              <p className="section-eyebrow">About</p>
              <h2 className="section-title">Built for bold AI experiences.</h2>
              <p className="section-text">{about.summary}</p>
              <div className="about-highlights">
                {about.highlights.map((item) => (
                  <p key={item} className="about-highlight">{item}</p>
                ))}
              </div>
            </div>

            <div className="about-terminal">
              <p className="terminal-label">// AI experience snapshot</p>
              <div className="terminal-card">
                <p className="terminal-line terminal-comment">// Shubham builds modern AI products</p>
                <p className="terminal-line">
                  <span className="terminal-keyword">const</span> stack = [
                  <span className="terminal-value">'Python'</span>,
                  <span className="terminal-value">'ML'</span>,
                  <span className="terminal-value">'NLP'</span>
                  ];
                </p>
                <p className="terminal-line">
                  <span className="terminal-keyword">const</span> focus = <span className="terminal-value">'automation'</span>;
                </p>
                <p className="terminal-line terminal-comment">// Product design, data systems, and growth-ready engineering</p>
              </div>
            </div>
          </div>
        </section>
        <SectionHeading id="skills" title="Skills" subtitle="Technical capabilities across AI, data, and product development." />
        <section className="section section-skills animate-on-scroll">
          <div className="section-container">
            <div className="skills-grid">
              {skills.map((skill) => (
                <div key={skill.category} className="skill-group">
                  <p className="skill-group-label">{skill.category}</p>
                  <div className="skill-pill-row">
                    {skill.items.map((item) => (
                      <SkillBadge key={item} label={item} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <SectionHeading id="experience" title="Experience" subtitle="Internships and AI-focused professional exposure." />
        <section className="section section-experience animate-on-scroll">
          <div className="section-container experience-grid">
            {experience.map((item) => (
              <ExperienceCard key={item.role} item={item} />
            ))}
          </div>
        </section>

        <SectionHeading id="projects" title="Things I've built" subtitle="AI products and web experiences built with modern tooling." />
        <section className="section section-projects animate-on-scroll">
          <div className="section-container project-grid">
            {projects.map((project, idx) => (
              <ProjectCard key={project.title} project={project} githubUrl={contact.github} featured={idx === 0} />
            ))}
          </div>
        </section>

        <SectionHeading id="publications" title="Publications" subtitle="Research and product storytelling in AI and data science." />
        <section className="section section-publications animate-on-scroll">
          <div className="section-container project-grid project-grid-2">
            {publications.map((publication) => (
              <PublicationCard key={publication.title} publication={publication} />
            ))}
          </div>
        </section>

        <SectionHeading id="certifications" title="Certifications" subtitle="Verified credentials from industry and academic programs." />
        <section className="section section-certifications animate-on-scroll">
          <div className="section-container project-grid project-grid-3">
            {certifications.map((cert) => (
              <CertificationCard key={`${cert.issuer}-${cert.title}`} cert={cert} />
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section animate-on-scroll">
          <div className="section-container contact-inner">
            <p className="section-eyebrow">Contact</p>
            <h2 className="section-title">Let's build something.</h2>
            <p className="section-text">Ready to collaborate on AI, ML, and product-focused engineering.</p>
            <a href={`mailto:${contact.email}`} className="contact-email">{contact.email}</a>
            <div className="social-links">
              <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <FaGithub />
              </a>
              <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-container footer-inner">
          <p>{hero.name} © 2025</p>
          <p>Built with ♥</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
