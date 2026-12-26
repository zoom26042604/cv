// CV ATS-friendly — Nathan FERRE
// Une seule source, deux CV : la cible est passée en paramètre.
//   mise exec -- typst compile --input cible=stage      cv.typ Nathan_FERRE_CV_Stage.pdf
//   mise exec -- typst compile --input cible=alternance cv.typ Nathan_FERRE_CV_Alternance.pdf
// Règles : 1 colonne, fond blanc, pas d'image/icône/tableau visuel,
// titres de section standards, texte sélectionnable.

#let cible = sys.inputs.at("cible", default: "alternance")
#let stage = cible == "stage"
#assert(cible in ("stage", "alternance"), message: "cible doit valoir stage ou alternance")

#set document(
  title: if stage { "Nathan FERRE - CV Stage Administrateur Systèmes, Réseaux & DevOps" }
         else { "Nathan FERRE - CV Alternance Administrateur Systèmes, Cloud & DevOps" },
  author: "Nathan FERRE",
  keywords: (if stage { "Stage" } else { "Alternance" }, "Infrastructure", "Réseaux", "Cloud", "DevOps", "Linux", "Windows Server", "Kubernetes", "Administrateur systèmes"),
)

#let encre = rgb("#081a1f")
#let petrole = rgb("#13494f")
#let brique = rgb("#a5391a")
#let ivoire = rgb("#f7ecda")
#let lampe = rgb("#ffb45a")
#let titre = "Protest Strike"

#let pic(x, y, large, fonce, clair) = {
  let base = 4.6cm
  let haut = base - y
  place(top + left, polygon(fill: fonce, (x - large, base), (x - large * 0.56, y + haut * 0.52), (x - large * 0.3, y + haut * 0.33), (x, y), (x + large, base)))
  place(top + left, polygon(fill: clair, (x, y), (x + large * 0.27, y + haut * 0.31), (x + large * 0.6, y + haut * 0.56), (x + large, base), (x + large * 0.22, base), (x + large * 0.05, y + haut * 0.6), (x + large * 0.12, y + haut * 0.34)))
  place(top + left, polygon(fill: ivoire, (x, y), (x + large * 0.24, y + haut * 0.28), (x + large * 0.13, y + haut * 0.24), (x + large * 0.08, y + haut * 0.36), (x, y + haut * 0.22), (x - large * 0.1, y + haut * 0.33), (x - large * 0.14, y + haut * 0.22), (x - large * 0.23, y + haut * 0.25)))
}

#let sapin(x, h) = {
  let base = 4.6cm
  for (haut, bas, large) in ((1.0, 0.55, 0.15), (0.78, 0.3, 0.21), (0.52, 0.0, 0.27)) {
    place(top + left, polygon(fill: rgb("#082a30"), (x, base - h * haut), (x - h * large, base - h * bas), (x + h * large, base - h * bas)))
  }
}

#let decor = {
  place(top + left, rect(width: 21cm, height: 4.7cm, fill: petrole))
  for (r, c) in ((2.5cm, "#185056"), (1.8cm, "#1d595f")) {
    place(top + left, dx: 19.1cm - r, dy: 1.6cm - r, circle(radius: r, fill: rgb(c)))
  }
  place(top + left, dx: 18.1cm, dy: 0.6cm, circle(radius: 1cm, fill: rgb("#ff9d4a")))
  place(top + left, dx: 18.3cm, dy: 0.8cm, circle(radius: 0.8cm, fill: rgb("#ffc266")))
  pic(17.1cm, 3.1cm, 1.6cm, rgb("#0f3d43"), rgb("#1f6166"))
  pic(19.6cm, 2.2cm, 2.3cm, rgb("#0c343a"), rgb("#1c5a5c"))
  for (x, h) in ((15.3, 0.6), (15.75, 0.8), (16.2, 0.62), (16.75, 0.85), (17.2, 0.65), (17.75, 0.9), (18.25, 0.68), (18.8, 0.85), (19.3, 0.65), (19.8, 0.95), (20.35, 0.72), (20.8, 0.9)) {
    sapin(x * 1cm, h * 1cm)
  }
  place(top + left, polygon(
    fill: white,
    (-0.1cm, 4.52cm), (2.1cm, 4.34cm), (4.6cm, 4.5cm), (7.2cm, 4.33cm), (9.4cm, 4.55cm), (12.3cm, 4.36cm),
    (14.6cm, 4.52cm), (17.1cm, 4.3cm), (19.2cm, 4.5cm), (21.1cm, 4.35cm), (21.1cm, 5cm), (-0.1cm, 5cm),
  ))
}

#set page(paper: "a4", margin: (x: 1.5cm, top: 0.95cm, bottom: 0.8cm), background: place(top + left, box(width: 21cm, height: 5cm, clip: true, decor)))
#set text(font: "Familjen Grotesk", size: 10pt, lang: "fr", fill: encre, ligatures: false, hyphenate: false)
#set par(justify: false, leading: 0.52em, spacing: 0.6em)
#set list(indent: 0.3em, body-indent: 0.5em, spacing: 0.4em, marker: [-])
#show link: it => it  // pas de couleur ni de soulignement
#set smartquote(enabled: false)

// ---------- Helpers ----------
#let section(title) = {
  block(above: 1.3em, below: 0.68em, text(font: titre, size: 14pt, fill: brique, title))
}

// Ligne titre + date alignée à droite, puis sous-titre
#let entry(title, date, subtitle: none) = {
  grid(
    columns: (1fr, auto),
    text(weight: "bold", size: 10.5pt, title), text(fill: petrole, weight: "bold", date),
  )
  if subtitle != none {
    block(above: 0.3em, below: 0.45em, text(fill: petrole, subtitle))
  }
}

#let skill(cat, items) = [*#cat :* #items \ ]

// ---------- En-tête ----------
#block(height: 3.35cm, width: 100%)[
  #set text(fill: ivoire)
  #set par(leading: 0.62em)
  #block(below: 0.62em, text(font: titre, size: 30pt)[Nathan FERRE])
  #if stage [
    #text(font: titre, size: 14pt, fill: lampe)[Stage - Administrateur Systèmes, Réseaux & DevOps] \
    Stage alterné de 3 mois minimum, dès que possible - Rythme : 2 semaines en entreprise / 1 semaine à l'école \
  ] else [
    #text(font: titre, size: 14pt, fill: lampe)[Alternance - Administrateur Systèmes, Cloud & DevOps] \
    À partir de septembre 2027, contrat de 2 ans - Rythme : 2 semaines en entreprise / 1 semaine à l'école \
  ]
  #v(-0.1em)
  Toulouse (31) | 07 85 90 46 45 | #link("mailto:contact@nathan-ferre.fr")[contact\@nathan-ferre.fr] | Permis B \
  #link("https://nathan-ferre.fr")[nathan-ferre.fr] | #link("https://www.linkedin.com/in/nathan-ferre")[linkedin.com/in/nathan-ferre] | #link("https://github.com/zoom26042604")[github.com/zoom26042604]
]

// ---------- Profil ----------
#section("Profil")
Étudiant en Bachelor 3 Infrastructure & Réseaux à Ynov Campus Toulouse. En cours, je monte et j'administre des SI virtualisés sous Windows Server et Linux (Active Directory, pfSense, VLAN, sauvegarde Veeam). À côté, je fais tourner mon propre cluster Kubernetes (K3s) sur un VPS, déployé en GitOps avec Argo CD.
#if stage [
  Je cherche un stage alterné de 3 mois minimum, dès que possible, en administration systèmes, réseaux ou DevOps.
] else [
  Je cherche une alternance de 2 ans à partir de septembre 2027 en administration systèmes, cloud ou DevOps.
]

// ---------- Compétences ----------
#section("Compétences techniques")
#skill("Systèmes & virtualisation")[Linux (Debian, Ubuntu, CentOS, Arch), Windows Server 2025, Active Directory, GPO, DNS, DHCP, WSUS, Proxmox, VMware, VirtualBox]
#skill("Réseaux & sécurité")[VLAN, DMZ, segmentation réseau, pare-feu pfSense, VPN IPsec site-à-site, WireGuard, reverse proxy Traefik et Nginx, HTTPS, TLS, droits AGDLP / NTFS, moindre privilège]
#skill("Stockage & sauvegarde")[RAID, LVM, iSCSI, NAS Synology, Veeam, Windows Server Backup, règle 3-2-1]
#skill("DevOps & CI/CD")[Docker, Docker Compose, Kubernetes (K3s), Helm, Argo CD, GitOps, Ansible, Git, GitLab, GitHub]
#skill("Monitoring & bases de données")[Grafana, Prometheus, Uptime Kuma, PostgreSQL, MySQL, SQL]
#skill("Programmation & scripting")[Bash, PowerShell, Python, Go (Golang), Java (Spring Boot), JavaScript, TypeScript, PHP]

// ---------- Projets ----------
#section("Projets")
#entry("Homelab personnel - Docker, puis Kubernetes (K3s)", "Janv. 2024 - Présent", subtitle: "Projet personnel")
- Débuts avec Docker et Docker Compose. Depuis 2026, mes applications tournent sur K3s, sur un VPS Debian : chaque modification passe par Git, puis Argo CD la déploie (Helm, GitOps).
- Monitoring avec Grafana et Prometheus, suivi de disponibilité avec Uptime Kuma, reverse proxy Traefik en HTTPS.

#v(0.25em)
#entry("Système d'information d'entreprise virtualisé - Nordis Distribution", "Oct. 2026 - Nov. 2026", subtitle: "Projet académique - Ynov Campus Toulouse")
- SI complet pour une entreprise fictive de 5 services : 6 VLAN filtrés par pfSense, Active Directory, DNS, DHCP, GPO et WSUS sous Windows Server 2025.
- Serveur de fichiers avec Storage Spaces et quotas, serveur Debian joint au domaine (RAID 1, LVM, journaux centralisés), rédaction du dossier d'exploitation.

#v(0.25em)
#entry("Stockage et sauvegarde - NAS Synology et Veeam", "Nov. 2026 - Déc. 2026", subtitle: "Projet académique en binôme - Ynov Campus Toulouse")
NAS Synology virtualisé joint à Active Directory, choix du RAID, cible iSCSI, sauvegardes Windows Server Backup et Veeam. J'ai restauré un serveur complet sur une machine vide et monté un stockage objet S3 avec Docker.

#v(0.25em)
#entry("Infrastructure réseau sécurisée multi-sites", "Mars 2026 - Juin 2026", subtitle: "Projet académique en binôme - Ynov Campus Toulouse")
J'ai réalisé toute l'infrastructure : interconnexion des sites par VPN IPsec, segmentation en VLAN, droits AGDLP / NTFS au moindre privilège, schéma réseau et plan d'adressage.

#v(0.25em)
#entry("Asteria - Plateforme de jeu de rôle en ligne", "Sept. 2025 - Présent", subtitle: "Projet étudiant en équipe (YDAYS) - Ynov Campus Toulouse")
Je m'occupe de l'infrastructure : architecture cible, comparatif d'hébergeurs VPS, budget et documentation. J'ai aussi développé une bonne partie du site vitrine en Angular, dont presque tout le style, conteneurisé avec Docker et Nginx.

// ---------- Expérience ----------
#section("Expérience professionnelle")
#entry("Initiateur fédéral de tennis", "Sept. 2023 - Présent", subtitle: "Tennis Club Aussonne - Aussonne (31)")
J'encadre chaque semaine 3 groupes de 4 à 6 joueurs, de tous âges et de tous niveaux. Brevet d'Initiateur Fédéral (FFT).

// ---------- Formation ----------
#section("Formation")
#entry("Bachelor Informatique - Infrastructure & Réseaux", "2024 - 2027", subtitle: "Ynov Campus Toulouse")
En cours : titre RNCP niveau 6 (Bac+3) Administrateur systèmes, réseaux et bases de données (RNCP41996)
#v(0.2em)
#entry("Baccalauréat STI2D", "2021 - 2024", subtitle: "Lycée Saint-Exupéry - Blagnac")

// ---------- Langues & divers ----------
#section("Langues")
Français : langue maternelle | Anglais : B2 (professionnel)

#section("Centres d'intérêt")
Nouvelles technologies, tennis, sport, lecture, jeux vidéo, nourriture (cuisiner, découvrir de nouveaux plats)
