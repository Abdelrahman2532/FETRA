import React, { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { StartSequencePage } from './pages/StartSequencePage';
import { WelcomePage } from './pages/WelcomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { AssessmentIntroPage } from './pages/AssessmentIntroPage';
import { AssessmentPlayerPage } from './pages/AssessmentPlayerPage';
import { AssessmentResultsPage } from './pages/AssessmentResultsPage';
import { StudentDashboardPage } from './pages/StudentDashboardPage';
import { ParentDashboardPage } from './pages/ParentDashboardPage';
import { TeacherDashboardPage } from './pages/TeacherDashboardPage';
import { SchoolDashboardPage } from './pages/SchoolDashboardPage';
import { SettingsPage } from './pages/SettingsPage';
import { getRoleHomePath, getStoredUser } from './services/authService';

const AppRoutes: React.FC = () => {
  const location = useLocation();
  // In-memory only: resets on browser refresh or reopen so unauthenticated users
  // always experience the initial loading sequence, without suppressing it via storage.
  const [initialSplashDone, setInitialSplashDone] = useState(false);

  const user = getStoredUser();
  const isEntryRoute = location.pathname === '/' || location.pathname === '/welcome';

  // Authenticated users: preserve session, skip initial loading sequence,
  // and redirect away from public entry/auth routes to their role dashboard.
  if (user) {
    const homePath = getRoleHomePath(user.role);
    if (isEntryRoute || location.pathname === '/login' || location.pathname === '/register') {
      return <Navigate to={homePath} replace />;
    }
  } else {
    // Unauthenticated users: always show the initial loading sequence on cold start / refresh
    // when entering at / or /welcome.
    if (!initialSplashDone && isEntryRoute) {
      return (
        <StartSequencePage
          onComplete={() => setInitialSplashDone(true)}
        />
      );
    }
  }

  return (
    <Routes>
      {/* Entry & Auth */}
      <Route
        path="/"
        element={
          user ? (
            <Navigate to={getRoleHomePath(user.role)} replace />
          ) : (
            <Navigate to="/welcome" replace />
          )
        }
      />
      <Route path="/welcome" element={<WelcomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Audio-Based Age-Adapted Assessment System */}
      <Route path="/assessment/intro" element={<AssessmentIntroPage />} />
      <Route path="/assessment/play/:ageGroup" element={<AssessmentPlayerPage />} />
      <Route path="/assessment/results" element={<AssessmentResultsPage />} />

      {/* Four Distinct User Category Portals (guarded for unauthenticated users) */}
      <Route
        path="/student"
        element={user ? <StudentDashboardPage /> : <Navigate to="/login?role=student" replace />}
      />
      <Route
        path="/parent"
        element={user ? <ParentDashboardPage /> : <Navigate to="/login?role=parent" replace />}
      />
      <Route
        path="/teacher"
        element={user ? <TeacherDashboardPage /> : <Navigate to="/login?role=teacher" replace />}
      />
      <Route
        path="/school"
        element={user ? <SchoolDashboardPage /> : <Navigate to="/login?role=school" replace />}
      />

      {/* Shared Profile & Preferences */}
      <Route
        path="/settings"
        element={user ? <SettingsPage /> : <Navigate to="/login" replace />}
      />

      {/* Fallback */}
      <Route
        path="*"
        element={
          user ? (
            <Navigate to={getRoleHomePath(user.role)} replace />
          ) : (
            <Navigate to="/welcome" replace />
          )
        }
      />
    </Routes>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
};

export default App;
