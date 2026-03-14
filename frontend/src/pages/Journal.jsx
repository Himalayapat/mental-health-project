import { useState, useEffect } from 'react';
import api from '../api/axios';
import { PenTool, BrainCircuit, AlertTriangle, Send, Loader2 } from 'lucide-react';

const Journal = () => {
  const [entries, setEntries] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async () => {
    try {
      const { data } = await api.get('/journal');
      setEntries(data);
    } catch (error) {
      console.error('Error fetching journals:', error);
    } finally {
      setFetching(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !content) return;
    
    setIsLoading(true);
    try {
      const { data } = await api.post('/journal', { title, content });
      setEntries([data, ...entries]);
      setTitle('');
      setContent('');
    } catch (error) {
      console.error('Error creating journal:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getRiskBadge = (riskLevel) => {
    switch(riskLevel) {
      case 'High': return <span style={{ background: '#FEF2F2', color: '#EF4444', padding: '0.25rem 0.5rem', borderRadius: '1rem', fontSize: '0.75rem', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}><AlertTriangle size={12}/> High Risk</span>;
      case 'Medium': return <span style={{ background: '#FFFBEB', color: '#F59E0B', padding: '0.25rem 0.5rem', borderRadius: '1rem', fontSize: '0.75rem', fontWeight: '600' }}>Review Needed</span>;
      default: return <span style={{ background: '#F0FDF4', color: '#10B981', padding: '0.25rem 0.5rem', borderRadius: '1rem', fontSize: '0.75rem', fontWeight: '600' }}>Healthy</span>;
    }
  };

  return (
    <div className="fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.875rem', fontWeight: '700', color: 'var(--text-main)' }}>Your Safe Space</h1>
        <p style={{ color: 'var(--text-muted)' }}>Write down your thoughts. Our AI will analyze your sentiment to help track your mental wellbeing over time.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {/* Editor */}
        <div className="card" style={{ height: 'fit-content' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <PenTool size={20} color="var(--primary)" /> New Entry
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <input
                type="text"
                placeholder="Entry Title"
                className="input-field"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <textarea
                placeholder="How are you feeling right now? Unload your thoughts here..."
                className="input-field"
                rows="8"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                style={{ resize: 'vertical' }}
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={isLoading}>
              {isLoading ? (
                <><Loader2 size={18} className="loader-icon" style={{ animation: 'spin 1s linear infinite', marginRight: '0.5rem' }} /> Analyzing...</>
              ) : (
                <><Send size={18} style={{ marginRight: '0.5rem' }} /> Save Private Entry</>
              )}
            </button>
          </form>
        </div>

        {/* Previous Entries list */}
        <div>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BrainCircuit size={20} color="var(--secondary)" /> AI Insights History
          </h2>
          
          {fetching ? (
            <div className="loader-container" style={{ height: '200px' }}><div className="loader"></div></div>
          ) : entries.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
              No journal entries yet. Start writing to see AI insights.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {entries.map((entry) => (
                <div key={entry._id} className="card" style={{ padding: '1rem', transition: 'transform 0.2s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'none'}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>{entry.title}</h3>
                    {getRiskBadge(entry.sentimentAnalysis?.riskLevel)}
                  </div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {entry.content}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border)', paddingTop: '0.75rem' }}>
                    <span>{new Date(entry.createdAt).toLocaleDateString()} at {new Date(entry.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                    <span style={{ background: 'var(--bg-color)', padding: '0.25rem 0.5rem', borderRadius: '0.25rem' }}>
                      Sentiment: {entry.sentimentAnalysis?.label || 'Neutral'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Journal;
