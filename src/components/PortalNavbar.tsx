import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, Menu, Settings, Sparkles, X } from 'lucide-react';
import fetraLogo from '../assets/figma/fetra-logo.png';
import { logoutUser } from '../services/authService';
import { AuthUser, UserRole } from '../types/fetra';

interface NavItem {
  label: string;
  to: string;
}

interface PortalNavbarProps {
  user: AuthUser;
  navItems: NavItem[];
}

const ROLE_LABELS: Record<UserRole, { label: string; color: string }> = {
  student: { label: 'Student Portal', color: '#f97416' },
  parent: { label: 'Parent / Guardian', color: '#3c5cc9' },
  teacher: { label: 'Teacher Portal', color: '#10b981' },
  school: { label: 'School Admin', color: '#22306b' },
};

export const PortalNavbar: React.FC<PortalNavbarProps> = ({ user, navItems }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const roleBadge = ROLE_LABELS[user.role];

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        background: 'rgba(255, 255, 255, 0.92)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--fetra-border)',
      }}
    >
      <div
        className="fetra-container"
        style={{
          height: 68,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        {/* Brand */}
        <Link
          to={`/${user.role}`}
          style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}
        >
          <img
            src={fetraLogo}
            alt="FETRA"
            style={{ width: 42, height: 42, objectFit: 'contain', flexShrink: 0 }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
            <span
              style={{
                fontWeight: 800,
                fontSize: 17,
                letterSpacing: '-0.02em',
                color: 'var(--fetra-navy-dark)',
              }}
            >
              FETRA <span style={{ fontFamily: 'var(--fetra-font-arabic)', fontSize: 14, color: 'var(--fetra-orange)' }}>فِطرة</span>
            </span>
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: roleBadge.color,
              }}
            >
              {roleBadge.label}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Portal Navigation"
          className="fetra-desktop-nav"
          style={{
            display: 'none',
            alignItems: 'center',
            gap: 6,
          }}
        >
          {navItems.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                style={{
                  padding: '8px 14px',
                  borderRadius: 20,
                  fontSize: 13.5,
                  fontWeight: active ? 600 : 500,
                  color: active ? '#ffffff' : 'var(--fetra-text-body)',
                  background: active ? 'var(--fetra-navy)' : 'transparent',
                  transition: 'all 0.16s ease',
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {user.role === 'student' && (
            <Link
              to="/assessment/intro"
              className="fetra-btn-primary fetra-hide-xs"
              style={{ padding: '8px 16px', fontSize: 13, boxShadow: '0 4px 12px rgba(249,116,22,0.28)' }}
            >
              <Sparkles size={14} />
              <span>New Assessment</span>
            </Link>
          )}

          <Link
            to="/settings"
            aria-label="Profile and Settings"
            title="Profile & Settings"
            style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              background: 'var(--fetra-surface-tabs)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--fetra-navy)',
            }}
          >
            <Settings size={17} />
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            aria-label="Log Out"
            title="Log Out"
            style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              background: 'var(--fetra-surface-warm)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--fetra-orange)',
            }}
          >
            <LogOut size={17} />
          </button>

          <button
            type="button"
            className="fetra-mobile-menu-btn"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle Menu"
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: 'var(--fetra-surface-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--fetra-navy-dark)',
            }}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav */}
      {menuOpen && (
        <div
          style={{
            borderTop: '1px solid var(--fetra-border)',
            background: '#ffffff',
            padding: '12px 16px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          {navItems.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                style={{
                  padding: '10px 14px',
                  borderRadius: 12,
                  fontSize: 14,
                  fontWeight: active ? 600 : 500,
                  background: active ? 'var(--fetra-navy)' : 'var(--fetra-surface-muted)',
                  color: active ? '#ffffff' : 'var(--fetra-navy-dark)',
                }}
              >
                {item.label}
              </Link>
            );
          })}
          {user.role === 'student' && (
            <Link
              to="/assessment/intro"
              onClick={() => setMenuOpen(false)}
              className="fetra-btn-primary"
              style={{ marginTop: 6, padding: '11px 16px', fontSize: 14 }}
            >
              <Sparkles size={15} />
              <span>Start Audio Assessment</span>
            </Link>
          )}
        </div>
      )}

      <style>{`
        @media (min-width: 860px) {
          .fetra-desktop-nav { display: flex !important; }
          .fetra-mobile-menu-btn { display: none !important; }
        }
        @media (max-width: 520px) {
          .fetra-hide-xs { display: none !important; }
        }
      `}</style>
    </header>
  );
};
