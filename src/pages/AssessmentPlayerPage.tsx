import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Captions, Check, Lock, Play, Volume2 } from 'lucide-react';
import { AUDIO_QUESTIONS_BY_AGE, AGE_GROUPS } from '../services/mockData';
import { playQuestionAudio, playSoftChime, stopQuestionAudio } from '../services/audioService';
import { saveNewAssessmentResult } from '../services/authService';
import { AgeGroupId, AudioOption, TraitDimension } from '../types/fetra';

export const AssessmentPlayerPage: React.FC = () => {
  const { ageGroup = 'discoverers' } = useParams<{ ageGroup: AgeGroupId }>();
  const navigate = useNavigate();

  const questions = AUDIO_QUESTIONS_BY_AGE[ageGroup] || AUDIO_QUESTIONS_BY_AGE.discoverers;
  const ageMeta = AGE_GROUPS.find((a) => a.id === ageGroup) || AGE_GROUPS[1];

  const [index, setIndex] = useState(0);
  const [audioState, setAudioState] = useState<'ready' | 'playing' | 'listened'>('ready');
  const [audioProgress, setAudioProgress] = useState(0);
  const [showCaptions, setShowCaptions] = useState(false);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [scores, setScores] = useState<Record<TraitDimension, number>>({
    creative: 52,
    analytical: 52,
    social: 52,
    kinesthetic: 52,
    linguistic: 52,
    scientific: 52,
  });

  const startTimestamp = useRef(Date.now());
  const currentQuestion = questions[index];

  useEffect(() => {
    return () => {
      stopQuestionAudio();
    };
  }, []);

  const handlePlayAudio = () => {
    if (audioState !== 'ready') return; // Single-listen enforcement!
    playQuestionAudio(currentQuestion.audioScript, currentQuestion.durationSec, {
      onStart: () => {
        setAudioState('playing');
        setAudioProgress(0);
      },
      onProgress: (p) => setAudioProgress(p),
      onEnd: () => {
        setAudioState('listened');
        setAudioProgress(1);
      },
    });
  };

  const handleSelectOption = (option: AudioOption) => {
    if (selectedOptionId) return;
    setSelectedOptionId(option.id);
    playSoftChime();
    stopQuestionAudio();

    const updatedScores = {
      ...scores,
      [option.dimension]: Math.min(98, (scores[option.dimension] || 50) + option.weight),
    };
    setScores(updatedScores);

    window.setTimeout(() => {
      if (index + 1 < questions.length) {
        setIndex((i) => i + 1);
        setAudioState('ready');
        setAudioProgress(0);
        setSelectedOptionId(null);
      } else {
        const elapsedSec = Math.max(30, Math.round((Date.now() - startTimestamp.current) / 1000));
        saveNewAssessmentResult('stu-1', updatedScores, elapsedSec);
        navigate('/assessment/results', {
          state: { scores: updatedScores, ageGroup },
          replace: true,
        });
      }
    }, 550);
  };

  const progressPct = ((index + (selectedOptionId ? 1 : 0)) / questions.length) * 100;

  return (
    <div
      style={{
        minHeight: '100dvh',
        background: 'linear-gradient(180deg, #e5e5f6 0%, #f5f3f7 55%, #ffffff 100%)',
        padding: '20px 16px 40px',
      }}
    >
      <div className="fetra-container" style={{ maxWidth: 680 }}>
        {/* Top Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <button
            type="button"
            onClick={() => {
              stopQuestionAudio();
              navigate('/assessment/intro');
            }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: 13.5, color: 'var(--fetra-navy)' }}
          >
            <ArrowLeft size={17} color="#f97416" />
            <span>Exit</span>
          </button>

          <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--fetra-navy)', background: '#ffffff', padding: '6px 14px', borderRadius: 20, border: '1px solid var(--fetra-border)' }}>
            {ageMeta.label} • Question {index + 1} of {questions.length}
          </span>

          <button
            type="button"
            onClick={() => setShowCaptions((v) => !v)}
            title="Toggle accessibility captions"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              fontSize: 12,
              fontWeight: 600,
              color: showCaptions ? '#ffffff' : 'var(--fetra-navy)',
              background: showCaptions ? 'var(--fetra-navy)' : '#ffffff',
              padding: '6px 12px',
              borderRadius: 16,
              border: '1px solid var(--fetra-border)',
            }}
          >
            <Captions size={15} />
            <span>Text</span>
          </button>
        </div>

        {/* Overall Progress Bar */}
        <div style={{ width: '100%', height: 8, background: '#e0e2ea', borderRadius: 99, overflow: 'hidden', marginBottom: 24 }}>
          <motion.div
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.35 }}
            style={{ height: '100%', background: 'var(--fetra-gradient-cta)', borderRadius: 99 }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.28 }}
            className="fetra-card"
            style={{ padding: '28px 22px', background: '#ffffff' }}
          >
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--fetra-orange)' }}>
                {currentQuestion.stageTitle}
              </span>
              <h1 style={{ fontSize: 21, fontWeight: 800, color: 'var(--fetra-navy-dark)', marginTop: 6 }}>
                {audioState === 'ready'
                  ? 'Tap to Listen Once'
                  : audioState === 'playing'
                  ? 'Listening...'
                  : 'Choose Your Instinctive Answer'}
              </h1>
              <p style={{ fontSize: 13, color: 'var(--fetra-text-muted)', marginTop: 4 }}>
                {currentQuestion.promptHint}
              </p>
            </div>

            {/* Interactive Audio Orb */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24 }}>
              <motion.button
                type="button"
                onClick={handlePlayAudio}
                disabled={audioState !== 'ready'}
                whileHover={audioState === 'ready' ? { scale: 1.05 } : undefined}
                whileTap={audioState === 'ready' ? { scale: 0.96 } : undefined}
                aria-label="Play audio question once"
                style={{
                  position: 'relative',
                  width: 112,
                  height: 112,
                  borderRadius: '50%',
                  background:
                    audioState === 'listened'
                      ? '#eff0f6'
                      : 'linear-gradient(135deg, #f97416 0%, #f5991a 50%, #10b981 100%)',
                  boxShadow:
                    audioState === 'listened'
                      ? 'none'
                      : '0px 10px 28px rgba(249, 116, 22, 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: audioState === 'listened' ? 'var(--fetra-navy)' : '#ffffff',
                  cursor: audioState === 'ready' ? 'pointer' : 'default',
                }}
              >
                {audioState === 'playing' && (
                  <motion.span
                    animate={{ scale: [1, 1.35, 1], opacity: [0.55, 0, 0.55] }}
                    transition={{ repeat: Infinity, duration: 1.4 }}
                    style={{
                      position: 'absolute',
                      inset: -10,
                      borderRadius: '50%',
                      border: '3px solid var(--fetra-orange)',
                    }}
                  />
                )}
                {audioState === 'ready' && <Play size={36} fill="#ffffff" style={{ marginLeft: 4 }} />}
                {audioState === 'playing' && <Volume2 size={38} />}
                {audioState === 'listened' && <Lock size={30} />}
              </motion.button>

              {/* Audio Waveform / Progress Bar */}
              <div style={{ width: '100%', maxWidth: 300, marginTop: 14 }}>
                <div style={{ height: 6, background: '#eff0f6', borderRadius: 99, overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${audioProgress * 100}%`,
                      height: '100%',
                      background: audioState === 'listened' ? '#10b981' : '#f97416',
                      transition: 'width 0.08s linear',
                    }}
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--fetra-text-muted)', marginTop: 6 }}>
                  <span>
                    {audioState === 'ready'
                      ? 'Single-play audio'
                      : audioState === 'playing'
                      ? 'Playing audio...'
                      : 'Audio completed (1/1)'}
                  </span>
                  <span>0:0{currentQuestion.durationSec}</span>
                </div>
              </div>

              {showCaptions && (
                <div
                  style={{
                    marginTop: 14,
                    padding: '12px 16px',
                    borderRadius: 14,
                    background: 'var(--fetra-surface-muted)',
                    border: '1px solid var(--fetra-border)',
                    fontSize: 14,
                    fontWeight: 500,
                    color: 'var(--fetra-navy-dark)',
                    textAlign: 'center',
                  }}
                >
                  “{currentQuestion.audioScript}”
                </div>
              )}
            </div>

            {/* Instinctive Visual Answer Options */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                gap: 12,
              }}
            >
              {currentQuestion.options.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                return (
                  <motion.button
                    key={opt.id}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelectOption(opt)}
                    style={{
                      padding: '16px 14px',
                      borderRadius: 18,
                      border: isSelected ? '2px solid #10b981' : '1.5px solid var(--fetra-border-input)',
                      background: isSelected ? 'rgba(16, 185, 129, 0.1)' : '#f8f9ff',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      textAlign: 'left',
                      transition: 'all 0.16s ease',
                    }}
                  >
                    <span
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 14,
                        background: '#ffffff',
                        boxShadow: 'var(--fetra-shadow-sm)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 22,
                        flexShrink: 0,
                      }}
                    >
                      {opt.emoji}
                    </span>
                    <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--fetra-navy-dark)', flex: 1 }}>
                      {opt.label}
                    </span>
                    {isSelected && <Check size={18} color="#10b981" />}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
