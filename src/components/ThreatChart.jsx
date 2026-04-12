import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ThreatChart = ({ logs }) => {
  // Automatically calculate how many Critical, High, Medium, and Low threats exist
  const chartData = useMemo(() => {
    if (!logs) return [];
    const counts = { Critical: 0, High: 0, Medium: 0, Low: 0 };
    logs.forEach(log => {
      if (counts[log.severity] !== undefined) counts[log.severity]++;
    });
    
    return [
      { name: 'Critical', count: counts.Critical, fill: '#ef4444' },
      { name: 'High', count: counts.High, fill: '#f97316' },
      { name: 'Medium', count: counts.Medium, fill: '#eab308' },
      { name: 'Low', count: counts.Low, fill: '#10b981' },
    ];
  }, [logs]);

  return (
    <div style={{ background: '#1e293b', padding: '20px', borderRadius: '8px', border: '1px solid #334155', height: '300px' }}>
      <h3 style={{ marginBottom: '16px', color: '#f8fafc' }}>Threats by Severity</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis dataKey="name" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} />
          <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8' }} allowDecimals={false} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }} 
            cursor={{ fill: '#334155', opacity: 0.4 }}
          />
          <Bar dataKey="count" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ThreatChart;