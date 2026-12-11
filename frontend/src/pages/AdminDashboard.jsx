import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import DashboardCard from '../components/DashboardCard';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalDonors: 0,
    totalReceivers: 0,
    totalDonations: 0,
    availableDonations: 0,
    completedDonations: 0,
    pendingRequests: 0,
  });
  const [categoryBreakdown, setCategoryBreakdown] = useState([]);
  const [users, setUsers] = useState([]);
  const [donations, setDonations] = useState([]);
  const [activeTab, setActiveTab] = useState('users');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const [dashRes, usersRes, donationsRes] = await Promise.all([
        api.get('/admin/dashboard'),
        api.get('/admin/users'),
        api.get('/admin/donations'),
      ]);
      setStats(dashRes.data.stats || {});
      setCategoryBreakdown(dashRes.data.categoryBreakdown || []);
      setUsers(usersRes.data.users || []);
      setDonations(donationsRes.data.donations || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load admin dashboard.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleDeleteUser = async (userId, userName) => {
    if (!window.confirm(`Delete user "${userName}" and all their data?`)) return;
    try {
      setError('');
      setSuccess('');
      await api.delete(`/admin/users/${userId}`);
      setSuccess(`User "${userName}" removed.`);
      fetchAdminData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete user.');
    }
  };

  const handleDeleteDonation = async (donationId, foodName) => {
    if (!window.confirm(`Remove listing "${foodName}"?`)) return;
    try {
      setError('');
      setSuccess('');
      await api.delete(`/donations/${donationId}`);
      setSuccess(`Donation "${foodName}" removed.`);
      fetchAdminData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to remove donation.');
    }
  };

  const maxCategoryCount = Math.max(
    1,
    ...categoryBreakdown.map((item) => item.count || 0)
  );

  return (
    <section className="page-section">
      <div className="container">
        <div style={{ marginBottom: '2rem' }}>
          <h2>Admin Dashboard</h2>
          <p style={{ color: 'var(--text-secondary)' }}>
            Monitor platform analytics, manage registered users, and moderate food listings.
          </p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        {/* Analytics Cards */}
        <div className="grid-4" style={{ marginBottom: '1.5rem' }}>
          <DashboardCard title="Total Users" value={stats.totalUsers} icon="👥" />
          <DashboardCard title="Total Donors" value={stats.totalDonors} icon="🍽️" />
          <DashboardCard title="Total Receivers" value={stats.totalReceivers} icon="🤝" />
          <DashboardCard title="Total Donations" value={stats.totalDonations} icon="📦" />
        </div>

        <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
          <DashboardCard title="Available Food" value={stats.availableDonations} icon="🥗" />
          <DashboardCard title="Pending Requests" value={stats.pendingRequests} icon="⏳" />
          <DashboardCard title="Completed Donations" value={stats.completedDonations} icon="✅" />
        </div>

        {/* Category Breakdown Chart */}
        <div className="card" style={{ marginBottom: '2.5rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>Food Donation Activity by Category</h3>
          {categoryBreakdown.length === 0 ? (
            <p style={{ color: 'var(--muted)' }}>No donation activity recorded yet.</p>
          ) : (
            <div style={{ display: 'grid', gap: '0.85rem' }}>
              {categoryBreakdown.map((item) => {
                const widthPct = Math.round((item.count / maxCategoryCount) * 100);
                return (
                  <div key={item._id}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.9rem',
                        marginBottom: '0.3rem',
                      }}
                    >
                      <strong>{item._id}</strong>
                      <span>{item.count} donations</span>
                    </div>
                    <div
                      style={{
                        height: '12px',
                        background: 'var(--bg)',
                        borderRadius: '999px',
                        overflow: 'hidden',
                        border: '1px solid var(--border)',
                      }}
                    >
                      <div
                        style={{
                          width: `${widthPct}%`,
                          height: '100%',
                          background: 'var(--primary)',
                          borderRadius: '999px',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Management Tabs */}
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <button
            type="button"
            className={`btn ${activeTab === 'users' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setActiveTab('users')}
          >
            Manage Users ({users.length})
          </button>
          <button
            type="button"
            className={`btn ${activeTab === 'donations' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setActiveTab('donations')}
          >
            Monitor Donations ({donations.length})
          </button>
        </div>

        {loading ? (
          <p>Loading platform records...</p>
        ) : activeTab === 'users' ? (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Joined</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id}>
                    <td><strong>{u.name}</strong></td>
                    <td>{u.email}</td>
                    <td>{u.phone}</td>
                    <td>
                      <span
                        className="badge badge-available"
                        style={{ textTransform: 'capitalize' }}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td>
                      {u.role === 'admin' ? (
                        <span style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                          Protected
                        </span>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDeleteUser(u._id, u.name)}
                        >
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Food Name</th>
                  <th>Donor</th>
                  <th>Category</th>
                  <th>Quantity</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {donations.map((d) => (
                  <tr key={d._id}>
                    <td><strong>{d.foodName}</strong></td>
                    <td>{d.donor?.name || 'Unknown'}</td>
                    <td>{d.category}</td>
                    <td>{d.quantity}</td>
                    <td>
                      <span className={`badge badge-${d.status.toLowerCase()}`}>
                        {d.status}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <Link
                          to={`/donations/${d._id}`}
                          className="btn btn-outline btn-sm"
                        >
                          View
                        </Link>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDeleteDonation(d._id, d.foodName)}
                        >
                          Remove
                        </button>
                      </div>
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

export default AdminDashboard;
