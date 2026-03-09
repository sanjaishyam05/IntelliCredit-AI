import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { UploadCloud, CheckCircle, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CompanyUpload = () => {
  const [companyData, setCompanyData] = useState({ name: '', industry: '', businessModel: '', yearsOfOperation: '' });
  const [file, setFile] = useState(null);
  const [docType, setDocType] = useState('Financial Statement');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleCompanySubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      
      // Step 1: Create Company
      const companyRes = await axios.post('http://localhost:5000/api/v1/companies', companyData, config);
      const newCompanyId = companyRes.data.data._id;
      
      // Step 2: Upload Document if provided
      if (file) {
        const formData = new FormData();
        formData.append('document', file);
        formData.append('companyId', newCompanyId);
        formData.append('docType', docType);
        
        await axios.post('http://localhost:5000/api/v1/documents', formData, {
           headers: {
             'Content-Type': 'multipart/form-data',
             Authorization: `Bearer ${token}`
           }
        });
      }

      // Step 3: Trigger Mock AI Analysis
      await axios.post('http://localhost:5000/api/v1/analysis/run', { companyId: newCompanyId, year: new Date().getFullYear() }, config);

      setSuccess(`Successfully ingested data and ran AI analysis for ${companyData.name}.`);
      setLoading(false);
      
      // Redirect to Dashboard after 2 seconds
      setTimeout(() => {
         navigate('/');
      }, 2000);

    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'An error occurred during ingestion.');
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <header style={{ marginBottom: '2rem' }}>
         <h1 style={{ fontSize: '1.875rem', margin: 0 }}>Initiate Corporate Loan Application</h1>
         <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Enter borrower details and upload core financial documents for initial ingestion and OCR processing.</p>
      </header>

      {success && (
        <div style={{ backgroundColor: 'var(--success-light)', color: 'var(--success-color)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500 }}>
          <CheckCircle size={20} /> {success}
        </div>
      )}

      {error && (
        <div style={{ backgroundColor: 'var(--danger-light)', color: 'var(--danger-color)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', fontWeight: 500 }}>
          {error}
        </div>
      )}

      <form onSubmit={handleCompanySubmit} className="card">
         <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>Borrower Profile</h2>
         
         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
            <div className="input-group">
               <label className="input-label">Company Name</label>
               <input type="text" className="input-field" required 
                 value={companyData.name} onChange={(e) => setCompanyData({...companyData, name: e.target.value})} 
                 placeholder="e.g., Reliance Industries Ltd" />
            </div>
            <div className="input-group">
               <label className="input-label">Industry Sector</label>
               <input type="text" className="input-field" required
                 value={companyData.industry} onChange={(e) => setCompanyData({...companyData, industry: e.target.value})}
                 placeholder="e.g., Manufacturing" />
            </div>
            <div className="input-group">
               <label className="input-label">Business Model</label>
               <input type="text" className="input-field" 
                 value={companyData.businessModel} onChange={(e) => setCompanyData({...companyData, businessModel: e.target.value})}
                 placeholder="e.g., B2B wholesale" />
            </div>
            <div className="input-group">
               <label className="input-label">Years of Operation</label>
               <input type="number" className="input-field" 
                 value={companyData.yearsOfOperation} onChange={(e) => setCompanyData({...companyData, yearsOfOperation: e.target.value})}
                 placeholder="e.g., 25" min="0" />
            </div>
         </div>

         <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>Document Ingestion Pipeline</h2>
         <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Upload structural financial documents. The AI engine will parse structured and unstructured patterns automatically.</p>

         <div className="input-group">
            <label className="input-label">Document Type</label>
            <select className="input-field" value={docType} onChange={e => setDocType(e.target.value)}>
               <option value="Financial Statement">Audited Financial Statement (.pdf/.xlsx)</option>
               <option value="Bank Statement">Bank Account Statement (.pdf/.csv)</option>
               <option value="GST Filing">GST Return Filing (.pdf/.xml)</option>
               <option value="Annual Report">Annual Report (.pdf)</option>
               <option value="Other">Other Supporting Document</option>
            </select>
         </div>

         <div 
           style={{ 
             border: '2px dashed var(--primary-color)', 
             borderRadius: '12px', 
             padding: '2rem', 
             textAlign: 'center', 
             backgroundColor: 'var(--primary-light)', 
             cursor: 'pointer',
             marginBottom: '2rem'
           }}
           onClick={() => document.getElementById('fileUpload').click()}
         >
            <input 
              type="file" 
              id="fileUpload" 
              style={{ display: 'none' }} 
              onChange={e => setFile(e.target.files[0])} 
              accept=".pdf,.xlsx,.csv,.xls,.doc,.docx"
            />
            {file ? (
               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: 'var(--primary-dark)' }}>
                 <FileText size={48} style={{ marginBottom: '1rem' }} />
                 <span style={{ fontWeight: 600 }}>{file.name}</span>
                 <span style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>{(file.size / 1024 / 1024).toFixed(2)} MB</span>
               </div>
            ) : (
               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: 'var(--primary-color)' }}>
                 <UploadCloud size={48} style={{ marginBottom: '1rem' }} />
                 <span style={{ fontWeight: 600 }}>Click to Upload Documents</span>
                 <span style={{ fontSize: '0.875rem', marginTop: '0.25rem', color: 'var(--text-secondary)' }}>Supports PDF, Excel, CSV formats</span>
               </div>
            )}
         </div>

         <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
           <button type="submit" disabled={loading} className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1rem' }}>
             {loading ? 'Processing & Analyzing...' : 'Initiate AI Processing Pipeline'}
           </button>
         </div>
      </form>
    </div>
  );
}

export default CompanyUpload;
