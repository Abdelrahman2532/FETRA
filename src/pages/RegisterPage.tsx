import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, GraduationCap, School, UserCheck, Users } from 'lucide-react';
import fetraLogo from '../assets/figma/fetra-logo.png';
import blobOrangeLg from '../assets/figma/blob-orange-lg.svg';
import blobGreenLg from '../assets/figma/blob-green-lg.svg';
import { AGE_GROUPS } from '../services/mockData';
import { getRoleHomePath, registerAccount } from '../services/authService';
import { AgeGroupId, UserRole } from '../types/fetra';

const ROLE_CARDS: { id: UserRole; title: string; subtitle: string; icon: React.ReactNode; accent: string }[] = [
  {
    id: 'student',
    title: 'Student',
    subtitle: 'Discover your talents & take audio assessments',
    icon: <GraduationCap size={22} />,
    accent: '#f97416',
  },
  {
    id: 'parent',
    title: 'Parent / Guardian',
    subtitle: 'Follow your child’s growth & recommendations',
    icon: <Users size={22} />,
    accent: '#3c5cc9',
  },
  {
    id: 'teacher',
    title: 'Teacher',
    subtitle: 'Understand student strengths & guide classes',
    icon: <UserCheck size={22} />,
    accent: '#10b981',
  },
  {
    id: 'school',
    title: 'School',
    subtitle: 'Monitor cohorts, programs & teacher insights',
    icon: <School size={22} />,
    accent: '#22306b',
  },
];

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [role, setRole] = useState<UserRole>('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [ageGroup, setAgeGroup] = useState<AgeGroupId>('discoverers');
  const [childCode, setChildCode] = useState('FETRA-OMAR-11');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || password.length < 4) {
      setError('Please enter your name, email, and a password (at least 4 characters).');
      return;
    }
    setError('');
    registerAccount({
      role,
      name: name.trim(),
      email: email.trim(),
    });
    if (role === 'student') {
      navigate(`/assessment/intro?ageGroup=${ageGroup}`);
    } else {
      navigate(getRoleHomePath(role));
    }
  };

  return (
    <div
      style={{
        minHeight: '100dvh',
        background: 'var(--fetra-gradient-login-bg)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 16px',
      }}
    >
      <img
        src={blobOrangeLg}
        alt=""
        style={{ position: 'fixed', left: -30, bottom: -20, width: 140, opacity: 0.7, pointerEvents: 'none' }}
      />
      <img
        src={blobGreenLg}
        alt=""
        style={{ position: 'fixed', right: -30, bottom: -20, width: 150, opacity: 0.7, pointerEvents: 'none' }}
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="fetra-card"
        style={{
          width: '100%',
          maxWidth: 520,
          padding: '28px 24px 30px',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
          <button
            type="button"
            onClick={() => (step === 2 ? setStep(1) : navigate('/welcome'))}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 13.5,
              fontWeight: 600,
              color: 'var(--fetra-navy)',
            }}
          >
            <ArrowLeft size={17} color="#f97416" />
            <span>{step === 2 ? 'Change Role' : 'Back'}</span>
          </button>

          <img src={fetraLogo} alt="FETRA" style={{ width: 52, height: 52, objectFit: 'contain' }} />

          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--fetra-text-muted)' }}>
            Step {step} of 2
          </span>
        </div>

        {step === 1 ? (
          <div>
            <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--fetra-navy-dark)', marginBottom: 6 }}>
              Join <span className="fetra-gradient-text">FETRA</span>
            </h1>
            <p style={{ fontSize: 14, color: 'var(--fetra-text-secondary)', marginBottom: 20 }}>
              Choose your account type so we can tailor your experience.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12, marginBottom: 24 }}>
              {ROLE_CARDS.map((card) => {
                const selected = role === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setRole(card.id)}
                    style={{
                      textAlign: 'left',
                      padding: 16,
                      borderRadius: 18,
                      border: selected ? `2px solid ${card.accent}` : '1.5px solid var(--fetra-border-input)',
                      background: selected ? 'var(--fetra-surface-muted)' : '#ffffff',
                      boxShadow: selected ? 'var(--fetra-shadow-card)' : 'none',
                      transition: 'all 0.16s ease',
                      position: 'relative',
                    }}
                  >
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 12,
                        background: `${card.accent}18`,
                        color: card.accent,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: 10,
                      }}
                    >
                      {card.icon}
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--fetra-navy-dark)', marginBottom: 4 }}>
                      {card.title}
                    </div>
                    <div style={{ fontSize: 12.5, lineHeight: 1.4, color: 'var(--fetra-text-muted)' }}>
                      {card.subtitle}
                    </div>
                    {selected && (
                      <CheckCircle2
                        size={18}
                        color={card.accent}
                        style={{ position: 'absolute', top: 14, right: 14 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="fetra-btn-primary"
              style={{ width: '100%' }}
              onClick={() => setStep(2)}
            >
              Continue as {ROLE_CARDS.find((c) => c.id === role)?.title} →
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--fetra-navy-dark)', marginBottom: 4 }}>
                Create {ROLE_CARDS.find((c) => c.id === role)?.title} Account
              </h1>
              <p style={{ fontSize: 13.5, color: 'var(--fetra-text-muted)' }}>
                Start your personalized self-discovery journey.
              </p>
            </div>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--fetra-navy)' }}>Full Name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={role === 'school' ? 'e.g. Al-Noor Academy' : 'e.g. Omar Al-Mansoor'}
                style={{
                  height: 46,
                  borderRadius: 14,
                  border: '1px solid var(--fetra-border-input)',
                  background: 'var(--fetra-surface-input)',
                  padding: '0 14px',
                  fontSize: 14,
                }}
              />
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--fetra-navy)' }}>Email / FETRA ID</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@fetra.edu"
                style={{
                  height: 46,
                  borderRadius: 14,
                  border: '1px solid var(--fetra-border-input)',
                  background: 'var(--fetra-surface-input)',
                  padding: '0 14px',
                  fontSize: 14,
                }}
              />
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--fetra-navy)' }}>Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                style={{
                  height: 46,
                  borderRadius: 14,
                  border: '1px solid var(--fetra-border-input)',
                  background: 'var(--fetra-surface-input)',
                  padding: '0 14px',
                  fontSize: 14,
                }}
              />
            </label>

            {role === 'student' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--fetra-navy)' }}>
                  Age Stage (Adapts Audio Questions)
                </span>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  {AGE_GROUPS.map((ag) => (
                    <button
                      key={ag.id}
                      type="button"
                      onClick={() => setAgeGroup(ag.id)}
                      style={{
                        padding: '10px 12px',
                        borderRadius: 12,
                        border: ageGroup === ag.id ? '2px solid var(--fetra-orange)' : '1px solid var(--fetra-border-input)',
                        background: ageGroup === ag.id ? 'var(--fetra-surface-warm)' : '#ffffff',
                        textAlign: 'left',
                      }}
                    >
                      <div style={{ fontWeight: 700, fontSize: 12.5, color: 'var(--fetra-navy-dark)' }}>
                        {ag.label}
                      </div>
                      <div style={{ fontSize: 11.5, color: 'var(--fetra-text-muted)' }}>{ag.ageRange}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {role === 'parent' && (
              <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--fetra-navy)' }}>
                  Link Student Code
                </span>
                <input
                  type="text"
                  value={childCode}
                  onChange={(e) => setChildCode(e.target.value)}
                  style={{
                    height: 46,
                    borderRadius: 14,
                    border: '1px solid var(--fetra-border-input)',
                    background: 'var(--fetra-surface-input)',
                    padding: '0 14px',
                    fontSize: 14,
                  }}
                />
              </label>
            )}

            {error && <p style={{ fontSize: 12.5, color: '#dc2626' }}>{error}</p>}

            <button type="submit" className="fetra-btn-primary" style={{ marginTop: 6, width: '100%' }}>
              {role === 'student' ? 'Create Account & Start Discovery →' : 'Create Account →'}
            </button>
          </form>
        )}

        <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--fetra-text-muted)', marginTop: 18 }}>
          Already have an account?{' '}
          <Link to={`/login?role=${role}`} style={{ fontWeight: 700, color: 'var(--fetra-blue)', textDecoration: 'underline' }}>
            Log In →
          </Link>
        </p>
      </motion.div>
    </div>
  );
};
