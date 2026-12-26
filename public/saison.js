(() => {
  const root = document.documentElement;
  const read = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const now = new Date();
  const day = (now.getMonth() + 1) * 100 + now.getDate();
  const today = day >= 1221 || day < 320 ? "winter" : day < 621 ? "spring" : day < 922 ? "summer" : "autumn";
  const chosen = read("season");
  root.dataset.today = today;
  root.dataset.season = ["spring", "summer", "autumn", "winter"].includes(chosen) ? chosen : today;
  const light = (() => {
    const rad = Math.PI / 180;
    const d = now.getTime() / 86400000 + 2440587.5 - 2451545;
    const g = (357.529 + 0.98560028 * d) * rad;
    const l = (280.459 + 0.98564736 * d + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * rad;
    const dec = Math.asin(Math.sin(23.437 * rad) * Math.sin(l));
    const asc = Math.atan2(Math.cos(23.437 * rad) * Math.sin(l), Math.cos(l));
    const h = (280.46061837 + 360.98564736629 * d + 1.44) * rad - asc;
    return Math.sin(43.6 * rad) * Math.sin(dec) + Math.cos(43.6 * rad) * Math.cos(dec) * Math.cos(h) > Math.sin(-0.83 * rad) ? "day" : "night";
  })();
  const wanted = read("light");
  root.dataset.light = wanted === "day" || wanted === "night" ? wanted : light;
  if (read("still") === "1") root.dataset.still = "";
})();
