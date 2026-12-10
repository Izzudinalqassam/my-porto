/**
 * Tujuan: Hero section — Industrial Ops 2-column landing dengan pitch + Live Ops Telemetry panel + Tech Stack strip
 * Caller: App.jsx -> Hero.jsx -> HeroSection.jsx
 * Dependensi: react, framer-motion, lucide-react, hooks/useAnimations
 * Main Functions: HeroSection, TechStackStrip, OpsTelemetryPanel
 * Side Effects: None
 * Last Updated: 2026-12-10 (2-column Industrial Ops layout + Telemetry panel)
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Download, Github, Linkedin, MapPin, ChevronDown, Terminal } from 'lucide-react';
import { useTypewriter, useCountUp } from '../../hooks/useAnimations';

const TECH_STACK = [
  { name: 'Linux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg' },
  { name: 'Ubuntu', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/ubuntu/ubuntu-original.svg' },
  { name: 'Red Hat Enterprise Linux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redhat/redhat-original.svg' },
  { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  { name: 'Ansible', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/ansible/ansible-original.svg' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
  { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  { name: 'Prometheus', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prometheus/prometheus-original.svg' },
  { name: 'Grafana', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/grafana/grafana-original.svg' },
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
  { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
  { name: 'Google Cloud', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg' },
];

const TELEMETRY_ROWS = [
  { key: 'FLEET', val: '100+ Linux Servers (Ubuntu / RHEL)' },
  { key: 'AUTOMATION', val: '20+ Docker Stacks via Ansible' },
  { key: 'OBSERVABILITY', val: 'Prometheus · Grafana · SigNoz' },
  { key: 'DATABASES', val: 'PostgreSQL · MySQL (Prod)' },
  { key: 'SUPPORT', val: '24/7 Incident Response & RCA' },
  { key: 'DEGREE', val: 'S1 IT · GPA 4.00 / 4.00' },
  { key: 'LOCATION', val: 'South Jakarta (Remote / Hybrid)' },
];

/* ---- GitHub-style Tech Stack icon strip ---- */
function TechStackStrip() {
  const [hoveredTech, setHoveredTech] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.35 }}
      style={{ marginBottom: '1.5rem' }}
    >
      <div style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '0.72rem',
        color: '#8b9cb3',
        marginBottom: '0.6rem',
        display: 'flex',
        alignItems: 'center',
        gap: '6px'
      }}>
        <span>// tech_stack</span>
        {hoveredTech && (
          <span style={{ color: '#00d68f' }}>› {hoveredTech}</span>
        )}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {TECH_STACK.map((tech) => {
          const isHovered = hoveredTech === tech.name;
          return (
            <motion.div
              key={tech.name}
              whileHover={{ y: -2, scale: 1.06 }}
              transition={{ duration: 0.15 }}
              onMouseEnter={() => setHoveredTech(tech.name)}
              onMouseLeave={() => setHoveredTech(null)}
              title={tech.name}
              aria-label={tech.name}
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '7px',
                background: 'rgba(17, 27, 46, 0.85)',
                border: isHovered
                  ? '1px solid rgba(0, 214, 143, 0.5)'
                  : '1px solid rgba(148, 163, 184, 0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'border-color 150ms ease',
                cursor: 'default'
              }}
            >
              <img
                src={tech.icon}
                alt={tech.name}
                width={24}
                height={24}
                loading="lazy"
                style={{ width: '24px', height: '24px', objectFit: 'contain' }}
              />
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

/* ---- Mini counter box inside Telemetry Panel ---- */
function TelemetryCounter({ target, suffix = '', label }) {
  const { count, ref } = useCountUp(target, 1100);
  return (
    <div
      ref={ref}
      style={{
        padding: '10px 12px',
        background: 'rgba(8, 13, 24, 0.72)',
        border: '1px solid rgba(148, 163, 184, 0.12)',
        borderRadius: '6px'
      }}
    >
      <div style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '1.25rem',
        fontWeight: 700,
        color: '#00d68f',
        lineHeight: 1.2
      }}>
        {count}{suffix}
      </div>
      <div style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '0.64rem',
        color: '#8b9cb3',
        textTransform: 'uppercase',
        letterSpacing: '0.06em',
        marginTop: '3px'
      }}>
        {label}
      </div>
    </div>
  );
}

/* ---- Industrial Ops Telemetry Card (right column) ---- */
function OpsTelemetryPanel() {
  return (
    <motion.aside
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25 }}
      aria-label="Production operations telemetry summary"
      style={{
        background: 'rgba(14, 22, 40, 0.9)',
        border: '1px solid rgba(148, 163, 184, 0.16)',
        borderRadius: '10px',
        overflow: 'hidden',
        boxShadow: '0 20px 48px rgba(0, 0, 0, 0.4)'
      }}
    >
      {/* Terminal / Grafana header bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px 14px',
        background: 'rgba(8, 13, 24, 0.85)',
        borderBottom: '1px solid rgba(148, 163, 184, 0.14)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Terminal size={13} color="#00d68f" />
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.74rem',
            color: '#e2e8f0',
            fontWeight: 600
          }}>
            izzudin@prod-ops:~
          </span>
        </div>
        <span style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.66rem',
          fontWeight: 600,
          color: '#00d68f',
          padding: '2px 8px',
          borderRadius: '4px',
          background: 'rgba(0, 214, 143, 0.1)',
          border: '1px solid rgba(0, 214, 143, 0.28)'
        }}>
          <span style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: '#00d68f'
          }} />
          ONLINE
        </span>
      </div>

      {/* Key-value telemetry rows */}
      <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '9px' }}>
        {TELEMETRY_ROWS.map((row) => (
          <div
            key={row.key}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              gap: '12px',
              paddingBottom: '8px',
              borderBottom: '1px dashed rgba(148, 163, 184, 0.12)'
            }}
          >
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.67rem',
              color: '#8b9cb3',
              letterSpacing: '0.06em',
              flexShrink: 0
            }}>
              {row.key}
            </span>
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.74rem',
              color: '#e2e8f0',
              textAlign: 'right'
            }}>
              {row.val}
            </span>
          </div>
        ))}

        {/* Bottom 3-column mini counters */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: '8px',
          marginTop: '4px'
        }}>
          <TelemetryCounter target={100} suffix="+" label="Linux Servers" />
          <TelemetryCounter target={20} suffix="+" label="Automated Svcs" />
          <TelemetryCounter target={100} suffix="+" label="Monitored Nodes" />
        </div>
      </div>
    </motion.aside>
  );
}

const HeroSection = () => {
  const handleScroll = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const roleText = useTypewriter([
    'TechOps Engineer',
    'Linux System Administration',
    'DevOps & SRE',
    'Infrastructure Automation',
    'Monitoring & Observability',
  ], 65);

  return (
    <section id="hero" style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '92px 1.5rem 64px',
      overflow: 'hidden'
    }}>
      <div style={{ position: 'relative', zIndex: 2, maxWidth: '1100px', width: '100%', margin: '0 auto' }}>
        <div className="hero-grid">
          {/* Left column: Value pitch & actions */}
          <div>
            {/* Availability status badge */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              style={{ marginBottom: '1.25rem' }}
            >
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.7rem',
                fontWeight: 600,
                letterSpacing: '0.06em',
                color: '#00d68f',
                padding: '5px 10px',
                borderRadius: '4px',
                background: 'rgba(0, 214, 143, 0.08)',
                border: '1px solid rgba(0, 214, 143, 0.25)'
              }}>
                <span style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: '#00d68f',
                  animation: 'blink 2s ease-in-out infinite'
                }} />
                OPEN FOR DEVOPS · SRE · SYSADMIN ROLES
              </span>
            </motion.div>

            {/* Name — crisp high-contrast heading */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              style={{
                fontSize: 'clamp(2.35rem, 5vw, 3.65rem)',
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                color: '#f8fafc',
                marginBottom: '0.75rem',
              }}
            >
              Izzudin Alqassam
            </motion.h1>

            {/* Typewriter role */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 'clamp(0.9rem, 1.8vw, 1.05rem)',
                fontWeight: 500,
                color: '#00d68f',
                marginBottom: '1.25rem',
                minHeight: '1.7rem',
                display: 'flex', alignItems: 'center', gap: '6px'
              }}
            >
              <span style={{ color: '#8b9cb3' }}>{'>'}</span>
              <span>{roleText}</span>
              <span className="cursor-blink" style={{ marginLeft: '1px' }}>▌</span>
            </motion.div>

            {/* Summary */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              style={{
                fontSize: '0.98rem',
                color: '#94a3b8',
                lineHeight: 1.75,
                maxWidth: '580px',
                marginBottom: '1.75rem'
              }}
            >
              TechOps Engineer managing 100+ Linux production servers, automating
              Docker deployments with Ansible, administering PostgreSQL, and
              monitoring with Prometheus, Grafana, and SigNoz.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28 }}
              style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '1.75rem' }}
            >
              <a
                href="/my-porto/resumes/GENERAL_CV_ALQA.pdf"
                download
                className="btn-primary"
              >
                <Download size={14} /> Download CV
              </a>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); handleScroll('contact'); }}
                className="btn-secondary"
              >
                <Mail size={14} /> Contact Me
              </a>
              <a
                href="https://github.com/Izzudinalqassam"
                target="_blank" rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Github size={14} /> GitHub
              </a>
              <a
                href="https://linkedin.com/in/izzudinalqassam"
                target="_blank" rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Linkedin size={14} /> LinkedIn
              </a>
            </motion.div>

            {/* Tech Stack Icons */}
            <TechStackStrip />

            {/* Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.4 }}
              style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <MapPin size={13} color="#8b9cb3" />
              <span style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.75rem', color: '#8b9cb3'
              }}>South Jakarta, Indonesia · Open to remote/hybrid</span>
            </motion.div>
          </div>

          {/* Right column: Ops Telemetry Panel */}
          <OpsTelemetryPanel />
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        onClick={() => handleScroll('about')}
        aria-label="Scroll to about section"
        style={{
          position: 'absolute', bottom: '1.5rem', left: '50%',
          transform: 'translateX(-50%)',
          background: 'transparent', border: 'none', cursor: 'pointer',
          color: '#8b9cb3', zIndex: 2,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px'
        }}
      >
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.65rem', color: '#8b9cb3',
          letterSpacing: '0.1em'
        }}>
          scroll
        </span>
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ChevronDown size={18} />
        </motion.div>
      </motion.button>
    </section>
  );
};

export default HeroSection;
