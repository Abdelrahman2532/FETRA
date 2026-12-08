import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Building2, CheckCircle2, Users } from 'lucide-react';
import { PortalNavbar } from '../components/PortalNavbar';
import { MOCK_CLASS_GROUPS, TRAIT_METADATA } from '../services/mockData';
import { getStoredUser, getStudents } from '../services/authService';

export const SchoolDashboardPage: React.FC = () => {
  const user = getStoredUser() || {
    id: 'usr-sch-1',
    name: 'Al-Noor International Academy',
    email: 'admin@alnoor.fetra.edu',
    role: 'school' as const,
    avatarEmoji: '🏫',
  };

  const students = getStudents();
  const totalStudents = MOCK_CLASS_GROUPS.reduce((acc, g) => acc + g.studentCount, 0);
  const totalCompleted = MOCK_CLASS_GROUPS.reduce((acc, g) => acc + g.assessmentsCompleted, 0);
  const completionRate = Math.round((totalCompleted / totalStudents) * 100);

  return (
    <div className="fetra-app-shell">
      <PortalNavbar
        user={user}
        navItems={[
          { label: 'School Overview', to: '/school' },
          { label: 'Profile & Settings', to: '/settings' },
        ]}
      />

      <main className="fetra-container" style={{ paddingTop: 24, paddingBottom: 56, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="fetra-card"
          style={{ padding: 24, background: '#ffffff' }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, color: '#22306b', background: 'rgba(34,48,107,0.1)', padding: '5px 12px', borderRadius: 20, marginBottom: 8 }}>
            <Building2 size={14} />
            <span>School Administration & Cohort Analytics</span>
          </div>
          <h1 style={{ fontSize: 25, fontWeight: 800, color: 'var(--fetra-navy-dark)' }}>
            {user.name}
          </h1>
          <p style={{ fontSize: 13.5, color: 'var(--fetra-text-muted)', marginTop: 4 }}>
            Monitor student groups, support teachers, and organize extracurricular programs aligned with student potential.
          </p>

          {/* KPI Strip */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginTop: 20 }}>
            <div style={{ padding: 16, borderRadius: 16, background: 'var(--fetra-surface-muted)', border: '1px solid var(--fetra-border)' }}>
              <Users size={18} color="#3c5cc9" style={{ marginBottom: 6 }} />
              <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--fetra-navy-dark)' }}>{totalStudents}</div>
              <div style={{ fontSize: 12.5, color: 'var(--fetra-text-muted)' }}>Enrolled Students</div>
            </div>
            <div style={{ padding: 16, borderRadius: 16, background: 'var(--fetra-surface-muted)', border: '1px solid var(--fetra-border)' }}>
              <CheckCircle2 size={18} color="#10b981" style={{ marginBottom: 6 }} />
              <div style={{ fontSize: 24, fontWeight: 800, color: '#10b981' }}>{completionRate}%</div>
              <div style={{ fontSize: 12.5, color: 'var(--fetra-text-muted)' }}>Assessment Participation</div>
            </div>
            <div style={{ padding: 16, borderRadius: 16, background: 'var(--fetra-surface-muted)', border: '1px solid var(--fetra-border)' }}>
              <BarChart3 size={18} color="#f97416" style={{ marginBottom: 6 }} />
              <div style={{ fontSize: 24, fontWeight: 800, color: '#f97416' }}>{MOCK_CLASS_GROUPS.length}</div>
              <div style={{ fontSize: 12.5, color: 'var(--fetra-text-muted)' }}>Active Grade Cohorts</div>
            </div>
          </div>
        </motion.section>

        {/* Cohort Groups */}
        <section className="fetra-card" style={{ padding: 24, background: '#ffffff' }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--fetra-navy-dark)', marginBottom: 14 }}>
            Student Groups & Dominant Talent Trends
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 14 }}>
            {MOCK_CLASS_GROUPS.map((grp) => {
              const meta = TRAIT_METADATA[grp.dominantTrait];
              const pct = Math.round((grp.assessmentsCompleted / grp.studentCount) * 100);
              return (
                <div
                  key={grp.id}
                  style={{
                    padding: 18,
                    borderRadius: 18,
                    border: '1px solid var(--fetra-border)',
                    background: 'var(--fetra-surface-muted)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 700, fontSize: 15, color: 'var(--fetra-navy-dark)' }}>{grp.name}</span>
                    <span style={{ fontSize: 11.5, fontWeight: 700, padding: '4px 10px', borderRadius: 12, background: meta.bgSoft, color: meta.color }}>
                      {meta.label.split(' ')[0]}
                    </span>
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--fetra-text-muted)' }}>
                    {grp.assessmentsCompleted} / {grp.studentCount} students assessed ({pct}%)
                  </div>
                  <div style={{ height: 7, background: '#e0e2ea', borderRadius: 99, overflow: 'hidden' }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: meta.color, borderRadius: 99 }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Featured Student Profiles */}
        <section className="fetra-card" style={{ padding: 24, background: '#ffffff' }}>
          <h2 style={{ fontSize: 17, fontWeight: 700, color: 'var(--fetra-navy-dark)', marginBottom: 12 }}>
            Recent Student Snapshots
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
            {students.map((s) => (
              <div key={s.id} style={{ padding: 14, borderRadius: 14, border: '1px solid var(--fetra-border)', background: '#ffffff' }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--fetra-navy-dark)' }}>
                  {s.avatarEmoji} {s.name}
                </div>
                <div style={{ fontSize: 12, color: 'var(--fetra-text-muted)', margin: '2px 0 8px' }}>
                  {s.grade} • {s.assessmentsCompleted} sessions
                </div>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#3c5cc9' }}>
                  Core: {s.insights.stableTraits.map((t) => TRAIT_METADATA[t].label.split(' ')[0]).join(' + ')}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
