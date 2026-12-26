const rad = Math.PI / 180;
const days = (date: Date) => date.getTime() / 86400000 + 2440587.5 - 2451545;
const home = { latitude: 43.6, longitude: 1.44 };

function sun(d: number) {
  const anomaly = (357.529 + 0.98560028 * d) * rad;
  return {
    anomaly,
    longitude: (280.459 + 0.98564736 * d + 1.915 * Math.sin(anomaly) + 0.02 * Math.sin(2 * anomaly)) * rad,
  };
}

export function sunHeight(date: Date) {
  const d = days(date);
  const { longitude } = sun(d);
  const tilt = 23.437 * rad;
  const declination = Math.asin(Math.sin(tilt) * Math.sin(longitude));
  const ascension = Math.atan2(Math.cos(tilt) * Math.sin(longitude), Math.cos(longitude));
  const hour = (280.46061837 + 360.98564736629 * d + home.longitude) * rad - ascension;
  const latitude = home.latitude * rad;
  return (
    Math.asin(
      Math.sin(latitude) * Math.sin(declination) +
        Math.cos(latitude) * Math.cos(declination) * Math.cos(hour),
    ) / rad
  );
}
export const isDay = (date: Date) => sunHeight(date) > -0.83;

export function moon(date: Date) {
  const d = days(date);
  const { anomaly, longitude } = sun(d);
  const mean = (218.316 + 13.17639648 * d) * rad;
  const own = (134.963 + 13.06499295 * d) * rad;
  const node = (93.272 + 13.22935024 * d) * rad;
  const elongation = (297.85 + 12.19074912 * d) * rad;
  const place =
    mean +
    (6.289 * Math.sin(own) -
      1.274 * Math.sin(own - 2 * elongation) +
      0.658 * Math.sin(2 * elongation) -
      0.186 * Math.sin(anomaly) -
      0.114 * Math.sin(2 * node) +
      0.214 * Math.sin(2 * own)) *
      rad;
  const angle = ((((place - longitude) / rad) % 360) + 360) % 360;
  return { angle, lit: (1 - Math.cos(angle * rad)) / 2, phase: Math.floor(((angle + 22.5) % 360) / 45) };
}

export function moonPath(angle: number, r: number) {
  const waxing = angle <= 180;
  const bulge = Math.cos(angle * rad);
  const outer = waxing ? 1 : 0;
  const crescent = bulge > 0;
  const inner = waxing === crescent ? 0 : 1;
  return `M0 ${-r}A${r} ${r} 0 0 ${outer} 0 ${r}A${Math.max(0.1, Math.abs(bulge) * r).toFixed(1)} ${r} 0 0 ${inner} 0 ${-r}Z`;
}
