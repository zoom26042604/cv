import Image from 'next/image';
import Link from 'next/link';
import FrameHeight from './FrameHeight';

const versions = [
  { label: 'Stage', path: '/', file: '/Nathan_FERRE_CV_Stage', about: 'Trois mois minimum, dès que possible.' },
  { label: 'Alternance', path: '/alternance', file: '/Nathan_FERRE_CV_Alternance', about: 'Deux ans, à partir de septembre 2027.' },
];

export default function CvPage({ path }: { path: string }) {
  const { label, file, about } = versions.find((version) => version.path === path)!;

  return (
    <main>
      <FrameHeight />
      <svg className="scenery" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <circle className="sun" cx="1440" cy="270" r="215" />
        <path className="far" d="M0 640L150 520L270 600L430 470L590 620L760 510L930 630L1110 500L1290 610L1450 520L1600 600V900H0Z" />
        <path className="near" d="M0 760L210 690L420 750L660 680L900 755L1150 690L1380 750L1600 700V900H0Z" />
      </svg>
      <div className="intro">
        <a className="home" href="https://nathan-ferre.fr">nathan-ferre.fr</a>
        <h1>Mon CV</h1>
        <p>{about}</p>
        <a href={`${file}.pdf`} download className="button">Télécharger en PDF</a>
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
    </main>
  );
}
