/**
 * Tujuan: Command Palette modal (`Ctrl+K` / `Cmd+K`) untuk navigasi cepat dan aksi recruiter (CV, email, GitHub, Credly)
 * Caller: src/components/Navbar.jsx
 * Dependensi: react, lucide-react
 * Main Functions: CommandPalette
 * Side Effects: Keyboard listeners (Arrow/Enter/Escape), clipboard write, scroll/external navigation
 * Last Updated: 2026-12-10
 */

import { useState, useEffect, useMemo, useRef } from 'react';
import {
  Terminal, Search, User, Briefcase, FolderGit2, Cpu,
  GraduationCap, Mail, Download, Copy, ExternalLink, Award, Check, X
} from 'lucide-react';

const EMAIL = 'izzudin.alqa@gmail.com';
const RESUME_URL = '/my-porto/resumes/GENERAL_CV_ALQA.pdf';

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  const commands = useMemo(() => [
    {
      id: 'whoami',
      label: 'whoami',
      description: 'About & Profile',
      group: 'Navigate',
      icon: User,
      run: () => { scrollToSection('about'); onClose(); }
    },
    {
      id: 'experience',
      label: 'experience',
      description: 'Work History & Impact',
      group: 'Navigate',
      icon: Briefcase,
      run: () => { scrollToSection('experience'); onClose(); }
    },
    {
      id: 'projects',
      label: 'projects',
      description: 'Case Studies & GitHub Repos',
      group: 'Navigate',
      icon: FolderGit2,
      run: () => { scrollToSection('projects'); onClose(); }
    },
    {
      id: 'skills',
      label: 'skills',
      description: 'Technical Stack',
      group: 'Navigate',
      icon: Cpu,
      run: () => { scrollToSection('skills'); onClose(); }
    },
    {
      id: 'education',
      label: 'education',
      description: 'Degree & Juara GCP',
      group: 'Navigate',
      icon: GraduationCap,
      run: () => { scrollToSection('education'); onClose(); }
    },
    {
      id: 'contact',
      label: 'contact',
      description: 'Direct Contact & Socials',
      group: 'Navigate',
      icon: Mail,
      run: () => { scrollToSection('contact'); onClose(); }
    },
    {
      id: 'download-cv',
      label: 'download cv',
      description: 'Download GENERAL_CV_ALQA.pdf',
      group: 'Actions',
      icon: Download,
      run: () => {
        const link = document.createElement('a');
        link.href = RESUME_URL;
        link.download = 'GENERAL_CV_ALQA.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        onClose();
      }
    },
    {
      id: 'copy-email',
      label: 'copy email',
      description: `Copy ${EMAIL}`,
      group: 'Actions',
      icon: copied ? Check : Copy,
      run: async () => {
        try {
          await navigator.clipboard.writeText(EMAIL);
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            onClose();
          }, 800);
        } catch {
          window.location.href = `mailto:${EMAIL}`;
          onClose();
        }
      }
    },
    {
      id: 'open-github',
      label: 'open github',
      description: 'github.com/Izzudinalqassam',
      group: 'External',
      icon: ExternalLink,
      run: () => {
        window.open('https://github.com/Izzudinalqassam', '_blank', 'noopener,noreferrer');
        onClose();
      }
    },
    {
      id: 'open-credly',
      label: 'open credly',
      description: 'credly.com/users/izzudin-al-qassam',
      group: 'External',
      icon: Award,
      run: () => {
        window.open('https://credly.com/users/izzudin-al-qassam', '_blank', 'noopener,noreferrer');
        onClose();
      }
    }
  ], [copied, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((cmd) =>
      cmd.label.toLowerCase().includes(q) ||
      cmd.description.toLowerCase().includes(q) ||
      cmd.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setCopied(false);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, activeIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: 'rgba(4, 8, 16, 0.78)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '12vh 1rem 1rem'
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '540px',
          background: '#0e1628',
          border: '1px solid rgba(0, 214, 143, 0.28)',
          borderRadius: '10px',
          boxShadow: '0 24px 64px rgba(0, 0, 0, 0.65)',
          overflow: 'hidden'
        }}
      >
        {/* Top bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '12px 14px',
          borderBottom: '1px solid rgba(148, 163, 184, 0.14)'
        }}>
          <Search size={15} color="#00d68f" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command (whoami, experience, download cv, copy email)..."
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#f8fafc',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.82rem'
            }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            style={{
              background: 'transparent',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              borderRadius: '4px',
              color: '#8b9cb3',
              padding: '3px 6px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.65rem'
            }}
          >
            <X size={11} /> ESC
          </button>
        </div>

        {/* Command list */}
        <div style={{ maxHeight: '340px', overflowY: 'auto', padding: '6px' }}>
          {filtered.length === 0 ? (
            <div style={{
              padding: '24px 12px',
              textAlign: 'center',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.78rem',
              color: '#8b9cb3'
            }}>
              No matching command for &quot;{query}&quot;
            </div>
          ) : (
            filtered.map((cmd, index) => {
              const IconComp = cmd.icon;
              const isActive = index === activeIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => cmd.run()}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    padding: '9px 12px',
                    borderRadius: '6px',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                    background: isActive ? 'rgba(0, 214, 143, 0.12)' : 'transparent',
                    transition: 'background 120ms ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                    <IconComp size={14} color={isActive ? '#00d68f' : '#8b9cb3'} />
                    <span style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      color: isActive ? '#00d68f' : '#e2e8f0'
                    }}>
                      {cmd.label}
                    </span>
                    <span style={{
                      fontSize: '0.78rem',
                      color: '#8b9cb3',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>
                      {cmd.id === 'copy-email' && copied ? 'Copied to clipboard!' : cmd.description}
                    </span>
                  </div>
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.64rem',
                    color: '#8b9cb3',
                    flexShrink: 0
                  }}>
                    {cmd.group}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer hint */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 14px',
          borderTop: '1px solid rgba(148, 163, 184, 0.12)',
          background: 'rgba(8, 13, 24, 0.65)',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.66rem',
          color: '#8b9cb3'
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Terminal size={11} color="#00d68f" />
            <span>↑↓ navigate · ↵ run</span>
          </span>
          <span>Ctrl+K / Cmd+K</span>
        </div>
      </div>
    </div>
  );
}
