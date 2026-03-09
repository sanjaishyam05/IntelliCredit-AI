import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, TrendingUp, AlertTriangle } from 'lucide-react';

const Dashboard = () => {
  const [companies, setCompanies] = useState([]);
  const { token, user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const res = await axios.get('http://localhost:5000/api/v1/companies', config);
        setCompanies(res.data.data);
      } catch (error) {
        console.error('Error fetching companies', error);
      }
    };
    fetchCompanies();
  }, [token]);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', margin: 0, color: 'var(--text-primary)' }}>Credit Decisioning Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Welcome back, {user?.name}. Here's an overview of active loan evaluations.</p>
        </div>
        {['Loan Officer', 'Credit Manager'].includes(user?.role) && (
          <button onClick={() => navigate('/upload')} className="btn btn-primary">
            + New Corporate Upload
          </button>
        )}
      </div>

      {/* Top Value Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
         <div className="card" style={{ borderLeft: '4px solid var(--primary-color)' }}>
            <h3 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Active Evaluations</h3>
            <div style={{ fontSize: '2rem', fontWeight: 700, margin: '0.5rem 0' }}>{companies.length}</div>
            <span style={{ fontSize: '0.875rem', color: 'var(--success-color)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <TrendingUp size={14} /> +2 this week
            </span>
         </div>
         <div className="card" style={{ borderLeft: '4px solid var(--warning-color)' }}>
            <h3 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Pending Review</h3>
            <div style={{ fontSize: '2rem', fontWeight: 700, margin: '0.5rem 0' }}>3</div>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Awaiting Credit Manager</span>
         </div>
         <div className="card" style={{ borderLeft: '4px solid var(--danger-color)' }}>
            <h3 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>High Risk Alerts</h3>
            <div style={{ fontSize: '2rem', fontWeight: 700, margin: '0.5rem 0' }}>1</div>
            <span style={{ fontSize: '0.875rem', color: 'var(--danger-color)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
               <AlertTriangle size={14} /> Action Required
            </span>
         </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Corporate Loan Proposals</h2>
        </div>
        
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--bg-main)', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
              <th style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>Company Name</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>Industry</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>Status</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {companies.map((company) => (
              <tr key={company._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--primary-light)', color: 'var(--primary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                      {company.name.charAt(0)}
                    </div>
                    {company.name}
                  </div>
                </td>
                <td style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)' }}>{company.industry || 'N/A'}</td>
                <td style={{ padding: '1rem 1.5rem' }}>
                  <span className="badge badge-primary">Processing</span>
                </td>
                <td style={{ padding: '1rem 1.5rem' }}>
                   <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button onClick={() => navigate(`/analysis/${company._id}`)} className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem' }}>
                        View Analysis <ArrowUpRight size={14} />
                      </button>
                      <button onClick={() => navigate(`/cam/${company._id}`)} className="btn btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem' }}>
                        CAM <ArrowUpRight size={14} />
                      </button>
                   </div>
                </td>
              </tr>
            ))}
            {companies.length === 0 && (
              <tr>
                <td colSpan="4" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No active loan proposals found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
