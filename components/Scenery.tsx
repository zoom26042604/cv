'use client';

import { useEffect } from 'react';
import { cloud, fir, massif, moonArt, sunArt, wood, type Peak } from '@/world/land';
import { random, ridge, scatter, stone } from '@/world/rough';
import { bank } from '@/world/scenery';
import { changeSeasons, followTheSky, letItFall } from '@/world/season';
import { moonPath } from '@/world/sky';
import { watchPause } from '@/world/still';
import { town, townBox } from '@/world/town';
import Controls from './Controls';

const peaks = (list: number[][]): Peak[] => list.map(([x, y, left, right]) => ({ x, y, left, right }));
const far = peaks([
  [190, 250, 230, 250],
  [470, 214, 260, 270],
  [1690, 232, 240, 260],
  [830, 196, 270, 240],
  [1330, 170, 280, 260],
  [1060, 108, 330, 330],
  [1580, 92, 330, 350],
]);
const near = peaks([
  [180, 96, 260, 260],
  [600, 108, 280, 270],
  [960, 122, 260, 280],
  [1700, 104, 280, 260],
  [1350, 88, 300, 290],
]);
const stars = [[6, 12], [17, 5], [39, 8], [50, 17], [57, 7], [93, 16], [97, 34]];
const next = random('night');
const field = Array.from({ length: 90 }, () => ({
  x: (next() * 100).toFixed(1),
  y: (next() ** 1.4 * 62).toFixed(1),
  r: (0.8 + next() ** 3 * 2).toFixed(1),
}));
const kinds = 5;
const firs = Array.from({ length: kinds }, (_, i) => `<symbol id="fir-${i}" overflow="visible">${fir(`sapin-${i}`)}</symbol>`).join('');
const trees = wood(
  'bois',
  1900,
  [
    { count: 62, low: 58, high: 92, foot: 276, name: 'firs back' },
    { count: 40, low: 92, high: 142, foot: 298, name: 'firs' },
  ],
  kinds,
);
const html = (__html: string) => ({ dangerouslySetInnerHTML: { __html }, suppressHydrationWarning: true });

const sky = {
  far: massif('loin', 440, far),
  near: massif('pres', 300, near) + trees,
  clouds: cloud('nuage-1', 1010, 196, 230) + cloud('nuage-3', 330, 372, 210) + cloud('nuage-2', 1600, 132, 230) + cloud('nuage-4', 820, 92, 170),
  sun: sunArt(),
  moon: moonArt(),
};
const pebbles = scatter('cv', 34)
  .map(({ id, x, y, size, turn }) => `<svg x="${x.toFixed(1)}%" y="${y.toFixed(1)}%" overflow="visible"><path class="pebble" transform="rotate(${turn.toFixed(0)})" d="${stone(id, size)}"/></svg>`)
  .join('');

export default function Scenery() {
  useEffect(() => {
    changeSeasons();
    followTheSky();
    letItFall();
    watchPause();
  }, []);

  return (
    <>
      <div className="scenery" aria-hidden="true">
        <div className="surface" data-surface>
          <div className="sky">
            <svg className="stars" width="100%" height="100%">
              {stars.map(([x, y], i) => (
                <svg key={i} x={`${x}%`} y={`${y}%`} overflow="visible">
                  <path transform={`scale(${[0.6, 0.9, 1.2][i % 3]}) rotate(${i * 17})`} d="M0 -12L3 -3L12 0L3 3L0 12L-3 3L-12 0L-3 -3Z" />
                </svg>
              ))}
            </svg>
            <svg className="night-stars" width="100%" height="100%">
              {field.map(({ x, y, r }, i) => (
                <circle key={i} cx={`${x}%`} cy={`${y}%`} r={r} />
              ))}
            </svg>
            <div className="moon">
              <svg viewBox="-240 -240 480 480">
                <clipPath id="lit">
                  <path data-moon="200" d={moonPath(180, 200)} suppressHydrationWarning />
                </clipPath>
                <circle className="light-ring" r="520" />
                <circle className="light-ring" r="390" />
                <circle className="light-ring" r="286" />
                <circle className="moon-dark" r="200" />
                <g clipPath="url(#lit)">
                  <circle className="moon-lit" r="201" />
                  <g {...html(sky.moon)} />
                </g>
              </svg>
            </div>
            <div className="sun">
              <svg viewBox="-500 -500 1000 1000" {...html(sky.sun)} />
            </div>
            <svg className="clouds" viewBox="0 0 1900 400" preserveAspectRatio="xMidYMin slice" {...html(sky.clouds)} />
          </div>
          <svg className="filters" width="0" height="0" {...html(`<defs>${firs}</defs>`)} />
          <svg className="range far" viewBox="0 0 1900 440" preserveAspectRatio="xMidYMax slice" {...html(sky.far)} />
          <svg className="range mid" viewBox="0 0 1900 300" preserveAspectRatio="xMidYMax slice" {...html(sky.near)} />
          <canvas className="weather" data-weather />
          <div className="ground">
            <svg className="town" viewBox={townBox} {...html(town)} />
            <svg className="turf" viewBox="0 0 1900 60" preserveAspectRatio="none">
              <path className="grass" d={bank('turf', 1900, 60, 90, 11)} />
              <path className="grass-shade" d={bank('turf-low', 1900, 60, 120, 9)} transform="translate(0 26)" />
            </svg>
          </div>
        </div>
        <div className="earth">
          <svg className="cut" viewBox="0 0 2400 90" preserveAspectRatio="none">
            <path className="cut-shade" d={ridge('cv-back', 2400, 90, 60)} />
            <path className="cut-earth" transform="translate(0 26)" d={ridge('cv', 2400, 90, 74)} />
          </svg>
          <svg className="pebbles" width="100%" height="100%" {...html(pebbles)} />
          <div className="shaft">
            <div className="cabin">
              <svg viewBox="0 0 120 170">
                <path className="cage-back" d="M8 26H112V158H8Z" />
                <path className="glow" d="M44 30H76L108 158H12Z" />
                <image href="/nathan.svg" x="12" y="38" width="96" height="120" />
                <path className="cage" d="M8 26V158M112 26V158M8 126H112M34 126V158M60 126V158M86 126V158" />
                <path className="cage-roof" d="M2 28L20 12H100L118 28Z" />
                <path className="cage-floor" d="M2 156H118V168H2Z" />
                <path className="hook" d="M60 0V14" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Controls />
    </>
  );
}
