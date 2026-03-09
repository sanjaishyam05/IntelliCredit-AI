import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useParams, useNavigate } from 'react-router-dom';
import { Globe, Newspaper, Shield, Search } from 'lucide-react';

const ExternalIntelligence = () => {
  const { companyId } = useParams();
  const { token } = useContext(AuthContext);
  const [intel, setIntel] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Mocking intelligence gathering
  const runCrawler = () => {
     setLoading(true);
     setTimeout(() => {
        setIntel([
          { source: 'Business Standard', sentiment: 'Negative', title: 'Top promoters file for partial stake sale amid market volatility.', date: '2 days ago' },
          { source: 'MCA Connect', sentiment: 'Neutral', title: 'Annual general meeting held with no change in board of directors.', date: '1 week ago' },
          { source: 'Legal Watch India', sentiment: 'Negative', title: 'Pending GST litigation found in Kolkata jurisdiction for ₹2.5 Cr.', date: '3 weeks ago' }
        ]);
        setLoading(false);
     }, 1500);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', margin: 0, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            External Intelligence Engine
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Automated public record gathering and negative news screening.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
           <button onClick={() => navigate(`/analysis/${companyId}`)} className="btn btn-secondary">
             Back to Analysis
           </button>
           <button onClick={runCrawler} disabled={loading} className="btn btn-primary">
             <Search size={18} /> {loading ? 'Crawling Web...' : 'Initiate Deep Web Scan'}
           </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
             <div style={{ padding: '1rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary-dark)', borderRadius: '12px' }}>
                <Newspaper size={24} />
             </div>
             <div>
                <h3 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0 }}>News Mentions</h3>
                <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>45</div>
             </div>
          </div>
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
             <div style={{ padding: '1rem', backgroundColor: 'var(--warning-light)', color: 'var(--warning-color)', borderRadius: '12px' }}>
                <Shield size={24} />
             </div>
             <div>
                <h3 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0 }}>Litigation Checks</h3>
                <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>2</div>
             </div>
          </div>
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
             <div style={{ padding: '1rem', backgroundColor: 'var(--danger-light)', color: 'var(--danger-color)', borderRadius: '12px' }}>
                <AlertTriangle size={24} />
             </div>
             <div>
                <h3 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0 }}>Negative Sentiment</h3>
                <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>High</div>
             </div>
          </div>
      </div>

      <div className="card">
         <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
           <Globe size={20} /> Extracted Signals
         </h2>
         
         {intel.length === 0 ? (
           <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
              No intelligence data gathered. Click "Initiate Deep Web Scan" to begin.
           </div>
         ) : (
           <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {intel.map((item, index) => (
                <div key={index} style={{ padding: '1.25rem', border: '1px solid var(--border-color)', borderRadius: '12px', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                   <span className={`badge ${item.sentiment === 'Negative' ? 'badge-danger' : 'badge-primary'}`}>
                      {item.sentiment}
                   </span>
                   <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: '1rem', margin: '0 0 0.5rem 0', fontWeight: 600 }}>{item.title}</h4>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0 }}>Source: {item.source} • {item.date}</p>
                   </div>
                </div>
              ))}
           </div>
         )}
      </div>
    </div>
  );
};

// Temporarily declaring AlertTriangle icon missing from imports above
import { AlertTriangle } from 'lucide-react';

export default ExternalIntelligence;
