import Image from 'next/image';
import Link from 'next/link';

const versions = [
  { label: 'Stage', path: '/', file: '/Nathan_FERRE_CV_Stage', about: 'Trois mois minimum, dès que possible.' },
  { label: 'Alternance', path: '/alternance', file: '/Nathan_FERRE_CV_Alternance', about: 'Deux ans, à partir de septembre 2027.' },
];

export default function CvPage({ path }: { path: string }) {
  const { label, file, about } = versions.find((version) => version.path === path)!;

  return (
    <main>
      <div className="hello">
        <h1>Mon CV</h1>
        <p className="looking">{about}</p>
        <p className="actions">
          <a href={`${file}.pdf`} download className="button">Télécharger en PDF</a>
          <a href={`${file}.pdf`} target="_blank" rel="noopener noreferrer" className="plain large">Lire en grand</a>
          <a href="https://nathan-ferre.fr" className="plain">Voir mon portfolio</a>
        </p>
      </div>
      <div className="desk">
        <nav aria-label="Version du CV">
          {versions.map((version) => (
            <Link key={version.path} href={version.path} aria-current={version.path === path ? 'page' : undefined} scroll={false}>
              {version.label}
            </Link>
          ))}
        </nav>
        <Image className="azrael" unoptimized priority src="/azrael.svg" width={396} height={204} alt="" />
        <a href={`${file}.pdf`} target="_blank" rel="noopener noreferrer" className="sheet" title="Ouvrir le PDF">
          <Image unoptimized priority src={`${file}.svg`} width={595} height={842} alt={`CV ${label} de Nathan FERRE, ouvrir le PDF pour lire le texte`} />
        </a>
      </div>
      <footer>
        <a href="https://nathan-ferre.fr/mentions-legales/">Mentions légales</a>
      </footer>
    </main>
  );
}
