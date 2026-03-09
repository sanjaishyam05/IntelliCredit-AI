import React, { useState, useEffect, useContext, useRef } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useParams, useNavigate } from 'react-router-dom';
import { FileText, Download, CheckCircle, ShieldUser, Building } from 'lucide-react';

const formatINR = (value) => {
  if (value === undefined || value === null) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(value);
};

const CAMGenerator = () => {
  const { companyId } = useParams();
  const { token, user } = useContext(AuthContext);
  const [cam, setCam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const navigate = useNavigate();
  
  const camRef = useRef();

  useEffect(() => {
    fetchCAM();
  }, [companyId]);

  const fetchCAM = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const response = await axios.get(`http://localhost:5000/api/v1/cam/${companyId}`, config);
      if (response.data.data) {
        setCam(response.data.data);
      }
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const generateReport = async () => {
    setIsGenerating(true);
    setError('');
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.post(`http://localhost:5000/api/v1/cam/generate`, { companyId }, config);
      await fetchCAM(); // Refetch the newly generated CAM
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate CAM. Ensure analysis is completed first.');
    }
    setIsGenerating(false);
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) return <div>Loading CAM Report...</div>;

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div className="print-hide" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', margin: 0 }}>Credit Appraisal Memo</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Final aggregated underwriting report.</p>
        </div>
        
        {!cam ? (
          <button onClick={generateReport} disabled={isGenerating} className="btn btn-primary">
            {isGenerating ? 'Compiling CAM...' : 'Compile & Generate Executive CAM'}
          </button>
        ) : (
          <div style={{ display: 'flex', gap: '1rem' }}>
             <button onClick={() => navigate(`/risk/${companyId}`)} className="btn btn-secondary">
               Review Risk Modules
             </button>
             <button onClick={handlePrint} className="btn btn-primary">
               <Download size={18} /> Export PDF
             </button>
          </div>
        )}
      </div>

      {error && (
        <div style={{ backgroundColor: 'var(--danger-light)', color: 'var(--danger-color)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', fontWeight: 500 }}>
          {error}
        </div>
      )}

      {cam && cam.content && (
        <div ref={camRef} className="card" style={{ padding: '3rem', backgroundColor: '#fff', color: '#111' }} id="cam-report">
          {/* CAM Header */}
          <div style={{ textAlign: 'center', marginBottom: '3rem', borderBottom: '2px solid #333', paddingBottom: '1.5rem' }}>
             <h1 style={{ fontSize: '2rem', margin: 0, textTransform: 'uppercase', letterSpacing: '2px' }}>IntelliCredit Banking Group</h1>
             <h2 style={{ fontSize: '1.25rem', color: '#555', marginTop: '0.5rem', fontWeight: 500 }}>CREDIT APPRAISAL MEMORANDUM (CAM)</h2>
             <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '1.5rem', fontSize: '0.875rem', color: '#666' }}>
                <span>Date: {new Date(cam.createdAt).toLocaleDateString()}</span>
                <span>Branch: Corporate Head Office</span>
                <span>Status: {cam.status}</span>
             </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
             {/* Section 1: Borrower Profile */}
             <div>
                <h3 style={{ fontSize: '1.125rem', color: '#111', borderBottom: '1px solid #ddd', paddingBottom: '0.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Building size={18}/> 1. Borrower Profile
                </h3>
                <table style={{ width: '100%', fontSize: '0.9rem' }}>
                   <tbody>
                     <tr><td style={{ padding: '0.4rem 0', fontWeight: 600, width: '40%' }}>Company Name:</td><td>{cam.content.borrowerProfile.name}</td></tr>
                     <tr><td style={{ padding: '0.4rem 0', fontWeight: 600 }}>Industry:</td><td>{cam.content.borrowerProfile.industry}</td></tr>
                     <tr><td style={{ padding: '0.4rem 0', fontWeight: 600 }}>Business Model:</td><td>{cam.content.borrowerProfile.businessModel}</td></tr>
                     <tr><td style={{ padding: '0.4rem 0', fontWeight: 600 }}>Years in Operation:</td><td>{cam.content.borrowerProfile.yearsOfOperation} Years</td></tr>
                   </tbody>
                </table>
             </div>

             {/* Section 2: Financial Snapshot */}
             <div>
                <h3 style={{ fontSize: '1.125rem', color: '#111', borderBottom: '1px solid #ddd', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
                  2. Financial Snapshot (Ind AS)
                </h3>
                <table style={{ width: '100%', fontSize: '0.9rem' }}>
                   <tbody>
                     <tr><td style={{ padding: '0.4rem 0', fontWeight: 600, width: '50%' }}>Reported Revenue:</td><td>{formatINR(cam.content.financialAnalysis.revenue)}</td></tr>
                     <tr><td style={{ padding: '0.4rem 0', fontWeight: 600 }}>EBITDA/Net Profit:</td><td>{formatINR(cam.content.financialAnalysis.ebitda)} / {formatINR(cam.content.financialAnalysis.netProfit)}</td></tr>
                     <tr><td style={{ padding: '0.4rem 0', fontWeight: 600 }}>Debt/Equity Ratio:</td><td style={{color: cam.content.financialAnalysis.debtEquityRatio > 2 ? '#ef4444' : '#111'}}>{cam.content.financialAnalysis.debtEquityRatio?.toFixed(2)}x</td></tr>
                     <tr><td style={{ padding: '0.4rem 0', fontWeight: 600 }}>Interest Coverage:</td><td>{cam.content.financialAnalysis.interestCoverageRatio?.toFixed(2)}x</td></tr>
                   </tbody>
                </table>
             </div>
          </div>

          {/* Section 3: Risk Assessment (5 Cs) */}
          <div style={{ marginBottom: '3rem' }}>
             <h3 style={{ fontSize: '1.125rem', color: '#111', borderBottom: '1px solid #ddd', paddingBottom: '0.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <ShieldUser size={18}/> 3. The 5 Cs of Credit Assessment
             </h3>
             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', fontSize: '0.9rem' }}>
                <div style={{ backgroundColor: '#f9fafb', padding: '1rem', borderRadius: '8px' }}>
                   <strong>Character:</strong> {cam.content.riskAssessment.Character}
                </div>
                <div style={{ backgroundColor: '#f9fafb', padding: '1rem', borderRadius: '8px' }}>
                   <strong>Capacity:</strong> {cam.content.riskAssessment.Capacity}
                </div>
                <div style={{ backgroundColor: '#f9fafb', padding: '1rem', borderRadius: '8px' }}>
                   <strong>Capital:</strong> {cam.content.riskAssessment.Capital}
                </div>
                <div style={{ backgroundColor: '#f9fafb', padding: '1rem', borderRadius: '8px' }}>
                   <strong>Conditions & Collateral:</strong> {cam.content.riskAssessment.Conditions} ({cam.content.riskAssessment.Collateral})
                </div>
             </div>
          </div>

          {/* Section 4: Loan Recommendation */}
          <div style={{ backgroundColor: cam.content.loanRecommendation.category === 'High Risk' ? '#fef2f2' : '#f0fdf4', padding: '2rem', borderRadius: '8px', border: `1px solid ${cam.content.loanRecommendation.category === 'High Risk' ? '#fca5a5' : '#86efac'}` }}>
             <h3 style={{ fontSize: '1.25rem', color: cam.content.loanRecommendation.category === 'High Risk' ? '#dc2626' : '#16a34a', margin: '0 0 1.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle size={22} /> Executive Loan Recommendation
             </h3>
             
             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: `1px solid ${cam.content.loanRecommendation.category === 'High Risk' ? '#fecaca' : '#bbf7d0'}`, paddingBottom: '1rem' }}>
                 <div>
                    <div style={{ fontSize: '0.875rem', color: '#666', textTransform: 'uppercase', fontWeight: 600 }}>Suggested Facility Limit</div>
                    <div style={{ fontSize: '2rem', fontWeight: 700, color: '#111' }}>{formatINR(cam.content.loanRecommendation.amount)}</div>
                 </div>
                 <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.875rem', color: '#666', textTransform: 'uppercase', fontWeight: 600 }}>Proposed Rate / Tenure</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 600, color: '#111' }}>{cam.content.loanRecommendation.interestRate}% <span style={{fontSize: '1rem'}}>/ {cam.content.loanRecommendation.tenureMonths} mo</span></div>
                 </div>
             </div>

             <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: 1.6, color: '#444' }}>
               <strong>AI Justification:</strong> {cam.content.loanRecommendation.justification} 
               <br/>
               {cam.content.fraudCompliance?.length > 0 && (
                  <span style={{ color: '#dc2626', fontWeight: 500, display: 'block', marginTop: '0.5rem' }}>
                     Caution: Critical fraud or compliance issues flagged necessitating deeper underwriter scrutiny prior to disbursement.
                  </span>
               )}
             </p>
          </div>

          <style>
            {`
              @media print {
                .print-hide { display: none !important; }
                body { background-color: white !important; }
                .main-content { margin: 0 !important; padding: 0 !important; }
                aside { display: none !important; }
              }
            `}
          </style>
        </div>
      )}
    </div>
  );
};

export default CAMGenerator;
