import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const DonationDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [donation, setDonation] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchDonation = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/donations/${id}`);
        setDonation(data.donation);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load donation details.');
      } finally {
        setLoading(false);
      }
    };
    fetchDonation();
  }, [id]);

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setError('');
      setSuccess('');
      await api.post('/requests', { donationId: id, message });
      setSuccess('Your food request has been submitted! Redirecting to My Requests...');
      setTimeout(() => navigate('/my-requests'), 1200);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit request.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <section className="page-section">
        <div className="container">Loading donation details...</div>
      </section>
    );
  }

  if (!donation) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="alert alert-error">{error || 'Donation not found.'}</div>
          <Link to="/available-food" className="btn btn-outline">
            Back to Available Food
          </Link>
        </div>
      </section>
    );
  }

  const isExpired =
    donation.status === 'Expired' || new Date(donation.expiryDate) <= new Date();
  const canRequest =
    !isExpired && ['Available', 'Requested'].includes(donation.status);

  return (
    <section className="page-section">
      <div className="container" style={{ maxWidth: '900px' }}>
        <Link
          to="/available-food"
          className="btn btn-secondary btn-sm"
          style={{ marginBottom: '1.25rem' }}
        >
          ← Back to Listings
        </Link>

        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <img
            src={
              donation.image ||
              'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80'
            }
            alt={donation.foodName}
            style={{ width: '100%', maxHeight: '360px', objectFit: 'cover' }}
          />

          <div style={{ padding: '2rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.75rem',
                marginBottom: '1rem',
              }}
            >
              <h2>{donation.foodName}</h2>
              <span className={`badge badge-${donation.status.toLowerCase()}`}>
                {donation.status}
              </span>
            </div>

            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              {donation.description}
            </p>

            <div className="grid-2" style={{ marginBottom: '1.75rem' }}>
              <div className="card" style={{ background: 'var(--bg)' }}>
                <h4 style={{ marginBottom: '0.75rem', color: 'var(--primary-dark)' }}>
                  Food &amp; Pickup Details
                </h4>
                <div style={{ display: 'grid', gap: '0.4rem', fontSize: '0.92rem' }}>
                  <div><strong>Category:</strong> {donation.category}</div>
                  <div><strong>Quantity:</strong> {donation.quantity}</div>
                  <div><strong>Location:</strong> {donation.location}</div>
                  <div><strong>Pickup Window:</strong> {donation.pickupTime}</div>
                  <div>
                    <strong>Expires:</strong>{' '}
                    <span style={{ color: isExpired ? 'var(--danger)' : 'inherit' }}>
                      {new Date(donation.expiryDate).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="card" style={{ background: 'var(--bg)' }}>
                <h4 style={{ marginBottom: '0.75rem', color: 'var(--primary-dark)' }}>
                  Donor Information
                </h4>
                <div style={{ display: 'grid', gap: '0.4rem', fontSize: '0.92rem' }}>
                  <div><strong>Name:</strong> {donation.donor?.name}</div>
                  <div><strong>Phone:</strong> {donation.donor?.phone}</div>
                  <div><strong>Email:</strong> {donation.donor?.email}</div>
                  <div><strong>Address:</strong> {donation.donor?.address}</div>
                </div>
              </div>
            </div>

            {error && <div className="alert alert-error">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            {user?.role === 'receiver' ? (
              canRequest ? (
                <form onSubmit={handleRequestSubmit} className="card" style={{ background: 'var(--primary-soft)' }}>
                  <h4 style={{ marginBottom: '0.75rem' }}>Request This Food</h4>
                  <div className="form-group">
                    <label className="form-label" htmlFor="message">
                      Pickup Note (Optional)
                    </label>
                    <textarea
                      id="message"
                      rows="2"
                      className="form-control"
                      placeholder="e.g., We can arrive at 6:30 PM with insulated containers."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" disabled={submitting}>
                    {submitting ? 'Submitting Request...' : 'Submit Food Request'}
                  </button>
                </form>
              ) : (
                <div className="alert alert-error">
                  This food donation is {isExpired ? 'expired' : donation.status.toLowerCase()} and cannot be requested.
                </div>
              )
            ) : !user ? (
              <div className="card" style={{ background: 'var(--primary-soft)', textAlign: 'center' }}>
                <p style={{ marginBottom: '0.85rem' }}>
                  Sign in as a registered <strong>Receiver</strong> to request this food donation.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
                  <Link to="/login" className="btn btn-primary btn-sm">
                    Login
                  </Link>
                  <Link to="/register" className="btn btn-outline btn-sm">
                    Register as Receiver
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DonationDetails;
