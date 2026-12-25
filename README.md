### cv.nathan-ferre.fr

Ce site affiche mes deux CV en PDF : celui pour un [stage](https://cv.nathan-ferre.fr) et celui pour une [alternance](https://cv.nathan-ferre.fr/alternance). Il est fait avec Next.js, TypeScript et Tailwind CSS.

La source des CV est sur la branche [`master`](https://github.com/zoom26042604/cv).

### Le lancer

```bash
git clone -b site https://github.com/zoom26042604/cv.git
cd cv
npm install
npm run dev
```

### Changer les CV

Remplacer les deux PDF dans `public/` en gardant leur nom, puis refaire les images affichées sur la page :

```bash
for cv in public/*.pdf; do pdftocairo -svg "$cv" "${cv%.pdf}.svg"; done
```
