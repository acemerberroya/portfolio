import { useEffect, useMemo, useState } from 'react';
import { allProjects } from '../data/profile.js';
import { slug } from '../sections.js';
import Section from './Section.jsx';

const FILTERS = [
  { id: 'all', label: 'All projects' },
  { id: 'live', label: 'Live & Playable' },
  { id: 'systems', label: 'Web Systems' },
];

function ExternalLinkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function combinedTags(p) {
  const list = [...(p.techStack || []), ...(p.tags || [])];
  const seen = new Set();
  return list.filter((tag) => {
    const key = tag.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const cs = project.caseStudy;
  const metaRows = [
    ['Role', project.role],
    ['Client', project.client],
    ['Team', project.team],
    ['Adviser', project.adviser],
    ['Timeline', project.date],
  ].filter(([, val]) => Boolean(val));

  const tags = combinedTags(project);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-sheet">
        <div className="modal-header">
          <div>
            {project.badge && (
              <span className={`badge ${project.url ? 'badge-live' : ''}`}>
                {project.badge}
              </span>
            )}
            <h3 id="modal-project-title" className="modal-title">
              {project.title || project.name}
            </h3>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close case study"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="modal-body">
          {project.image && (
            <div className="modal-shot">
              <img
                src={project.image}
                alt={project.imageAlt || `${project.name} screenshot`}
                width="1200"
                height="750"
              />
            </div>
          )}

          {metaRows.length > 0 && (
            <dl className="meta-grid">
              {metaRows.map(([k, v]) => (
                <div key={k} className="meta-item">
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          )}

          {cs.problem && (
            <div className="case-block">
              <h4>The problem</h4>
              <p>{cs.problem}</p>
            </div>
          )}

          {cs.features?.length > 0 && (
            <div className="case-block">
              <h4>Key features</h4>
              <ul className="case-features">
                {cs.features.map((f) => (
                  <li key={f.title}>
                    <strong>{f.title}</strong>
                    <span>{f.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {cs.outcomes?.length > 0 && (
            <div className="case-block">
              <h4>Outcomes</h4>
              <ul className="case-outcomes">
                {cs.outcomes.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
          )}

          {tags.length > 0 && (
            <div className="case-block">
              <h4>Technologies</h4>
              <ul className="tag-list">
                {tags.map((t) => (
                  <li key={t} className="tag">{t}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="modal-footer">
          {project.url && (
            <a
              className="btn btn-primary"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Visit {project.host}</span>
              <ExternalLinkIcon />
            </a>
          )}
          {project.demoUrl && (
            <a
              className="btn btn-primary"
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Play the demo</span>
              <ExternalLinkIcon />
            </a>
          )}
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, highlighted, onOpenCaseStudy }) {
  const id = `project-${slug(project.name)}`;
  const tags = combinedTags(project);
  const visibleTags = tags.slice(0, 6);
  const remainingCount = tags.length - visibleTags.length;

  return (
    <article
      id={id}
      className={`card project-card ${highlighted ? 'is-highlighted' : ''}`}
    >
      {project.image && (
        <div className="project-media">
          <img
            src={project.image}
            alt={project.imageAlt || `${project.name} screenshot`}
            loading="lazy"
            decoding="async"
            width="1200"
            height="750"
          />
        </div>
      )}

      <div className="project-body">
        <div className="project-top">
          <div className="project-heading">
            <h3>{project.name}</h3>
            {project.badge && (
              <span className={`badge ${project.url ? 'badge-live' : project.demoUrl ? 'badge-playable' : ''}`}>
                {project.badge}
              </span>
            )}
          </div>
          {(project.date || project.role) && (
            <p className="project-meta-line">
              {[project.role, project.client, project.date].filter(Boolean).join(' · ')}
            </p>
          )}
        </div>

        {project.title && project.title !== project.name && (
          <p className="project-subtitle">{project.title}</p>
        )}

        {project.stages ? (
          <ol className="pipeline">
            {project.stages.map((s, idx) => (
              <li key={s.id} className="pipeline-step">
                <span className="pipeline-num">{String(idx + 1).padStart(2, '0')}</span>
                <div>
                  <strong>{s.name}</strong>
                  <p>
                    {s.id === 'accuracy' && <span className="metric-highlight">−40% </span>}
                    {s.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="project-desc">
            {project.summary || project.description}
          </p>
        )}

        {visibleTags.length > 0 && (
          <ul className="tag-list" aria-label={project.tagsLabel || 'Technologies'}>
            {visibleTags.map((t) => (
              <li key={t} className="tag">{t}</li>
            ))}
            {remainingCount > 0 && (
              <li className="tag tag-more">+{remainingCount} more</li>
            )}
          </ul>
        )}

        {(project.caseStudy || project.url || project.demoUrl) && (
          <div className="project-actions">
            {project.url && (
              <a
                className="btn btn-primary btn-sm"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Visit site</span>
                <ExternalLinkIcon />
              </a>
            )}
            {project.demoUrl && (
              <a
                className="btn btn-primary btn-sm"
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Play demo</span>
                <ExternalLinkIcon />
              </a>
            )}
            {project.caseStudy && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onOpenCaseStudy(project)}
              >
                Case study
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects({ highlightedProject }) {
  const [filter, setFilter] = useState('all');
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);

  const filteredProjects = useMemo(() => {
    if (filter === 'live') return allProjects.filter((p) => Boolean(p.url || p.demoUrl));
    if (filter === 'systems') return allProjects.filter((p) => !p.demoUrl);
    return allProjects;
  }, [filter]);

  return (
    <Section
      id="project"
      eyebrow="Selected Work"
      title="Projects"
      intro="Systems, web applications, and builds I’ve shipped—along with the problems they solved."
    >
      <div className="filter-bar" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`filter-pill ${filter === f.id ? 'is-active' : ''}`}
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.name}
            project={project}
            highlighted={highlightedProject === `project-${slug(project.name)}`}
            onOpenCaseStudy={setActiveCaseStudy}
          />
        ))}
      </div>

      {activeCaseStudy && (
        <CaseStudyModal
          project={activeCaseStudy}
          onClose={() => setActiveCaseStudy(null)}
        />
      )}
    </Section>
  );
}
