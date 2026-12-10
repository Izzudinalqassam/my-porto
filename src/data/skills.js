/**
 * Tujuan: Data technical skills Izzudin Alqassam
 * Caller: SkillsSection.jsx via SkillCategory
 * Dependensi: -
 * Main Functions: skills (array)
 * Side Effects: None
 * Last Updated: 2026-12-10 (sync dengan CV terbaru)
 */

const skills = [
  {
    id: 1,
    name: "Core Skills",
    items: [
      "Troubleshooting and Problem Solving",
      "Root-Cause Analysis (RCA)",
      "Incident Response",
      "Infrastructure Automation",
      "Monitoring and Observability",
      "Linux Administration",
      "Containerization"
    ],
    icon: "Server",
    color: "from-cyan-400 to-teal-500"
  },
  {
    id: 2,
    name: "DevOps & Development",
    items: [
      "Docker",
      "Docker Compose",
      "Ansible",
      "Git",
      "Python",
      "PHP",
      "Claude Code"
    ],
    icon: "GitBranch",
    color: "from-emerald-400 to-cyan-500"
  },
  {
    id: 3,
    name: "Monitoring & Databases",
    items: [
      "Prometheus",
      "Grafana",
      "SigNoz",
      "Node Exporter",
      "PostgreSQL",
      "MySQL"
    ],
    icon: "Activity",
    color: "from-blue-400 to-indigo-500"
  },
  {
    id: 4,
    name: "Cloud, Networking & Security",
    items: [
      "AWS (Fundamental)",
      "IBM Cloud",
      "Google Cloud",
      "MikroTik",
      "IBM QRadar"
    ],
    icon: "Cloud",
    color: "from-sky-400 to-blue-500"
  }
];

export default skills;
