import Link from 'next/link';
import { Download } from 'lucide-react';
import { targets, type Target } from '@/data/cv-data';

export default function Toolbar({ target }: { target: Target }) {
  return (
    <div className="cv-toolbar no-print">
      <nav className="cv-switch" aria-label="Version du CV">
        {(Object.keys(targets) as Target[]).map((key) => (
          <Link key={key} href={targets[key].path} aria-current={key === target ? 'page' : undefined} scroll={false}>
            {targets[key].label}
          </Link>
        ))}
      </nav>
      <a href={targets[target].pdf} download className="cv-download-btn">
        <Download size={20} />
        Télécharger en PDF
      </a>
    </div>
  );
}
