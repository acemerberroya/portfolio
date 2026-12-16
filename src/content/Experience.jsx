import { experiences, affiliations, allProjects } from '../data/profile.js';
import { slug } from '../sections.js';
import Section from './Section.jsx';

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

const projectByName = Object.fromEntries(allProjects.map((p) => [p.name, p]));

export default function Experience({ onNavigate }) {
  return (
    <Section
      id="experience"
      eyebrow="Work History & Affiliations"
      title="Experience"
      intro="Capstone engineering and freelance software delivery, listed in reverse chronological order."
    >
      <div className="exp-stack">
        {experiences.map((exp) => {
          const linked = (exp.projectLinks || [])
            .map((name) => projectByName[name])
            .filter(Boolean);

          return (
            <article key={exp.id} className="card exp-card">
              <div className="exp-header">
                <div>
                  <h3>{exp.title}</h3>
                  <p className="exp-org">
                    {exp.organization} · {exp.location}
                  </p>
                </div>
                <span className="period-pill">{exp.period}</span>
              </div>

              <div className="exp-section">
                <h4 className="micro-heading">Key deliverables</h4>
                <ul className="check-list">
                  {exp.items.map((item) => (
                    <li key={item}>
                      <span className="check-icon">
                        <CheckIcon />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {linked.length > 0 && (
                <div className="exp-section">
                  <h4 className="micro-heading">Related projects</h4>
                  <div className="client-links">
                    {linked.map((p) => (
                      <a
                        key={p.name}
                        href={`#project-${slug(p.name)}`}
                        className="client-link-card"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate?.('project', `project-${slug(p.name)}`);
                        }}
                      >
                        <span className="client-link-title">{p.title || p.name}</span>
                        <span className="client-link-meta">
                          {[p.role, p.date].filter(Boolean).join(' · ')}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </article>
          );
        })}

        {affiliations.length > 0 && (
          <article className="card affiliation-card">
            <h3 className="affiliation-heading">Affiliations</h3>
            <ul className="affiliation-list">
              {affiliations.map((aff) => (
                <li key={aff.organization} className="affiliation-row">
                  <div>
                    <strong>{aff.organization}</strong>
                    <span className="affiliation-role"> · {aff.position}</span>
                  </div>
                  <span className="period-pill">{aff.period}</span>
                </li>
              ))}
            </ul>
          </article>
        )}
      </div>
    </Section>
  );
}
