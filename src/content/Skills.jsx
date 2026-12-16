import { useState } from 'react';
import {
  skillGroups,
  skillLenses,
  awsServices,
  hardSkills,
  softSkills,
  toolkit,
} from '../data/profile.js';
import Section from './Section.jsx';

const TOOLKIT_GROUPS = ['Frontend', 'Backend', 'Database'];
const DETAIL_TABS = [
  { id: 'hard', label: 'Top 10 Hard Skills' },
  { id: 'toolkit', label: 'Languages & Tools' },
  { id: 'soft', label: 'Soft Skills' },
];

export default function Skills() {
  const [lensId, setLensId] = useState('all');
  const [activeTab, setActiveTab] = useState('hard');

  const lens = skillLenses.find((l) => l.id === lensId) || skillLenses[0];
  const inLens = (item) => !lens.items || lens.items.includes(item);
  const count = lens.items
    ? lens.items.length
    : skillGroups.reduce((n, g) => n + g.items.length, 0);

  return (
    <Section
      id="skills"
      eyebrow="Capabilities"
      title="Skills"
      intro="My technical stack across languages, frameworks, cloud platforms, networking, and databases."
    >
      <div className="skills-core">
        <div className="lens-header">
          <div className="filter-bar" role="group" aria-label="Skill groupings">
            {skillLenses.map((l) => (
              <button
                key={l.id}
                type="button"
                className={`filter-pill ${lensId === l.id ? 'is-active' : ''}`}
                aria-pressed={lensId === l.id}
                onClick={() => setLensId(l.id)}
              >
                {l.name}
              </button>
            ))}
          </div>
          <p className="lens-status" aria-live="polite">
            {lens.items
              ? `${count} skills highlighted`
              : `Showing all ${count} core skills`}
          </p>
        </div>

        <div className="skill-groups-grid">
          {skillGroups.map((group) => (
            <div key={group.id} className="card skill-group-card">
              <h3>{group.name}</h3>
              <ul className="skill-chips">
                {group.items.map((item) => {
                  const active = inLens(item);
                  const awsNote = awsServices[item];
                  return (
                    <li
                      key={item}
                      className={`skill-chip ${active ? 'is-on' : 'is-dim'} ${awsNote ? 'is-aws' : ''}`}
                    >
                      <span className="skill-chip-name">{item}</span>
                      {awsNote && <span className="skill-chip-note">{awsNote}</span>}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="skills-details">
        <div className="tabs-bar" role="tablist" aria-label="Additional skill details">
          {DETAIL_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'is-active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'hard' && (
          <ol className="hard-grid" role="tabpanel">
            {hardSkills.map((skill, idx) => (
              <li key={skill.title} className="card hard-card">
                <span className="hard-rank" aria-hidden="true">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="hard-body">
                  <h4>{skill.title}</h4>
                  <p>{skill.description}</p>
                  {skill.shownIn.length > 0 && (
                    <p className="hard-evidence">
                      <span>Shown in:</span> {skill.shownIn.join(', ')}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        )}

        {activeTab === 'toolkit' && (
          <div className="toolkit-grid" role="tabpanel">
            {TOOLKIT_GROUPS.map((groupName) => {
              const items = toolkit.filter((t) => t.group === groupName);
              if (!items.length) return null;
              return (
                <div key={groupName} className="card toolkit-card">
                  <h4>{groupName}</h4>
                  <ul className="toolkit-list">
                    {items.map((tool) => (
                      <li key={tool.title} className="toolkit-row">
                        <div className="toolkit-row-head">
                          <strong>{tool.title}</strong>
                          {tool.usedIn?.length > 0 && (
                            <span className="toolkit-used">
                              {tool.usedIn.join(', ')}
                            </span>
                          )}
                        </div>
                        {tool.description && (
                          <p className="toolkit-desc">{tool.description}</p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'soft' && (
          <ul className="soft-grid" role="tabpanel">
            {softSkills.map((skill) => (
              <li key={skill.title} className="card soft-card">
                <h4>{skill.title}</h4>
                <p>{skill.evidence}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Section>
  );
}
