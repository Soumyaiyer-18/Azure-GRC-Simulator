import React from 'react';

const navItems = [
  { id: 'dashboard', icon: '🏠', label: 'Dashboard' },
  { id: 'risks', icon: '⚠️', label: 'Risk Assessment' },
  { id: 'compliance', icon: '📋', label: 'Compliance' },
  { id: 'resources', icon: '☁️', label: 'Resources' },
];

export default function Sidebar({ current, onNavigate }) {
  return (
    <aside style={{
      width: '220px', background: '#161b22', borderRight: '1px solid #30363d',
      padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem'
    }}>
      <div style={{ marginBottom: '1.5rem', padding: '0 0.5rem' }}>
        <p style={{ fontWeight: 700, fontSize: '1rem', color: '#58a6ff' }}>Azure GRC</p>
        <p style={{ color: '#8b949e', fontSize: '0.75rem' }}>Security Simulator</p>
      </div>
      {navItems.map(item => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          style={{
            display: 'flex', alignItems: 'center', gap: '0.75rem',
            padding: '0.6rem 0.75rem', borderRadius: '6px', border: 'none',
            cursor: 'pointer', background: current === item.id ? '#21262d' : 'transparent',
            color: current === item.id ? '#e6edf3' : '#8b949e',
            fontSize: '0.9rem', textAlign: 'left', width: '100%', transition: 'background 0.2s'
          }}>
          <span>{item.icon}</span>{item.label}
        </button>
      ))}
    </aside>
  );
}
