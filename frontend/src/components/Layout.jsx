import React, { useContext } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import Sidebar from './Sidebar';
import { AuthContext } from '../context/AuthContext';
import { LogOut, User as UserIcon } from 'lucide-react';

const Layout = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <header style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginBottom: '2rem', padding: '1rem', background: 'var(--glass-bg)', backdropFilter: 'blur(12px)', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{user?.name}</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{user?.role}</span>
            </div>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-color)' }}>
              <UserIcon size={20} />
            </div>
            <button onClick={logout} className="btn btn-secondary" style={{ padding: '0.4rem', borderRadius: '8px' }}>
              <LogOut size={18} />
            </button>
          </div>
        </header>

        <main className="animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
