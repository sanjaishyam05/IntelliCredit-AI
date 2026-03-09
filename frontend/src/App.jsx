import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';

// Layout & Components
import Layout from './components/Layout';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CompanyUpload from './pages/CompanyUpload';
import AnalysisDashboard from './pages/AnalysisDashboard';
import ExternalIntelligence from './pages/ExternalIntelligence';
import DueDiligence from './pages/DueDiligence';
import RiskIntelligence from './pages/RiskIntelligence';
import CAMGenerator from './pages/CAMGenerator';

// Protected Route Wrapper
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />; // Or an unauthorized page
  }

  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Protected Routes inside Layout */}
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={<Dashboard />} />
          <Route path="upload" element={
            <ProtectedRoute allowedRoles={['Loan Officer', 'Credit Manager']}>
              <CompanyUpload />
            </ProtectedRoute>
          } />
          <Route path="analysis/:companyId" element={<AnalysisDashboard />} />
          <Route path="intelligence/:companyId" element={<ExternalIntelligence />} />
          <Route path="diligence/:companyId" element={<DueDiligence />} />
          <Route path="risk/:companyId" element={<RiskIntelligence />} />
          <Route path="cam/:companyId" element={
            <ProtectedRoute allowedRoles={['Risk Analyst', 'Credit Manager', 'Credit Committee']}>
              <CAMGenerator />
            </ProtectedRoute>
          } />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
