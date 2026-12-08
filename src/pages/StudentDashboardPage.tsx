import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bookmark, CheckCircle2, Compass, Headphones, History, Sparkles, TrendingUp } from 'lucide-react';
import { PortalNavbar } from '../components/PortalNavbar';
import { TraitRadarChart } from '../components/TraitRadarChart';
import { AGE_GROUPS, TRAIT_METADATA } from '../services/mockData';
import { getStoredUser, getStudents } from '../services/authService';
import { TraitDimension } from '../types/fetra';

export const StudentDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const user = getStoredUser() || {
    id: 'usr-stu-1',
    name: 'Omar Al-Mansoor',
    email: 'omar@fetra.edu',
    role: 'student' as const,
    avatarEmoji: '👦🏽',
    studentId: 'stu-1',
  };
  const student = getStudents()[0];
  const ageGroup = AGE_GROUPS.find((a) => a.id === student.ageGroup) || AGE_GROUPS[1];

  const [compareIndex, setCompareIndex] = useState<number>(
    Math.max(0, student.history.length - 2)
  );
  const [joinedIds, setJoinedIds] = useState<string[]>([]);

  const compareSnapshot = student.history[compareIndex];
  const sortedTraits = (Object.keys(student.currentScores) as TraitDimension[]).sort(
    (a, b) => student.currentScores[b] - student.currentScores[a]
  );

  const toggleJoin = (id: string) => {
    setJoinedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="fetra-app-shell">
      <PortalNavbar
        user={user}
        navItems={[
          { label: 'My Discovery', to: '/student' },
          { label: 'Audio Assessment', to: '/assessment/intro' },
          { label: 'Results & History', to: '/assessment/results' },
        ]}
      />

      <main className="fetra-container" style={{ paddingTop: 24, paddingBottom: 56, display: 'flex', flexDirection: 'column', gap: 22 }}>
        {/* Student Hero Banner */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="fetra-card"
          style={{
            padding: '26px 24px',
            background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 60%, #fdf5f3 100%)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
          }}
        >
          <div style={{ maxWidth: 560 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 12px', borderRadius: 20, background: 'rgba(249,116,22,0.12)', color: 'var(--fetra-orange)', fontSize: 12.5, fontWeight: 700, marginBottom: 10 }}>
              <span>{student.avatarEmoji}</span>
              <span>{ageGroup.label} ({ageGroup.ageRange})</span>
            </div>
            <h1 style={{ fontSize: 28, fontWeight: 800, color: 'var(--fetra-navy-dark)', lineHeight: 1.2 }}>
              Welcome back, <span className="fetra-gradient-text">{user.name.split(' ')[0]}</span>!
            </h1>
            <p style={{ fontSize: 14.5, color: 'var(--fetra-text-secondary)', marginTop: 8, lineHeight: 1.55 }}>
              You have completed <strong>{student.assessmentsCompleted}</strong> discovery sessions. Your strongest natural talents are{' '}
              <strong>{TRAIT_METADATA[sortedTraits[0]].label}</strong> and{' '}
              <strong>{TRAIT_METADATA[sortedTraits[1]].label}</strong>.
            </p>
          </div>

          <button
            type="button"
            className="fetra-btn-primary"
            onClick={() => navigate(`/assessment/intro?ageGroup=${student.ageGroup}`)}
          >
            <Headphones size={18} />
            <span>Take Audio Assessment →</span>
          </button>
        </motion.section>

        {/* Radar & Evolution Comparison */}
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))', gap: 20 }}>
          <div className="fetra-card" style={{ padding: 24, background: '#ffffff' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
              <div>
                <h2 style={{ fontSize: 17, fontWeight: 700, color: 'var(--fetra-navy-dark)' }}>
                  Your Talent Map
                </h2>
                <p style={{ fontSize: 12.5, color: 'var(--fetra-text-muted)' }}>
                  Compare current profile against past assessments
                </p>
              </div>
              {student.history.length > 1 && (
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600, color: 'var(--fetra-navy)' }}>
                  <History size={14} />
                  <select
                    aria-label="Compare with past assessment"
                    value={compareIndex}
                    onChange={(e) => setCompareIndex(Number(e.target.value))}
                    style={{
                      border: '1px solid var(--fetra-border-input)',
                      borderRadius: 10,
                      padding: '5px 8px',
                      fontSize: 12,
                      background: 'var(--fetra-surface-input)',
                    }}
                  >
                    {student.history.slice(0, -1).map((snap, idx) => (
                      <option key={snap.id} value={idx}>
                        vs {snap.label} ({snap.date})
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>

            <TraitRadarChart
              currentScores={student.currentScores}
              previousScores={compareSnapshot?.scores}
              size={285}
            />
          </div>

          {/* Stable vs Changing Interests */}
          <div className="fetra-card" style={{ padding: 24, background: '#ffffff', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <h2 style={{ fontSize: 17, fontWeight: 700, color: 'var(--fetra-navy-dark)' }}>
                How You Are Growing
              </h2>
              <p style={{ fontSize: 12.5, color: 'var(--fetra-text-muted)' }}>
                Separating your steady core traits from newly emerging interests
              </p>
            </div>

            <div style={{ padding: 14, borderRadius: 16, background: 'var(--fetra-surface-warm)', border: '1px solid rgba(249,116,22,0.2)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 13.5, color: 'var(--fetra-orange)', marginBottom: 6 }}>
                <Sparkles size={15} />
                <span>Stable Core Traits (فِطرة)</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {student.insights.stableTraits.map((t) => (
                  <span
                    key={t}
                    style={{
                      padding: '5px 12px',
                      borderRadius: 16,
                      background: '#ffffff',
                      fontWeight: 600,
                      fontSize: 12.5,
                      color: 'var(--fetra-navy-dark)',
                      border: '1px solid var(--fetra-border)',
                    }}
                  >
                    {TRAIT_METADATA[t].label}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 13.5, color: '#10b981' }}>
                <TrendingUp size={15} />
                <span>Recent Shifts & Emerging Strengths</span>
              </div>
              {student.insights.shiftingInterests.map((shift) => {
                const meta = TRAIT_METADATA[shift.dimension];
                return (
                  <div
                    key={shift.dimension}
                    style={{
                      padding: '10px 12px',
                      borderRadius: 12,
                      background: 'var(--fetra-surface-muted)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 12,
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--fetra-navy-dark)' }}>{meta.label}</div>
                      <div style={{ fontSize: 12, color: 'var(--fetra-text-muted)' }}>{shift.note}</div>
                    </div>
                    <span
                      style={{
                        fontWeight: 800,
                        fontSize: 13,
                        color: shift.delta >= 0 ? '#10b981' : '#f97416',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {shift.delta >= 0 ? `+${shift.delta}%` : `${shift.delta}%`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Recommended Activities */}
        <section className="fetra-card" style={{ padding: 24, background: '#ffffff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <Compass size={20} color="#3c5cc9" />
            <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--fetra-navy-dark)' }}>
              Activities & Clubs Matched to You
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: 14 }}>
            {student.insights.recommendedActivities.map((act) => {
              const joined = joinedIds.includes(act.id);
              const meta = TRAIT_METADATA[act.dimension];
              return (
                <div
                  key={act.id}
                  style={{
                    padding: 18,
                    borderRadius: 18,
                    border: '1px solid var(--fetra-border)',
                    background: 'var(--fetra-surface-muted)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <span style={{ fontSize: 11.5, fontWeight: 700, padding: '4px 10px', borderRadius: 12, background: meta.bgSoft, color: meta.color }}>
                        {act.category}
                      </span>
                      <span style={{ fontSize: 12, fontWeight: 700, color: '#10b981' }}>
                        {act.matchScore}% Match
                      </span>
                    </div>
                    <h3 style={{ fontSize: 15.5, fontWeight: 700, color: 'var(--fetra-navy-dark)', marginBottom: 4 }}>
                      {act.title}
                    </h3>
                    <p style={{ fontSize: 12.5, color: 'var(--fetra-text-muted)' }}>{act.duration}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleJoin(act.id)}
                    className={joined ? 'fetra-btn-secondary' : 'fetra-btn-primary'}
                    style={{ padding: '10px 16px', fontSize: 13 }}
                  >
                    {joined ? (
                      <>
                        <CheckCircle2 size={15} color="#10b981" />
                        <span>Saved to My Plan</span>
                      </>
                    ) : (
                      <>
                        <Bookmark size={15} />
                        <span>Save Activity</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};
