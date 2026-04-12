import React from 'react';
import { LayoutDashboard, ShieldAlert, Settings, LogOut } from 'lucide-react';

const Sidebar = () => {
  return (
    <div style={{ width: '250px', background: '#1e293b', borderRight: '1px solid #334155', display: 'flex', flexDirection: 'column', padding: '20px' }}>
      
      {/* Brand / Logo Area */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
        <ShieldAlert color="#3b82f6" size={32} />
        <h2 style={{ fontSize: '1.2rem', color: '#f8fafc', margin: 0 }}>Threat Intel</h2>
      </div>
      
      {/* Navigation Links */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#f8fafc', background: '#3b82f640', padding: '10px', borderRadius: '6px', textDecoration: 'none', fontWeight: '500' }}>
          <LayoutDashboard size={20} color="#3b82f6" /> Dashboard
        </a>
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#94a3b8', padding: '10px', textDecoration: 'none' }}>
          <ShieldAlert size={20} /> Active Threats
        </a>
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#94a3b8', padding: '10px', textDecoration: 'none' }}>
          <Settings size={20} /> Settings
        </a>
      </nav>

      {/* Logout Button */}
      <button style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '10px', textAlign: 'left', fontSize: '1rem' }}>
        <LogOut size={20} /> Logout
      </button>
    </div>
  );
};

export default Sidebar;