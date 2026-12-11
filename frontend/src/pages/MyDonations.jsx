import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import DonationCard from '../components/DonationCard';

const MyDonations = () => {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editingDonation, setEditingDonation] = useState(null);
  const [editForm, setEditForm] = useState({
    foodName: '',
    quantity: '',
    location: '',
    pickupTime: '',
    description: '',
  });

  const fetchMyDonations = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/donations/my-donations');
      setDonations(data.donations || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load your donations.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyDonations();
  }, []);

  const startEdit = (donation) => {
    setEditingDonation(donation._id);
    setEditForm({
      foodName: donation.foodName,
      quantity: donation.quantity,
      location: donation.location,
      pickupTime: donation.pickupTime,
      description: donation.description,
    });
    setError('');
    setSuccess('');
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/donations/${editingDonation}`, editForm);
      setEditingDonation(null);
      setSuccess('Donation updated successfully.');
      fetchMyDonations();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update donation.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this donation?')) return;
    try {
      setError('');
      setSuccess('');
      await api.delete(`/donations/${id}`);
      setSuccess('Donation deleted successfully.');
      setDonations((prev) => prev.filter((d) => d._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete donation.');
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
            <h2>My Donations</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              View, edit, or remove your food listings.
            </p>
          </div>
          <Link to="/add-donation" className="btn btn-primary">
            + Add Donation
          </Link>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        {editingDonation && (
          <div className="card" style={{ marginBottom: '2rem', borderColor: 'var(--primary)' }}>
            <h3 style={{ marginBottom: '1rem' }}>Edit Donation</h3>
            <form onSubmit={handleSaveEdit}>
              <div className="grid-2" style={{ gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Food Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={editForm.foodName}
                    onChange={(e) => setEditForm({ ...editForm, foodName: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Quantity</label>
                  <input
                    type="text"
                    className="form-control"
                    value={editForm.quantity}
                    onChange={(e) => setEditForm({ ...editForm, quantity: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Pickup Location</label>
                  <input
                    type="text"
                    className="form-control"
                    value={editForm.location}
                    onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Pickup Time</label>
                  <input
                    type="text"
                    className="form-control"
                    value={editForm.pickupTime}
                    onChange={(e) => setEditForm({ ...editForm, pickupTime: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  rows="2"
                  className="form-control"
                  value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  required
                />
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button type="submit" className="btn btn-primary btn-sm">
                  Save Changes
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setEditingDonation(null)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <p>Loading your donations...</p>
        ) : donations.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>No Donations Yet</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Share your first surplus food listing to help someone in need.
            </p>
            <Link to="/add-donation" className="btn btn-primary">
              Create Your First Donation
            </Link>
          </div>
        ) : (
          <div className="grid-3">
            {donations.map((donation) => (
              <DonationCard key={donation._id} donation={donation}>
                {donation.status !== 'Completed' && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => startEdit(donation)}
                  >
                    Edit
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(donation._id)}
                >
                  Delete
                </button>
              </DonationCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default MyDonations;
