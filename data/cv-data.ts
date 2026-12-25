export type Target = 'stage' | 'alternance';

export interface Entry {
  title: string;
  context: string;
  dates: string;
  details: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const targets: Record<Target, { label: string; path: string; pdf: string; title: string; subtitle: string; goal: string }> = {
  stage: {
    label: 'Stage',
    path: '/',
    pdf: '/Nathan_FERRE_CV_Stage.pdf',
    title: 'Stage - Administrateur Systèmes, Réseaux & DevOps',
    subtitle: "Stage alterné de 3 mois minimum, dès que possible. Rythme : 2 semaines en entreprise / 1 semaine à l'école",
    goal: 'Je cherche un stage alterné de 3 mois minimum, dès que possible, en administration systèmes, réseaux ou DevOps.',
  },
  alternance: {
    label: 'Alternance',
    path: '/alternance',
    pdf: '/Nathan_FERRE_CV_Alternance.pdf',
    title: 'Alternance - Administrateur Systèmes, Cloud & DevOps',
    subtitle: "À partir de septembre 2027, contrat de 2 ans. Rythme : 2 semaines en entreprise / 1 semaine à l'école",
    goal: 'Je cherche une alternance de 2 ans à partir de septembre 2027 en administration systèmes, cloud ou DevOps.',
  },
};

export const personal = {
  name: 'Nathan FERRE',
  email: 'contact@nathan-ferre.fr',
  phone: '07 85 90 46 45',
  location: 'Toulouse (31)',
  license: 'Permis B',
  website: 'https://nathan-ferre.fr',
  github: 'zoom26042604',
  linkedin: 'nathan-ferre',
  avatar: '/profile.jpg',
  summary:
    "Étudiant en Bachelor 3 Infrastructure & Réseaux à Ynov Campus Toulouse. En cours, je monte et j'administre des SI virtualisés sous Windows Server et Linux (Active Directory, pfSense, VLAN, sauvegarde Veeam). À côté, je fais tourner mon propre cluster Kubernetes (K3s) sur un VPS, déployé en GitOps avec Argo CD.",
};

export const projects: Entry[] = [
  {
    title: 'Homelab personnel - Cluster Kubernetes (K3s)',
    context: 'Projet personnel',
    dates: 'Janv. 2024 - Présent',
    details: [
      'Mes applications tournent sur K3s, sur un VPS Debian. Chaque modification passe par Git, puis Argo CD la déploie (Helm, GitOps).',
      'Monitoring avec Grafana et Prometheus, suivi de disponibilité avec Uptime Kuma, Traefik en reverse proxy et certificats HTTPS.',
    ],
  },
  {
    title: "Système d'information d'entreprise virtualisé - Nordis Distribution",
    context: 'Projet académique - Ynov Campus Toulouse',
    dates: 'Oct. 2026 - Nov. 2026',
    details: [
      'SI complet pour une entreprise fictive de 5 services : 6 VLAN filtrés par pfSense, Active Directory, DNS, DHCP, GPO et WSUS sous Windows Server 2025.',
      "Serveur de fichiers avec Storage Spaces et quotas, serveur Debian joint au domaine (RAID 1, LVM, journaux centralisés), rédaction du dossier d'exploitation.",
      'En parallèle (TP stockage et sauvegarde) : NAS Synology virtualisé, choix du RAID, cible iSCSI, sauvegardes Veeam et Windows Server Backup.',
    ],
  },
  {
    title: 'Infrastructure réseau sécurisée multi-sites',
    context: 'Projet académique - Ynov Campus Toulouse',
    dates: 'Mars 2026 - Juin 2026',
    details: [
      "Interconnexion des sites par VPN IPsec, segmentation en VLAN, droits AGDLP / NTFS au moindre privilège, schéma réseau et plan d'adressage.",
    ],
  },
  {
    title: 'Asteria - Plateforme de jeu de rôle en ligne',
    context: 'Projet étudiant en équipe (YDAYS) - Ynov Campus Toulouse',
    dates: 'Sept. 2025 - Présent',
    details: [
      "Je m'occupe de l'infrastructure : architecture cible, comparatif d'hébergeurs VPS, budget et documentation. J'ai aussi développé le site vitrine en Angular, conteneurisé avec Docker et Nginx.",
    ],
  },
];

export const experience: Entry[] = [
  {
    title: 'Initiateur fédéral de tennis',
    context: 'Tennis Club Aussonne - Aussonne (31)',
    dates: 'Sept. 2023 - Présent',
    details: [
      "J'encadre chaque semaine 3 groupes de 4 à 6 joueurs, de tous âges et de tous niveaux. Brevet d'Initiateur Fédéral (FFT).",
    ],
  },
];

export const education: Entry[] = [
  {
    title: 'Bachelor Informatique - Infrastructure & Réseaux',
    context: 'Ynov Campus Toulouse',
    dates: '2024 - 2027',
    details: [
      'En cours (2026 - 2027) : titre RNCP niveau 6 (Bac+3) Administrateur systèmes, réseaux et bases de données (RNCP41996)',
    ],
  },
  {
    title: 'Baccalauréat STI2D',
    context: 'Lycée Saint-Exupéry - Blagnac',
    dates: '2021 - 2024',
    details: [],
  },
];

export const skills: SkillGroup[] = [
  {
    category: 'Systèmes & virtualisation',
    items: ['Linux (Debian, Ubuntu, CentOS, Arch)', 'Windows Server 2025', 'Active Directory', 'GPO', 'DNS', 'DHCP', 'WSUS', 'Proxmox', 'VMware', 'VirtualBox'],
  },
  {
    category: 'Réseaux & sécurité',
    items: ['VLAN', 'DMZ', 'Segmentation réseau', 'Pare-feu pfSense', 'VPN IPsec site-à-site', 'WireGuard', 'Reverse proxy Traefik et Nginx', 'HTTPS', 'TLS', 'Droits AGDLP / NTFS', 'Moindre privilège'],
  },
  {
    category: 'Stockage & sauvegarde',
    items: ['RAID', 'LVM', 'iSCSI', 'NAS Synology', 'Veeam', 'Windows Server Backup', 'Règle 3-2-1'],
  },
  {
    category: 'DevOps & CI/CD',
    items: ['Docker', 'Docker Compose', 'Kubernetes (K3s)', 'Helm', 'Argo CD', 'GitOps', 'Ansible', 'Git', 'GitLab', 'GitHub'],
  },
  {
    category: 'Monitoring & bases de données',
    items: ['Grafana', 'Prometheus', 'Uptime Kuma', 'PostgreSQL', 'MySQL', 'SQL'],
  },
  {
    category: 'Programmation & scripting',
    items: ['Bash', 'PowerShell', 'Python', 'Go (Golang)', 'Java (Spring Boot)', 'JavaScript', 'TypeScript', 'PHP'],
  },
];

export const languages = [
  { name: 'Français', level: 'Langue maternelle', flag: 'fr' },
  { name: 'Anglais', level: 'B2 (professionnel)', flag: 'gb' },
];

export const interests = ['Nouvelles technologies', 'Tennis', 'Sport', 'Lecture', 'Jeux vidéo', 'Nourriture (cuisiner, découvrir de nouveaux plats)'];
