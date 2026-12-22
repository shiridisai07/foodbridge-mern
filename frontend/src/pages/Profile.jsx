import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  if (!user) return null;

  const dashboardPath =
    user.role === 'donor'
      ? '/donor-dashboard'
      : user.role === 'receiver'
      ? '/receiver-dashboard'
      : '/admin-dashboard';

  const handleEditStart = () => {
    setFormData({
      name: user.name || '',
      phone: user.phone || '',
      address: user.address || '',
    });
    setError('');
    setSuccess('');
    setEditing(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError('');
      setSuccess('');
      const { data } = await api.put('/auth/profile', formData);
      updateUser(data.user);
      setEditing(false);
      setSuccess('Profile updated successfully.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="page-section">
      <div className="container" style={{ maxWidth: '640px' }}>
        <div className="card card-3d">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.5rem',
              flexWrap: 'wrap',
              gap: '0.75rem',
            }}
          >
            <div>
              <h2>{user.name}</h2>
              <span className="badge badge-available" style={{ textTransform: 'capitalize' }}>
                {user.role}
              </span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {!editing && (
                <button type="button" className="btn btn-primary btn-sm" onClick={handleEditStart}>
                  Edit Profile
                </button>
              )}
              <Link to={dashboardPath} className="btn btn-outline btn-sm">
                Go to Dashboard
              </Link>
            </div>
          </div>

          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          {editing ? (
            <form onSubmit={handleSave}>
              <div className="form-group">
                <label className="form-label" htmlFor="profile-name">
                  Full Name
                </label>
                <input
                  id="profile-name"
                  type="text"
                  className="form-control"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="profile-phone">
                  Phone Number
                </label>
                <input
                  id="profile-phone"
                  type="text"
                  className="form-control"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="profile-address">
                  Address
                </label>
                <input
                  id="profile-address"
                  type="text"
                  className="form-control"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  required
                />
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setEditing(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div style={{ display: 'grid', gap: '0.9rem' }}>
              <div>
                <strong style={{ color: 'var(--text-secondary)' }}>Email:</strong>{' '}
                <span>{user.email}</span>
              </div>
              <div>
                <strong style={{ color: 'var(--text-secondary)' }}>Phone:</strong>{' '}
                <span>{user.phone}</span>
              </div>
              <div>
                <strong style={{ color: 'var(--text-secondary)' }}>Address:</strong>{' '}
                <span>{user.address}</span>
              </div>
              <div>
                <strong style={{ color: 'var(--text-secondary)' }}>Member Since:</strong>{' '}
                <span>
                  {user.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : 'Active Member'}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Profile;
