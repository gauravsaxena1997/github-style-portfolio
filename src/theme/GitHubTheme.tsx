'use client';

import { BLOG_POSTS } from '@/data';
import { useActiveSection } from './hooks/useActiveSection';
import {
  AnnouncementBar,
  GitHubHeader,
  Hero,
  CaseStudies,
  Services,
  Skills,
  BlogPreview,
  Contact,
} from './components';
import styles from './GitHubTheme.module.css';

export function GitHubTheme() {
  const { activeSection, navigateToSection } = useActiveSection();

  return (
    <div className="tech-theme">
      <AnnouncementBar />
      <GitHubHeader
        activeSection={activeSection}
        onNavigate={navigateToSection}
      />
      <main id="main-content" className={styles.mainContent}>
        {activeSection === 'home' && <Hero onNavigate={navigateToSection} />}
        {activeSection === 'projects' && <CaseStudies />}
        {activeSection === 'services' && <Services />}
        {activeSection === 'skills' && <Skills />}
        {activeSection === 'blog' && BLOG_POSTS.length > 0 && <BlogPreview />}
        {activeSection === 'contact' && <Contact />}
      </main>
    </div>
  );
}
