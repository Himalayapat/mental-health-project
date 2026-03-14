import { useState, useEffect } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, AreaChart, Area } from 'recharts';
import api from '../api/axios';
import { Activity, Thermometer, CalendarDays, Loader2, Plus, Phone } from 'lucide-react';

const Dashboard = () => {
  const [moodLogs, setMoodLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mood, setMood] = useState('Neutral');
  const [stressLevel, setStressLevel] = useState(5);
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchMoodLogs();
  }, []);

  const fetchMoodLogs = async () => {
    try {
      const { data } = await api.get('/mood');
      // Format data for chart
      const formattedData = data.slice(0, 7).reverse().map(log => ({
        date: new Date(log.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' }),
        stress: log.stressLevel,
        mood: log.mood
      }));
      setMoodLogs(formattedData);
    } catch (error) {
      console.error('Failed to fetch mood logs', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMoodSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/mood', { mood, stressLevel, notes });
      setMood('Neutral');
      setStressLevel(5);
      setNotes('');
      fetchMoodLogs(); // Refresh chart
    } catch (error) {
      console.error('Failed to save mood', error);
    } finally {
      setSubmitting(false);
    }
  };

  const moodEmojis = {
    'Happy': '😄',
    'Neutral': '😐',
    'Sad': '😔',
    'Anxious': '😰',
    'Depressed': '☁️'
  };

  if (loading) return <div className="loader-container"><div className="loader"></div></div>;

  return (
    <div className="fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', fontWeight: '700', color: 'var(--text-main)' }}>Patel Screening Dashboard</h1>
          <p style={{ color: 'var(--text-muted)' }}>AI-powered standardized mental health screening and early identification.</p>
        </div>
        
        {/* Emergency Helpline Box */}
        <a href="tel:988" style={{ textDecoration: 'none' }}>
          <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '1rem', padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', color: '#B91C1C', transition: 'transform 0.2s' }} onMouseEnter={e => e.currentTarget.style.transform='scale(1.02)'} onMouseLeave={e => e.currentTarget.style.transform='none'}>
            <div style={{ background: '#FEE2E2', padding: '0.75rem', borderRadius: '50%' }}>
              <Phone size={24} />
            </div>
            <div>
              <div style={{ fontWeight: '700', fontSize: '1.125rem' }}>Emergency Helpline</div>
              <div style={{ fontSize: '0.875rem' }}>Call 988 for immediate support</div>
            </div>
          </div>
        </a>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
        
        {/* Check-in Form */}
        <div className="card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={20} color="var(--primary)" /> Daily Check-in
          </h2>
          <form onSubmit={handleMoodSubmit}>
            <div className="input-group">
              <label className="input-label">How are you feeling?</label>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {Object.keys(moodEmojis).map(m => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMood(m)}
                    style={{
                      flex: 1,
                      padding: '0.75rem',
                      borderRadius: '0.5rem',
                      border: `2px solid ${mood === m ? 'var(--primary)' : 'var(--border)'}`,
                      background: mood === m ? '#EEF2FF' : 'white',
                      cursor: 'pointer',
                      fontSize: '1.5rem',
                      transition: 'all 0.2s'
                    }}
                    title={m}
                  >
                    {moodEmojis[m]}
                  </button>
                ))}
              </div>
              <div style={{ textAlign: 'center', marginTop: '0.5rem', fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-muted)' }}>{mood}</div>
            </div>

            <div className="input-group">
              <label className="input-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Stress Level (1-10)</span>
                <span style={{ color: stressLevel > 7 ? 'var(--danger)' : 'inherit', fontWeight: '600' }}>{stressLevel}</span>
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={stressLevel}
                onChange={(e) => setStressLevel(Number(e.target.value))}
                style={{ width: '100%', accentColor: stressLevel > 7 ? 'var(--danger)' : 'var(--primary)' }}
              />
            </div>

            <div className="input-group">
              <label className="input-label">Quick Notes (Optional)</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="What's causing this?" 
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={submitting}>
              {submitting ? <Loader2 size={18} className="loader-icon" style={{ animation: 'spin 1s linear infinite' }} /> : <><Plus size={18} style={{ marginRight: '0.5rem' }}/> Log Today's Mood</>}
            </button>
          </form>
        </div>

        {/* Charts Section */}
        <div className="card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Thermometer size={20} color="var(--secondary)" /> Stress Level Trend (Last 7 Days)
          </h2>
          {moodLogs.length === 0 ? (
            <div style={{ height: '250px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
              No data yet. Log your mood to see trends.
            </div>
          ) : (
            <div style={{ height: '300px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={moodLogs} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} domain={[0, 10]} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                    itemStyle={{ color: '#111827', fontWeight: '600' }}
                  />
                  <Area type="monotone" dataKey="stress" stroke="#4F46E5" strokeWidth={3} fillOpacity={1} fill="url(#colorStress)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
