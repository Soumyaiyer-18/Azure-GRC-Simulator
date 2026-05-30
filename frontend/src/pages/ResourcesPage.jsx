import React, { useEffect, useState } from 'react';
import axios from 'axios';

const typeIcon = {
  StorageAccount: '🗄️',
  VirtualMachine: '💻',
  NetworkSecurityGroup: '🔒',
  IAMPolicy: '👤'
};

export default function ResourcesPage() {
  const [resources, setResources] = useState([]);

  useEffect(() => {
    axios.get('/api/resources/').then(r => setResources(r.data));
  }, []);

  return (
    <div>
      <h1 style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>☁️ Azure Resources</h1>
      <p style={{ color: '#8b949e', marginBottom: '2rem' }}>Simulated Azure resource inventory with configuration details</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
        {resources.map(r => (
          <div key={r.id} style={{ background: '#161b22', border: '1px solid #30363d', borderRadius: '8px', padding: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <span style={{ fontSize: '1.75rem' }}>{typeIcon[r.type] || '🔷'}</span>
              <div>
                <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>{r.name}</p>
                <p style={{ color: '#8b949e', fontSize: '0.75rem' }}>{r.type}</p>
              </div>
            </div>

            <p style={{ color: '#58a6ff', fontSize: '0.8rem', marginBottom: '0.75rem' }}>📍 {r.region}</p>

            <div style={{ background: '#0d1117', borderRadius: '6px', padding: '0.75rem' }}>
              {Object.entries(r.config).map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0', fontSize: '0.8rem' }}>
                  <span style={{ color: '#8b949e' }}>{k.replace(/_/g, ' ')}</span>
                  <span style={{
                    color: v === true ? '#f85149' : v === false ? '#3fb950' : '#e6edf3',
                    fontFamily: typeof v === 'boolean' ? 'inherit' : 'monospace'
                  }}>
                    {String(v)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
