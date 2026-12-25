import { skills } from '@/data/cv-data';

export default function Skills() {
  return (
    <section className="cv-section">
      <h2 className="cv-section-title">Compétences techniques</h2>
      <div className="cv-entries">
        {skills.map((group) => (
          <div key={group.category}>
            <h3 className="cv-skill-category">{group.category}</h3>
            <div className="cv-skills-grid">
              {group.items.map((item) => (
                <span key={item} className="cv-skill-tag">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
