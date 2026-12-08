import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, Compass, Sparkles, TrendingUp } from 'lucide-react';
import { TraitRadarChart } from '../components/TraitRadarChart';
import { TRAIT_METADATA } from '../services/mockData';
import { getStudents } from '../services/authService';
import { TraitDimension } from '../types/fetra';

export const AssessmentResultsPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { scores?: Record<TraitDimension, number> } | null;

  const student = getStudents()[0];
  const currentScores = state?.scores || student.currentScores;
  const previousSnapshot =
    student.history.length >= 2 ? student.history[student.history.length - 2] : undefined;

  const sortedTraits = (Object.keys(currentScores) as TraitDimension[]).sort(
    (a, b) => currentScores[b] - currentScores[a]
  );

  return (
    <div className="fetra-app-shell" style={{ padding: '28px 16px 56px' }}>
      <div className="fetra-container" style={{ maxWidth: 960 }}>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="fetra-card"
          style={{ padding: '30px 24px', background: '#ffffff', marginBottom: 20 }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16, marginBottom: 22 }}>
            <div>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 700, color: '#10b981', background: 'rgba(16,185,129,0.12)', padding: '5px 12px', borderRadius: 20, marginBottom: 8 }}>
                <Sparkles size={14} />
                Assessment Complete & Saved
              </span>
              <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--fetra-navy-dark)' }}>
                Your <span className="fetra-gradient-text">FETRA</span> Discovery Profile
              </h1>
              <p style={{ fontSize: 14, color: 'var(--fetra-text-muted)', marginTop: 4 }}>
                Comparing your latest instinctive responses with your previous assessment history.
              </p>
            </div>
            <button
              type="button"
              className="fetra-btn-primary"
              onClick={() => navigate('/student')}
            >
              Go to Student Dashboard →
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: 24, alignItems: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', padding: 12, background: 'var(--fetra-surface-muted)', borderRadius: 20 }}>
              <TraitRadarChart
                currentScores={currentScores}
                previousScores={previousSnapshot?.scores}
                size={280}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: 'var(--fetra-navy)' }}>
                Your Top Strengths
              </h2>
              {sortedTraits.slice(0, 4).map((dim, i) => {
                const meta = TRAIT_METADATA[dim];
                const score = currentScores[dim];
                const prev = previousSnapshot?.scores[dim];
                const delta = prev !== undefined ? score - prev : 0;
                return (
                  <div
                    key={dim}
                    style={{
                      padding: '12px 14px',
                      borderRadius: 14,
                      border: '1px solid var(--fetra-border)',
                      background: i === 0 ? 'var(--fetra-surface-warm)' : '#ffffff',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--fetra-navy-dark)' }}>
                        {meta.label} <span style={{ fontWeight: 500, fontSize: 12, color: 'var(--fetra-text-muted)' }}>({meta.arabicLabel})</span>
                      </span>
                      <span style={{ fontWeight: 800, fontSize: 14, color: meta.color }}>
                        {score}%
                        {delta !== 0 && (
                          <span style={{ fontSize: 11.5, marginLeft: 6, color: delta > 0 ? '#10b981' : '#6b7380' }}>
                            ({delta > 0 ? `+${delta}` : delta})
                          </span>
                        )}
                      </span>
                    </div>
                    <div style={{ height: 7, background: '#eff0f6', borderRadius: 99, overflow: 'hidden' }}>
                      <div style={{ width: `${score}%`, height: '100%', background: meta.color, borderRadius: 99 }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Stable vs Emerging & Recommendations */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 16 }}>
          <div className="fetra-card" style={{ padding: 22, background: '#ffffff' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <Award size={20} color="#f97416" />
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--fetra-navy-dark)' }}>
                Stable vs. Emerging Traits
              </h3>
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--fetra-text-body)', lineHeight: 1.55, marginBottom: 12 }}>
              <strong>Stable core (فِطرة):</strong>{' '}
              {student.insights.stableTraits.map((t) => TRAIT_METADATA[t].label).join(' & ')} have remained consistently high across your assessments.
            </p>
            <p style={{ fontSize: 13.5, color: 'var(--fetra-text-body)', lineHeight: 1.55 }}>
              <strong>Emerging strength:</strong>{' '}
              {student.insights.emergingTraits.map((t) => TRAIT_METADATA[t].label).join(', ')} is growing rapidly—great time to explore related clubs!
            </p>
          </div>

          <div className="fetra-card" style={{ padding: 22, background: '#ffffff' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <Compass size={20} color="#10b981" />
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--fetra-navy-dark)' }}>
                Recommended Next Activities
              </h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {student.insights.recommendedActivities.map((act) => (
                <div
                  key={act.id}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 12,
                    background: 'var(--fetra-surface-muted)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--fetra-navy-dark)' }}>{act.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--fetra-text-muted)' }}>
                      {act.category} • {act.duration}
                    </div>
                  </div>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 700, color: '#10b981' }}>
                    <TrendingUp size={13} />
                    {act.matchScore}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
