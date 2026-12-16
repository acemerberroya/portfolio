import { profile, summary, education } from '../data/profile.js';
import Section from './Section.jsx';

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="Overview"
      title="About"
    >
      <div className="about-grid">
        <div className="about-narrative">
          {summary.map((paragraph) => (
            <p key={paragraph.slice(0, 28)}>{paragraph}</p>
          ))}
        </div>

        <aside className="card facts-card" aria-label="Quick facts">
          <dl className="facts-list">
            <div className="fact-row">
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
            </div>
            <div className="fact-row">
              <dt>Education</dt>
              <dd>{education.school}</dd>
            </div>
            <div className="fact-row">
              <dt>Degree</dt>
              <dd>{education.degree}</dd>
            </div>
            <div className="fact-row">
              <dt>Career goal</dt>
              <dd>Cloud and network engineering</dd>
            </div>
            <div className="fact-row">
              <dt>AWS Core</dt>
              <dd>VPC, EC2, S3, Lambda, RDS</dd>
            </div>
          </dl>
        </aside>
      </div>
    </Section>
  );
}
