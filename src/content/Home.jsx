import { profile, skillGroups, allProjects } from '../data/profile.js';

const skillCount = skillGroups.reduce((n, g) => n + g.items.length, 0);

const HIGHLIGHTS = [
  {
    value: '2024',
    label: 'Freelancing since',
    note: 'Sites, inventory tools and database-backed apps',
    target: 'experience',
  },
  {
    value: String(skillCount),
    label: 'Skills across 3 areas',
    note: 'Languages, frameworks, cloud and databases',
    target: 'skills',
  },
  {
    value: String(allProjects.length),
    label: 'Projects built',
    note: 'Campus, inventory, restaurant, commuting and game projects',
    target: 'project',
  },
];

function ArrowRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export default function Home({ onNavigate }) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>{profile.location} · Freelancing since 2024</span>
            </div>

            <h1 id="hero-title" className="hero-title">
              {profile.name}
            </h1>

            <p className="hero-subtitle">
              {profile.role}
            </p>

            <p className="hero-lead">
              A web developer with working knowledge of the AWS platform, building practical web apps and aiming for a career in cloud and network engineering.
            </p>

            <div className="hero-actions">
              <a
                className="btn btn-primary"
                href={profile.gmailCompose}
                target="_blank"
                rel="noopener noreferrer"
              >
                Email me
                <span className="visually-hidden"> (opens Gmail in a new tab)</span>
              </a>
              <a
                className="btn btn-secondary"
                href="#project"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('project');
                }}
              >
                <span>See projects</span>
                <ArrowRightIcon />
              </a>
              <a
                className="btn btn-ghost"
                href={profile.githubHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubIcon />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="hero-media">
            <div className="portrait-frame">
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width="320"
                height="320"
                className="portrait-img"
              />
            </div>
          </div>
        </div>

        <ul className="highlights" aria-label="Portfolio highlights">
          {HIGHLIGHTS.map((item) => (
            <li key={item.label}>
              <a
                href={`#${item.target}`}
                className="highlight-card"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.target);
                }}
              >
                <span className="highlight-value">{item.value}</span>
                <span className="highlight-label">{item.label}</span>
                <span className="highlight-note">{item.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
