import { ArrowRight, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="status-badge">
            <span className="status-dot" aria-hidden="true" />
            <span>{portfolioData.badgeText}</span>
          </div>

          <h1 className="hero-title">{portfolioData.name}</h1>
          <p className="hero-role">{portfolioData.role}</p>
          <p className="hero-bio">{portfolioData.bio}</p>

          <div className="hero-cta-group">
            <a href="#projects" className="btn btn-primary">
              View Projects
              <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <Mail size={18} />
              Get in Touch
            </a>
          </div>
        </div>

        <div className="hero-avatar-wrapper">
          <div
            className="hero-avatar"
            role="img"
            aria-label={`${portfolioData.name} monogram avatar`}
          >
            <span className="hero-avatar-initials">{portfolioData.initials}</span>
            <span className="hero-avatar-sub">{portfolioData.avatarLabel}</span>
          </div>
        </div>
      </div>
    </section>
  );
}