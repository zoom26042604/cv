import type { Entry } from '@/data/cv-data';

export default function Entries({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <section className="cv-section">
      <h2 className="cv-section-title">{title}</h2>
      <div className="cv-entries">
        {entries.map((entry) => (
          <article key={entry.title} className="cv-project-card">
            <h3 className="cv-entry-title">{entry.title}</h3>
            <div className="cv-entry-meta">
              <span className="cv-entry-subtitle">{entry.context}</span>
              <span className="cv-entry-date">{entry.dates}</span>
            </div>
            {entry.details.length === 1 && <p className="cv-entry-description">{entry.details[0]}</p>}
            {entry.details.length > 1 && (
              <ul className="cv-entry-description">
                {entry.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
