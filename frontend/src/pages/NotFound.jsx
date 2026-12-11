import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <section className="page-section">
      <div className="container" style={{ textAlign: 'center', padding: '4rem 1rem' }}>
        <h1 style={{ fontSize: '4rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>
          404
        </h1>
        <h2 style={{ marginBottom: '0.75rem' }}>Page Not Found</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.75rem' }}>
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
