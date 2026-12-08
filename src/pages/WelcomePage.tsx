import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import splashHero from '../assets/figma/splash-hero.png';
import fetraLogo from '../assets/figma/fetra-logo.png';
import blobOrangeLg from '../assets/figma/blob-orange-lg.svg';
import blobGreenLg from '../assets/figma/blob-green-lg.svg';
import featIconBg1 from '../assets/figma/feat-icon-bg-1.svg';
import featIcon1 from '../assets/figma/feat-icon-1.svg';
import featIconBg2 from '../assets/figma/feat-icon-bg-2.svg';
import featIcon2 from '../assets/figma/feat-icon-2.svg';
import featIconBg3 from '../assets/figma/feat-icon-bg-3.svg';
import featIcon3 from '../assets/figma/feat-icon-3.svg';

export const WelcomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="fetra-welcome-screen"
      data-node-id="2:2"
    >
      {/* Decorative Corner Blobs */}
      <img src={blobOrangeLg} alt="" className="fetra-welcome-blob-left" />
      <img src={blobGreenLg} alt="" className="fetra-welcome-blob-right" />

      <div className="fetra-welcome-shell">
        {/* Left / Top Hero Column */}
        <div className="fetra-welcome-hero-col">
          <img
            src={splashHero}
            alt="Student looking toward future path"
            className="fetra-welcome-hero-img"
          />
          <div className="fetra-welcome-hero-fade" />
          <motion.img
            initial={{ y: -8, opacity: 0.7 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.28 }}
            src={fetraLogo}
            alt="FETRA"
            className="fetra-welcome-logo"
          />
        </div>

        {/* Right / Bottom Content Card */}
        <motion.div
          initial={{ y: 18, opacity: 0.8 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="fetra-welcome-card"
        >
          <h1 className="fetra-welcome-title">A Journey of</h1>
          <h2 className="fetra-welcome-subtitle-grad">Self-Discovery</h2>

          <p className="fetra-welcome-desc">
            Explore your interests, discover your talents, and find the best path for your future.
          </p>

          {/* 3-Column Feature Strip */}
          <div className="fetra-welcome-features">
            <div className="fetra-welcome-feature-item">
              <div className="fetra-welcome-feature-icon">
                <img src={featIconBg1} alt="" className="fetra-welcome-feature-icon-bg" />
                <img src={featIcon1} alt="" className="fetra-welcome-feature-icon-fg" />
              </div>
              <div className="fetra-welcome-feature-label">
                <p>Discover</p>
                <p>Your Talents</p>
              </div>
            </div>

            <div className="fetra-welcome-divider" />

            <div className="fetra-welcome-feature-item">
              <div className="fetra-welcome-feature-icon">
                <img src={featIconBg2} alt="" className="fetra-welcome-feature-icon-bg" />
                <img src={featIcon2} alt="" className="fetra-welcome-feature-icon-fg" />
              </div>
              <div className="fetra-welcome-feature-label">
                <p>Track Your</p>
                <p>Progress</p>
              </div>
            </div>

            <div className="fetra-welcome-divider" />

            <div className="fetra-welcome-feature-item">
              <div className="fetra-welcome-feature-icon">
                <img src={featIconBg3} alt="" className="fetra-welcome-feature-icon-bg" />
                <img src={featIcon3} alt="" className="fetra-welcome-feature-icon-fg" />
              </div>
              <div className="fetra-welcome-feature-label">
                <p>Get Personalized</p>
                <p>Guidance</p>
              </div>
            </div>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => navigate('/register')}
            className="fetra-welcome-cta"
          >
            Get Started  →
          </motion.button>

          <div className="fetra-welcome-login-link">
            <span>Already have an account?  </span>
            <Link to="/login">Log In →</Link>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
