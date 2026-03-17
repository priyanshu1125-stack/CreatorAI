import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './layouts/Layout';
import { Dashboard } from './pages/Dashboard';
import { GenerateContent } from './pages/GenerateContent';
import { CalendarView } from './pages/CalendarView';
import { Settings } from './pages/Settings';
import { AuthProvider } from './hooks/useAuth';

function App() {
  return (
    <AuthProvider>
        <BrowserRouter>
            <Routes>
                {/* Auth Check layout */}
                <Route path="/" element={<Layout />}>
                    <Route index element={<Navigate to="/dashboard" replace />} />
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="generate" element={<GenerateContent />} />
                    <Route path="calendar" element={<CalendarView />} />
                    <Route path="settings" element={<Settings />} />
                </Route>
            </Routes>
        </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
