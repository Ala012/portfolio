/**
 * All portfolio content in one place, in French and English.
 * Source: Ala Chaabouni's CV + public repositories on github.com/Ala012.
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
  linkedin: 'https://www.linkedin.com/in/alaa-chaabouni-64974a317',
  cv: 'cv/Ala_Chaabouni_CV.pdf',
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
      { fr: 'Développeur Full Stack', en: 'Full Stack Developer' },
      { fr: 'Data Analyst', en: 'Data Analyst' },
      { fr: 'Élève ingénieur en génie informatique', en: 'Computer engineering student' },
    ],
    intro: {
      fr: "Diplômé en Big Data et analyse de données, je construis des applications web et mobiles de bout en bout, de la base de données à l'interface. J'aime les problèmes algorithmiques et les applications propres, qui tiennent la charge.",
      en: 'With a degree in Big Data and data analysis, I build web and mobile applications end to end, from the database to the interface. I enjoy algorithmic problems and clean applications that scale.',
    },
    available: { fr: 'Ouvert aux stages et opportunités', en: 'Open to internships and opportunities' },
    seeProjects: { fr: 'Voir mes projets', en: 'See my projects' },
    contactMe: { fr: 'Me contacter', en: 'Contact me' },
    terminalHint: {
      fr: 'Mes dépôts publics, du plus récent au plus ancien',
      en: 'My public repositories, newest first',
    },
  },
  domains: [
    { fr: 'Développement web', en: 'Web development' },
    { fr: 'Applications mobiles', en: 'Mobile apps' },
    { fr: 'Data & Big Data', en: 'Data & Big Data' },
    { fr: 'Architecture .NET', en: '.NET architecture' },
    { fr: 'Tests & QA', en: 'Testing & QA' },
    { fr: 'DevOps', en: 'DevOps' },
  ],
  journey: {
    title: { fr: 'Mon parcours', en: 'My education' },
    lead: {
      fr: 'Des sciences expérimentales au génie informatique, en passant par la data.',
      en: 'From experimental sciences to computer engineering, by way of data.',
    },
    current: { fr: 'En cours', en: 'In progress' },
  },
  experience: {
    title: { fr: 'Expérience professionnelle', en: 'Work experience' },
    lead: {
      fr: 'Deux stages en entreprise à Sfax, deux stacks différentes.',
      en: 'Two internships in Sfax, two different stacks.',
    },
  },
  projects: {
    title: { fr: 'Projets', en: 'Projects' },
    lead: {
      fr: 'Deux études de cas détaillées, puis mes projets académiques publiés sur GitHub.',
      en: 'Two detailed case studies, then my academic projects published on GitHub.',
    },
    caseStudies: { fr: 'Études de cas', en: 'Case studies' },
    academic: { fr: 'Projets académiques sur GitHub', en: 'Academic projects on GitHub' },
    open: { fr: "Voir l'étude de cas", en: 'Read the case study' },
    repo: { fr: 'Voir le dépôt', en: 'View repository' },
    screens: { fr: 'captures', en: 'screenshots' },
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
  footer: {
    built: { fr: 'Conçu et développé avec Angular.', en: 'Designed and built with Angular.' },
  },
  project: {
    back: { fr: 'Retour aux projets', en: 'Back to projects' },
    context: { fr: 'Le contexte', en: 'Context' },
    features: { fr: 'Ce que fait l’application', en: 'What the app does' },
    stack: { fr: 'Stack technique', en: 'Tech stack' },
    role: { fr: 'Mon travail', en: 'What I did' },
    gallery: { fr: 'Captures d’écran', en: 'Screenshots' },
    next: { fr: 'Projet suivant', en: 'Next project' },
    close: { fr: 'Fermer', en: 'Close' },
  },
};

export interface Education {
  years: string;
  title: T;
  school: T;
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
    title: { fr: 'Master en informatique', en: "Master's in Computer Science" },
    school: {
      fr: "Institut Supérieur d'Informatique et de Multimédia de Sfax (ISIMS)",
      en: 'Higher Institute of Computer Science and Multimedia of Sfax (ISIMS)',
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
}

export const EXPERIENCES: Experience[] = [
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

export interface CaseStudy {
  slug: string;
  name: string;
  kind: T;
  tagline: T;
  context: T;
  features: T[];
  role: T[];
  stack: { name: string; why: T }[];
  repo?: string;
  device: 'phone' | 'browser';
  cover: string;
  shots: Shot[];
}

export const CASE_STUDIES: CaseStudy[] = [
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
];

export interface Repo {
  name: string;
  repo: string;
  url: string;
  language: string;
  date: string; // last update on GitHub
  description: T;
  tags: string[];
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
  },
];

export interface SkillGroup {
  title: T;
  items: string[];
}

export const SKILLS: SkillGroup[] = [
  { title: { fr: 'Frameworks web', en: 'Web frameworks' }, items: ['Angular', 'React', 'Node.js', 'Laravel', 'Spring Boot', 'ASP.NET Core', 'NestJS'] },
  { title: { fr: 'Langages web', en: 'Web languages' }, items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'PHP'] },
  { title: { fr: 'Mobile', en: 'Mobile' }, items: ['Flutter', 'Dart'] },
  { title: { fr: 'Langages de programmation', en: 'Programming languages' }, items: ['C', 'Java', 'Python', 'C#'] },
  { title: { fr: 'Bases de données', en: 'Databases' }, items: ['MySQL', 'MongoDB'] },
  { title: { fr: 'Conception logicielle', en: 'Software design' }, items: ['UML', 'Design patterns', 'Clean Architecture', 'Microservices'] },
  { title: { fr: 'DevOps & outils', en: 'DevOps & tools' }, items: ['Docker', 'Git', 'Jenkins', 'Selenium'] },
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
