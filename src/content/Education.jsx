import { education, certificates } from '../data/profile.js';
import Section from './Section.jsx';

export default function Education() {
  return (
    <Section
      id="education"
      eyebrow="Background"
      title="Education & Trainings"
      intro="Academic degree and formal trainings, seminars, and workshops."
    >
      <div className="edu-grid">
        <article className="card edu-card">
          <h3 className="edu-card-heading">Education</h3>
          <div className="edu-item">
            <div className="edu-item-meta">
              <span className="edu-level">Tertiary</span>
              <span className="period-pill">{education.period}</span>
            </div>
            <h4 className="edu-school-name">{education.degree}</h4>
            <p className="edu-program">{education.school}</p>
          </div>
        </article>

        <article className="card edu-card">
          <h3 className="edu-card-heading">Trainings, Seminars &amp; Workshops</h3>
          <ul className="certs-list">
            {certificates.map((cert) => (
              <li key={cert.title} className="cert-row">
                <span className="cert-year">{cert.year}</span>
                <div className="cert-info">
                  <span className="cert-name">{cert.title}</span>
                  {cert.issuer && <span className="cert-issuer">{cert.issuer}</span>}
                </div>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </Section>
  );
}
