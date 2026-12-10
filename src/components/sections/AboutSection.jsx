/**
 * Tujuan: About section — professional summary dan core competencies + 3D tilt + counter animations
 * Caller: App.jsx → about.jsx → AboutSection.jsx
 * Dependensi: framer-motion, lucide-react, hooks/useAnimations
 * Main Functions: AboutSection
 * Side Effects: DOM mousemove listeners per card
 * Last Updated: 2026-12-10 (sync dengan CV terbaru)
 */

import { motion } from 'framer-motion';
import { Server, Cloud, Code, Activity, ExternalLink } from 'lucide-react';
import { useTilt, useCountUp } from '../../hooks/useAnimations';

const competencies = [
  {
    icon: Server, title: 'Core Operations & Linux',
    items: ['Linux Administration', 'Containerization', 'Infrastructure Automation', 'RCA & Incident Response'],
    accent: '#00d68f'
  },
  {
    icon: Code, title: 'DevOps & Development',
    items: ['Docker & Docker Compose', 'Ansible & Git', 'Python & PHP', 'Claude Code'],
    accent: '#f59e0b'
  },
  {
    icon: Activity, title: 'Monitoring & Databases',
    items: ['Prometheus & Grafana', 'SigNoz & Node Exporter', 'PostgreSQL Administration', 'MySQL Database Design'],
    accent: '#3b7cf7'
  },
  {
    icon: Cloud, title: 'Cloud, Network & Security',
    items: ['AWS (Fundamental) & Google Cloud', 'IBM Cloud & RHEL', 'MikroTik Networking', 'IBM QRadar & Firewall Rules'],
    accent: '#7c3aed'
  },
];

/* Metric card with count-up */
function MetricCard({ metric, label, target, suffix = '' }) {
  const { count, ref } = useCountUp(target, 1000);
  const displayValue = target ? `${count}${suffix}` : metric;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05, y: -3 }}
      transition={{ type: 'spring', stiffness: 300 }}
      style={{
        padding: '1rem',
        background: 'rgba(0, 214, 143, 0.04)',
        borderRadius: '6px',
        border: '1px solid rgba(0, 214, 143, 0.1)',
        cursor: 'default',
      }}
    >
      <div style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '1.5rem', fontWeight: 700, color: '#00d68f',
        marginBottom: '4px'
      }}>{displayValue}</div>
      <div style={{ fontSize: '0.75rem', color: '#475569' }}>{label}</div>
    </motion.div>
  );
}

/* Competency card with 3D tilt */
function CompetencyCard({ comp, index }) {
  const { tiltRef, style, handleMouseMove, handleMouseLeave } = useTilt(6);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.09 }}
      ref={tiltRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="card-tech card-glow-border card-3d"
      style={{ padding: '1.25rem', ...style }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
        <motion.div
          whileHover={{ rotate: 15, scale: 1.15 }}
          transition={{ type: 'spring', stiffness: 400 }}
          style={{
            width: '32px', height: '32px',
            border: `1px solid ${comp.accent}30`,
            borderRadius: '6px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: `${comp.accent}10`
          }}
        >
          <comp.icon size={16} color={comp.accent} />
        </motion.div>
        <h3 style={{ fontSize: '0.85rem', fontWeight: 600, color: '#e2e8f0' }}>{comp.title}</h3>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {comp.items.map((item, j) => (
          <motion.div
            key={j}
            initial={{ opacity: 0, x: -6 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 + j * 0.05 }}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.65rem', color: comp.accent
            }}>›</span>
            <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{item}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

const AboutSection = () => {
  return (
    <section id="about" style={{ padding: '80px 1.5rem', position: 'relative' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '3rem' }}
        >
          <span className="section-label">// about</span>
          <h2 style={{
            fontSize: 'clamp(1.75rem, 4vw, 2.25rem)',
            fontWeight: 700, color: '#e2e8f0',
            letterSpacing: '-0.02em', marginTop: '0.5rem'
          }}>Professional Profile</h2>
        </motion.div>

        {/* Summary + Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="card-tech"
          style={{ padding: '1.75rem', marginBottom: '1.5rem' }}
        >
          <p style={{
            fontSize: '0.95rem', color: '#94a3b8', lineHeight: 1.8, marginBottom: '1.5rem'
          }}>
            TechOps Engineer managing 100+ Linux production servers, automating Docker deployments
            with Ansible, administering PostgreSQL, and monitoring with Prometheus, Grafana, and SigNoz.
            Seeking DevOps, Site Reliability Engineering, Cloud Operations, System Administration,
            or IT Operations roles.
          </p>

          {/* Animated metric grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '1rem'
          }}>
            <MetricCard target={100} suffix="+" label="Linux production servers managed" />
            <MetricCard target={100} suffix="+" label="Components monitored centrally" />
            <MetricCard target={20} suffix="+" label="Docker services automated with Ansible" />
            <MetricCard metric="24/7" label="Production incident & RCA support" />
          </div>
        </motion.div>

        {/* Core Competencies label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          style={{ marginBottom: '1rem' }}
        >
          <span className="section-label">// core_competencies</span>
        </motion.div>

        {/* 3D tilt competency cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem', marginBottom: '1.5rem'
        }}>
          {competencies.map((comp, i) => (
            <CompetencyCard key={i} comp={comp} index={i} />
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="card-tech"
          style={{ padding: '1.5rem' }}
        >
          <span className="section-label" style={{ marginBottom: '1rem', display: 'block' }}>
            // certifications
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {[
              { name: 'Network Administrator Madya', issuer: 'BNSP', period: '2023 – 2028' },
              { name: 'Pengembang Perangkat Lunak (Software Developer)', issuer: 'BNSP', period: '2024 – 2029' },
              { name: 'PCAP: Programming Essentials in Python', issuer: 'Cisco Networking Academy', period: null },
              {
                name: 'Juara GCP Season 12',
                issuer: 'Google Cloud',
                period: 'Jan 2026 – Mar 2026',
                detail: 'Gemini, Vertex AI & ADK · 10+ badges (6+ skill badges)',
                href: 'https://credly.com/users/izzudin-al-qassam'
              },
            ].map((cert, i) => {
              const cardStyle = {
                padding: '10px 14px',
                background: 'rgba(59, 124, 247, 0.07)',
                border: '1px solid rgba(59, 124, 247, 0.15)',
                borderRadius: '6px',
                cursor: cert.href ? 'pointer' : 'default',
                textDecoration: 'none',
                display: 'block'
              };
              const metaText = cert.period ? `${cert.issuer} · ${cert.period}` : cert.issuer;
              const inner = (
                <>
                  <div style={{
                    fontSize: '0.82rem', fontWeight: 600, color: '#e2e8f0',
                    display: 'flex', alignItems: 'center', gap: '6px'
                  }}>
                    <span>{cert.name}</span>
                    {cert.href && <ExternalLink size={11} color="#60a5fa" />}
                  </div>
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.68rem', color: '#60a5fa'
                  }}>{metaText}</div>
                  {cert.detail && (
                    <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '3px' }}>
                      {cert.detail}
                    </div>
                  )}
                </>
              );

              return cert.href ? (
                <motion.a
                  key={i}
                  href={cert.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.04, y: -2 }}
                  style={cardStyle}
                >
                  {inner}
                </motion.a>
              ) : (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.04, y: -2 }}
                  style={cardStyle}
                >
                  {inner}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
