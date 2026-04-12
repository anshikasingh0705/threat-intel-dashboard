import React from 'react';
import { Search, Bell, User } from 'lucide-react';

const TopNav = () => {
  return (
    <header style={{ height: '64px', background: '#1e293b', borderBottom: '1px solid #334155', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      
      {/* Search Bar */}
      <div style={{ display: 'flex', alignItems: 'center', background: '#0f172a', padding: '8px 16px', borderRadius: '6px', border: '1px solid #334155', width: '350px' }}>
        <Search size={18} color="#94a3b8" />
        <input 
          type="text" 
          placeholder="Search logs, IPs, or events..." 
          style={{ background: 'transparent', border: 'none', color: '#f8fafc', outline: 'none', marginLeft: '10px', width: '100%', fontSize: '0.9rem' }} 
        />
      </div>

      {/* Profile & Notifications */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <Bell size={20} color="#94a3b8" style={{ cursor: 'pointer' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', borderLeft: '1px solid #334155', paddingLeft: '24px' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <User size={18} color="#fff" />
          </div>
          <span style={{ color: '#f8fafc', fontSize: '0.9rem', fontWeight: '500' }}>A. Singh</span>
        </div>
      </div>
      
    </header>
  );
};

export default TopNav;