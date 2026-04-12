import React from 'react';
import { useGetLogsQuery } from './features/logs/logsApi';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import LogsTable from './features/logs/LogsTable';
import ThreatChart from './components/ThreatChart';

function App() {
  const { data: logs, isLoading } = useGetLogsQuery();

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="main-content">
        <TopNav />
        <main className="page-content">
          <h1 style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Active Threat Logs</h1>
          <p style={{ color: '#94a3b8', marginBottom: '24px' }}>Monitoring network anomalies in real-time.</p>
          
          {isLoading ? (
            <div style={{ color: '#94a3b8', padding: '20px' }}>Loading security logs from server...</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              {/* Top Section: Chart and Status Card */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px' }}>
                <ThreatChart logs={logs} />
                <div style={{ background: '#1e293b', padding: '20px', borderRadius: '8px', border: '1px solid #334155', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                   <h3 style={{ color: '#f8fafc', marginBottom: '16px' }}>System Status</h3>
                   <p style={{ color: '#10b981', fontSize: '1.1rem', marginBottom: '8px', fontWeight: '600' }}>✓ Network Secure</p>
                   <p style={{ color: '#94a3b8', lineHeight: '1.5' }}>Processed {logs?.length} events across the unified defense platform. Advanced UEBA is actively monitoring for behavioral anomalies. All systems operating within normal parameters.</p>
                </div>
              </div>
              
              {/* Bottom Section: Data Table */}
              <LogsTable logs={logs} />
              
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;