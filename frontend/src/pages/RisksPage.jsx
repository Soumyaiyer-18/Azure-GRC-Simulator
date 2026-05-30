import React, { useEffect, useState } from 'react';
import axios from 'axios';

const severityColor = { High: '#f85149', Medium: '#d29922', Low: '#3fb950' };

export default function RisksPage() {
  const [risks, setRisks] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    axios.get('/api/risks/').then(r => setRisks(r.data));
  }, []);

  const filtered = filter === 'All' ? risks : risks.filter(r => r.severity === filter);

  return (
    <div>
      <h1 style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>⚠️ Risk Assessment</h1>
      <p style={{ color: '#8b949e', marginBottom: '1.5rem' }}>Identified misconfigurations mapped to security controls</p>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        {['All', 'High', 'Medium', 'Low'].map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{
            padding: '0.4rem 1rem', borderRadius: '6px', border: '1px solid #30363d', cursor: 'pointer',
            background: filter === s ? '#21262d' : 'transparent',
            color: filter === s ? '#e6edf3' : '#8b949e', fontSize: '0.85rem'
          }}>{s}</button>
        ))}
        <span style={{ marginLeft: 'auto', color: '#8b949e', fontSize: '0.85rem', alignSelf: 'center' }}>{filtered.length} findings</span>
      </div>

      <div style={{ background: '#161b22', border: '1px solid #30363d', borderRadius: '8px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#0d1117' }}>
              {['Resource', 'Type', 'Issue', 'Severity', 'Control', 'Remediation'].map(h => (
                <th key={h} style={{ padding: '0.75rem 1rem', textAlign: 'left', color: '#8b949e', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #30363d' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.id} style={{ borderBottom: '1px solid #21262d' }}>
                <td style={{ padding: '0.75rem 1rem', fontWeight: 500 }}>{r.resource}</td>
                <td style={{ padding: '0.75rem 1rem', color: '#8b949e', fontSize: '0.85rem' }}>{r.type}</td>
                <td style={{ padding: '0.75rem 1rem', fontSize: '0.9rem' }}>{r.issue}</td>
                <td style={{ padding: '0.75rem 1rem' }}>
                  <span style={{ background: severityColor[r.severity] + '22', color: severityColor[r.severity], padding: '3px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 600 }}>
                    {r.severity}
                  </span>
                </td>
                <td style={{ padding: '0.75rem 1rem', color: '#58a6ff', fontSize: '0.85rem', fontFamily: 'monospace' }}>{r.control}</td>
                <td style={{ padding: '0.75rem 1rem', color: '#8b949e', fontSize: '0.8rem' }}>{r.remediation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
