/**
 * Tujuan: Snapshot fallback daftar public repositories GitHub Izzudin Alqassam + Featured Case Studies
 * Caller: src/services/github.js, src/components/sections/ProjectsSection.jsx, src/data/index.js
 * Dependensi: -
 * Main Functions: GITHUB_USERNAME, featuredCaseStudies (array), projects (array)
 * Side Effects: None
 * Last Updated: 2026-12-10 (added featuredCaseStudies)
 */

export const GITHUB_USERNAME = 'Izzudinalqassam';

export const featuredCaseStudies = [
  {
    id: 'cs-ansible',
    category: 'INFRASTRUCTURE AUTOMATION',
    title: 'Ansible Multi-Container Deployment',
    impact: '20+ Docker services · 100+ servers',
    summary: 'Replaced manual server provisioning with idempotent Ansible playbooks to keep Docker Compose configurations consistent across production client hosts.',
    stack: ['Ansible', 'Docker', 'Docker Compose', 'Linux'],
    githubUrl: 'https://github.com/Izzudinalqassam/ansible-rosemary'
  },
  {
    id: 'cs-observability',
    category: 'MONITORING & OBSERVABILITY',
    title: 'Centralized Infra & App Telemetry',
    impact: '100+ components · 24/7 RCA',
    summary: 'Deployed Prometheus, Node Exporter, Grafana, and SigNoz dashboards to surface workload anomalies early and speed up production root-cause analysis.',
    stack: ['Prometheus', 'Grafana', 'SigNoz', 'Node Exporter'],
    githubUrl: 'https://github.com/Izzudinalqassam/techops-dashboards'
  },
  {
    id: 'cs-iot-ehs',
    category: 'FULL-STACK & IOT',
    title: 'RFID Workforce & EHS Reporting System',
    impact: '~50% less manual entry · 100+ personnel',
    summary: 'Built a real-time ESP8266 + RFID attendance/vehicle tracker backed by a 10+ table MySQL schema alongside an internal EHS reporting portal.',
    stack: ['PHP', 'MySQL', 'ESP8266', 'RFID'],
    githubUrl: 'https://github.com/Izzudinalqassam/EHS-System'
  }
];

const projects = [
  {
    id: 980593168,
    name: 'my-porto',
    description: 'This is my portofolio page',
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/my-porto',
    homepage: 'https://my-porto-ten-ivory.vercel.app',
    pushedAt: '2026-12-10T16:21:15Z'
  },
  {
    id: 1301200940,
    name: 'ansible-rosemary',
    description: null,
    language: 'Jinja',
    stars: 1,
    forks: 0,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/ansible-rosemary',
    homepage: null,
    pushedAt: '2026-12-10T09:57:32Z'
  },
  {
    id: 1418282593,
    name: 'dashboard-ops',
    description: null,
    language: null,
    stars: 0,
    forks: 0,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/dashboard-ops',
    homepage: null,
    pushedAt: '2026-10-14T02:57:14Z'
  },
  {
    id: 1128736219,
    name: 'masjidku',
    description: null,
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/masjidku',
    homepage: null,
    pushedAt: '2026-01-08T08:19:33Z'
  },
  {
    id: 1119645779,
    name: 'warehouse-dotnet',
    description: null,
    language: 'C#',
    stars: 0,
    forks: 0,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/warehouse-dotnet',
    homepage: null,
    pushedAt: '2025-12-20T15:01:53Z'
  },
  {
    id: 1088011812,
    name: 'faq-nodeflux',
    description: 'pertanyaan user',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/faq-nodeflux',
    homepage: null,
    pushedAt: '2025-11-07T10:17:46Z'
  },
  {
    id: 1087675197,
    name: 'love-ur-fragz',
    description: 'frag enthusiast',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/love-ur-fragz',
    homepage: null,
    pushedAt: '2025-11-01T13:30:55Z'
  },
  {
    id: 1044837417,
    name: 'fremisn-high-availibillity',
    description: null,
    language: null,
    stars: 0,
    forks: 0,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/fremisn-high-availibillity',
    homepage: null,
    pushedAt: '2025-08-26T09:34:01Z'
  },
  {
    id: 1043123395,
    name: 'CMS-SEO-FRIENDLY',
    description: null,
    language: 'TypeScript',
    stars: 1,
    forks: 0,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/CMS-SEO-FRIENDLY',
    homepage: null,
    pushedAt: '2025-08-23T08:20:59Z'
  },
  {
    id: 1040080687,
    name: 'personal-finance',
    description: null,
    language: 'PHP',
    stars: 0,
    forks: 0,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/personal-finance',
    homepage: null,
    pushedAt: '2025-08-21T17:23:31Z'
  },
  {
    id: 1032581336,
    name: 'techops-dashboards',
    description: 'dashboards for techops for IT documentation purposes',
    language: 'TypeScript',
    stars: 1,
    forks: 0,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/techops-dashboards',
    homepage: null,
    pushedAt: '2025-08-15T01:29:32Z'
  },
  {
    id: 1032906621,
    name: 'EHS-System',
    description: 'for ehs system',
    language: 'PHP',
    stars: 0,
    forks: 1,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/EHS-System',
    homepage: null,
    pushedAt: '2025-08-07T04:38:05Z'
  },
  {
    id: 985350809,
    name: 'todo_app',
    description: 'make with go and next',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/todo_app',
    homepage: null,
    pushedAt: '2025-05-17T15:26:14Z'
  },
  {
    id: 951121692,
    name: 'react-learning0',
    description: 'belajar react dari 0 by project ',
    language: 'CSS',
    stars: 0,
    forks: 0,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/react-learning0',
    homepage: null,
    pushedAt: '2025-03-20T14:13:36Z'
  },
  {
    id: 948412709,
    name: 'next-learning',
    description: 'belajar next-js',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/next-learning',
    homepage: null,
    pushedAt: '2025-03-14T09:56:12Z'
  },
  {
    id: 920416051,
    name: 'e-commerce',
    description: null,
    language: 'CSS',
    stars: 0,
    forks: 0,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/e-commerce',
    homepage: null,
    pushedAt: '2025-03-01T15:03:11Z'
  },
  {
    id: 859941073,
    name: 'latihan3-RevoU',
    description: null,
    language: 'HTML',
    stars: 0,
    forks: 0,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/latihan3-RevoU',
    homepage: null,
    pushedAt: '2024-09-19T14:53:00Z'
  },
  {
    id: 859063959,
    name: 'personal-accounting',
    description: null,
    language: 'CSS',
    stars: 0,
    forks: 1,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/personal-accounting',
    homepage: null,
    pushedAt: '2024-09-19T07:59:15Z'
  },
  {
    id: 858789196,
    name: 'latihan2_revou',
    description: null,
    language: 'HTML',
    stars: 0,
    forks: 0,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/latihan2_revou',
    homepage: null,
    pushedAt: '2024-09-17T14:49:26Z'
  },
  {
    id: 858185928,
    name: 'latihan1-revou',
    description: null,
    language: 'HTML',
    stars: 0,
    forks: 0,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/latihan1-revou',
    homepage: null,
    pushedAt: '2024-09-16T13:40:05Z'
  },
  {
    id: 773698637,
    name: 'Izzudin-webpro-2',
    description: 'Kumpulan tugas web programming2',
    language: 'PHP',
    stars: 0,
    forks: 0,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/Izzudin-webpro-2',
    homepage: null,
    pushedAt: '2024-04-24T02:19:38Z'
  },
  {
    id: 589064979,
    name: 'CuyUniversity',
    description: null,
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/CuyUniversity',
    homepage: null,
    pushedAt: '2023-01-14T23:57:09Z'
  },
  {
    id: 588630754,
    name: 'kumpulantugaskuliah',
    description: null,
    language: 'PHP',
    stars: 0,
    forks: 0,
    topics: [],
    githubUrl: 'https://github.com/Izzudinalqassam/kumpulantugaskuliah',
    homepage: null,
    pushedAt: '2023-01-13T15:55:35Z'
  }
];

export default projects;
