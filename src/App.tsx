import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Households } from './pages/Households';
import { Collection } from './pages/Collection';
import { IllegalDumping } from './pages/IllegalDumping';
import { Violations } from './pages/Violations';
import { Segregation } from './pages/Segregation';
import { Personnel } from './pages/Personnel';
import { Announcements } from './pages/Announcements';
import { Reports } from './pages/Reports';
import { UserManagement } from './pages/UserManagement';
import { AssignedTasks } from './pages/AssignedTasks';
import { PersonnelInfo } from './pages/PersonnelInfo';
import { AuditLogs } from './pages/AuditLogs';

import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Request } from './pages/Request';
import { Requests } from './pages/Requests';
import { HouseholdInfo } from './pages/HouseholdInfo';
import { WasteCollection } from './pages/WasteCollection';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { RequestProvider } from './contexts/RequestContext';

function AppRoutes() {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  const isResident = user?.role === 'Resident';

  return (
    <Layout>
      <Routes>
        <Route path="/" element={isResident ? <HouseholdInfo /> : <Dashboard />} />
        <Route path="/households" element={<Households />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/dumping" element={<IllegalDumping />} />
        <Route path="/violations" element={<Violations />} />
        <Route path="/segregation" element={<Segregation />} />
        <Route path="/personnel" element={<Personnel />} />
        <Route path="/announcements" element={<Announcements />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/user-management" element={<UserManagement />} />
        <Route path="/assigned-tasks" element={<AssignedTasks />} />
        <Route path="/personnel-info" element={<PersonnelInfo />} />
        <Route path="/audit-logs" element={<AuditLogs />} />
        <Route path="/request" element={<Request />} />
        <Route path="/requests" element={<Requests />} />
        <Route path="/waste-collection" element={<WasteCollection />} />
        <Route path="/login" element={<Navigate to="/" replace />} />
        <Route path="/signup" element={<Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <RequestProvider>
          <BrowserRouter
            future={{
              v7_startTransition: true,
              v7_relativeSplatPath: true
            }}
          >
            <AppRoutes />
          </BrowserRouter>
        </RequestProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}