import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function CompliancePage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get('/api/compliance/').then(r => setData(r.data));
  }, []);

  return (
    <div>
      <h1 style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>📋 Compliance Frameworks</h1>
      <p style={{ color: '#8b949e', marginBottom: '2rem' }}>Control pass/fail status across industry frameworks</p>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {data.map(f => (
          <div key={f.framework} style={{ background: '#161b22', border: '1px solid #30363d', borderRadius: '8px', padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div>
                <h2 style={{ fontSize: '1.1rem' }}>{f.framework}</h2>
                <p style={{ color: '#8b949e', fontSize: '0.8rem' }}>{f.passing.length}/{f.total_controls} controls passing</p>
              </div>
              <span style={{ fontSize: '1.75rem', fontWeight: 700, color: f.score >= 70 ? '#3fb950' : '#f85149' }}>
                {f.score}%
              </span>
            </div>

            <div style={{ background: '#0d1117', borderRadius: '4px', height: '8px', marginBottom: '1.25rem' }}>
              <div style={{
                background: `linear-gradient(90deg, ${f.score >= 70 ? '#3fb950' : '#f85149'}, ${f.score >= 70 ? '#2ea043' : '#da3633'})`,
                width: `${f.score}%`, height: '100%', borderRadius: '4px', transition: 'width 0.6s ease'
              }} />
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {f.passing.map(c => (
                <span key={c} style={{ background: '#3fb95022', color: '#3fb950', padding: '4px 10px', borderRadius: '6px', fontSize: '0.8rem', fontFamily: 'monospace' }}>✓ {c}</span>
              ))}
              {f.failing.map(c => (
                <span key={c} style={{ background: '#f8514922', color: '#f85149', padding: '4px 10px', borderRadius: '6px', fontSize: '0.8rem', fontFamily: 'monospace' }}>✗ {c}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
