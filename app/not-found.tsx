import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page introuvable - Nathan FERRE' };

export default function NotFound() {
  return (
    <main className="lost">
      <div className="hello lost-words">
        <h1>Page introuvable</h1>
        <p className="actions">
          <Link href="/" className="button">Voir mon CV</Link>
          <a href="https://nathan-ferre.fr" className="plain">Voir mon portfolio</a>
        </p>
      </div>
    </main>
  );
}
