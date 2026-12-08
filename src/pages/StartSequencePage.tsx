import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import startBg from '../assets/figma/start-bg.png';
import fetraLogo from '../assets/figma/fetra-logo.png';
import startEllipseTop from '../assets/figma/start-ellipse-top.svg';
import startEllipseMist from '../assets/figma/start-ellipse-mist.svg';
import loadingWaveBg from '../assets/figma/loading-wave-bg.svg';
import loadingSmileArc from '../assets/figma/loading-smile-arc.svg';
import loadingSpinner from '../assets/figma/loading-spinner.svg';

type Stage = 'start-1' | 'start-2' | 'loading';

interface StartSequencePageProps {
  onComplete?: () => void;
}

export const StartSequencePage: React.FC<StartSequencePageProps> = ({ onComplete }) => {
  const navigate = useNavigate();
  const [stage, setStage] = useState<Stage>('start-1');

  const finishSequence = () => {
    onComplete?.();
    navigate('/welcome', { replace: true });
  };

  useEffect(() => {
    const t1 = window.setTimeout(() => setStage('start-2'), 900);
    const t2 = window.setTimeout(() => setStage('loading'), 1900);
    const t3 = window.setTimeout(() => {
      onComplete?.();
      navigate('/welcome', { replace: true });
    }, 4100);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [navigate, onComplete]);

  const isStart1 = stage === 'start-1';
  const isLoading = stage === 'loading';

  return (
    <div className="fetra-start-screen">
      {/* Background Illustration */}
      <img src={startBg} alt="" className="fetra-start-bg" />

      {/* Top White Glow / Mist */}
      <motion.img
        src={isStart1 ? startEllipseMist : startEllipseTop}
        alt=""
        className="fetra-start-mist"
        animate={{
          scale: isStart1 ? 1.45 : 1,
          opacity: 1,
        }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Skip button */}
      <button type="button" onClick={finishSequence} className="fetra-start-skip">
        Skip →
      </button>

      {/* Center Logo & Tagline */}
      <div className="fetra-start-center">
        <motion.div
          animate={{ y: isStart1 ? '14vh' : '0vh' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src={fetraLogo} alt="FETRA Logo" className="fetra-start-logo" />
        </motion.div>

        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <p className="fetra-start-tagline">Discover What’s Within You.</p>
              <img src={loadingSmileArc} alt="" className="fetra-start-smile" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Loading Wave & Spinner */}
      <div className="fetra-loading-footer">
        <AnimatePresence>
          {isLoading && (
            <>
              <motion.img
                src={loadingWaveBg}
                alt=""
                className="fetra-loading-wave"
                initial={{ y: 140, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.div
                className="fetra-loading-indicator"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <img
                  src={loadingSpinner}
                  alt="Loading"
                  className="fetra-spin fetra-loading-spinner"
                />
                <p className="fetra-loading-text">Loading...</p>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
