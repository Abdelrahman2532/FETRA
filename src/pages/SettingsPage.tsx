import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Volume2 } from 'lucide-react';
import { PortalNavbar } from '../components/PortalNavbar';
import { getRoleHomePath, getStoredUser, loginWithCredentials } from '../services/authService';
import { UserRole } from '../types/fetra';

export const SettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const user = getStoredUser() || {
    id: 'usr-stu-1',
    name: 'Omar Al-Mansoor',
    email: 'omar@fetra.edu',
    role: 'student' as const,
    avatarEmoji: '👦🏽',
  };

  const [audioCaptions, setAudioCaptions] = useState(true);
  const [savedToast, setSavedToast] = useState(false);

  const switchRole = (role: UserRole) => {
    loginWithCredentials(role, `${role}@fetra.edu`, 'demo');
    navigate(getRoleHomePath(role));
  };

  return (
    <div className="fetra-app-shell">
      <PortalNavbar user={user} navItems={[{ label: 'Back to Portal', to: getRoleHomePath(user.role) }]} />

      <main className="fetra-container" style={{ maxWidth: 720, paddingTop: 24, paddingBottom: 56 }}>
        <button
          type="button"
          onClick={() => navigate(getRoleHomePath(user.role))}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: 14, color: 'var(--fetra-navy)', marginBottom: 16 }}
        >
          <ArrowLeft size={17} color="#f97416" />
          <span>Back to Dashboard</span>
        </button>

        <div className="fetra-card" style={{ padding: 26, background: '#ffffff', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--fetra-navy-dark)' }}>
              Profile & Preferences
            </h1>
            <p style={{ fontSize: 13.5, color: 'var(--fetra-text-muted)' }}>
              Signed in as <strong>{user.name}</strong> ({user.email})
            </p>
          </div>

          <div style={{ padding: 16, borderRadius: 16, background: 'var(--fetra-surface-muted)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Volume2 size={20} color="#3c5cc9" />
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--fetra-navy-dark)' }}>
                  Show Accessibility Captions in Audio Assessments
                </div>
                <div style={{ fontSize: 12, color: 'var(--fetra-text-muted)' }}>
                  Allows toggling text transcripts if needed
                </div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={audioCaptions}
              onChange={(e) => {
                setAudioCaptions(e.target.checked);
                setSavedToast(true);
                window.setTimeout(() => setSavedToast(false), 1800);
              }}
              style={{ width: 20, height: 20 }}
            />
          </div>

          <div>
            <h2 style={{ fontSize: 15, fontWeight: 700, color: 'var(--fetra-navy)', marginBottom: 10 }}>
              Quick Portal Switcher (Explore All 4 User Experiences)
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10 }}>
              {(['student', 'parent', 'teacher', 'school'] as UserRole[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => switchRole(r)}
                  className={user.role === r ? 'fetra-btn-primary' : 'fetra-btn-secondary'}
                  style={{ padding: '10px 14px', fontSize: 13, textTransform: 'capitalize' }}
                >
                  {r} Portal
                </button>
              ))}
            </div>
          </div>

          {savedToast && (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#10b981', fontWeight: 600, fontSize: 13 }}>
              <CheckCircle2 size={16} />
              <span>Preferences saved</span>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
