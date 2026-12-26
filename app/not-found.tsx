import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="lost">
      <div className="hello">
        <h1>Page introuvable</h1>
        <p className="actions">
          <Link href="/" className="button">Voir mon CV</Link>
          <a href="https://nathan-ferre.fr" className="plain">Voir mon portfolio</a>
        </p>
      </div>
    </main>
  );
}
