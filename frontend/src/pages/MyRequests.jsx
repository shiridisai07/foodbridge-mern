import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const MyRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchMyRequests = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/requests/my-requests');
      setRequests(data.requests || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load your requests.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyRequests();
  }, []);

  const handleCancel = async (requestId) => {
    if (!window.confirm('Cancel this pending food request?')) return;
    try {
      setError('');
      setSuccess('');
      await api.delete(`/requests/${requestId}`);
      setSuccess('Request cancelled successfully.');
      setRequests((prev) => prev.filter((r) => r._id !== requestId));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to cancel request.');
    }
  };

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
            marginBottom: '1.75rem',
          }}
        >
          <div>
            <h2>My Food Requests</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              Track pending, approved, and completed food pickups.
            </p>
          </div>
          <Link to="/available-food" className="btn btn-primary">
            Browse Available Food
          </Link>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        {loading ? (
          <p>Loading your requests...</p>
        ) : requests.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>No Requests Yet</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Explore available food listings and submit a request when you find a match.
            </p>
            <Link to="/available-food" className="btn btn-primary">
              Find Available Food
            </Link>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Food Item</th>
                  <th>Donor &amp; Contact</th>
                  <th>Pickup Window</th>
                  <th>Your Message</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((req) => (
                  <tr key={req._id}>
                    <td>
                      <strong>{req.donation?.foodName || 'Removed Listing'}</strong>
                      <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                        {req.donation?.quantity} • {req.donation?.location}
                      </div>
                    </td>
                    <td>
                      <div>{req.donor?.name}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                        {req.donor?.phone}
                      </div>
                    </td>
                    <td>{req.donation?.pickupTime || '—'}</td>
                    <td>{req.message || '—'}</td>
                    <td>
                      <span className={`badge badge-${req.status.toLowerCase()}`}>
                        {req.status}
                      </span>
                    </td>
                    <td>
                      {req.status === 'Pending' ? (
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => handleCancel(req._id)}
                        >
                          Cancel
                        </button>
                      ) : (
                        <span style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                          —
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

export default MyRequests;
