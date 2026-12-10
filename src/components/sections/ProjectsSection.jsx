/**
 * Tujuan: Projects section — Featured Case Studies + live public GitHub repositories dengan filter bahasa dan toggle repo latihan
 * Caller: App.jsx -> Projects.jsx -> ProjectsSection.jsx
 * Dependensi: react, framer-motion, lucide-react, services/github.js, data/projects.js
 * Main Functions: ProjectsSection
 * Side Effects: Fetch public GitHub repos via services/github.js
 * Last Updated: 2026-12-10 (added Featured Case Studies + learning repo filter + contrast boost)
 */

import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Github, ExternalLink, FolderGit2, Star, GitFork, Clock,
  ChevronDown, ChevronUp, Layers
} from 'lucide-react';
import { fetchGithubRepos } from '../../services/github';
import fallbackProjects, { GITHUB_USERNAME, featuredCaseStudies } from '../../data/projects';

const INITIAL_VISIBLE_COUNT = 6;
const LEARNING_REPO_PATTERN = /(latihan|learning|kumpulantugaskuliah|cuyuniversity|webpro)/i;

const langColor = {
  TypeScript: '#3178c6',
  JavaScript: '#f7df1e',
  PHP: '#777bb4',
  Jinja: '#a51f17',
  'C#': '#178600',
  Python: '#3572A5',
  Go: '#00ADD8',
  Shell: '#89e051',
  Dockerfile: '#384d54',
  HTML: '#e34c26',
  CSS: '#563d7c',
};

function isLearningRepo(repo) {
  return LEARNING_REPO_PATTERN.test(repo.name || '');
}

function formatMonthYear(isoDate) {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

const ProjectsSection = () => {
  const [repos, setRepos] = useState([]);
  const [source, setSource] = useState('loading');
  const [selectedLang, setSelectedLang] = useState('All');
  const [includeLearning, setIncludeLearning] = useState(false);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    fetchGithubRepos({ username: GITHUB_USERNAME, signal: controller.signal })
      .then((result) => {
        setRepos(result.repos);
        setSource(result.source);
      })
      .catch((error) => {
        if (error && error.name === 'AbortError') return;
        setRepos(fallbackProjects);
        setSource('fallback');
      });

    return () => controller.abort();
  }, []);

  const learningCount = useMemo(
    () => repos.filter(isLearningRepo).length,
    [repos]
  );

  const scopedRepos = useMemo(() => {
    if (includeLearning) return repos;
    return repos.filter((repo) => !isLearningRepo(repo));
  }, [repos, includeLearning]);

  const languageTabs = useMemo(() => {
    const counts = new Map();
    for (const repo of scopedRepos) {
      if (!repo.language) continue;
      counts.set(repo.language, (counts.get(repo.language) || 0) + 1);
    }
    const sorted = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([name, count]) => ({ name, count }));
    return [{ name: 'All', count: scopedRepos.length }, ...sorted];
  }, [scopedRepos]);

  const filteredRepos = useMemo(() => {
    if (selectedLang === 'All') return scopedRepos;
    return scopedRepos.filter((repo) => repo.language === selectedLang);
  }, [scopedRepos, selectedLang]);

  const visibleRepos = useMemo(() => {
    if (selectedLang !== 'All' || showAll) return filteredRepos;
    return filteredRepos.slice(0, INITIAL_VISIBLE_COUNT);
  }, [filteredRepos, selectedLang, showAll]);

  const handleSelectLanguage = (lang) => {
    setSelectedLang(lang);
    setShowAll(false);
  };

  const handleToggleLearning = () => {
    setIncludeLearning((prev) => !prev);
    setSelectedLang('All');
    setShowAll(false);
  };

  return (
    <section id="projects" style={{ padding: '80px 1.5rem', position: 'relative' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>

        {/* Part 1: Featured Case Studies */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          style={{ marginBottom: '2rem' }}
        >
          <span className="section-label">// featured_work</span>
          <h2 style={{
            fontSize: 'clamp(1.75rem, 4vw, 2.25rem)',
            fontWeight: 700,
            color: '#f8fafc',
            letterSpacing: '-0.02em',
            marginTop: '0.5rem'
          }}>Featured Case Studies</h2>
          <p style={{ color: '#8b9cb3', fontSize: '0.9rem', marginTop: '0.4rem' }}>
            Production automation, centralized observability, and full-stack IoT delivery
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1rem',
          marginBottom: '3.5rem'
        }}>
          {featuredCaseStudies.map((cs, index) => (
            <motion.div
              key={cs.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className="card-tech"
              style={{
                padding: '1.35rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.64rem',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  color: '#00d68f'
                }}>
                  {cs.category}
                </span>
                <Layers size={14} color="#8b9cb3" />
              </div>

              <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#f8fafc', lineHeight: 1.35 }}>
                {cs.title}
              </h3>

              <div style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.72rem',
                color: '#60a5fa',
                padding: '4px 8px',
                borderRadius: '4px',
                background: 'rgba(59, 124, 247, 0.08)',
                border: '1px solid rgba(59, 124, 247, 0.2)',
                alignSelf: 'flex-start'
              }}>
                {cs.impact}
              </div>

              <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.65, flex: 1 }}>
                {cs.summary}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                {cs.stack.map((tech) => (
                  <span key={tech} className="skill-tag">{tech}</span>
                ))}
              </div>

              <div style={{
                paddingTop: '0.75rem',
                borderTop: '1px solid rgba(148, 163, 184, 0.12)',
                display: 'flex',
                justifyContent: 'flex-end'
              }}>
                <a
                  href={cs.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.72rem',
                    color: '#e2e8f0',
                    textDecoration: 'none'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#00d68f'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = '#e2e8f0'; }}
                >
                  <Github size={13} />
                  <span>Inspect Repository</span>
                  <ExternalLink size={11} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Part 2: Live GitHub Repositories */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          style={{ marginBottom: '1.5rem' }}
        >
          <span className="section-label">// github_repositories</span>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
            flexWrap: 'wrap', gap: '12px', marginTop: '0.5rem'
          }}>
            <div>
              <h3 style={{
                fontSize: 'clamp(1.35rem, 3vw, 1.75rem)',
                fontWeight: 700,
                color: '#f8fafc',
                letterSpacing: '-0.02em'
              }}>Public Repositories</h3>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                flexWrap: 'wrap', marginTop: '0.5rem'
              }}>
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.72rem',
                  padding: '3px 8px',
                  borderRadius: '4px',
                  background: source === 'live'
                    ? 'rgba(0, 214, 143, 0.1)'
                    : 'rgba(96, 165, 250, 0.1)',
                  border: source === 'live'
                    ? '1px solid rgba(0, 214, 143, 0.25)'
                    : '1px solid rgba(96, 165, 250, 0.25)',
                  color: source === 'live' ? '#00d68f' : '#60a5fa',
                }}>
                  {source === 'loading'
                    ? '● Syncing with GitHub...'
                    : source === 'live'
                      ? `● Live from GitHub · ${scopedRepos.length} repos`
                      : `● Cached snapshot · ${scopedRepos.length} repos`}
                </span>

                {source !== 'loading' && learningCount > 0 && (
                  <button
                    type="button"
                    onClick={handleToggleLearning}
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.7rem',
                      color: includeLearning ? '#00d68f' : '#8b9cb3',
                      background: 'transparent',
                      border: '1px solid rgba(148, 163, 184, 0.2)',
                      borderRadius: '4px',
                      padding: '3px 8px',
                      cursor: 'pointer'
                    }}
                  >
                    {includeLearning
                      ? 'Hide learning repos'
                      : `Show learning repos (+${learningCount})`}
                  </button>
                )}
              </div>
            </div>

            <a
              href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.75rem',
                color: '#60a5fa',
                textDecoration: 'none',
                padding: '6px 12px',
                borderRadius: '6px',
                background: 'rgba(96, 165, 250, 0.08)',
                border: '1px solid rgba(96, 165, 250, 0.2)'
              }}
            >
              <Github size={13} />
              <span>View all on GitHub</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </motion.div>

        {/* Language filter bar */}
        {source !== 'loading' && languageTabs.length > 1 && (
          <div style={{
            display: 'flex', flexWrap: 'wrap', gap: '8px',
            marginBottom: '1.5rem'
          }}>
            {languageTabs.map((tab) => {
              const active = selectedLang === tab.name;
              return (
                <button
                  key={tab.name}
                  type="button"
                  onClick={() => handleSelectLanguage(tab.name)}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.72rem',
                    padding: '5px 11px',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    border: active
                      ? '1px solid rgba(0, 214, 143, 0.45)'
                      : '1px solid rgba(148, 163, 184, 0.14)',
                    background: active
                      ? 'rgba(0, 214, 143, 0.12)'
                      : 'rgba(14, 22, 40, 0.7)',
                    color: active ? '#00d68f' : '#94a3b8',
                    transition: 'all 150ms ease'
                  }}
                >
                  {tab.name} ({tab.count})
                </button>
              );
            })}
          </div>
        )}

        {/* Loading skeletons */}
        {source === 'loading' ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1rem'
          }}>
            {Array.from({ length: INITIAL_VISIBLE_COUNT }).map((_, i) => (
              <div
                key={i}
                className="card-tech"
                style={{
                  padding: '1.25rem',
                  minHeight: '160px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  opacity: 0.65
                }}
              >
                <div style={{ width: '45%', height: '14px', borderRadius: '4px', background: 'rgba(148,163,184,0.12)' }} />
                <div style={{ width: '85%', height: '12px', borderRadius: '4px', background: 'rgba(148,163,184,0.08)' }} />
                <div style={{ width: '60%', height: '12px', borderRadius: '4px', background: 'rgba(148,163,184,0.08)' }} />
              </div>
            ))}
          </div>
        ) : (
          <>
            {/* Repositories grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '1rem'
            }}>
              {visibleRepos.map((repo, index) => {
                const langClr = langColor[repo.language] || '#94a3b8';
                const updatedText = formatMonthYear(repo.pushedAt);

                return (
                  <motion.div
                    key={repo.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: Math.min(index, 5) * 0.05 }}
                    className="card-tech"
                    style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
                  >
                    {/* Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{
                        width: '32px', height: '32px',
                        border: '1px solid rgba(0, 214, 143, 0.2)',
                        borderRadius: '6px',
                        background: 'rgba(0, 214, 143, 0.06)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}>
                        <FolderGit2 size={14} color="#00d68f" />
                      </div>
                      {updatedText && (
                        <span style={{
                          display: 'flex', alignItems: 'center', gap: '4px',
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: '0.68rem', color: '#8b9cb3'
                        }}>
                          <Clock size={11} />
                          <span>{updatedText}</span>
                        </span>
                      )}
                    </div>

                    {/* Repository name */}
                    <a
                      href={repo.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontSize: '0.95rem', fontWeight: 600, color: '#f8fafc',
                        textDecoration: 'none', wordBreak: 'break-word'
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = '#00d68f'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = '#f8fafc'; }}
                    >
                      {repo.name}
                    </a>

                    {/* Description */}
                    <p style={{
                      fontSize: '0.8rem',
                      color: repo.description ? '#94a3b8' : '#8b9cb3',
                      lineHeight: 1.6,
                      flex: 1
                    }}>
                      {repo.description || 'Public repository on GitHub'}
                    </p>

                    {/* Topics */}
                    {repo.topics && repo.topics.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                        {repo.topics.slice(0, 3).map((topic, j) => (
                          <span key={j} className="skill-tag">{topic}</span>
                        ))}
                      </div>
                    )}

                    {/* Footer */}
                    <div style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      gap: '8px',
                      paddingTop: '0.75rem',
                      borderTop: '1px solid rgba(148, 163, 184, 0.12)'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                        <span style={{
                          display: 'flex', alignItems: 'center', gap: '5px',
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: '0.68rem'
                        }}>
                          <span style={{
                            width: '8px', height: '8px', borderRadius: '50%',
                            background: langClr, display: 'inline-block'
                          }} />
                          <span style={{ color: '#94a3b8' }}>{repo.language || 'Config / Docs'}</span>
                        </span>

                        {repo.stars > 0 && (
                          <span style={{
                            display: 'flex', alignItems: 'center', gap: '3px',
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: '0.68rem', color: '#94a3b8'
                          }}>
                            <Star size={11} color="#f59e0b" />
                            <span>{repo.stars}</span>
                          </span>
                        )}

                        {repo.forks > 0 && (
                          <span style={{
                            display: 'flex', alignItems: 'center', gap: '3px',
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: '0.68rem', color: '#94a3b8'
                          }}>
                            <GitFork size={11} />
                            <span>{repo.forks}</span>
                          </span>
                        )}
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        {repo.homepage && (
                          <a
                            href={repo.homepage}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              color: '#60a5fa', display: 'flex', alignItems: 'center', gap: '4px',
                              textDecoration: 'none'
                            }}
                          >
                            <ExternalLink size={12} />
                            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.68rem' }}>
                              Demo
                            </span>
                          </a>
                        )}
                        <a
                          href={repo.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '4px',
                            textDecoration: 'none'
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.color = '#00d68f'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.color = '#94a3b8'; }}
                        >
                          <Github size={13} />
                          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.68rem' }}>
                            Repo
                          </span>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Expand / Collapse button */}
            {selectedLang === 'All' && filteredRepos.length > INITIAL_VISIBLE_COUNT && (
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="btn-secondary"
                  style={{ cursor: 'pointer' }}
                >
                  {showAll ? (
                    <>
                      <ChevronUp size={14} /> Show Less
                    </>
                  ) : (
                    <>
                      <ChevronDown size={14} /> Show All Repositories ({filteredRepos.length})
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
