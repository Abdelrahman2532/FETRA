import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Search, Sparkles, Users } from 'lucide-react';
import { PortalNavbar } from '../components/PortalNavbar';
import { TraitRadarChart } from '../components/TraitRadarChart';
import { TRAIT_METADATA } from '../services/mockData';
import { getStoredUser, getStudents } from '../services/authService';
import { TraitDimension } from '../types/fetra';

export const TeacherDashboardPage: React.FC = () => {
  const user = getStoredUser() || {
    id: 'usr-tch-1',
    name: 'Ms. Layla Hassan',
    email: 'layla.hassan@fetra.edu',
    role: 'teacher' as const,
    avatarEmoji: '👩🏽‍🏫',
  };

  const students = getStudents();
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(students[0].id);

  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.grade.toLowerCase().includes(query.toLowerCase())
  );
  const selectedStudent = students.find((s) => s.id === selectedId) || students[0];

  const getTopTrait = (scores: Record<TraitDimension, number>): TraitDimension =>
    (Object.keys(scores) as TraitDimension[]).sort((a, b) => scores[b] - scores[a])[0];

  return (
    <div className="fetra-app-shell">
      <PortalNavbar
        user={user}
        navItems={[
          { label: 'Assigned Students', to: '/teacher' },
          { label: 'Profile & Settings', to: '/settings' },
        ]}
      />

      <main className="fetra-container" style={{ paddingTop: 24, paddingBottom: 56, display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Header */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="fetra-card"
          style={{ padding: 24, background: '#ffffff', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}
        >
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, color: '#10b981', background: 'rgba(16,185,129,0.12)', padding: '5px 12px', borderRadius: 20, marginBottom: 8 }}>
              <Users size={14} />
              <span>Educator Classroom Insights</span>
            </div>
            <h1 style={{ fontSize: 25, fontWeight: 800, color: 'var(--fetra-navy-dark)' }}>
              Assigned Students & Classroom Support
            </h1>
            <p style={{ fontSize: 13.5, color: 'var(--fetra-text-muted)', marginTop: 4 }}>
              Understand each student’s natural inclinations to tailor classroom activities and support.
            </p>
          </div>

          <div style={{ position: 'relative', width: '100%', maxWidth: 280 }}>
            <Search size={16} color="#6b7380" style={{ position: 'absolute', left: 12, top: 13 }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search student or grade..."
              style={{
                width: '100%',
                height: 42,
                paddingLeft: 36,
                paddingRight: 12,
                borderRadius: 14,
                border: '1px solid var(--fetra-border-input)',
                background: 'var(--fetra-surface-input)',
                fontSize: 13.5,
              }}
            />
          </div>
        </motion.section>

        {/* Split Roster + Student Detail */}
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 20, alignItems: 'start' }}>
          {/* Student List */}
          <div className="fetra-card" style={{ padding: 18, background: '#ffffff', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: 'var(--fetra-navy-dark)', marginBottom: 4 }}>
              Student Roster ({filtered.length})
            </h2>
            {filtered.map((s) => {
              const top = getTopTrait(s.currentScores);
              const meta = TRAIT_METADATA[top];
              const active = s.id === selectedStudent.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedId(s.id)}
                  style={{
                    padding: 14,
                    borderRadius: 16,
                    border: active ? '2px solid var(--fetra-navy)' : '1px solid var(--fetra-border)',
                    background: active ? 'var(--fetra-surface-muted)' : '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    textAlign: 'left',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 24 }}>{s.avatarEmoji}</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--fetra-navy-dark)' }}>{s.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--fetra-text-muted)' }}>
                        {s.grade} • {s.assessmentsCompleted} assessments
                      </div>
                    </div>
                  </div>
                  <span style={{ fontSize: 11.5, fontWeight: 700, padding: '4px 10px', borderRadius: 12, background: meta.bgSoft, color: meta.color }}>
                    {meta.label.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Student Insight Panel */}
          <div className="fetra-card" style={{ padding: 24, background: '#ffffff', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <div>
                <h2 style={{ fontSize: 19, fontWeight: 800, color: 'var(--fetra-navy-dark)' }}>
                  {selectedStudent.avatarEmoji} {selectedStudent.name}
                </h2>
                <p style={{ fontSize: 12.5, color: 'var(--fetra-text-muted)' }}>
                  {selectedStudent.grade} • Age {selectedStudent.age} • Last assessed {selectedStudent.lastAssessmentDate}
                </p>
              </div>
            </div>

            <TraitRadarChart
              currentScores={selectedStudent.currentScores}
              previousScores={
                selectedStudent.history.length > 1
                  ? selectedStudent.history[selectedStudent.history.length - 2].scores
                  : undefined
              }
              size={250}
            />

            <div style={{ padding: 14, borderRadius: 14, background: 'var(--fetra-surface-warm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 13, color: 'var(--fetra-orange)', marginBottom: 4 }}>
                <Sparkles size={14} />
                <span>Classroom Differentiation Tip</span>
              </div>
              <p style={{ fontSize: 13, color: 'var(--fetra-text-body)', lineHeight: 1.5 }}>
                Engage {selectedStudent.name.split(' ')[0]} with{' '}
                <strong>{selectedStudent.insights.recommendedActivities[0]?.title}</strong> to channel their{' '}
                {TRAIT_METADATA[selectedStudent.insights.stableTraits[0]].label.toLowerCase()} strengths.
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--fetra-text-muted)' }}>
              <BookOpen size={15} color="#3c5cc9" />
              <span>Emerging area to support: {selectedStudent.insights.emergingTraits.map((t) => TRAIT_METADATA[t].label).join(', ')}</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
