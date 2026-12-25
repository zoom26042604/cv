# CV Interactif

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

CV en ligne en deux versions, stage et alternance, chacune avec son PDF.

**[Voir le CV](https://cv.nathan-ferre.fr)**

---

## Fonctionnalités

- **Deux versions** : stage sur `/`, alternance sur `/alternance`
- **PDF** : un fichier par version, dans `public/`
- **Responsive** : adapté à tous les formats d'écran
- **Intégration** : la page envoie sa hauteur au site qui l'affiche dans une iframe

---

## Installation

### Prérequis

- Node.js 18+ ou Bun

### Démarrage

```bash
# Cloner le dépôt
git clone https://github.com/zoom26042604/cv.git
cd cv

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Le CV sera accessible sur [http://localhost:3000](http://localhost:3000)

---

## Stack technique

| Technologie | Rôle |
|-------------|------|
| [Next.js 16](https://nextjs.org/) | Framework React avec App Router |
| [TypeScript](https://www.typescriptlang.org/) | Typage statique |
| [Tailwind CSS](https://tailwindcss.com/) | Framework CSS |
| [Lucide React](https://lucide.dev/) | Icônes |

---

## Structure

```
cv/
├── app/
│   ├── alternance/      # Version alternance
│   ├── globals.css      # Styles
│   ├── layout.tsx       # Structure commune
│   └── page.tsx         # Version stage
├── components/          # En-tête, compétences, projets, barre d'outils
├── data/
│   └── cv-data.ts       # Tout le contenu du CV
└── public/              # Photo et PDF
```

---

## Mettre à jour

1. Modifier `data/cv-data.ts` : `targets` contient ce qui change entre stage et alternance, le reste est commun.
2. Remplacer les deux PDF dans `public/`, sous le même nom.

---

## Scripts

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run start` | Serveur de production |
| `npm run lint` | Vérification ESLint |

---

## Licence

MIT License

---

## Auteur

**Nathan FERRE**

- Site : [nathan-ferre.fr](https://nathan-ferre.fr/cv)
- GitHub : [@zoom26042604](https://github.com/zoom26042604)
- Email : contact@nathan-ferre.fr
