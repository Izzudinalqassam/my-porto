/**
 * Tujuan: Mengambil daftar repository publik dari GitHub REST API dengan caching sessionStorage dan fallback snapshot
 * Caller: src/components/sections/ProjectsSection.jsx
 * Dependensi: src/data/projects.js
 * Main Functions: fetchGithubRepos
 * Side Effects: HTTP GET ke api.github.com, read/write sessionStorage
 * Last Updated: 2026-12-10
 */

import fallbackProjects, { GITHUB_USERNAME } from '../data/projects';

const CACHE_KEY = 'my-porto:github-repos:v1';
const CACHE_TTL_MS = 10 * 60 * 1000;

/** Accept only explicit http/https URLs to avoid javascript: URI injection. */
function sanitizeUrl(url) {
  if (typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return trimmed;
  }
  return null;
}

/** Normalize raw GitHub API repo payload into UI-safe structure. */
function normalizeRepo(repo) {
  return {
    id: repo.id,
    name: repo.name,
    description: repo.description || null,
    language: repo.language || null,
    stars: Number(repo.stargazers_count) || 0,
    forks: Number(repo.forks_count) || 0,
    topics: Array.isArray(repo.topics) ? repo.topics : [],
    githubUrl: sanitizeUrl(repo.html_url) || `https://github.com/${GITHUB_USERNAME}/${repo.name}`,
    homepage: sanitizeUrl(repo.homepage),
    pushedAt: repo.pushed_at || repo.updated_at || null
  };
}

function readCachedRepos() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.repos) || typeof parsed.timestamp !== 'number') {
      return null;
    }
    if (Date.now() - parsed.timestamp >= CACHE_TTL_MS) {
      return null;
    }
    return parsed.repos;
  } catch {
    return null;
  }
}

function writeCachedRepos(repos) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({
      timestamp: Date.now(),
      repos
    }));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

/**
 * Fetch public non-fork, non-archived repositories sorted by latest push.
 * Falls back to local GitHub snapshot on network or rate-limit failure.
 */
export async function fetchGithubRepos({ username = GITHUB_USERNAME, signal } = {}) {
  const cached = readCachedRepos();
  if (cached) {
    return { repos: cached, source: 'live' };
  }

  try {
    const endpoint = `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=100`;
    const response = await fetch(endpoint, {
      headers: { Accept: 'application/vnd.github+json' },
      signal
    });

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
      throw new Error('Unexpected GitHub API payload');
    }

    const normalized = data
      .filter((repo) => !repo.fork && !repo.archived && repo.name.toLowerCase() !== username.toLowerCase())
      .sort((a, b) => (b.pushed_at || '').localeCompare(a.pushed_at || ''))
      .map(normalizeRepo);

    writeCachedRepos(normalized);
    return { repos: normalized, source: 'live' };
  } catch (error) {
    if (error && error.name === 'AbortError') {
      throw error;
    }
    return { repos: fallbackProjects, source: 'fallback' };
  }
}
