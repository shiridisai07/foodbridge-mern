import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import DashboardCard from '../components/DashboardCard';

const DonorDashboard = () => {
  const { user } = useAuth();
  const [donations, setDonations] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [updatingId, setUpdatingId] = useState('');

  const fetchDonorData = async () => {
    try {
      setLoading(true);
      const [donationsRes, requestsRes] = await Promise.all([
        api.get('/donations/my-donations'),
        api.get('/requests/received'),
      ]);
      setDonations(donationsRes.data.donations || []);
      setRequests(requestsRes.data.requests || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load donor dashboard.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonorData();
  }, []);

  const handleStatusUpdate = async (requestId, status) => {
    try {
      setUpdatingId(requestId);
      setError('');
      setSuccess('');
      await api.put(`/requests/${requestId}/status`, { status });
      setSuccess(`Request marked as ${status}.`);
      await fetchDonorData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update request status.');
    } finally {
      setUpdatingId('');
    }
  };

  const totalDonations = donations.length;
  const availableCount = donations.filter((d) => d.status === 'Available').length;
  const completedCount = donations.filter((d) => d.status === 'Completed').length;
  const pendingRequests = requests.filter((r) => r.status === 'Pending').length;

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
            <h2>Donor Dashboard</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              Welcome back, <strong>{user?.name}</strong>. Manage your surplus food and pickup requests.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Link to="/my-donations" className="btn btn-outline">
              My Donations
            </Link>
            <Link to="/add-donation" className="btn btn-primary">
              + Add Donation
            </Link>
          </div>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <div className="grid-4" style={{ marginBottom: '2.5rem' }}>
          <DashboardCard title="Total Donations" value={totalDonations} icon="📦" />
          <DashboardCard title="Available Food" value={availableCount} icon="🥗" />
          <DashboardCard title="Pending Requests" value={pendingRequests} icon="⏳" />
          <DashboardCard title="Completed" value={completedCount} icon="✅" />
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '1rem' }}>Incoming Food Requests</h3>

          {loading ? (
            <p>Loading requests...</p>
          ) : requests.length === 0 ? (
            <p style={{ color: 'var(--muted)' }}>
              No requests received yet. Once receivers request your food listings, they will appear here.
            </p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Food Item</th>
                    <th>Receiver</th>
                    <th>Contact</th>
                    <th>Message</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((req) => (
                    <tr key={req._id}>
                      <td>
                        <strong>{req.donation?.foodName || 'Removed Listing'}</strong>
                        <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                          {req.donation?.quantity}
                        </div>
                      </td>
                      <td>{req.receiver?.name}</td>
                      <td>
                        <div>{req.receiver?.phone}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                          {req.receiver?.email}
                        </div>
                      </td>
                      <td>{req.message || '—'}</td>
                      <td>
                        <span className={`badge badge-${req.status.toLowerCase()}`}>
                          {req.status}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                          {req.status === 'Pending' && (
                            <>
                              <button
                                type="button"
                                className="btn btn-primary btn-sm"
                                disabled={updatingId === req._id}
                                onClick={() => handleStatusUpdate(req._id, 'Approved')}
                              >
                                Approve
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-sm"
                                disabled={updatingId === req._id}
                                onClick={() => handleStatusUpdate(req._id, 'Rejected')}
                              >
                                Reject
                              </button>
                            </>
                          )}
                          {req.status === 'Approved' && (
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              disabled={updatingId === req._id}
                              onClick={() => handleStatusUpdate(req._id, 'Completed')}
                            >
                              Mark Completed
                            </button>
                          )}
                          {['Rejected', 'Completed', 'Cancelled'].includes(req.status) && (
                            <span style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                              No actions
                            </span>
                          )}
                        </div>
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

export default DonorDashboard;
