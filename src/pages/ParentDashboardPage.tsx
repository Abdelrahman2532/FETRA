import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Compass, HeartHandshake, ShieldCheck, TrendingUp } from 'lucide-react';
import { PortalNavbar } from '../components/PortalNavbar';
import { TraitRadarChart } from '../components/TraitRadarChart';
import { TRAIT_METADATA } from '../services/mockData';
import { getStoredUser, getStudents } from '../services/authService';
import { TraitDimension } from '../types/fetra';

export const ParentDashboardPage: React.FC = () => {
  const user = getStoredUser() || {
    id: 'usr-par-1',
    name: 'Tariq Al-Mansoor',
    email: 'parent@fetra.edu',
    role: 'parent' as const,
    avatarEmoji: '👨‍👦',
    studentId: 'stu-1',
  };
  const students = getStudents();
  const [selectedChildId, setSelectedChildId] = useState(students[0].id);
  const child = students.find((s) => s.id === selectedChildId) || students[0];
  const prevSnap = child.history.length > 1 ? child.history[child.history.length - 2] : undefined;

  return (
    <div className="fetra-app-shell">
      <PortalNavbar
        user={user}
        navItems={[
          { label: 'Child Overview', to: '/parent' },
          { label: 'Profile & Settings', to: '/settings' },
        ]}
      />

      <main className="fetra-container" style={{ paddingTop: 24, paddingBottom: 56, display: 'flex', flexDirection: 'column', gap: 22 }}>
        {/* Parent Header & Child Switcher */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="fetra-card"
          style={{
            padding: '24px',
            background: '#ffffff',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, color: '#3c5cc9', background: 'rgba(60,92,201,0.1)', padding: '5px 12px', borderRadius: 20, marginBottom: 8 }}>
              <ShieldCheck size={14} />
              <span>Parent & Guardian Insights</span>
            </div>
            <h1 style={{ fontSize: 25, fontWeight: 800, color: 'var(--fetra-navy-dark)' }}>
              {child.avatarEmoji} {child.name}’s Growth Journey
            </h1>
            <p style={{ fontSize: 13.5, color: 'var(--fetra-text-muted)', marginTop: 4 }}>
              {child.grade} • {child.schoolName} • Teacher: {child.teacherName}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--fetra-navy)' }}>
              Viewing Child:
            </label>
            <select
              value={selectedChildId}
              onChange={(e) => setSelectedChildId(e.target.value)}
              style={{
                padding: '9px 14px',
                borderRadius: 14,
                border: '1.5px solid var(--fetra-border-input)',
                background: 'var(--fetra-surface-input)',
                fontWeight: 600,
                fontSize: 13.5,
                color: 'var(--fetra-navy-dark)',
              }}
            >
              {students.slice(0, 2).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.grade})
                </option>
              ))}
            </select>
          </div>
        </motion.section>

        {/* Core Insights + Radar */}
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 20 }}>
          <div className="fetra-card" style={{ padding: 24, background: '#ffffff' }}>
            <h2 style={{ fontSize: 17, fontWeight: 700, color: 'var(--fetra-navy-dark)', marginBottom: 4 }}>
              Personality & Interest Map
            </h2>
            <p style={{ fontSize: 12.5, color: 'var(--fetra-text-muted)', marginBottom: 14 }}>
              Based on {child.assessmentsCompleted} instinctive audio assessments
            </p>
            <TraitRadarChart
              currentScores={child.currentScores}
              previousScores={prevSnap?.scores}
              size={280}
            />
          </div>

          <div className="fetra-card" style={{ padding: 24, background: '#ffffff', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <h2 style={{ fontSize: 17, fontWeight: 700, color: 'var(--fetra-navy-dark)' }}>
                What This Means for {child.name.split(' ')[0]}
              </h2>
              <p style={{ fontSize: 12.5, color: 'var(--fetra-text-muted)' }}>
                Clarity on stable strengths vs. evolving curiosity
              </p>
            </div>

            <div style={{ padding: 14, borderRadius: 16, background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.22)' }}>
              <div style={{ fontWeight: 700, fontSize: 13.5, color: '#047857', marginBottom: 4 }}>
                Consistent Strengths (Long-Term)
              </div>
              <p style={{ fontSize: 13, color: 'var(--fetra-text-body)', lineHeight: 1.5 }}>
                {child.insights.stableTraits.map((t) => TRAIT_METADATA[t].label).join(' and ')} have remained consistently strong across assessments.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 13.5, color: 'var(--fetra-blue)' }}>
                <TrendingUp size={15} />
                <span>Development Over Time</span>
              </div>
              {child.insights.shiftingInterests.map((item) => (
                <div key={item.dimension} style={{ padding: '10px 12px', borderRadius: 12, background: 'var(--fetra-surface-muted)', fontSize: 13, color: 'var(--fetra-text-body)' }}>
                  <strong>{TRAIT_METADATA[item.dimension].label}:</strong> {item.note}
                </div>
              ))}
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 13.5, color: 'var(--fetra-orange)', marginBottom: 8 }}>
                <Calendar size={15} />
                <span>Assessment Timeline</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {child.history.map((snap) => (
                  <span
                    key={snap.id}
                    style={{
                      padding: '6px 12px',
                      borderRadius: 12,
                      background: 'var(--fetra-surface-input)',
                      border: '1px solid var(--fetra-border)',
                      fontSize: 12,
                      fontWeight: 600,
                      color: 'var(--fetra-navy-dark)',
                    }}
                  >
                    {snap.label} • {snap.date}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Educational Directions & Parent Guidance */}
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: 20 }}>
          <div className="fetra-card" style={{ padding: 24, background: '#ffffff' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <Compass size={20} color="#f97416" />
              <h2 style={{ fontSize: 17, fontWeight: 700, color: 'var(--fetra-navy-dark)' }}>
                Recommended Educational Directions
              </h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {child.insights.educationalDirections.map((dir) => (
                <div key={dir.title} style={{ padding: 14, borderRadius: 16, background: 'var(--fetra-surface-warm)', border: '1px solid rgba(249,116,22,0.18)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <span style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--fetra-navy-dark)' }}>{dir.title}</span>
                    <span style={{ fontWeight: 800, fontSize: 13, color: '#f97416' }}>{dir.fitScore}% Fit</span>
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--fetra-text-body)', lineHeight: 1.5 }}>{dir.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="fetra-card" style={{ padding: 24, background: '#ffffff' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <HeartHandshake size={20} color="#3c5cc9" />
              <h2 style={{ fontSize: 17, fontWeight: 700, color: 'var(--fetra-navy-dark)' }}>
                How to Support at Home
              </h2>
            </div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingLeft: 18, fontSize: 13.5, color: 'var(--fetra-text-body)', lineHeight: 1.55 }}>
              <li>Encourage open-ended creative projects rather than rigid memorization.</li>
              <li>Discuss why things work in daily life to nurture scientific curiosity.</li>
              <li>Review FETRA snapshots every semester rather than reacting to a single test.</li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
};
