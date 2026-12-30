import { Cpu } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About &amp; Skills</h2>
          <p className="section-subtitle">
            A quick snapshot of my background, focus areas, and technical toolkit.
          </p>
        </div>

        <div className="about-grid">
          <div className="card">
            <div className="about-text">
              {portfolioData.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="about-highlights">
              {portfolioData.highlights.map((item) => (
                <div key={item.label} className="highlight-item">
                  <span className="highlight-label">{item.label}</span>
                  <span className="highlight-value">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="skills-groups">
              {portfolioData.skillGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="skill-group-title">
                    <Cpu size={16} aria-hidden="true" />
                    {group.title}
                  </h3>
                  <div className="skill-tags">
                    {group.items.map((skill) => (
                      <span key={skill} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}