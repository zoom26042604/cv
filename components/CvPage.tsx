import Image from 'next/image';
import Link from 'next/link';
import { Download } from 'lucide-react';
import FrameHeight from './FrameHeight';

const versions = [
  { label: 'Stage', path: '/', file: '/Nathan_FERRE_CV_Stage' },
  { label: 'Alternance', path: '/alternance', file: '/Nathan_FERRE_CV_Alternance' },
];

export default function CvPage({ path }: { path: string }) {
  const { label, file } = versions.find((version) => version.path === path)!;

  return (
    <main className="cv-container">
      <FrameHeight />
      <div className="cv-toolbar">
        <nav className="cv-switch" aria-label="Version du CV">
          {versions.map((version) => (
            <Link key={version.path} href={version.path} aria-current={version.path === path ? 'page' : undefined} scroll={false}>
              {version.label}
            </Link>
          ))}
        </nav>
        <a href={`${file}.pdf`} download className="cv-download-btn">
          <Download size={20} />
          Télécharger en PDF
        </a>
      </div>
      <a href={`${file}.pdf`} target="_blank" rel="noopener noreferrer" className="cv-paper" title="Ouvrir le PDF">
        <Image unoptimized priority src={`${file}.svg`} width={595} height={842} alt={`CV ${label} de Nathan FERRE, ouvrir le PDF pour lire le texte`} />
      </a>
    </main>
  );
}
