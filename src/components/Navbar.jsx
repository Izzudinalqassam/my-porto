/**
 * Tujuan: Navigation bar — fixed, scroll-aware, tech-themed
 * Caller: App.jsx
 * Dependensi: framer-motion, lucide-react, ui/CommandPalette
 * Main Functions: Navbar
 * Side Effects: window scroll & keyboard (Ctrl/Cmd+K) event listeners
 * Last Updated: 2026-12-10 (added sticky Resume.pdf button + Ctrl+K CommandPalette)
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal, Download } from 'lucide-react';
import CommandPalette from './ui/CommandPalette';

const navItems = [
  { name: 'About', id: 'about' },
  { name: 'Experience', id: 'experience' },
  { name: 'Education', id: 'education' },
  { name: 'Projects', id: 'projects' },
  { name: 'Skills', id: 'skills' },
  { name: 'Contact', id: 'contact' }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Active section detection
      const sections = ['hero', ...navItems.map(i => i.id)];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          background: scrolled
            ? 'rgba(8, 13, 24, 0.92)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(0, 214, 143, 0.1)'
            : '1px solid transparent',
          transition: 'all 0.3s ease',
        }}
      >
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '60px' }}>

            {/* Logo */}
            <a
              href="#hero"
              onClick={(e) => handleClick(e, 'hero')}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}
            >
              <div style={{
                width: '28px', height: '28px',
                border: '1px solid rgba(0, 214, 143, 0.4)',
                borderRadius: '4px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Terminal size={14} color="#00d68f" />
              </div>
              <span style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.9rem',
                fontWeight: 600,
                color: '#00d68f',
                letterSpacing: '0.05em'
              }}>
                izzudin<span style={{ color: '#8b9cb3' }}>@alqa</span>
              </span>
            </a>

            {/* Desktop Nav */}
            <div className="nav-desktop-menu">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleClick(e, item.id)}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.78rem',
                    fontWeight: 500,
                    color: activeSection === item.id ? '#00d68f' : '#94a3b8',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease',
                    position: 'relative',
                  }}
                  onMouseEnter={e => { if (activeSection !== item.id) e.target.style.color = '#e2e8f0'; }}
                  onMouseLeave={e => { if (activeSection !== item.id) e.target.style.color = '#94a3b8'; }}
                >
                  {activeSection === item.id && (
                    <span style={{
                      position: 'absolute', left: '4px',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.65rem', color: '#00d68f', opacity: 0.7
                    }}>›</span>
                  )}
                  {item.name}
                </a>
              ))}
            </div>

            {/* Desktop Quick Actions */}
            <div className="nav-actions-desktop">
              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                title="Open Command Palette (Ctrl+K)"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.72rem',
                  color: '#8b9cb3',
                  background: 'rgba(17, 27, 46, 0.8)',
                  border: '1px solid rgba(148, 163, 184, 0.18)',
                  borderRadius: '5px',
                  padding: '5px 9px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <span style={{ color: '#00d68f' }}>$_</span>
                <span>Ctrl K</span>
              </button>
              <a
                href="/my-porto/resumes/GENERAL_CV_ALQA.pdf"
                download
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  color: '#080d18',
                  background: '#00d68f',
                  borderRadius: '5px',
                  padding: '6px 10px',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px'
                }}
              >
                <Download size={12} />
                <span>Resume.pdf</span>
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="nav-hamburger"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              top: '60px',
              left: 0,
              right: 0,
              background: 'rgba(8, 13, 24, 0.97)',
              borderBottom: '1px solid rgba(0, 214, 143, 0.1)',
              padding: '1rem 1.5rem',
              zIndex: 49,
              backdropFilter: 'blur(12px)',
            }}
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleClick(e, item.id)}
                style={{
                  display: 'block',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.85rem',
                  color: activeSection === item.id ? '#00d68f' : '#94a3b8',
                  padding: '10px 0',
                  textDecoration: 'none',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                }}
              >
                {activeSection === item.id ? '› ' : '  '}{item.name}
              </a>
            ))}
            <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
              <button
                type="button"
                onClick={() => { setMobileOpen(false); setCmdOpen(true); }}
                style={{
                  flex: 1,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.75rem',
                  color: '#e2e8f0',
                  background: 'rgba(17, 27, 46, 0.9)',
                  border: '1px solid rgba(148, 163, 184, 0.2)',
                  borderRadius: '5px',
                  padding: '8px 10px',
                  cursor: 'pointer'
                }}
              >
                $_ Command Palette
              </button>
              <a
                href="/my-porto/resumes/GENERAL_CV_ALQA.pdf"
                download
                onClick={() => setMobileOpen(false)}
                style={{
                  flex: 1,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: '#080d18',
                  background: '#00d68f',
                  borderRadius: '5px',
                  padding: '8px 10px',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                <Download size={13} /> Resume.pdf
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CommandPalette isOpen={cmdOpen} onClose={() => setCmdOpen(false)} />
    </>
  );
}