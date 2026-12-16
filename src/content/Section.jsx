export default function Section({ id, eyebrow, title, intro, children }) {
  return (
    <section className="section" id={`sec-${id}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className="section-head">
          {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
          <h2 id={`${id}-title`} className="section-title">{title}</h2>
          {intro && <p className="section-intro">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
