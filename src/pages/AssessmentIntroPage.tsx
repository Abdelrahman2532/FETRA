import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Headphones, Sparkles, Volume2, Clock } from 'lucide-react';
import { AGE_GROUPS } from '../services/mockData';
import { AgeGroupId } from '../types/fetra';

export const AssessmentIntroPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialAge = (searchParams.get('ageGroup') as AgeGroupId) || 'discoverers';
  const [selectedAge, setSelectedAge] = useState<AgeGroupId>(
    AGE_GROUPS.some((a) => a.id === initialAge) ? initialAge : 'discoverers'
  );

  const activeConfig = AGE_GROUPS.find((a) => a.id === selectedAge) || AGE_GROUPS[1];

  return (
    <div className="fetra-app-shell" style={{ padding: '24px 16px 48px' }}>
      <div className="fetra-container" style={{ maxWidth: 760 }}>
        <button
          type="button"
          onClick={() => navigate('/student')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            fontWeight: 600,
            fontSize: 14,
            color: 'var(--fetra-navy)',
            marginBottom: 20,
          }}
        >
          <ArrowLeft size={18} color="#f97416" />
          <span>Back to Student Portal</span>
        </button>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="fetra-card"
          style={{ padding: '32px 26px', background: '#ffffff' }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 20, background: 'rgba(249,116,22,0.12)', color: '#f97416', fontWeight: 700, fontSize: 12.5, marginBottom: 14 }}>
            <Headphones size={15} />
            <span>Audio-First Instinctive Discovery</span>
          </div>

          <h1 style={{ fontSize: 28, fontWeight: 800, color: 'var(--fetra-navy-dark)', lineHeight: 1.25, marginBottom: 10 }}>
            Listen Once. Trust Your <span className="fetra-gradient-text">Instinct</span>.
          </h1>
          <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--fetra-text-secondary)', marginBottom: 24 }}>
            FETRA assessments are not school exams. You will hear short audio scenarios—each question plays{' '}
            <strong>once</strong> to capture your natural, spontaneous preferences without overthinking.
          </p>

          {/* 3 Audio Rules */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
              gap: 12,
              marginBottom: 26,
            }}
          >
            <div style={{ padding: 14, borderRadius: 16, background: 'var(--fetra-surface-muted)', border: '1px solid var(--fetra-border)' }}>
              <Volume2 size={20} color="#3c5cc9" style={{ marginBottom: 8 }} />
              <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--fetra-navy-dark)', marginBottom: 4 }}>Single-Listen Audio</div>
              <div style={{ fontSize: 12.5, color: 'var(--fetra-text-muted)' }}>Each question is heard once to encourage genuine first reactions.</div>
            </div>
            <div style={{ padding: 14, borderRadius: 16, background: 'var(--fetra-surface-muted)', border: '1px solid var(--fetra-border)' }}>
              <Clock size={20} color="#10b981" style={{ marginBottom: 8 }} />
              <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--fetra-navy-dark)', marginBottom: 4 }}>{activeConfig.estimatedMinutes} Minutes</div>
              <div style={{ fontSize: 12.5, color: 'var(--fetra-text-muted)' }}>{activeConfig.questionCount} age-tailored scenarios with visual choices.</div>
            </div>
            <div style={{ padding: 14, borderRadius: 16, background: 'var(--fetra-surface-muted)', border: '1px solid var(--fetra-border)' }}>
              <Sparkles size={20} color="#f97416" style={{ marginBottom: 8 }} />
              <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--fetra-navy-dark)', marginBottom: 4 }}>Continuous Growth</div>
              <div style={{ fontSize: 12.5, color: 'var(--fetra-text-muted)' }}>Results are compared with past snapshots to track your evolution.</div>
            </div>
          </div>

          {/* Configurable Age Group Selector */}
          <div style={{ marginBottom: 26 }}>
            <h2 style={{ fontSize: 15, fontWeight: 700, color: 'var(--fetra-navy)', marginBottom: 10 }}>
              Select Age Stage
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
              {AGE_GROUPS.map((ag) => {
                const active = ag.id === selectedAge;
                return (
                  <button
                    key={ag.id}
                    type="button"
                    onClick={() => setSelectedAge(ag.id)}
                    style={{
                      padding: 14,
                      borderRadius: 16,
                      border: active ? '2px solid var(--fetra-orange)' : '1px solid var(--fetra-border-input)',
                      background: active ? 'var(--fetra-surface-warm)' : '#ffffff',
                      textAlign: 'left',
                      transition: 'all 0.16s ease',
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--fetra-navy-dark)' }}>{ag.label}</div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: active ? 'var(--fetra-orange)' : 'var(--fetra-blue)', margin: '2px 0 6px' }}>
                      {ag.ageRange}
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--fetra-text-muted)', lineHeight: 1.35 }}>
                      {ag.tone}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            className="fetra-btn-primary"
            style={{ width: '100%', padding: '16px 28px', fontSize: 17 }}
            onClick={() => navigate(`/assessment/play/${selectedAge}`)}
          >
            Begin Audio Assessment →
          </button>
        </motion.div>
      </div>
    </div>
  );
};
