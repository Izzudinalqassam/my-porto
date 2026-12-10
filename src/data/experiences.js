/**
 * Tujuan: Data pengalaman profesional Izzudin Alqassam
 * Caller: ExperienceSection.jsx via TimelineItem
 * Dependensi: -
 * Main Functions: experiences (array)
 * Side Effects: None
 * Last Updated: 2026-12-10 (sync dengan CV terbaru)
 */

const experiences = [
  {
    id: 1,
    title: "TechOps Engineer",
    company: "PT Nodeflux Teknologi Indonesia",
    period: "February 2025 - Present",
    location: "South Jakarta, Indonesia",
    skills: ["Linux", "Docker", "Docker Compose", "Ansible", "Prometheus", "Grafana", "SigNoz", "Node Exporter", "PostgreSQL"],
    icon: "Rocket",
    level: "Contract",
    achievements: [
      "Automated deployment of 20+ multi-container Docker services with Ansible, replacing manual steps and keeping configuration consistent across servers",
      "Implemented centralized monitoring for 100+ infrastructure and application components with Prometheus, Grafana and SigNoz, enabling proactive anomaly detection",
      "Maintained 100+ Linux production servers across client environments, ensuring stability and reliability",
      "Resolved production incidents through root-cause analysis of system logs and workload metrics, providing 24/7 operational support to minimize client service disruption",
      "Validated backups, monitored queries and managed user access for production PostgreSQL databases",
      "Deployed AI and computer vision solutions using Docker containers"
    ]
  },
  {
    id: 2,
    title: "IT Programmer",
    company: "PT Jababeka Tbk",
    period: "September 2024 - January 2025",
    location: "Cikarang, Indonesia",
    skills: ["PHP", "MySQL", "ESP8266", "RFID", "IoT", "Web Development"],
    icon: "Code",
    level: "Internship (MSIB Batch 7)",
    achievements: [
      "Built a web-based attendance and vehicle tracking system with PHP, MySQL, ESP8266 and RFID for 100+ personnel, cutting manual data entry by about 50%",
      "Designed a MySQL database of 10+ tables to synchronize real-time RFID transaction logs",
      "Developed an internal Environment, Health and Safety (EHS) reporting system",
      "Wrote 20+ pages of technical documentation on system architecture, database design and deployment"
    ]
  },
  {
    id: 3,
    title: "IT Support",
    company: "PT Prima Unggul Persada",
    period: "May 2024 - September 2024",
    location: "Cikarang, Indonesia",
    skills: ["Helpdesk Support", "Hardware Troubleshooting", "Preventive Maintenance", "Data Backups", "IT Security"],
    icon: "Monitor",
    level: "Internship",
    achievements: [
      "Resolved hardware, software and basic connectivity issues for office users",
      "Processed daily helpdesk requests and escalated critical issues to senior engineers",
      "Performed routine preventive maintenance and supported data backups following IT security guidelines"
    ]
  },
  {
    id: 4,
    title: "Technical Support",
    company: "Universitas Bina Sarana Informatika",
    period: "May 2024 - September 2024",
    location: "Cikarang, Indonesia",
    skills: ["Technical Support", "Hardware Troubleshooting", "Networking", "Audio-Visual Systems"],
    icon: "GraduationCap",
    level: "Internship",
    achievements: [
      "Prepared and maintained campus computer labs and classroom technical setups weekly",
      "Resolved hardware, networking and audio-visual issues during live classes and campus events"
    ]
  },
  {
    id: 5,
    title: "IBM Cloud and Cyber Security",
    company: "PT Kinema Systrans Multimedia (Infinite Learning)",
    period: "August 2023 - January 2024",
    location: "Remote",
    skills: ["IBM Cloud", "RHEL", "IBM QRadar", "Firewall Rules", "Cybersecurity", "Linux Administration"],
    icon: "Shield",
    level: "Internship (MSIB Batch 5)",
    achievements: [
      "Configured user access, permissions and core services on RHEL virtual machines under supervision",
      "Monitored security events and logs with IBM QRadar; applied basic firewall rules in test environments",
      "Earned recognition as Most Active Student with the Highest Academic Performance"
    ]
  }
];

export default experiences;
