import Entries from './Entries';
import FrameHeight from './FrameHeight';
import Header from './Header';
import Skills from './Skills';
import Toolbar from './Toolbar';
import { education, experience, interests, languages, personal, projects, targets, type Target } from '@/data/cv-data';

export default function CvPage({ target }: { target: Target }) {
  return (
    <main className="cv-container">
      <FrameHeight />
      <Toolbar target={target} />
      <div className="cv-paper" id="cv-content">
        <Header target={target} />
        <div className="cv-summary">
          <section className="cv-section">
            <h2 className="cv-section-title">Profil</h2>
            <p className="cv-entry-description">{personal.summary} {targets[target].goal}</p>
          </section>
        </div>
        <div className="cv-body">
          <div className="cv-column">
            <Entries title="Projets" entries={projects} />
            <Entries title="Expérience professionnelle" entries={experience} />
          </div>
          <div className="cv-column">
            <Skills />
            <Entries title="Formation" entries={education} />
            <section className="cv-section">
              <h2 className="cv-section-title">Langues</h2>
              {languages.map((language) => (
                <div key={language.name} className="cv-language-item">
                  <span className="cv-language-name"><span className={`fi fi-${language.flag} cv-flag`} />{language.name}</span>
                  <span className="cv-language-level">{language.level}</span>
                </div>
              ))}
            </section>
            <section className="cv-section">
              <h2 className="cv-section-title">Centres d&apos;intérêt</h2>
              <div className="cv-skills-grid">
                {interests.map((interest) => (
                  <span key={interest} className="cv-skill-tag">{interest}</span>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
