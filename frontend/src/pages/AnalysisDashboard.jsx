import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  BarChart as BarChartIcon, TrendingDown,
  AlertTriangle, CheckCircle2, IndianRupee, PieChart 
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
  LineElement
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, PointElement, LineElement
);

const formatINR = (value) => {
  if (value === undefined || value === null) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(value);
};

const AnalysisDashboard = () => {
  const { companyId } = useParams();
  const { token } = useContext(AuthContext);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAnalysisData = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const response = await axios.get(`http://localhost:5000/api/v1/analysis/${companyId}`, config);
        setData(response.data.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching analysis", err);
        setLoading(false);
      }
    };
    fetchAnalysisData();
  }, [companyId, token]);

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading AI Diagnostics...</div>;
  if (!data?.financialData) return <div style={{ padding: '2rem', textAlign: 'center' }}>No financial data parsed yet.</div>;

  const fin = data.financialData;
  const analysis = data.analysis;

  // Chart Data
  const revenueChartData = {
    labels: ['Previous Year', 'Current Year'],
    datasets: [{
      label: 'Revenue (INR)',
      data: [fin.revenue * 0.8, fin.revenue], // Mocking previous year
      backgroundColor: 'rgba(59, 130, 246, 0.8)',
      borderRadius: 6
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      y: { ticks: { callback: (value) => `₹${value / 10000000} Cr` } }
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', margin: 0, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            Financial Analysis Engine
            <span className={`badge ${analysis?.compositeRiskScore?.category === 'High Risk' ? 'badge-danger' : analysis?.compositeRiskScore?.category === 'Low Risk' ? 'badge-success' : 'badge-warning'}`}>
              {analysis?.compositeRiskScore?.category || 'Pending'}
            </span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Ind AS compliant corporate financial diagnostic view.</p>
        </div>
        <button onClick={() => navigate(`/cam/${companyId}`)} className="btn btn-primary">
          Generate CAM Report
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
          <div className="card">
            <h3 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <IndianRupee size={16}/> Total Revenue
            </h3>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0.5rem 0' }}>{formatINR(fin.revenue)}</div>
          </div>
          <div className="card">
            <h3 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>EBITDA Margin</h3>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0.5rem 0' }}>
               {analysis?.ratios?.ebitdaMargin ? analysis.ratios.ebitdaMargin.toFixed(2) + '%' : 'N/A'}
            </div>
          </div>
          <div className="card" style={{ borderBottom: parseFloat(analysis?.ratios?.debtEquityRatio) > 2 ? '4px solid var(--danger-color)' : '4px solid var(--success-color)' }}>
            <h3 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Debt/Equity Ratio</h3>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0.5rem 0' }}>
               {analysis?.ratios?.debtEquityRatio?.toFixed(2) || 'N/A'}
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Norm: {'< 2.0'}</span>
          </div>
          <div className="card" style={{ borderBottom: parseFloat(analysis?.ratios?.interestCoverageRatio) < 1.5 ? '4px solid var(--danger-color)' : '4px solid var(--success-color)' }}>
            <h3 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Interest Coverage Ratio</h3>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0.5rem 0' }}>
               {analysis?.ratios?.interestCoverageRatio?.toFixed(2) || 'N/A'}
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Norm: {'> 1.5'}</span>
          </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div className="card">
           <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
             <BarChartIcon size={20} color="var(--primary-color)"/> Revenue Trend (YoY)
           </h2>
           <div style={{ height: '300px' }}>
              <Bar data={revenueChartData} options={chartOptions} />
           </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
           <div className="card" style={{ flex: 1, backgroundColor: 'var(--danger-light)', borderColor: 'var(--danger-color)', padding: '1.25rem' }}>
               <h2 style={{ fontSize: '1.125rem', color: 'var(--danger-color)', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 1rem 0' }}>
                 <AlertTriangle size={20} /> Fraud & Default Signals
               </h2>
               
               {analysis?.fraudIndicators?.length > 0 ? (
                  <ul style={{ listStylePositon: 'inside', paddingLeft: '1rem', color: 'var(--danger-color)' }}>
                    {analysis.fraudIndicators.map((f, i) => (
                      <li key={i} style={{ marginBottom: '0.75rem', fontSize: '0.875rem', fontWeight: 500 }}>
                        {f.indicator}: <span style={{ fontWeight: 400, color: 'var(--text-primary)' }}>{f.description}</span>
                      </li>
                    ))}
                  </ul>
               ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success-color)' }}>
                     <CheckCircle2 size={16} /> <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>No significant fraud signatures detected in structural data.</span>
                  </div>
               )}
               
               <h3 style={{ fontSize: '0.875rem', color: 'var(--danger-color)', marginTop: '1.5rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Early Warning Indicator</h3>
               {analysis?.earlyWarningSignals?.length > 0 ? (
                 <ul style={{ listStylePositon: 'inside', paddingLeft: '1rem' }}>
                   {analysis.earlyWarningSignals.map((ws, i) => (
                     <li key={i} style={{ marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                       <strong>{ws.signal}</strong>: {ws.description}
                     </li>
                   ))}
                 </ul>
               ) : (
                 <span style={{ fontSize: '0.875rem' }}>Within operational baseline parameters.</span>
               )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisDashboard;
