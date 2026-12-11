import { useEffect, useState } from 'react';
import api from '../services/api';
import DonationCard from '../components/DonationCard';

const CATEGORIES = [
  'All',
  'Cooked Food',
  'Raw Ingredients',
  'Packaged Food',
  'Bakery',
  'Beverages',
  'Fruits & Vegetables',
  'Other',
];

const AvailableFood = () => {
  const [donations, setDonations] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [onlyAvailable, setOnlyAvailable] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDonations = async () => {
    try {
      setLoading(true);
      setError('');
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (category !== 'All') params.category = category;
      if (onlyAvailable) params.status = 'Available';

      const { data } = await api.get('/donations', { params });
      setDonations(data.donations || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load food listings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, [category, onlyAvailable]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchDonations();
  };

  return (
    <section className="page-section">
      <div className="container">
        <div style={{ marginBottom: '1.75rem' }}>
          <h2>Available Surplus Food</h2>
          <p style={{ color: 'var(--text-secondary)' }}>
            Browse fresh food donations ready for pickup in your community.
          </p>
        </div>

        <form
          onSubmit={handleSearchSubmit}
          className="card"
          style={{
            marginBottom: '2rem',
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            alignItems: 'center',
          }}
        >
          <input
            type="text"
            className="form-control"
            style={{ flex: '1 1 240px' }}
            placeholder="Search food by name (e.g., Biryani, Bread)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="form-control"
            style={{ flex: '0 1 200px' }}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.9rem' }}>
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
            />
            Available only
          </label>

          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <p>Loading food donations...</p>
        ) : donations.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>No Matching Food Found</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              Try clearing your search or unchecking &ldquo;Available only&rdquo; to see all listings.
            </p>
          </div>
        ) : (
          <div className="grid-3">
            {donations.map((donation) => (
              <DonationCard key={donation._id} donation={donation} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AvailableFood;
