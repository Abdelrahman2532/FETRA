import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';
import loginHero from '../assets/figma/login-hero.png';
import fetraLogo from '../assets/figma/fetra-logo.png';
import blobOrangeLg from '../assets/figma/blob-orange-lg.svg';
import blobGreenLg from '../assets/figma/blob-green-lg.svg';
import loginWave from '../assets/figma/login-wave.svg';
import iconGraduation from '../assets/figma/icon-graduation.svg';
import iconParent from '../assets/figma/icon-parent.svg';
import iconPerson from '../assets/figma/icon-person.svg';
import iconClear from '../assets/figma/icon-clear.svg';
import iconLock from '../assets/figma/icon-lock.svg';
import iconEyeSlash from '../assets/figma/icon-eye-slash.svg';
import iconCheckmark from '../assets/figma/icon-checkmark.svg';
import iconGoogle from '../assets/figma/icon-google.svg';
import iconSignupPerson from '../assets/figma/icon-signup-person.svg';
import iconTeacher from '../assets/figma/icon-teacher.svg';
import iconSchool from '../assets/figma/icon-school.svg';
import { getRoleHomePath, loginWithCredentials } from '../services/authService';
import { UserRole } from '../types/fetra';

const ROLE_TITLES: Record<UserRole, string> = {
  student: 'Students!',
  parent: 'Parents!',
  teacher: 'Teachers!',
  school: 'Schools!',
};

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialRole = (searchParams.get('role') as UserRole) || 'student';

  const [role, setRole] = useState<UserRole>(
    ['student', 'parent', 'teacher', 'school'].includes(initialRole) ? initialRole : 'student'
  );
  const [username, setUsername] = useState('@fetra.edu');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      setError('Please enter your FETRA username or email.');
      return;
    }
    setError('');
    loginWithCredentials(role, username.trim(), password);
    navigate(getRoleHomePath(role));
  };

  const handleGoogleLogin = () => {
    loginWithCredentials(role, `${role}.demo@fetra.edu`, 'google-oauth');
    navigate(getRoleHomePath(role));
  };

  const isPrimaryTabRole = role === 'student' || role === 'parent';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="fetra-login-screen"
      data-node-id="11:2"
    >
      {/* Decorative Corner Blobs & Bottom Wave */}
      <img src={blobOrangeLg} alt="" className="fetra-welcome-blob-left" />
      <img src={blobGreenLg} alt="" className="fetra-welcome-blob-right" />
      <img src={loginWave} alt="" className="fetra-login-wave" />

      <div className="fetra-login-shell">
        {/* Left / Top Brand & Welcome Column */}
        <div className="fetra-login-hero-col">
          <img src={loginHero} alt="" className="fetra-login-hero-bg" />

          <div className="fetra-login-topbar">
            <button
              type="button"
              onClick={() => navigate('/welcome')}
              aria-label="Back to welcome"
              className="fetra-login-back"
            >
              &lt;
            </button>
            <img src={fetraLogo} alt="FETRA" className="fetra-login-logo" />
            <div style={{ width: 36 }} />
          </div>

          <div className="fetra-login-welcome">
            <h1>
              Welcome
              <br />
              {ROLE_TITLES[role]}
            </h1>
            <div className="fetra-login-subtitle-row">
              <div className="fetra-login-accent-bar" />
              <div className="fetra-login-subtitle">
                <p>Continue your journey</p>
                <p>of self-discovery</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right / Bottom Form Column */}
        <div className="fetra-login-form-col">
          <form onSubmit={handleSubmit} className="fetra-login-card">
            {isPrimaryTabRole ? (
              <div className="fetra-login-tabs">
                <motion.div
                  layout
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="fetra-login-tab-pill"
                  style={{ left: role === 'student' ? 4 : '50%' }}
                />
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  className="fetra-login-tab-btn"
                  style={{
                    fontWeight: role === 'student' ? 600 : 500,
                    color: role === 'student' ? '#ffffff' : '#032275',
                  }}
                >
                  <img
                    src={iconGraduation}
                    alt=""
                    style={{ width: 16, height: 14, filter: role === 'student' ? 'none' : 'brightness(0.3)' }}
                  />
                  <span>Student Login</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole('parent')}
                  className="fetra-login-tab-btn"
                  style={{
                    fontWeight: role === 'parent' ? 600 : 500,
                    color: role === 'parent' ? '#ffffff' : '#032275',
                  }}
                >
                  <img
                    src={iconParent}
                    alt=""
                    style={{ width: 16, height: 14, filter: role === 'parent' ? 'brightness(10)' : 'none' }}
                  />
                  <span>Parent Login</span>
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '2px 4px' }}>
                <span style={{ fontSize: 13.5, fontWeight: 700, color: '#22306b' }}>
                  {role === 'teacher' ? 'Teacher Account Login' : 'School Administration Login'}
                </span>
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  style={{ fontSize: 12.5, fontWeight: 600, color: '#3c5cc9' }}
                >
                  Student/Parent ›
                </button>
              </div>
            )}

            {/* Username */}
            <div className="fetra-login-input-wrap">
              <img src={iconPerson} alt="" style={{ width: 20, height: 18, flexShrink: 0 }} />
              <input
                type="text"
                aria-label="Username or Email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="@fetra.edu"
                className="fetra-login-input"
              />
              {username && (
                <button
                  type="button"
                  aria-label="Clear username"
                  onClick={() => setUsername('')}
                  style={{ width: 18, height: 16, flexShrink: 0 }}
                >
                  <img src={iconClear} alt="" style={{ width: '100%', height: '100%' }} />
                </button>
              )}
            </div>

            {/* Password */}
            <div className="fetra-login-input-wrap">
              <img src={iconLock} alt="" style={{ width: 20, height: 18, flexShrink: 0 }} />
              <input
                type={showPassword ? 'text' : 'password'}
                aria-label="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="fetra-login-input"
                style={{ color: '#151938' }}
              />
              <div style={{ width: 1, height: 24, background: '#d0d1d7', flexShrink: 0 }} />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((v) => !v)}
                style={{ width: 20, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
              >
                {showPassword ? (
                  <Eye size={17} color="#6b7380" />
                ) : (
                  <img src={iconEyeSlash} alt="" style={{ width: '100%', height: '100%' }} />
                )}
              </button>
            </div>

            {error && <p style={{ fontSize: 12, color: '#dc2626' }}>{error}</p>}

            {/* Remember Me & Forgot Password */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={rememberMe}
                  onClick={() => setRememberMe((v) => !v)}
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 4,
                    background: rememberMe ? '#042b6b' : '#e0e2ea',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {rememberMe && <img src={iconCheckmark} alt="" style={{ width: 12, height: 12 }} />}
                </button>
                <span style={{ fontWeight: 600, fontSize: 13, color: '#09285b' }}>Remember Me</span>
              </label>

              <Link to="/register" style={{ fontWeight: 500, fontSize: 13, color: '#023ec6' }}>
                Forgot Password? ›
              </Link>
            </div>

            {/* Login Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="fetra-login-submit"
            >
              Login  →
            </motion.button>

            {/* Or Divider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '0 12px' }}>
              <div style={{ flex: 1, height: 1, background: '#9392ae' }} />
              <span style={{ fontSize: 12, color: '#9392ae' }}>or</span>
              <div style={{ flex: 1, height: 1, background: '#9392ae' }} />
            </div>

            {/* Google Button */}
            <button type="button" onClick={handleGoogleLogin} className="fetra-login-google">
              <img src={iconGoogle} alt="" style={{ width: 20, height: 20 }} />
              <span>Continue with Google</span>
            </button>
          </form>

          {/* Sign Up Card */}
          <Link to="/register" className="fetra-login-signup-card">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
              <span style={{ fontWeight: 600, fontSize: 13.5, color: '#59617a' }}>
                Don&apos;t have an account?
              </span>
              <span style={{ fontWeight: 700, fontSize: 14, color: '#3c5cc9' }}>
                Sign Up Now  →
              </span>
            </div>
            <div style={{ position: 'relative', width: 34, height: 38, flexShrink: 0 }}>
              <img src={iconSignupPerson} alt="" style={{ width: '100%', height: '100%' }} />
              <span
                style={{
                  position: 'absolute',
                  right: -2,
                  top: 0,
                  fontSize: 19,
                  fontWeight: 600,
                  color: '#052863',
                  lineHeight: 1,
                }}
              >
                +
              </span>
            </div>
          </Link>

          {/* Alt Login Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '0 24px' }}>
            <div style={{ flex: 1, height: 1, background: '#9392ae' }} />
            <span style={{ fontSize: 12, color: '#9392ae', whiteSpace: 'nowrap' }}>or login as</span>
            <div style={{ flex: 1, height: 1, background: '#9392ae' }} />
          </div>

          {/* Alt Login Cards */}
          <div className="fetra-login-alt-grid">
            {role !== 'teacher' && (
              <button type="button" onClick={() => setRole('teacher')} className="fetra-login-alt-card">
                <img src={iconTeacher} alt="" style={{ width: 28, height: 28 }} />
                <span style={{ fontWeight: 500, fontSize: 12, color: '#2e3347' }}>Teacher Login</span>
              </button>
            )}
            {role !== 'school' && (
              <button
                type="button"
                onClick={() => setRole('school')}
                className="fetra-login-alt-card"
                style={{ background: 'var(--fetra-surface-warm-alt)' }}
              >
                <img src={iconSchool} alt="" style={{ width: 28, height: 28 }} />
                <span style={{ fontWeight: 500, fontSize: 12, color: '#2e3347' }}>School Login</span>
              </button>
            )}
          </div>

          <p className="fetra-login-footer">FETRA  •  Learn  •  Discover  •  Grow</p>
        </div>
      </div>
    </motion.div>
  );
};
