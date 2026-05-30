import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { RadialBarChart, RadialBar, ResponsiveContainer, Tooltip } from 'recharts';

export default function Dashboard() {
  const [report, setReport] = useState(null);

  useEffect(() => {
    axios.get('/api/reports/summary').then(r => setReport(r.data));
  }, []);

  if (!report) return <p style={{ color: '#8b949e' }}>Loading...</p>;

  const scoreColor = report.overall_score >= 70 ? '#3fb950' : report.overall_score >= 40 ? '#d29922' : '#f85149';

  return (
    <div>
      <h1 style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>🛡️ GRC Dashboard</h1>
      <p style={{ color: '#8b949e', marginBottom: '2rem' }}>Azure Cloud Security Risk & Compliance Overview</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <StatCard label="Security Score" value={`${report.overall_score}`} unit="/100" color={scoreColor} />
        <StatCard label="Total Risks" value={report.total_risks} color="#f85149" />
        <StatCard label="High Severity" value={report.high_risks} color="#ff7b72" />
        <StatCard label="Frameworks Tracked" value={report.compliance_frameworks} color="#58a6ff" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div style={{ background: '#161b22', border: '1px solid #30363d', borderRadius: '8px', padding: '1.5rem' }}>
          <h3 style={{ marginBottom: '1rem', color: '#8b949e', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Compliance Overview</h3>
          {report.compliance.map(f => (
            <div key={f.framework} style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontSize: '0.85rem' }}>{f.framework}</span>
                <span style={{ fontSize: '0.85rem', color: f.score >= 70 ? '#3fb950' : '#f85149' }}>{f.score}%</span>
              </div>
              <div style={{ background: '#0d1117', borderRadius: '4px', height: '6px' }}>
                <div style={{ background: f.score >= 70 ? '#3fb950' : '#f85149', width: `${f.score}%`, height: '100%', borderRadius: '4px', transition: 'width 0.5s' }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: '#161b22', border: '1px solid #30363d', borderRadius: '8px', padding: '1.5rem' }}>
          <h3 style={{ marginBottom: '1rem', color: '#8b949e', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Top Risks</h3>
          {report.risks.filter(r => r.severity === 'High').slice(0, 4).map(r => (
            <div key={r.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0', borderBottom: '1px solid #21262d' }}>
              <div>
                <p style={{ fontSize: '0.85rem' }}>{r.resource}</p>
                <p style={{ fontSize: '0.75rem', color: '#8b949e' }}>{r.issue}</p>
              </div>
              <span style={{ background: '#f8514922', color: '#f85149', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', whiteSpace: 'nowrap' }}>High</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, unit = '', color }) {
  return (
    <div style={{ background: '#161b22', border: '1px solid #30363d', borderRadius: '8px', padding: '1.25rem' }}>
      <p style={{ color: '#8b949e', fontSize: '0.8rem', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</p>
      <p style={{ fontSize: '2rem', fontWeight: 700, color }}>
        {value}<span style={{ fontSize: '1rem', color: '#8b949e' }}>{unit}</span>
      </p>
    </div>
  );
}
