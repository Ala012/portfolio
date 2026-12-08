/**
 * All portfolio content in one place, in French and English.
 * Sources: Ala Chaabouni's CV, internship and master reports, and the repositories on github.com/Ala012.
 */

export type Lang = 'fr' | 'en';
export type T = { fr: string; en: string };

export const PROFILE = {
  name: 'Ala Chaabouni',
  email: 'alaachaabouni09@gmail.com',
  phone: '+216 44 178 000',
  city: 'Sfax, Tunisie',
  github: 'https://github.com/Ala012',
  githubHandle: 'Ala012',
  linkedin: 'https://www.linkedin.com/in/ala-chaabouni-64974a317/',
  cv: 'cv/Ala_Chaabouni_CV.pdf',
  photo: 'ala.jpg',
};

export const UI = {
  nav: {
    journey: { fr: 'Parcours', en: 'Education' },
    experience: { fr: 'Expérience', en: 'Experience' },
    projects: { fr: 'Projets', en: 'Projects' },
    skills: { fr: 'Compétences', en: 'Skills' },
    contact: { fr: 'Contact', en: 'Contact' },
    cv: { fr: 'Télécharger mon CV', en: 'Download my CV' },
  },
  hero: {
    hello: { fr: 'Bonjour, je suis', en: "Hi, I'm" },
    roles: [
      { fr: 'Software Engineer', en: 'Software Engineer' },
      { fr: 'Full Stack & IA', en: 'Full Stack & AI' },
      { fr: 'Deep Learning & MLOps', en: 'Deep Learning & MLOps' },
      { fr: 'Élève ingénieur en génie informatique', en: 'Computer engineering student' },
    ],
    intro: {
      fr: "Diplômé en Big Data et analyse de données, je construis des applications web et mobiles de bout en bout, de la base de données à l'interface, et j'y intègre de l'IA : vision par ordinateur, analyse prédictive et mise en production des modèles.",
      en: 'With a degree in Big Data and data analysis, I build web and mobile applications end to end, from the database to the interface, and I bring AI into them: computer vision, predictive analytics and putting models into production.',
    },
    available: { fr: 'Ouvert aux stages et opportunités', en: 'Open to internships and opportunities' },
    seeProjects: { fr: 'Voir mes projets', en: 'See my projects' },
    contactMe: { fr: 'Me contacter', en: 'Contact me' },
    photoAlt: { fr: 'Portrait d’Ala Chaabouni', en: 'Portrait of Ala Chaabouni' },
    terminalHint: {
      fr: 'Mes dépôts publics, du plus récent au plus ancien',
      en: 'My public repositories, newest first',
    },
  },
  domains: [
    { fr: 'Développement web', en: 'Web development' },
    { fr: 'Applications mobiles', en: 'Mobile apps' },
    { fr: 'Deep Learning', en: 'Deep Learning' },
    { fr: 'Business Intelligence', en: 'Business Intelligence' },
    { fr: 'MLOps & DevOps', en: 'MLOps & DevOps' },
    { fr: 'Architecture .NET', en: '.NET architecture' },
    { fr: 'Tests & QA', en: 'Testing & QA' },
  ],
  journey: {
    title: { fr: 'Mon parcours', en: 'My education' },
    lead: {
      fr: 'Des sciences expérimentales au génie informatique, en passant par la data et la recherche en IA.',
      en: 'From experimental sciences to computer engineering, by way of data and AI research.',
    },
    current: { fr: 'En cours', en: 'In progress' },
  },
  experience: {
    title: { fr: 'Expérience professionnelle', en: 'Work experience' },
    lead: {
      fr: 'Trois stages en entreprise à Sfax, de la BI prédictive au développement web.',
      en: 'Three internships in Sfax, from predictive BI to web development.',
    },
  },
  projects: {
    title: { fr: 'Projets', en: 'Projects' },
    lead: {
      fr: 'Mes projets de recherche, de stage et académiques, avec des captures des applications en fonctionnement.',
      en: 'My research, internship and academic projects, with screenshots of the running applications.',
    },
    caseStudies: { fr: 'Études de cas', en: 'Case studies' },
    devops: { fr: 'DevOps & MLOps', en: 'DevOps & MLOps' },
    devopsLead: {
      fr: 'Mise en production, supervision et réentraînement automatique. Captures réelles des tableaux de bord Grafana.',
      en: 'Deployment, monitoring and automatic retraining. Real screenshots of the Grafana dashboards.',
    },
    academic: { fr: 'Projets académiques sur GitHub', en: 'Academic projects on GitHub' },
    open: { fr: "Voir l'étude de cas", en: 'Read the case study' },
    repo: { fr: 'Voir le dépôt', en: 'View repository' },
    screens: { fr: 'captures', en: 'screenshots' },
    zoom: { fr: 'Agrandir la capture', en: 'Enlarge screenshot' },
  },
  skills: {
    title: { fr: 'Compétences', en: 'Skills' },
    lead: {
      fr: 'Les outils que j’utilise au quotidien et ceux que j’ai pratiqués en projet.',
      en: 'The tools I use every day and those I have used in projects.',
    },
    certificates: { fr: 'Certificats', en: 'Certificates' },
    languages: { fr: 'Langues', en: 'Languages' },
    soft: { fr: 'Savoir-être', en: 'Soft skills' },
  },
  contact: {
    title: { fr: 'Travaillons ensemble', en: "Let's work together" },
    lead: {
      fr: 'Un stage, un projet ou simplement une question : écrivez-moi, je réponds rapidement.',
      en: 'An internship, a project or just a question: write to me, I reply quickly.',
    },
    write: { fr: 'M’écrire un e-mail', en: 'Send me an email' },
    copy: { fr: 'Copier l’adresse', en: 'Copy address' },
    copied: { fr: 'Adresse copiée', en: 'Address copied' },
  },
  project: {
    back: { fr: 'Retour aux projets', en: 'Back to projects' },
    context: { fr: 'Le contexte', en: 'Context' },
    features: { fr: 'Ce que fait l’application', en: 'What the app does' },
    stack: { fr: 'Stack technique', en: 'Tech stack' },
    role: { fr: 'Mon travail', en: 'What I did' },
    results: { fr: 'Résultats clés', en: 'Key results' },
    gallery: { fr: 'Captures d’écran', en: 'Screenshots' },
    next: { fr: 'Projet suivant', en: 'Next project' },
    close: { fr: 'Fermer', en: 'Close' },
  },
};

export interface Education {
  years: string;
  title: T;
  school: T;
  detail?: T;
  current?: boolean;
}

export const EDUCATION: Education[] = [
  {
    years: '2020 – 2021',
    title: { fr: 'Baccalauréat sciences expérimentales', en: 'Baccalaureate in experimental sciences' },
    school: { fr: 'Lycée Ali Bourguiba, Mahrès', en: 'Ali Bourguiba High School, Mahres' },
  },
  {
    years: '2021 – 2024',
    title: {
      fr: 'Licence en informatique, Big Data et analyse de données',
      en: "Bachelor's in Computer Science, Big Data and Data Analysis",
    },
    school: {
      fr: "Institut Supérieur d'Informatique et de Multimédia de Sfax (ISIMS)",
      en: 'Higher Institute of Computer Science and Multimedia of Sfax (ISIMS)',
    },
  },
  {
    years: '2024 – 2026',
    title: { fr: 'Master de recherche en informatique', en: "Research master's in Computer Science" },
    school: {
      fr: "Institut Supérieur d'Informatique et de Multimédia de Sfax (ISIMS)",
      en: 'Higher Institute of Computer Science and Multimedia of Sfax (ISIMS)',
    },
    detail: {
      fr: 'Mémoire : détection des maladies de l’olivier par vision par ordinateur et deep learning (TunOVIT).',
      en: 'Thesis: olive-tree disease detection with computer vision and deep learning (TunOVIT).',
    },
  },
  {
    years: '',
    title: {
      fr: "Diplôme national d'ingénieur en génie informatique",
      en: 'National engineering diploma in computer engineering',
    },
    school: {
      fr: 'Institut Polytechnique Privé des Sciences Avancées de Sfax (IPSAS)',
      en: 'Private Polytechnic Institute of Advanced Sciences of Sfax (IPSAS)',
    },
    current: true,
  },
];

export interface Experience {
  company: string;
  role: T;
  period: string;
  city: string;
  summary: T;
  result: T;
  stack: string[];
  caseStudy?: string;
}

export const EXPERIENCES: Experience[] = [
  {
    company: 'Iovision',
    role: { fr: 'Stage de perfectionnement, cycle ingénieur', en: 'Engineering internship' },
    period: '08/2026 – 09/2026',
    city: 'Sfax',
    summary: {
      fr: 'Conception et réalisation d’un centre de décision économique : plateforme de Business Intelligence avec tableaux de bord synchronisés, gestion des ventes, des stocks et des équipes, générateur de rapports et assistant IA prédictif.',
      en: 'Designed and built an economic decision centre: a Business Intelligence platform with synchronised dashboards, sales, stock and team management, a report builder and a predictive AI assistant.',
    },
    result: {
      fr: 'Plateforme livrée en 27 jours avec Scrum : multi-entreprise, sécurisée par JWT et déployable avec Docker.',
      en: 'Platform delivered in 27 days with Scrum: multi-tenant, secured with JWT and deployable with Docker.',
    },
    stack: ['React', 'FastAPI', 'MySQL', 'scikit-learn', 'Docker'],
    caseStudy: 'iovision',
  },
  {
    company: 'ASM',
    role: { fr: 'Stagiaire développeur full stack', en: 'Full stack developer intern' },
    period: '02/2024 – 06/2024',
    city: 'Sfax',
    summary: {
      fr: 'Développement d’une application web de gestion des sinistres, avec visualisation des données et algorithmes côté serveur pour accélérer le traitement des dossiers.',
      en: 'Built a claims management web application with data visualisation and server-side algorithms to speed up claims processing.',
    },
    result: {
      fr: 'Temps de traitement des sinistres réduit de 15 % dès le premier trimestre.',
      en: 'Claims processing time cut by 15% within the first quarter.',
    },
    stack: ['Angular', 'Laravel', 'MySQL'],
  },
  {
    company: 'Swiftcode',
    role: { fr: 'Stagiaire développeur MERN', en: 'MERN developer intern' },
    period: '05/2023 – 08/2023',
    city: 'Sfax',
    summary: {
      fr: 'Conception d’une application web MERN reliant les services de géolocalisation en temps réel aux bases de données hospitalières.',
      en: 'Built a MERN web application connecting real-time location services to hospital databases.',
    },
    result: {
      fr: 'Les régulateurs identifient et alertent les 5 patients les plus proches selon leur position.',
      en: 'Dispatchers can identify and alert the 5 closest patients based on their location.',
    },
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Geolocation API'],
  },
];

export interface Shot {
  src: string;
  caption: T;
}

export interface Metric {
  value: string;
  label: T;
}

export interface CaseStudy {
  slug: string;
  name: string;
  kind: T;
  tagline: T;
  context: T;
  features: T[];
  role: T[];
  stack: { name: string; why: T }[];
  metrics?: Metric[];
  note?: T;
  repo?: string;
  device: 'phone' | 'browser';
  cover: string;
  url: string; // shown in the browser frame
  shots: Shot[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'tunovit',
    name: 'TunOVIT',
    kind: { fr: 'Mémoire de master · Deep Learning', en: "Master's thesis · Deep Learning" },
    tagline: {
      fr: 'Diagnostiquer une feuille d’olivier à partir d’une simple photo.',
      en: 'Diagnosing an olive leaf from a single photo.',
    },
    context: {
      fr: 'Mémoire de master de recherche (ISIMS, 2025-2026) : identification automatique des maladies de l’olivier en Tunisie. TunOVIT est une architecture hybride CNN-Transformer : EfficientNet-B0 analyse les textures locales, un Vision Transformer (DeiT-Base) raisonne sur le contexte global, et un élagage des jetons réduit le coût de calcul. Le modèle décide d’abord si la feuille est saine ou atteinte, puis propose le type d’atteinte parmi six classes. Il a été évalué sans fuite de données, par validation croisée groupée par feuille, sur un jeu de données tunisien constitué pour l’occasion.',
      en: "Research master's thesis (ISIMS, 2025-2026): automatic identification of olive-tree diseases in Tunisia. TunOVIT is a hybrid CNN-Transformer architecture: EfficientNet-B0 analyses local textures, a Vision Transformer (DeiT-Base) reasons about global context, and token pruning reduces compute cost. The model first decides whether a leaf is healthy or diseased, then suggests the damage type among six classes. It was evaluated without leakage, with cross-validation grouped by leaf, on a Tunisian dataset built for the project.",
    },
    metrics: [
      { value: '91,1 %', label: { fr: 'exactitude saine / atteinte', en: 'healthy / diseased accuracy' } },
      { value: '0,929', label: { fr: 'AUC', en: 'AUC' } },
      { value: '77,9 %', label: { fr: 'F1 macro sur le type d’atteinte', en: 'macro-F1 on damage type' } },
      { value: '−38,7 %', label: { fr: 'd’opérations grâce à l’élagage', en: 'operations thanks to pruning' } },
    ],
    note: {
      fr: 'Article soumis à la conférence ACIT 2026, en cours de révision.',
      en: 'Paper submitted to the ACIT 2026 conference, under revision.',
    },
    features: [
      { fr: 'Analyse d’une ou de plusieurs photos de feuilles, avec résumé de l’échantillon', en: 'Analysis of one or several leaf photos, with a sample summary' },
      { fr: 'Décision saine ou atteinte avec son degré de confiance, puis les maladies les plus probables', en: 'Healthy or diseased decision with its confidence, then the most likely diseases' },
      { fr: 'Carte d’explication Grad-CAM++ des zones qui ont guidé la décision', en: 'Grad-CAM++ map of the regions that drove the decision' },
      { fr: 'Retour d’expert pour valider les résultats et enrichir le jeu de données', en: 'Expert feedback to validate results and grow the dataset' },
      { fr: 'Application web trilingue (français, anglais, arabe), thème clair ou sombre', en: 'Trilingual web app (French, English, Arabic), light or dark theme' },
    ],
    role: [
      { fr: 'Constitution du jeu de données : 1 835 photos de 213 feuilles, 7 classes', en: 'Built the dataset: 1,835 photos of 213 leaves, 7 classes' },
      { fr: 'Comparaison contrôlée de 4 modèles (CNN, ViT, hybride, hybride élagué) sur GPU Kaggle', en: 'Controlled comparison of 4 models (CNN, ViT, hybrid, pruned hybrid) on Kaggle GPUs' },
      { fr: 'Export ONNX, quantification INT8 (94 Mo) et application web FastAPI', en: 'ONNX export, INT8 quantisation (94 MB) and FastAPI web app' },
    ],
    stack: [
      { name: 'PyTorch + timm', why: { fr: 'EfficientNet-B0 et DeiT-Base pré-entraînés', en: 'Pre-trained EfficientNet-B0 and DeiT-Base' } },
      { name: 'Vision Transformer', why: { fr: 'Contexte global de la feuille, élagage des jetons', en: 'Global leaf context, token pruning' } },
      { name: 'ONNX Runtime', why: { fr: 'Inférence rapide sur CPU, version INT8 pour le mobile', en: 'Fast CPU inference, INT8 version for mobile' } },
      { name: 'FastAPI', why: { fr: 'API de prédiction et d’explication', en: 'Prediction and explanation API' } },
    ],
    device: 'browser',
    url: '127.0.0.1:8000',
    cover: 'projects/tunovit/02_resultat.jpg',
    shots: [
      { src: 'projects/tunovit/01_accueil.jpg', caption: { fr: 'Accueil de l’application', en: 'App home page' } },
      { src: 'projects/tunovit/02_resultat.jpg', caption: { fr: 'Résultat : feuille atteinte, maladies probables', en: 'Result: diseased leaf, likely diseases' } },
      { src: 'projects/tunovit/03_gradcam.jpg', caption: { fr: 'Carte d’explication Grad-CAM++', en: 'Grad-CAM++ explanation map' } },
      { src: 'projects/tunovit/04_a_propos.jpg', caption: { fr: 'Performances des 4 modèles comparés', en: 'Performance of the 4 compared models' } },
      { src: 'projects/tunovit/05_comparaison_modeles.jpg', caption: { fr: 'Comparaison CNN, ViT, hybride et TunOVIT', en: 'CNN, ViT, hybrid and TunOVIT compared' } },
      { src: 'projects/tunovit/06_jeu_de_donnees.jpg', caption: { fr: 'Extrait du jeu de données de feuilles', en: 'Sample of the leaf dataset' } },
    ],
  },
  {
    slug: 'iovision',
    name: 'Iovision Decision Center',
    kind: { fr: 'Stage ingénieur · Business Intelligence', en: 'Engineering internship · Business Intelligence' },
    tagline: {
      fr: 'Un centre de décision économique : indicateurs, prévisions et assistant IA.',
      en: 'An economic decision centre: KPIs, forecasts and an AI assistant.',
    },
    context: {
      fr: 'Stage de perfectionnement chez Iovision à Sfax (août 2026). Les données de l’entreprise étaient dispersées entre Excel, le logiciel de caisse et des cahiers papier, avec une consolidation mensuelle manuelle. La plateforme centralise ventes, stocks et équipes, et les transforme en indicateurs de décision : chiffre d’affaires, marge, panier moyen, niveaux de stock et prévisions.',
      en: "Engineering internship at Iovision in Sfax (August 2026). The company's data was scattered across Excel, the till software and paper notebooks, with a manual monthly consolidation. The platform centralises sales, stock and teams, and turns them into decision indicators: revenue, margin, average basket, stock levels and forecasts.",
    },
    features: [
      { fr: 'Tableau de bord synchronisé : KPI, courbes, catégories, régions et top produits', en: 'Synchronised dashboard: KPIs, charts, categories, regions and top products' },
      { fr: 'Gestion des ventes et des stocks avec alertes et recommandations de réapprovisionnement', en: 'Sales and stock management with alerts and restocking recommendations' },
      { fr: 'Performance de l’équipe commerciale et objectifs mensuels', en: 'Sales team performance and monthly targets' },
      { fr: 'Générateur de rapports et export CSV, Excel et PDF', en: 'Report builder with CSV, Excel and PDF export' },
      { fr: 'Assistant IA : prévisions, détection d’anomalies et synthèses en langage naturel', en: 'AI assistant: forecasts, anomaly detection and natural-language summaries' },
      { fr: 'Import de données guidé en trois étapes avec contrôle ligne par ligne', en: 'Guided three-step data import with row-by-row validation' },
    ],
    role: [
      { fr: 'Analyse de l’existant, backlog Scrum et conception (cas d’utilisation, modèle de 13 tables)', en: 'Analysis of the existing process, Scrum backlog and design (use cases, 13-table model)' },
      { fr: 'API FastAPI : authentification JWT, rôles, isolation multi-entreprise, 11 routeurs', en: 'FastAPI API: JWT auth, roles, multi-tenant isolation, 11 routers' },
      { fr: 'Interface React et moteur de prévision (régression, anomalies) avec Mistral en option', en: 'React interface and forecasting engine (regression, anomalies) with optional Mistral' },
    ],
    stack: [
      { name: 'React 18 + Vite', why: { fr: 'Interface rapide, Tailwind CSS et Chart.js', en: 'Fast UI, Tailwind CSS and Chart.js' } },
      { name: 'FastAPI', why: { fr: 'API typée, SQLAlchemy et Pandas', en: 'Typed API, SQLAlchemy and Pandas' } },
      { name: 'scikit-learn', why: { fr: 'Prévisions et détection d’anomalies', en: 'Forecasts and anomaly detection' } },
      { name: 'MySQL + Docker', why: { fr: 'Données multi-entreprise, déploiement en un fichier compose', en: 'Multi-tenant data, one-file compose deployment' } },
    ],
    device: 'browser',
    url: 'iovision.local/tableau-de-bord',
    cover: 'projects/iovision/02_tableau_de_bord.jpg',
    shots: [
      { src: 'projects/iovision/01_connexion.jpg', caption: { fr: 'Connexion', en: 'Sign in' } },
      { src: 'projects/iovision/02_tableau_de_bord.jpg', caption: { fr: 'Tableau de bord du décideur', en: 'Decision-maker dashboard' } },
      { src: 'projects/iovision/03_ventes.jpg', caption: { fr: 'Ventes', en: 'Sales' } },
      { src: 'projects/iovision/04_stocks.jpg', caption: { fr: 'Stocks', en: 'Stock' } },
      { src: 'projects/iovision/05_equipe.jpg', caption: { fr: 'Performance de l’équipe', en: 'Team performance' } },
      { src: 'projects/iovision/06_rapports.jpg', caption: { fr: 'Générateur de rapports', en: 'Report builder' } },
      { src: 'projects/iovision/07_assistant_ia.jpg', caption: { fr: 'Assistant IA prédictif', en: 'Predictive AI assistant' } },
      { src: 'projects/iovision/08_import.jpg', caption: { fr: 'Import de données', en: 'Data import' } },
      { src: 'projects/iovision/09_theme_clair.jpg', caption: { fr: 'Thème clair', en: 'Light theme' } },
      { src: 'projects/iovision/10_administration.jpg', caption: { fr: 'Administration des comptes', en: 'Account administration' } },
    ],
  },
  {
    slug: 'jobconnect',
    name: 'JobConnect',
    kind: { fr: 'Application mobile de recrutement', en: 'Recruitment mobile app' },
    tagline: {
      fr: 'Mettre en relation entreprises et candidats, de l’offre à la réponse.',
      en: 'Connecting companies and candidates, from the job offer to the answer.',
    },
    context: {
      fr: 'Projet académique : une plateforme de recrutement complète avec deux rôles. Le candidat cherche, filtre, enregistre et postule ; l’entreprise publie ses offres, consulte les candidatures et répond. Une seule application Flutter détecte le rôle après la connexion.',
      en: 'Academic project: a complete recruitment platform with two roles. Candidates search, filter, save and apply; companies publish offers, review applications and reply. A single Flutter app detects the role after sign-in.',
    },
    features: [
      { fr: 'Liste des offres avec recherche et filtres par type de contrat, ville et salaire', en: 'Job list with search and filters by contract type, city and salary' },
      { fr: 'Favoris, messagerie et historique des candidatures avec suivi du statut', en: 'Favourites, messaging and application history with status tracking' },
      { fr: 'Espace recruteur : publication d’offres, statistiques et liste des candidats', en: 'Recruiter space: publishing offers, statistics and the candidate list' },
      { fr: 'Acceptation ou refus d’une candidature en un geste', en: 'Accepting or rejecting an application in one tap' },
      { fr: 'Interface en français et en anglais, thème clair et sombre', en: 'French and English interface, light and dark theme' },
    ],
    role: [
      { fr: 'Conception de l’application Flutter et de sa navigation par rôles', en: 'Designed the Flutter app and its role-based navigation' },
      { fr: 'API REST NestJS + MongoDB : authentification JWT, offres, candidatures', en: 'NestJS + MongoDB REST API: JWT auth, offers, applications' },
      { fr: 'Refonte visuelle : système de design, en-têtes en dégradé, cartes et timeline', en: 'Visual redesign: design system, gradient headers, cards and timeline' },
    ],
    stack: [
      { name: 'Flutter', why: { fr: 'Une seule base de code pour Android, iOS et le web', en: 'One codebase for Android, iOS and the web' } },
      { name: 'Provider', why: { fr: 'État partagé : session, favoris, langue, thème', en: 'Shared state: session, favourites, language, theme' } },
      { name: 'NestJS', why: { fr: 'API structurée en modules avec guards JWT', en: 'Modular API with JWT guards' } },
      { name: 'MongoDB', why: { fr: 'Documents souples pour offres, CV et candidatures', en: 'Flexible documents for offers, resumes and applications' } },
    ],
    repo: 'https://github.com/Ala012/job-connect-',
    device: 'phone',
    url: '',
    cover: 'projects/jobconnect/02_candidat_offres.png',
    shots: [
      { src: 'projects/jobconnect/01_connexion.png', caption: { fr: 'Connexion', en: 'Sign in' } },
      { src: 'projects/jobconnect/02_candidat_offres.png', caption: { fr: 'Offres et filtres rapides', en: 'Offers and quick filters' } },
      { src: 'projects/jobconnect/03_candidat_detail_offre.png', caption: { fr: 'Détail d’une offre', en: 'Offer details' } },
      { src: 'projects/jobconnect/04_candidat_favoris.png', caption: { fr: 'Favoris', en: 'Favourites' } },
      { src: 'projects/jobconnect/05_candidat_messages.png', caption: { fr: 'Messages', en: 'Messages' } },
      { src: 'projects/jobconnect/06_candidat_candidatures.png', caption: { fr: 'Suivi des candidatures', en: 'Application tracking' } },
      { src: 'projects/jobconnect/07_candidat_profil.png', caption: { fr: 'Profil candidat', en: 'Candidate profile' } },
      { src: 'projects/jobconnect/08_entreprise_mes_offres.png', caption: { fr: 'Espace recruteur', en: 'Recruiter space' } },
      { src: 'projects/jobconnect/09_entreprise_candidats_offre.png', caption: { fr: 'Candidats d’une offre', en: 'Candidates for an offer' } },
      { src: 'projects/jobconnect/10_entreprise_candidats.png', caption: { fr: 'Candidatures par offre', en: 'Applications per offer' } },
      { src: 'projects/jobconnect/11_entreprise_publier_offre.png', caption: { fr: 'Publier une offre', en: 'Publish an offer' } },
      { src: 'projects/jobconnect/12_entreprise_profil.png', caption: { fr: 'Profil entreprise', en: 'Company profile' } },
    ],
  },
  {
    slug: 'datashow',
    name: 'DataShow Pro',
    kind: { fr: 'Application web de réservation', en: 'Booking web application' },
    tagline: {
      fr: 'Réserver un vidéoprojecteur pour son cours en quelques clics.',
      en: 'Booking a projector for your class in a few clicks.',
    },
    context: {
      fr: 'Mini-projet React : dans un établissement, les data shows sont partagés entre les enseignants. L’application remplace le cahier papier : l’enseignant réserve un appareil pour une séance, l’administrateur gère le parc, les salles, les semaines ouvertes et les réclamations.',
      en: 'React mini-project: in a school, projectors are shared between teachers. The app replaces the paper logbook: teachers book a device for a session, and the administrator manages devices, rooms, open weeks and complaints.',
    },
    features: [
      { fr: 'Réservation guidée en 5 étapes : date, séance, salle, data show, confirmation', en: 'Guided 5-step booking: date, session, room, projector, confirmation' },
      { fr: 'Emploi du temps de l’enseignant et historique de ses réservations', en: "Teacher's timetable and booking history" },
      { fr: 'Tableau de bord administrateur avec alertes de pannes et semaines ouvertes', en: 'Admin dashboard with breakdown alerts and open weeks' },
      { fr: 'Gestion des salles, des appareils, des réparations et des réclamations', en: 'Managing rooms, devices, repairs and complaints' },
      { fr: 'Comptes vérifiés par e-mail et réinitialisation du mot de passe', en: 'Email-verified accounts and password reset' },
    ],
    role: [
      { fr: 'Interface React + TypeScript avec Tailwind et animations Framer Motion', en: 'React + TypeScript interface with Tailwind and Framer Motion' },
      { fr: 'API Express + Prisma sur MySQL, authentification JWT et rôles', en: 'Express + Prisma API on MySQL, JWT auth and roles' },
      { fr: 'Règle métier : un data show ne peut être réservé qu’une fois par séance', en: 'Business rule: a projector can only be booked once per session' },
    ],
    stack: [
      { name: 'React', why: { fr: 'Interface par composants, routes par rôle', en: 'Component UI, role-based routes' } },
      { name: 'Tailwind CSS', why: { fr: 'Design cohérent sans feuille de style géante', en: 'Consistent design without a giant stylesheet' } },
      { name: 'Express + Prisma', why: { fr: 'API typée et migrations versionnées', en: 'Typed API and versioned migrations' } },
      { name: 'MySQL', why: { fr: 'Contraintes d’unicité sur date + séance + appareil', en: 'Uniqueness constraints on date + session + device' } },
    ],
    device: 'browser',
    url: 'localhost:5174/admin',
    cover: 'projects/datashow/08_admin_dashboard.jpg',
    shots: [
      { src: 'projects/datashow/01_login.jpg', caption: { fr: 'Connexion enseignant ou administrateur', en: 'Teacher or admin sign-in' } },
      { src: 'projects/datashow/02_prof_dashboard.jpg', caption: { fr: 'Tableau de bord enseignant', en: 'Teacher dashboard' } },
      { src: 'projects/datashow/06_prof_reserver_date.jpg', caption: { fr: 'Réservation : choix de la date', en: 'Booking: choosing the date' } },
      { src: 'projects/datashow/07_prof_reserver_seance.jpg', caption: { fr: 'Réservation : choix de la séance', en: 'Booking: choosing the session' } },
      { src: 'projects/datashow/03_prof_emploi_du_temps.jpg', caption: { fr: 'Emploi du temps', en: 'Timetable' } },
      { src: 'projects/datashow/04_prof_mes_reservations.jpg', caption: { fr: 'Mes réservations', en: 'My bookings' } },
      { src: 'projects/datashow/05_prof_profil.jpg', caption: { fr: 'Profil', en: 'Profile' } },
      { src: 'projects/datashow/08_admin_dashboard.jpg', caption: { fr: 'Tableau de bord administrateur', en: 'Admin dashboard' } },
      { src: 'projects/datashow/09_admin_reservations.jpg', caption: { fr: 'Toutes les réservations', en: 'All bookings' } },
      { src: 'projects/datashow/10_admin_datashows.jpg', caption: { fr: 'Parc de data shows', en: 'Projector inventory' } },
      { src: 'projects/datashow/11_admin_reclamations.jpg', caption: { fr: 'Réclamations', en: 'Complaints' } },
      { src: 'projects/datashow/12_admin_salles.jpg', caption: { fr: 'Salles', en: 'Rooms' } },
      { src: 'projects/datashow/13_admin_semaines.jpg', caption: { fr: 'Ouverture des semaines', en: 'Opening weeks' } },
      { src: 'projects/datashow/14_admin_reparations.jpg', caption: { fr: 'Réparations', en: 'Repairs' } },
    ],
  },
  {
    slug: 'nova-store',
    name: 'NOVA Store',
    kind: { fr: 'Boutique en ligne · ASP.NET Core', en: 'Online store · ASP.NET Core' },
    tagline: {
      fr: 'Une boutique en ligne complète, du catalogue à la livraison.',
      en: 'A complete online store, from catalogue to delivery.',
    },
    context: {
      fr: 'Projet académique en ASP.NET Core MVC (.NET 10) qui regroupe les acquis de plusieurs travaux pratiques : catalogue, panier, commandes, avis clients et espace d’administration. La base MySQL est créée et remplie automatiquement au premier démarrage (rôles, 6 catégories, 20 produits, avis et commandes de démonstration).',
      en: 'Academic ASP.NET Core MVC (.NET 10) project bringing together several lab assignments: catalogue, cart, orders, customer reviews and an admin area. The MySQL database is created and seeded on first start (roles, 6 categories, 20 products, demo reviews and orders).',
    },
    features: [
      { fr: 'Catalogue avec recherche, tri, pagination et filtres par catégorie', en: 'Catalogue with search, sorting, pagination and category filters' },
      { fr: 'Fiches produit, avis vérifiés, favoris et panier', en: 'Product pages, verified reviews, wishlist and cart' },
      { fr: 'Commandes avec adresse, téléphone et mode de paiement, historique client', en: 'Orders with address, phone and payment method, customer history' },
      { fr: 'Tableau de bord administrateur : chiffre d’affaires, statuts des commandes', en: 'Admin dashboard: revenue, order statuses' },
      { fr: 'Gestion CRUD des produits, des catégories et des rôles (Admin, Manager, Client)', en: 'CRUD management of products, categories and roles (Admin, Manager, Customer)' },
    ],
    role: [
      { fr: 'Architecture MVC avec repositories, services et view components', en: 'MVC architecture with repositories, services and view components' },
      { fr: 'Entity Framework Core sur MySQL, comptes et rôles avec ASP.NET Identity', en: 'Entity Framework Core on MySQL, accounts and roles with ASP.NET Identity' },
      { fr: 'Interface responsive, thème clair et sombre', en: 'Responsive interface, light and dark theme' },
    ],
    stack: [
      { name: 'ASP.NET Core MVC', why: { fr: '.NET 10, vues Razor et view components', en: '.NET 10, Razor views and view components' } },
      { name: 'Entity Framework Core', why: { fr: 'Accès aux données et données de démonstration', en: 'Data access and demo seeding' } },
      { name: 'ASP.NET Identity', why: { fr: 'Connexion, inscription et rôles', en: 'Sign-in, sign-up and roles' } },
      { name: 'MySQL / MariaDB', why: { fr: 'Provider officiel Oracle, sans Pomelo', en: 'Official Oracle provider, no Pomelo' } },
    ],
    repo: 'https://github.com/Ala012/nova-store',
    device: 'browser',
    url: 'localhost:5080',
    cover: 'projects/nova/01_accueil.jpg',
    shots: [
      { src: 'projects/nova/01_accueil.jpg', caption: { fr: 'Accueil', en: 'Home' } },
      { src: 'projects/nova/02_boutique.jpg', caption: { fr: 'Boutique et filtres', en: 'Shop and filters' } },
      { src: 'projects/nova/03_produit.jpg', caption: { fr: 'Fiche produit', en: 'Product page' } },
      { src: 'projects/nova/05_dashboard_admin.jpg', caption: { fr: 'Tableau de bord administrateur', en: 'Admin dashboard' } },
      { src: 'projects/nova/06_commandes.jpg', caption: { fr: 'Gestion des commandes', en: 'Order management' } },
    ],
  },
];

export interface OpsProject {
  name: T;
  description: T;
  tags: string[];
  image?: string;
  caption?: T;
  repo: string; // repository name on github.com/Ala012
}

/** DevOps / MLOps projects (public repositories on github.com/Ala012). */
export const OPS_PROJECTS: OpsProject[] = [
  {
    name: { fr: 'Plateforme MLOps : dérive et réentraînement', en: 'MLOps platform: drift and retraining' },
    description: {
      fr: 'Le modèle en production se surveille seul : un test de Kolmogorov-Smirnov détecte la dérive des données, une alerte se déclenche, le modèle est réentraîné et rechargé à chaud, sans intervention humaine.',
      en: 'The production model monitors itself: a Kolmogorov-Smirnov test detects data drift, an alert fires, the model is retrained and hot-reloaded, with no human intervention.',
    },
    repo: 'mlops-drift-platform',
    tags: ['FastAPI', 'MLflow', 'Prometheus', 'Grafana', 'Docker'],
    image: 'projects/devops/drift_grafana.jpg',
    caption: {
      fr: 'Exécution réelle : dérive à 17 h, réentraînement automatique, précision revenue au-dessus de 90 %.',
      en: 'Real run: drift at 5 pm, automatic retraining, accuracy back above 90%.',
    },
  },
  {
    name: { fr: 'Pipeline MLOps de bout en bout', en: 'End-to-end MLOps pipeline' },
    description: {
      fr: 'Entraînement reproductible suivi par MLflow, pipeline versionné avec DVC, garde-fou qualité en CI (précision ≥ 0,93) et API de prédiction supervisée. Précision 0,956, AUC 0,994.',
      en: 'Reproducible training tracked with MLflow, DVC-versioned pipeline, CI quality gate (accuracy ≥ 0.93) and a monitored prediction API. Accuracy 0.956, AUC 0.994.',
    },
    repo: 'mlops-pipeline',
    tags: ['scikit-learn', 'MLflow', 'DVC', 'GitHub Actions', 'Grafana'],
    image: 'projects/devops/mlops_grafana.jpg',
    caption: { fr: 'Tableau de bord « Modèle en production »', en: '“Model in production” dashboard' },
  },
  {
    name: { fr: 'API conteneurisée et CI/CD', en: 'Containerised API and CI/CD' },
    description: {
      fr: 'Chaque git push lance les tests, un scan de sécurité Trivy de l’image Docker et sa publication sur GHCR. En exécution, l’API est supervisée par Prometheus et Grafana.',
      en: 'Every git push runs the tests, a Trivy security scan of the Docker image and its publication to GHCR. At runtime, the API is monitored with Prometheus and Grafana.',
    },
    repo: 'cicd-docker-api',
    tags: ['GitHub Actions', 'Docker', 'Trivy', 'Prometheus', 'Grafana'],
    image: 'projects/devops/cicd_grafana.jpg',
    caption: { fr: 'Requêtes, erreurs et latence p50 / p95 / p99', en: 'Requests, errors and p50 / p95 / p99 latency' },
  },
  {
    name: { fr: 'Kubernetes, IaC et GitOps', en: 'Kubernetes, IaC and GitOps' },
    description: {
      fr: 'Déploiement de l’API sur Kubernetes avec mise à l’échelle automatique (2 à 6 pods), infrastructure décrite avec Terraform et livraison GitOps : Argo CD synchronise seul le cluster sur le dépôt.',
      en: 'Deploying the API on Kubernetes with autoscaling (2 to 6 pods), infrastructure described with Terraform and GitOps delivery: Argo CD keeps the cluster in sync with the repository.',
    },
    repo: 'kubernetes-gitops-iac',
    tags: ['Kubernetes', 'Terraform', 'Argo CD', 'Helm', 'Prometheus'],
  },
];

export interface Repo {
  name: string;
  repo: string;
  url: string;
  language: string;
  date: string; // last update on GitHub
  description: T;
  tags: string[];
  image?: string;
}

/** Public repositories on github.com/Ala012 (newest first). */
export const REPOS: Repo[] = [
  {
    name: 'WebTours QA',
    repo: 'webtours-QAAa',
    url: 'https://github.com/Ala012/webtours-QAAa',
    language: 'Python',
    date: '2026-11-21',
    description: {
      fr: '57 tests automatiques (pytest, requests, Selenium) et 36 cas manuels Xray sur l’application WebTours, 11 anomalies documentées, pipeline Jenkins.',
      en: '57 automated tests (pytest, requests, Selenium) and 36 manual Xray cases on the WebTours app, 11 documented defects, Jenkins pipeline.',
    },
    tags: ['pytest', 'Selenium', 'Jira / Xray', 'Jenkins'],
    image: 'projects/repos/webtours_admin.jpg',
  },
  {
    name: 'CleanArchBank',
    repo: 'CleanArchBank',
    url: 'https://github.com/Ala012/CleanArchBank',
    language: 'C#',
    date: '2026-11-20',
    description: {
      fr: 'API bancaire en Clean Architecture : clients, comptes, versements, retraits et virements atomiques, règles métier dans le domaine.',
      en: 'Banking API in Clean Architecture: customers, accounts, deposits, withdrawals and atomic transfers, business rules in the domain.',
    },
    tags: ['.NET 10', 'EF Core', 'MySQL', 'Swagger'],
    image: 'projects/repos/cleanarchbank_swagger.jpg',
  },
  {
    name: 'MicroservicesApp',
    repo: 'MicroservicesApp',
    url: 'https://github.com/Ala012/MicroservicesApp',
    language: 'C#',
    date: '2026-11-20',
    description: {
      fr: 'Deux microservices (produits, commandes) derrière une passerelle Ocelot, synchronisés par événements RabbitMQ, chacun avec sa base MySQL.',
      en: 'Two microservices (products, orders) behind an Ocelot gateway, kept in sync with RabbitMQ events, each with its own MySQL database.',
    },
    tags: ['.NET 10', 'Ocelot', 'RabbitMQ', 'MassTransit'],
    image: 'projects/repos/microservices_postman.jpg',
  },
  {
    name: 'CleanArch',
    repo: 'CleanArch',
    url: 'https://github.com/Ala012/CleanArch',
    language: 'C#',
    date: '2026-11-20',
    description: {
      fr: 'API REST de gestion de produits organisée en quatre couches, persistance EF Core et documentation Swagger.',
      en: 'Product management REST API organised in four layers, EF Core persistence and Swagger documentation.',
    },
    tags: ['ASP.NET Core', 'Clean Architecture', 'EF Core'],
  },
  {
    name: 'NOVA Store',
    repo: 'nova-store',
    url: 'https://github.com/Ala012/nova-store',
    language: 'C#',
    date: '2026-11-10',
    description: {
      fr: 'Boutique en ligne complète : catalogue, panier, commandes, avis, espace d’administration par rôles et comptes Identity.',
      en: 'Complete online store: catalogue, cart, orders, reviews, role-based admin area and Identity accounts.',
    },
    tags: ['ASP.NET Core MVC', 'Identity', 'MySQL', 'Bootstrap'],
    image: 'projects/nova/02_boutique.jpg',
  },
  {
    name: 'JobConnect',
    repo: 'job-connect-',
    url: 'https://github.com/Ala012/job-connect-',
    language: 'Dart',
    date: '2026-02-18',
    description: {
      fr: 'Plateforme de recrutement full stack : application Flutter et API NestJS.',
      en: 'Full stack recruitment platform: Flutter app and NestJS API.',
    },
    tags: ['Flutter', 'NestJS', 'MongoDB'],
    image: 'projects/jobconnect/08_entreprise_mes_offres.png',
  },
];

export interface SkillGroup {
  title: T;
  icon: string;
  items: string[];
}

export interface Specialty {
  badge: T;
  title: T;
  description: T;
  icon: 'ai' | 'engineering';
  items: { abbr: string; name: string }[];
}

/** Highlight cards shown above the skill table. */
export const SPECIALTIES: Specialty[] = [
  {
    badge: { fr: 'Ma spécialité', en: 'My speciality' },
    title: { fr: 'IA & DevOps', en: 'AI & DevOps' },
    description: {
      fr: "L'IA générative, de la reconnaissance de texte (OCR) aux modèles de langage (LLM) et aux systèmes RAG, jusqu'à sa mise en production : conteneurs, CI/CD et MLOps.",
      en: 'Generative AI, from text recognition (OCR) to large language models (LLMs) and RAG systems, all the way to production: containers, CI/CD and MLOps.',
    },
    icon: 'ai',
    items: [
      { abbr: 'LLM', name: 'LLM' },
      { abbr: 'RAG', name: 'RAG' },
      { abbr: 'AA', name: 'Agentic AI' },
      { abbr: 'FAI', name: 'FAISS' },
      { abbr: 'NLP', name: 'NLP' },
      { abbr: 'T2S', name: 'Text-to-SQL' },
      { abbr: 'ML', name: 'Machine Learning' },
      { abbr: 'DK', name: 'Docker' },
      { abbr: 'K8S', name: 'Kubernetes' },
      { abbr: 'CI', name: 'CI/CD' },
      { abbr: 'OPS', name: 'MLOps' },
    ],
  },
  {
    badge: { fr: 'Technique', en: 'Technical' },
    title: { fr: 'Engineering', en: 'Engineering' },
    description: {
      fr: 'Des API propres, documentées et livrées automatiquement : du code versionné jusqu’au déploiement.',
      en: 'Clean, documented APIs delivered automatically: from versioned code to deployment.',
    },
    icon: 'engineering',
    items: [
      { abbr: 'API', name: 'REST API' },
      { abbr: 'SW', name: 'Swagger' },
      { abbr: 'GIT', name: 'Git' },
      { abbr: 'GH', name: 'GitHub' },
      { abbr: 'CI', name: 'CI/CD' },
      { abbr: 'DK', name: 'Docker' },
      { abbr: 'CA', name: 'Clean Architecture' },
      { abbr: 'MS', name: 'Microservices' },
    ],
  },
];

export const SKILLS: SkillGroup[] = [
  { title: { fr: 'Frameworks web', en: 'Web frameworks' }, icon: 'layers', items: ['Angular', 'React', 'Node.js', 'Laravel', 'Spring Boot', 'ASP.NET Core', 'NestJS', 'FastAPI'] },
  { title: { fr: 'Langages web', en: 'Web languages' }, icon: 'code', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'PHP'] },
  { title: { fr: 'Mobile', en: 'Mobile' }, icon: 'mobile', items: ['Flutter', 'Dart'] },
  { title: { fr: 'Langages de programmation', en: 'Programming languages' }, icon: 'terminal', items: ['C', 'Java', 'Python', 'C#'] },
  { title: { fr: 'IA & Deep Learning', en: 'AI & Deep Learning' }, icon: 'ai', items: ['LLM', 'RAG', 'Agentic AI', 'FAISS', 'NLP', 'Text-to-SQL', 'OCR', 'Machine Learning', 'PyTorch', 'Vision Transformer', 'CNN', 'scikit-learn', 'ONNX Runtime'] },
  { title: { fr: 'Data & BI', en: 'Data & BI' }, icon: 'chart', items: ['Pandas', 'Business Intelligence', 'Big Data', 'Chart.js'] },
  { title: { fr: 'Bases de données', en: 'Databases' }, icon: 'db', items: ['MySQL', 'MongoDB'] },
  { title: { fr: 'API & conception', en: 'APIs & design' }, icon: 'api', items: ['REST API', 'Swagger / OpenAPI', 'UML', 'Design patterns', 'Clean Architecture', 'Microservices', 'Scrum'] },
  { title: { fr: 'DevOps & MLOps', en: 'DevOps & MLOps' }, icon: 'devops', items: ['Git', 'GitHub', 'CI/CD', 'GitHub Actions', 'Jenkins', 'Docker', 'Kubernetes', 'Terraform', 'Argo CD', 'MLflow', 'DVC', 'Prometheus', 'Grafana'] },
  { title: { fr: 'Tests', en: 'Testing' }, icon: 'test', items: ['pytest', 'Selenium', 'Postman', 'Jira / Xray'] },
];

export const SOFT_SKILLS: T[] = [
  { fr: 'Résolution de problèmes', en: 'Problem solving' },
  { fr: 'Algorithmique', en: 'Algorithms' },
  { fr: 'Travail en équipe', en: 'Teamwork' },
];

export const CERTIFICATES: { name: T; issuer: string }[] = [
  { name: { fr: 'Big Data', en: 'Big Data' }, issuer: 'Spectrum' },
  { name: { fr: 'Azure Web Apps', en: 'Azure Web Apps' }, issuer: 'Spectrum' },
  { name: { fr: 'Intelligence artificielle', en: 'Artificial Intelligence' }, issuer: 'Spectrum' },
  { name: { fr: 'Ethical Hacking et cybersécurité IoT', en: 'Ethical Hacking and IoT cybersecurity' }, issuer: 'Spectrum' },
];

export const LANGUAGES: { name: T; level: T; value: number }[] = [
  { name: { fr: 'Arabe', en: 'Arabic' }, level: { fr: 'Langue maternelle', en: 'Native' }, value: 100 },
  { name: { fr: 'Français', en: 'French' }, level: { fr: 'Courant', en: 'Fluent' }, value: 85 },
  { name: { fr: 'Anglais', en: 'English' }, level: { fr: 'Avancé', en: 'Proficient' }, value: 80 },
];
