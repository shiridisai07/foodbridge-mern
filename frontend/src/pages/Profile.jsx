import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();

  if (!user) return null;

  const dashboardPath =
    user.role === 'donor'
      ? '/donor-dashboard'
      : user.role === 'receiver'
      ? '/receiver-dashboard'
      : '/admin-dashboard';

  return (
    <section className="page-section">
      <div className="container" style={{ maxWidth: '640px' }}>
        <div className="card">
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
            <Link to={dashboardPath} className="btn btn-outline btn-sm">
              Go to Dashboard
            </Link>
          </div>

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
        </div>
      </div>
    </section>
  );
};

export default Profile;
