import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import VisitorCounter from './components/VisitorCounter';
import ErrorBoundary from './components/ErrorBoundary';
import { resumeData } from './data';

// Lazy Load heavy components
const Education = React.lazy(() => import('./components/Education'));
const Projects = React.lazy(() => import('./components/Projects'));
const ResearchPublications = React.lazy(() => import('./components/ResearchPublications'));
const Certifications = React.lazy(() => import('./components/Certifications'));
const GithubStats = React.lazy(() => import('./components/GithubStats'));
const Community = React.lazy(() => import('./components/Community'));
const Blog = React.lazy(() => import('./components/Blog'));

function App() {
  return (
    <>
      <Navbar />

      <main className="page-shell">
        <Hero />
        <React.Suspense fallback={<div className="section-loading">Loading...</div>}>
          <ErrorBoundary><Experience /></ErrorBoundary>
          <ErrorBoundary><Education /></ErrorBoundary>
          <ErrorBoundary><Projects /></ErrorBoundary>
          <ErrorBoundary><ResearchPublications /></ErrorBoundary>
          <ErrorBoundary><Certifications /></ErrorBoundary>
          <ErrorBoundary><Community /></ErrorBoundary>
          <ErrorBoundary><Blog /></ErrorBoundary>
          <ErrorBoundary><Skills /></ErrorBoundary>
          <ErrorBoundary><GithubStats /></ErrorBoundary>
        </React.Suspense>
        <Contact />
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <p className="footer-text">
            &copy; {new Date().getFullYear()} Harsh Kanojia. Built locally.
          </p>
          <div className="footer-links-inline">
            <a href={`https://linkedin.com/in/${resumeData.contact.linkedin}`} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`https://github.com/${resumeData.contact.github}`} target="_blank" rel="noreferrer">GitHub</a>
            <a href={`mailto:${resumeData.contact.email}`}>Email</a>
            <a href={`https://topmate.io/${resumeData.contact.topmate}`} target="_blank" rel="noreferrer">Topmate</a>
            <a href={`https://${resumeData.contact.substack}.substack.com/`} target="_blank" rel="noreferrer">Substack</a>
          </div>
          <ErrorBoundary>
            <VisitorCounter />
          </ErrorBoundary>
        </div>
      </footer>
    </>
  );
}

export default App;
