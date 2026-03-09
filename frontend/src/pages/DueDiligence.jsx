import React, { useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Edit3, Users } from 'lucide-react';

const DueDiligence = () => {
  const { companyId } = useParams();
  const { token, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [notes, setNotes] = useState([
    { author: 'Sanjai (Credit Manager)', role: 'Credit Manager', date: '2023-10-24', content: 'Factory operation appears robust. Visited the Pune plant observing ~85% capacity utilization.' }
  ]);
  const [newNote, setNewNote] = useState('');

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    const date = new Date().toISOString().split('T')[0];
    setNotes([...notes, { author: user?.name, role: user?.role, date, content: newNote }]);
    setNewNote('');
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', margin: 0, color: 'var(--text-primary)' }}>Human Due Diligence Portal</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Qualitative observer inputs required to supplement AI models.</p>
        </div>
        <button onClick={() => navigate(`/cam/${companyId}`)} className="btn btn-secondary">
          Proceed to CAM
        </button>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
         <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Edit3 size={20} /> Log Observations
         </h2>
         <form onSubmit={handleAddNote}>
            <textarea 
               className="input-field" 
               rows="5" 
               placeholder="Enter management evaluation, site visit notes, or market competency factors..."
               value={newNote}
               onChange={(e) => setNewNote(e.target.value)}
               style={{ resize: 'vertical', marginBottom: '1rem' }}
               required
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
               <button type="submit" className="btn btn-primary">Submit Insight</button>
            </div>
         </form>
      </div>

      <div className="card">
         <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Users size={20} /> Diligence Trail
         </h2>
         <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {notes.map((n, i) => (
               <div key={i} style={{ padding: '1.25rem', backgroundColor: 'var(--bg-main)', borderRadius: '8px', borderLeft: '4px solid var(--primary-color)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                     <span style={{ fontWeight: 600 }}>{n.author} <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>({n.role})</span></span>
                     <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{n.date}</span>
                  </div>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>{n.content}</p>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default DueDiligence;
