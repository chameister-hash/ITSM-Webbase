import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './stores/authStore';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ChangeCalendar from './pages/ChangeCalendar';
import ChangeList from './pages/ChangeList';
import ChangeDetail from './pages/ChangeDetail';
import KpisAnalytics from './pages/KpisAnalytics';
import CostAllocation from './pages/CostAllocation';
import AdminConsole from './pages/AdminConsole';

const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="calendar" element={<ChangeCalendar />} />
          <Route path="changes" element={<ChangeList />} />
          <Route path="changes/:id" element={<ChangeDetail />} />
          <Route path="kpis" element={<KpisAnalytics />} />
          <Route path="cost" element={<CostAllocation />} />
          <Route path="admin" element={<AdminConsole />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
