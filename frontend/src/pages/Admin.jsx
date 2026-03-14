import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import api from '../api/axios';
import { Users, Activity, AlertTriangle, ShieldAlert } from 'lucide-react';

const Admin = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [alerts, setAlerts] = useState([]);
  
  useEffect(() => {
    if (user && user.role === 'admin') {
      fetchAdminData();
    }
  }, [user]);

  const fetchAdminData = async () => {
    try {
      const usersRes = await api.get('/admin/users');
      const alertsRes = await api.get('/admin/alerts');
      
      setUsers(usersRes.data);
      setAlerts(alertsRes.data);
    } catch (error) {
      console.error('Failed to fetch admin data', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user || user.role !== 'admin') {
    return <Navigate to="/" />;
  }

  if (loading) return <div className="loader-container"><div className="loader"></div></div>;

  return (
    <div className="fade-in">
      <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <ShieldAlert size={32} color="var(--primary)" />
        <div>
          <h1 style={{ fontSize: '1.875rem', fontWeight: '700', color: 'var(--text-main)' }}>Admin Dashboard</h1>
          <p style={{ color: 'var(--text-muted)' }}>Monitor users and critical alerts.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        
        {/* Users List */}
        <div className="card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Users size={20} color="var(--primary)" /> Total Users ({users.length})
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {users.length === 0 ? <p>No users found.</p> : users.map(u => (
              <div key={u._id} style={{ padding: '1rem', border: '1px solid var(--border)', borderRadius: '0.5rem' }}>
                <div style={{ fontWeight: '600' }}>{u.name}</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{u.email}</div>
                <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', background: u.role==='admin'? 'var(--primary)': 'var(--bg-color)', color: u.role==='admin'?'white':'var(--text-main)', padding: '0.2rem 0.5rem', borderRadius: '1rem', display: 'inline-block' }}>
                  {u.role.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Alerts */}
        <div className="card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertTriangle size={20} color="var(--danger)" /> High Risk Alerts ({alerts.length})
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {alerts.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>No critical alerts at this time. All users are safe.</p>
            ) : alerts.map(alert => (
              <div key={alert._id} style={{ padding: '1rem', border: '1px solid #FECACA', background: '#FEF2F2', borderRadius: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontWeight: '600', color: '#B91C1C' }}>{alert.user?.name}</span>
                  <span style={{ fontSize: '0.75rem', color: '#991B1B' }}>{new Date(alert.createdAt).toLocaleDateString()}</span>
                </div>
                <div style={{ fontSize: '0.875rem', color: '#7F1D1D', marginBottom: '1rem' }}>
                  {alert.content}
                </div>
                {alert.user?.emergencyContact?.email && (
                  <div style={{ background: '#FEE2E2', padding: '0.5rem', borderRadius: '0.25rem', fontSize: '0.875rem', color: '#991B1B' }}>
                    <strong>Emergency Contact:</strong> {alert.user.emergencyContact.name} ({alert.user.emergencyContact.phone || alert.user.emergencyContact.email})
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Admin;
