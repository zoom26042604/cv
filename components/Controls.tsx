const petal = 'M20 20C10 14 12 3 20 3S30 14 20 20Z';
const seasons = [
  {
    id: 'spring',
    name: 'Printemps',
    art: (
      <>
        {[0, 72, 144, 216, 288].map((turn) => (
          <path key={turn} className="pink" transform={`rotate(${turn} 20 20)`} d={petal} />
        ))}
        <circle className="gold" cx="20" cy="20" r="5" />
      </>
    ),
  },
  {
    id: 'summer',
    name: 'Été',
    art: (
      <>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((turn) => (
          <path key={turn} className="gold" transform={`rotate(${turn} 20 20)`} d="M17 9L20 1L23 9Z" />
        ))}
        <circle className="gold" cx="20" cy="20" r="9" />
      </>
    ),
  },
  {
    id: 'autumn',
    name: 'Automne',
    art: (
      <>
        <path className="rust" d="M34 5C14 4 4 14 8 30C24 34 36 24 34 5Z" />
        <path className="vein" d="M4 36L27 12M15 25V16M20 20H29" />
      </>
    ),
  },
  {
    id: 'winter',
    name: 'Hiver',
    art: (
      <>
        {[0, 60, 120].map((turn) => (
          <path key={turn} className="ice" transform={`rotate(${turn} 20 20)`} d="M20 3V37M14 7L20 13L26 7M14 33L20 27L26 33" />
        ))}
      </>
    ),
  },
];
const phases = [
  'nouvelle lune',
  'premier croissant',
  'premier quartier',
  'lune gibbeuse croissante',
  'pleine lune',
  'lune gibbeuse décroissante',
  'dernier quartier',
  'dernier croissant',
];

export default function Controls() {
  return (
    <header className="controls">
      <div className="seasons" role="group" aria-label="Saison">
        {seasons.map(({ id, name, art }) => (
          <button key={id} type="button" data-pick={id} aria-pressed="false" aria-label={name} title={name}>
            <svg viewBox="0 0 40 40" aria-hidden="true">
              {art}
            </svg>
          </button>
        ))}
      </div>
      <button type="button" data-light-switch data-day="Passer au jour" data-night="Passer à la nuit" data-phases={phases.join('|')} aria-label="Passer à la nuit">
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <g className="day-icon">
            <circle className="gold" cx="20" cy="20" r="8" />
            <path d="M20 3V8M20 32V37M3 20H8M32 20H37M8 8L11.5 11.5M28.5 28.5L32 32M32 8L28.5 11.5M11.5 28.5L8 32" />
          </g>
          <path className="night-icon" d="M25 5A16 16 0 1 0 35 27A13 13 0 0 1 25 5Z" />
        </svg>
      </button>
      <button type="button" className="pause" data-pause aria-pressed="false" aria-label="Arrêter les animations" title="Arrêter les animations">
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path className="bars-icon" d="M10 8H17V32H10ZM23 8H30V32H23Z" />
          <path className="play-icon" d="M12 7L32 20L12 33Z" />
        </svg>
      </button>
    </header>
  );
}
