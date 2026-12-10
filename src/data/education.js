/**
 * Tujuan: Data pendidikan dan program Izzudin Alqassam
 * Caller: EducationSection.jsx via TimelineItem
 * Dependensi: -
 * Main Functions: education (array)
 * Side Effects: None
 * Last Updated: 2026-12-10 (sync dengan CV terbaru)
 */

const education = [
  {
    id: 1,
    degree: "Bachelor's Degree (S1) in Information Technology",
    institution: "Universitas Bina Sarana Informatika",
    location: "Cikarang, Indonesia",
    period: "September 2021 - December 2025",
    gpa: "4.00/4.00",
    icon: "GraduationCap",
    level: "S1",
    highlights: [
      "Thesis: Design of a real-time IoT and web-based employee monitoring system at PT Jababeka & Co",
      "Completed two Kampus Merdeka MSIB programs (Batch 5 and 7) in system administration, cloud computing, cybersecurity and web development"
    ],
    achievements: [
      "GPA 4.00/4.00",
      "Two Kampus Merdeka MSIB completions (Batch 5 & 7)",
      "BNSP National Certifications (Network Administrator Madya & Software Developer)"
    ],
    skills: ["System Administration", "Cloud Computing", "Cybersecurity", "Web Development", "IoT", "MySQL"]
  },
  {
    id: 2,
    degree: "Juara GCP Season 12",
    institution: "Google Cloud",
    location: "Online",
    period: "January 2026 - March 2026",
    gpa: null,
    icon: "Cloud",
    level: "Program",
    credentialUrl: "https://credly.com/users/izzudin-al-qassam",
    credentialLabel: "Verify Badges on Credly",
    highlights: [
      "Completed hands-on labs with Gemini, Vertex AI and Agent Development Kit (ADK)",
      "Earned 10+ Google Cloud badges including 6+ skill badges"
    ],
    achievements: [
      "10+ Google Cloud badges (6+ skill badges)",
      "Hands-on labs with Gemini, Vertex AI and Agent Development Kit"
    ],
    skills: ["Google Cloud", "Gemini", "Vertex AI", "Agent Development Kit (ADK)"]
  }
];

export default education;
