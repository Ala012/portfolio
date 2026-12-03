/**
 * Knowledge base for the "Smart Job Matching" section.
 * Matching is done by keywords, in the visitor's browser: nothing is sent anywhere.
 */

export interface SkillKey {
  name: string;
  aliases: string[]; // lower-case, accents removed
  have: boolean; // false = common requirement Ala does not list (shown as "to explore")
}

const k = (name: string, aliases: string[], have = true): SkillKey => ({ name, aliases, have });

export const SKILL_INDEX: SkillKey[] = [
  // Web
  k('Angular', ['angular', 'angularjs']),
  k('React', ['react', 'reactjs', 'react.js', 'next.js', 'nextjs']),
  k('Node.js', ['node', 'nodejs', 'node.js', 'express', 'expressjs']),
  k('NestJS', ['nestjs', 'nest.js']),
  k('Laravel', ['laravel']),
  k('PHP', ['php']),
  k('Spring Boot', ['spring boot', 'springboot', 'spring']),
  k('ASP.NET Core', ['asp.net', 'asp.net core', '.net', 'dotnet', '.net core', 'entity framework', 'ef core']),
  k('C#', ['c#', 'csharp']),
  k('FastAPI', ['fastapi']),
  k('HTML / CSS', ['html', 'css', 'html5', 'css3', 'tailwind', 'bootstrap', 'sass']),
  k('JavaScript', ['javascript', 'js', 'ecmascript']),
  k('TypeScript', ['typescript']),
  // Mobile
  k('Flutter', ['flutter', 'dart']),
  // Languages
  k('Python', ['python']),
  k('Java', ['java']),
  // AI / Data
  k('Machine Learning', ['machine learning', 'apprentissage automatique', 'ml', 'scikit-learn', 'sklearn', 'xgboost']),
  k('Deep Learning', ['deep learning', 'apprentissage profond', 'reseaux de neurones', 'neural network', 'neural networks', 'cnn', 'transformer', 'transformers']),
  k('PyTorch', ['pytorch', 'torch']),
  k('Computer Vision', ['computer vision', 'vision par ordinateur', 'opencv', 'traitement d\'image', 'image processing', 'ocr', 'vision transformer', 'vit']),
  k('LLM / IA générative', ['llm', 'llms', 'large language model', 'large language models', 'modeles de langage', 'ia generative', 'generative ai', 'genai', 'gpt', 'openai', 'mistral', 'prompt']),
  k('RAG', ['rag', 'retrieval augmented', 'retrieval-augmented', 'langchain', 'llamaindex', 'vector database', 'base vectorielle', 'embeddings']),
  k('Agentic AI', ['agentic', 'agent ia', 'agents ia', 'ai agent', 'ai agents', 'multi-agent']),
  k('FAISS', ['faiss']),
  k('NLP', ['nlp', 'traitement du langage', 'natural language', 'text mining']),
  k('Text-to-SQL', ['text-to-sql', 'text to sql']),
  k('Data analysis', ['data analysis', 'analyse de donnees', 'data analyst', 'pandas', 'numpy', 'analyse predictive', 'predictive analytics', 'statistiques', 'statistics']),
  k('Business Intelligence', ['business intelligence', 'bi', 'tableau de bord', 'tableaux de bord', 'dashboard', 'dashboards', 'kpi', 'reporting', 'decisionnel']),
  k('Big Data', ['big data']),
  // Databases
  k('MySQL / SQL', ['mysql', 'sql', 'mariadb']),
  k('MongoDB', ['mongodb', 'mongo', 'nosql']),
  // API & design
  k('REST API', ['rest', 'restful', 'api rest', 'rest api', 'api', 'apis', 'web services']),
  k('Swagger / OpenAPI', ['swagger', 'openapi']),
  k('Clean Architecture', ['clean architecture', 'architecture hexagonale', 'ddd', 'solid']),
  k('Microservices', ['microservices', 'micro-services', 'microservice', 'rabbitmq', 'api gateway']),
  k('UML / Design patterns', ['uml', 'design pattern', 'design patterns']),
  k('Scrum / Agile', ['scrum', 'agile', 'agilite', 'jira', 'kanban']),
  // DevOps / MLOps
  k('Git / GitHub', ['git', 'github', 'gitlab', 'versioning']),
  k('CI/CD', ['ci/cd', 'ci-cd', 'continuous integration', 'continuous delivery', 'integration continue', 'deploiement continu', 'github actions', 'gitlab ci', 'jenkins']),
  k('Docker', ['docker', 'conteneur', 'conteneurs', 'container', 'containers', 'conteneurisation']),
  k('Kubernetes', ['kubernetes', 'k8s', 'helm']),
  k('Terraform / IaC', ['terraform', 'infrastructure as code', 'iac']),
  k('GitOps / Argo CD', ['gitops', 'argo cd', 'argocd']),
  k('MLOps', ['mlops', 'mlflow', 'dvc', 'model monitoring', 'deploiement de modeles', 'model deployment']),
  k('Monitoring', ['prometheus', 'grafana', 'monitoring', 'supervision', 'observabilite', 'observability']),
  k('Azure', ['azure']),
  // Testing
  k('Tests', ['pytest', 'selenium', 'tests unitaires', 'unit tests', 'unit testing', 'test automation', 'tests automatises', 'qa', 'postman']),
  // Common requirements not listed in the CV (reported honestly as gaps)
  k('TensorFlow', ['tensorflow', 'keras'], false),
  k('AWS', ['aws', 'amazon web services'], false),
  k('GCP', ['gcp', 'google cloud'], false),
  k('Spark', ['spark', 'pyspark', 'databricks'], false),
  k('Kafka', ['kafka'], false),
  k('Power BI / Tableau', ['power bi', 'powerbi', 'tableau software'], false),
  k('PostgreSQL', ['postgresql', 'postgres'], false),
  k('Vue.js', ['vue', 'vue.js', 'vuejs'], false),
  k('Go', ['golang'], false),
  k('Rust', ['rust'], false),
  k('Swift / Kotlin', ['swift', 'kotlin'], false),
  k('Linux', ['linux', 'bash', 'shell'], false),
];

export interface MatchTarget {
  title: string;
  kind: { fr: string; en: string };
  skills: string[]; // names from SKILL_INDEX
  route?: string; // case-study slug
  url?: string; // external link
}

/** Projects and experiences that demonstrate each skill. */
export const MATCH_PROJECTS: MatchTarget[] = [
  { title: 'TunOVIT', kind: { fr: 'Mémoire de master', en: "Master's thesis" }, route: 'tunovit',
    skills: ['Deep Learning', 'PyTorch', 'Computer Vision', 'Machine Learning', 'Python', 'FastAPI', 'REST API', 'Data analysis'] },
  { title: 'Iovision Decision Center', kind: { fr: 'Stage ingénieur', en: 'Engineering internship' }, route: 'iovision',
    skills: ['React', 'FastAPI', 'Python', 'MySQL / SQL', 'Business Intelligence', 'Machine Learning', 'Data analysis', 'LLM / IA générative', 'Docker', 'REST API', 'Scrum / Agile', 'JavaScript', 'HTML / CSS'] },
  { title: 'JobConnect', kind: { fr: 'Application mobile', en: 'Mobile app' }, route: 'jobconnect',
    skills: ['Flutter', 'NestJS', 'Node.js', 'MongoDB', 'REST API', 'TypeScript', 'Git / GitHub'] },
  { title: 'DataShow Pro', kind: { fr: 'Application web', en: 'Web app' }, route: 'datashow',
    skills: ['React', 'TypeScript', 'Node.js', 'MySQL / SQL', 'REST API', 'HTML / CSS', 'JavaScript'] },
  { title: 'NOVA Store', kind: { fr: 'Boutique ASP.NET Core', en: 'ASP.NET Core store' }, route: 'nova-store',
    skills: ['ASP.NET Core', 'C#', 'MySQL / SQL', 'HTML / CSS', 'UML / Design patterns', 'Git / GitHub'] },
  { title: 'Plateforme MLOps (dérive)', kind: { fr: 'Projet MLOps', en: 'MLOps project' },
    skills: ['MLOps', 'Monitoring', 'Docker', 'Machine Learning', 'Python', 'FastAPI', 'CI/CD'] },
  { title: 'Pipeline MLOps', kind: { fr: 'Projet MLOps', en: 'MLOps project' },
    skills: ['MLOps', 'CI/CD', 'Docker', 'Monitoring', 'Machine Learning', 'Python', 'Git / GitHub'] },
  { title: 'API conteneurisée et CI/CD', kind: { fr: 'Projet DevOps', en: 'DevOps project' },
    skills: ['CI/CD', 'Docker', 'Monitoring', 'Python', 'FastAPI', 'REST API', 'Git / GitHub', 'Tests'] },
  { title: 'Kubernetes, IaC et GitOps', kind: { fr: 'Projet DevOps', en: 'DevOps project' },
    skills: ['Kubernetes', 'Terraform / IaC', 'GitOps / Argo CD', 'Monitoring', 'Docker', 'CI/CD'] },
  { title: 'MicroservicesApp', kind: { fr: 'Projet .NET', en: '.NET project' }, url: 'https://github.com/Ala012/MicroservicesApp',
    skills: ['Microservices', 'ASP.NET Core', 'C#', 'MySQL / SQL', 'REST API'] },
  { title: 'CleanArchBank', kind: { fr: 'Projet .NET', en: '.NET project' }, url: 'https://github.com/Ala012/CleanArchBank',
    skills: ['Clean Architecture', 'ASP.NET Core', 'C#', 'MySQL / SQL', 'REST API', 'Swagger / OpenAPI'] },
  { title: 'WebTours QA', kind: { fr: 'Projet QA', en: 'QA project' }, url: 'https://github.com/Ala012/webtours-QAAa',
    skills: ['Tests', 'Python', 'CI/CD', 'Scrum / Agile'] },
];

export const MATCH_EXPERIENCES: MatchTarget[] = [
  { title: 'Iovision', kind: { fr: 'Stage, 2026', en: 'Internship, 2026' },
    skills: ['React', 'FastAPI', 'Python', 'MySQL / SQL', 'Business Intelligence', 'Machine Learning', 'Docker', 'Data analysis', 'Scrum / Agile'] },
  { title: 'ASM', kind: { fr: 'Stage, 2024', en: 'Internship, 2024' },
    skills: ['Angular', 'Laravel', 'PHP', 'MySQL / SQL', 'Data analysis', 'TypeScript'] },
  { title: 'Swiftcode', kind: { fr: 'Stage, 2023', en: 'Internship, 2023' },
    skills: ['React', 'Node.js', 'MongoDB', 'JavaScript', 'REST API'] },
];
