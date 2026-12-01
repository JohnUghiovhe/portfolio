import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import SocialLinks from '../components/social/SocialLinks';
import BackendArchitecture from '../components/BackendArchitecture';
import { aboutParagraph } from '../mock/profile';
import { ScrollContext } from '../context/ScrollContext';
import ScrollToTop from '../components/ScrollToTop';

export default function HomeHero() {
  const { isScroll } = useContext(ScrollContext);

  return (
    <section className="hero-section">
      <div className="hero-grid-glow" aria-hidden="true" />
      <div className="hero-content">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        >
          <div className="hero-eyebrow"><span className="status-dot" /> BACKEND SOFTWARE ENGINEER <span className="eyebrow-divider">/</span> LAGOS, NIGERIA</div>
          <h1>
            Building reliable<br />
            <span>backend systems</span><br />
            for real-world products.
          </h1>
          <p className="hero-description">
            {aboutParagraph} Focused on TypeScript, Node.js, distributed systems and the engineering behind dependable core banking and financial technology.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="button-primary">Explore my work <span aria-hidden="true">↗</span></a>
            <a href="#contact" className="button-secondary">Let's connect</a>
          </div>
          <div className="hero-social-row">
            <span>FIND ME ON</span>
            <SocialLinks />
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.96, x: 16 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: 'easeOut' }}
        >
          <BackendArchitecture />
          <div className="hero-tech-line">
            <span>TypeScript</span><i /> <span>Node.js</span><i /> <span>PostgreSQL</span><i /> <span>Redis</span>
          </div>
        </motion.div>
      </div>
      <div className={`hero-scroll-cue ${isScroll ? 'hero-scroll-cue-hidden' : ''}`}>
        <span /> SCROLL TO EXPLORE
      </div>
      <ScrollToTop />
    </section>
  );
}
