import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';

// Auth Pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';

// User Pages
import Dashboard from '../pages/user/Dashboard';
import Animals from '../pages/user/Animals';
import Report from '../pages/user/Report';
import MapView from '../pages/user/MapView';
import Profile from '../pages/user/Profile';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import Users from '../pages/admin/Users';
import Feeds from '../pages/admin/Feeds';
import Reports from '../pages/admin/Reports';
import Advisories from '../pages/admin/Advisories';

const AppRouter = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/access-denied" element={<div>Access Denied</div>} />

      {/* Protected Admin Routes */}
      <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="feeds" element={<Feeds />} />
        <Route path="reports" element={<Reports />} />
        <Route path="advisories" element={<Advisories />} />
      </Route>

      {/* Protected User Routes */}
      <Route path="/user" element={<ProtectedRoute allowedRoles={['user']}><Dashboard /></ProtectedRoute>}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="animals" element={<Animals />} />
        <Route path="reports" element={<Report />} />
        <Route path="map" element={<MapView />} />
        <Route path="profile" element={<Profile />} />
      </Route>
      <Route
        path="/report"
        element={
          <ProtectedRoute>
            <Report />
          </ProtectedRoute>
        }
      />
      <Route
        path="/map"
        element={
          <ProtectedRoute>
            <MapView />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      {/* Protected Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute requireAdmin>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute requireAdmin>
            <Users />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/feeds"
        element={
          <ProtectedRoute requireAdmin>
            <Feeds />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/reports"
        element={
          <ProtectedRoute requireAdmin>
            <Reports />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/advisories"
        element={
          <ProtectedRoute requireAdmin>
            <Advisories />
          </ProtectedRoute>
        }
      />

      {/* Default Route */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default AppRouter;

