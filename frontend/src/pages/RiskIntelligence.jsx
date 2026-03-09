import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useParams, useNavigate } from 'react-router-dom';
import { ShieldAlert, Cpu, Activity, Info } from 'lucide-react';

const RiskIntelligence = () => {
  const { companyId } = useParams();
  const { token } = useContext(AuthContext);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAnalysisData = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const response = await axios.get(`http://localhost:5000/api/v1/analysis/${companyId}`, config);
        setAnalysis(response.data.data.analysis);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching analysis", err);
        setLoading(false);
      }
    };
    fetchAnalysisData();
  }, [companyId, token]);

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Scoring Risk Models...</div>;
  if (!analysis) return <div style={{ padding: '2rem', textAlign: 'center' }}>No risk data processed.</div>;

  const score = analysis.compositeRiskScore?.score || 0;
  const category = analysis.compositeRiskScore?.category || 'Unknown';

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', margin: 0, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
             Composite AI Risk Engine Scorecard
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Aggregated scoring combining structural financials, behavioral indicators, and unstructured market intelligence.</p>
        </div>
        <button onClick={() => navigate(`/cam/${companyId}`)} className="btn btn-primary">
          Generate Final CAM
        </button>
      </div>

      <div className="card" style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '3rem' }}>
         <svg width="200" height="100" viewBox="0 0 200 100">
           <path d="M 10 90 A 80 80 0 0 1 190 90" fill="none" stroke="var(--bg-main)" strokeWidth="20" strokeLinecap="round" />
           {/* Dynamic path length based on score out of 100 */}
           <path d="M 10 90 A 80 80 0 0 1 190 90" fill="none" stroke={score >= 75 ? 'var(--success-color)' : score >= 50 ? 'var(--warning-color)' : 'var(--danger-color)'} strokeWidth="20" strokeLinecap="round" strokeDasharray={`${(score / 100) * 251} 251`} />
         </svg>
         
         <div style={{ marginTop: '-40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h2 style={{ fontSize: '3rem', margin: 0, fontWeight: 700, color: 'var(--text-primary)' }}>{score}</h2>
            <span className={`badge ${category === 'High Risk' ? 'badge-danger' : category === 'Low Risk' ? 'badge-success' : 'badge-warning'}`} style={{ fontSize: '1rem', padding: '0.5rem 1rem', marginTop: '0.5rem' }}>
               {category}
            </span>
         </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
         <div className="card">
            <h3 style={{ fontSize: '1.125rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
               <Activity size={20} color="var(--primary-color)" /> Score Breakdown
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Financial Health (Ind AS)</span>
                  <span style={{ fontWeight: 600 }}>{Array.isArray(analysis.earlyWarningSignals) && analysis.earlyWarningSignals.length > 0 ? 'Poor' : 'Strong'}</span>
               </div>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Behavioral/Fraud Vectors</span>
                  <span style={{ fontWeight: 600 }}>{analysis.fraudIndicators?.length} Flags</span>
               </div>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Market Intelligence</span>
                  <span style={{ fontWeight: 600 }}>Neutral</span>
               </div>
            </div>
         </div>

         <div className="card" style={{ backgroundColor: 'var(--bg-main)' }}>
            <h3 style={{ fontSize: '1.125rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
               <Cpu size={20} color="var(--accent-color)" /> Explainable AI Justification
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
               {analysis.compositeRiskScore?.justification} The model leverages RBI risk assessment norms, highlighting any significant deviation in the debt serviceability ratios.
            </p>
         </div>
      </div>
    </div>
  );
};

export default RiskIntelligence;
