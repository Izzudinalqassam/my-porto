/**
 * Tujuan: Root router dan layout utama portofolio Izzudin Alqassam
 * Caller: src/main.jsx
 * Dependensi: react-router-dom, components/*, pages/*
 * Main Functions: Portfolio, App
 * Side Effects: None
 * Last Updated: 2026-12-10 (hide off-topic Web3/Prompt articles from home landing)
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Experience from './components/experiences';
import Education from './components/education';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import About from './components/about';
import ArticlesPage from './pages/ArticlesPage';
import ArticleDetail from './pages/ArticleDetail';

function Portfolio() {
  return (
    <div style={{ minHeight: '100vh', background: '#080d18', color: '#e2e8f0', overflowX: 'hidden' }}>
      <Navbar />
      <main className="overflow-hidden w-full" style={{
        scrollbarWidth: 'none',
        msOverflowStyle: 'none'
      }}>
        <Hero />
        <About />
        <Experience />
        <Education />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

export default function App() {
  // Use the basename prop to handle the /my-porto base URL
  return (
    <Router basename="/my-porto">
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/articles" element={<ArticlesPage />} />
        <Route path="/article/:id" element={<ArticleDetail />} />
      </Routes>
    </Router>
  );
}
