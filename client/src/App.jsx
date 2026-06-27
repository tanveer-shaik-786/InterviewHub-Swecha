import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';

// Layouts
import PublicLayout from './layouts/PublicLayout';
import AuthLayout from './layouts/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Guards
import ProtectedRoute from './routes/ProtectedRoute';
import RoleRoute from './routes/RoleRoute';

import LandingPage from './pages/LandingPage';
import LoginPage from './features/auth/pages/LoginPage';
import RegisterPage from './features/auth/pages/RegisterPage';
import ForgotPasswordPage from './features/auth/pages/ForgotPasswordPage';
import ResetPasswordPage from './features/auth/pages/ResetPasswordPage';
import CandidateDashboardPage from './features/candidate/pages/DashboardPage';
import HRDashboardPage from './features/hr/pages/DashboardPage';
import InterviewerDashboardPage from './features/interviewer/pages/DashboardPage';
import AdminDashboardPage from './features/admin/pages/DashboardPage';
import UnauthorizedPage from './pages/UnauthorizedPage';

// Placeholder components for routing architecture demonstration
const Placeholder = ({ title }) => (
  <div className="group p-8 bg-white/60 dark:bg-surface-900/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-white/10 shadow-lg shadow-surface-900/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-out">
    <h1 className="text-2xl font-heading font-bold text-surface-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{title}</h1>
    <p className="mt-3 text-surface-500 dark:text-surface-400 text-sm">This module is part of the architecture foundation.</p>
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* ── Public Routes ──────────────────────────── */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/jobs" element={<Placeholder title="Public Job Board" />} />
              <Route path="/about" element={<Placeholder title="About Us" />} />
              <Route path="/contact" element={<Placeholder title="Contact Us" />} />
              <Route path="/unauthorized" element={<UnauthorizedPage />} />
            </Route>

            {/* ── Auth Routes ────────────────────────────── */}
            {/* Note: AuthLayout is currently being applied directly inside LoginPage/RegisterPage, 
                but ideally should be a wrapper here. For foundation, keeping existing behavior. */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />

            {/* ── Protected Dashboard Routes ─────────────── */}
            <Route element={<ProtectedRoute />}>
              <Route element={<DashboardLayout />}>
                
                {/* Candidate Routes */}
                <Route element={<RoleRoute allowedRoles={['candidate']} />}>
                  <Route path="/dashboard/candidate" element={<CandidateDashboardPage />} />
                  <Route path="/dashboard/candidate/jobs" element={<Placeholder title="Job Matches" />} />
                  <Route path="/dashboard/candidate/applications" element={<Placeholder title="My Applications" />} />
                  <Route path="/dashboard/candidate/interviews" element={<Placeholder title="My Interviews" />} />
                  <Route path="/dashboard/candidate/offers" element={<Placeholder title="Job Offers" />} />
                </Route>

                {/* HR Routes */}
                <Route element={<RoleRoute allowedRoles={['hr']} />}>
                  <Route path="/dashboard/hr" element={<HRDashboardPage />} />
                  <Route path="/dashboard/hr/jobs" element={<Placeholder title="Manage Jobs" />} />
                  <Route path="/dashboard/hr/applications" element={<Placeholder title="Review Applications" />} />
                  <Route path="/dashboard/hr/candidates" element={<Placeholder title="Talent Pool" />} />
                  <Route path="/dashboard/hr/interviews" element={<Placeholder title="Schedule Interviews" />} />
                  <Route path="/dashboard/hr/reports" element={<Placeholder title="Hiring Reports" />} />
                </Route>

                {/* Interviewer Routes */}
                <Route element={<RoleRoute allowedRoles={['interviewer']} />}>
                  <Route path="/dashboard/interviewer" element={<InterviewerDashboardPage />} />
                  <Route path="/dashboard/interviewer/assigned" element={<Placeholder title="Assigned Interviews" />} />
                  <Route path="/dashboard/interviewer/feedback" element={<Placeholder title="Submit Feedback" />} />
                </Route>

                {/* Admin Routes */}
                <Route element={<RoleRoute allowedRoles={['admin']} />}>
                  <Route path="/dashboard/admin" element={<AdminDashboardPage />} />
                  <Route path="/dashboard/admin/approvals" element={<Placeholder title="User Approvals" />} />
                  <Route path="/dashboard/admin/users" element={<Placeholder title="User Management" />} />
                  <Route path="/dashboard/admin/reports" element={<Placeholder title="Platform Reports" />} />
                </Route>

                {/* Shared Protected Routes */}
                <Route path="/dashboard/profile" element={<Placeholder title="User Profile" />} />
                <Route path="/dashboard/settings" element={<Placeholder title="Account Settings" />} />
                
                {/* Fallback for authenticated users */}
                <Route path="/dashboard" element={<Navigate to="/dashboard/profile" replace />} />
              </Route>
            </Route>

            {/* ── 404 Fallback ───────────────────────────── */}
            <Route
              path="*"
              element={
                <div className="min-h-screen flex items-center justify-center bg-surface-50 dark:bg-surface-950">
                  <div className="text-center">
                    <h1 className="text-6xl font-heading font-bold gradient-text">404</h1>
                    <p className="mt-4 text-surface-500 dark:text-surface-400">Page not found</p>
                    <a href="/" className="btn-primary mt-6 inline-flex">
                      Go Home
                    </a>
                  </div>
                </div>
              }
            />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
