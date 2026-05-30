import React, { useState } from 'react';
import Dashboard from './pages/Dashboard';
import RisksPage from './pages/RisksPage';
import CompliancePage from './pages/CompliancePage';
import ResourcesPage from './pages/ResourcesPage';
import Sidebar from './components/Sidebar';

export default function App() {
  const [page, setPage] = useState('dashboard');

  const pages = {
    dashboard: <Dashboard />,
    risks: <RisksPage />,
    compliance: <CompliancePage />,
    resources: <ResourcesPage />
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar current={page} onNavigate={setPage} />
      <main style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
        {pages[page]}
      </main>
    </div>
  );
}
