import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import DashboardCard from '../components/DashboardCard';

const ReceiverDashboard = () => {
  const { user } = useAuth();
  const [availableCount, setAvailableCount] = useState(0);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReceiverData = async () => {
      try {
        setLoading(true);
        const [donationsRes, requestsRes] = await Promise.all([
          api.get('/donations', { params: { status: 'Available' } }),
          api.get('/requests/my-requests'),
        ]);
        setAvailableCount(donationsRes.data.count || 0);
        setRequests(requestsRes.data.requests || []);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load receiver dashboard.');
      } finally {
        setLoading(false);
      }
    };
    fetchReceiverData();
  }, []);

  const pendingCount = requests.filter((r) => r.status === 'Pending').length;
  const approvedCount = requests.filter((r) => r.status === 'Approved').length;
  const completedCount = requests.filter((r) => r.status === 'Completed').length;

  return (
    <section className="page-section">
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '2rem',
          }}
        >
          <div>
            <h2>Receiver Dashboard</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              Welcome, <strong>{user?.name}</strong>. Discover available meals and track your requests.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Link to="/my-requests" className="btn btn-outline">
              My Requests
            </Link>
            <Link to="/available-food" className="btn btn-primary">
              Browse Available Food
            </Link>
          </div>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="grid-4" style={{ marginBottom: '2.5rem' }}>
          <DashboardCard title="Available Listings" value={availableCount} icon="🥗" />
          <DashboardCard title="Pending Requests" value={pendingCount} icon="⏳" />
          <DashboardCard title="Approved Pickups" value={approvedCount} icon="🤝" />
          <DashboardCard title="Completed Pickups" value={completedCount} icon="✅" />
        </div>

        <div className="card">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1rem',
            }}
          >
            <h3>Recent Requests</h3>
            <Link to="/my-requests" style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}>
              View All →
            </Link>
          </div>

          {loading ? (
            <p>Loading your requests...</p>
          ) : requests.length === 0 ? (
            <p style={{ color: 'var(--muted)' }}>
              You haven&apos;t requested any food yet. Visit Available Food to get started.
            </p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Food Item</th>
                    <th>Donor</th>
                    <th>Pickup Location</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.slice(0, 5).map((req) => (
                    <tr key={req._id}>
                      <td>
                        <strong>{req.donation?.foodName || 'Removed Listing'}</strong>
                      </td>
                      <td>{req.donor?.name}</td>
                      <td>{req.donation?.location || '—'}</td>
                      <td>
                        <span className={`badge badge-${req.status.toLowerCase()}`}>
                          {req.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ReceiverDashboard;
