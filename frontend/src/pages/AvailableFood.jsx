import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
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
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [donations, setDonations] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [onlyAvailable, setOnlyAvailable] = useState(true);
  const [sortBy, setSortBy] = useState('newest');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDonations = useCallback(async (searchTerm, selectedCategory, availableFlag) => {
    try {
      setLoading(true);
      setError('');
      const params = {};
      if (searchTerm.trim()) params.search = searchTerm.trim();
      if (selectedCategory !== 'All') params.category = selectedCategory;
      if (availableFlag) params.status = 'Available';

      const { data } = await api.get('/donations', { params });
      setDonations(data.donations || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load food listings.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDonations(search, category, onlyAvailable);
  }, [category, onlyAvailable, fetchDonations]);

  const handleCategorySelect = (cat) => {
    setCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchDonations(search, category, onlyAvailable);
  };

  const handleResetFilters = () => {
    setSearch('');
    setCategory('All');
    setOnlyAvailable(true);
    setSortBy('newest');
    setSearchParams({}, { replace: true });
  };

  const sortedDonations = useMemo(() => {
    const copy = [...donations];
    if (sortBy === 'expiring') {
      return copy.sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate));
    }
    return copy.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [donations, sortBy]);

  return (
    <section className="page-section">
      <div className="container">
        <div style={{ marginBottom: '1.5rem' }}>
          <h2>Available Surplus Food</h2>
          <p style={{ color: 'var(--text-secondary)' }}>
            Browse fresh food donations ready for pickup in your community.
          </p>
        </div>

        {/* Quick Category Filter Pills */}
        <div className="pill-row">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`pill-btn ${category === cat ? 'active' : ''}`}
              onClick={() => handleCategorySelect(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <form
          onSubmit={handleSearchSubmit}
          className="card"
          style={{
            marginBottom: '2rem',
            display: 'flex',
            gap: '0.85rem',
            flexWrap: 'wrap',
            alignItems: 'center',
          }}
        >
          <input
            type="text"
            className="form-control"
            style={{ flex: '1 1 220px' }}
            placeholder="Search food by name (e.g., Biryani, Bread)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="form-control"
            style={{ flex: '0 1 180px' }}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort donations"
          >
            <option value="newest">Newest First</option>
            <option value="expiring">Expiring Soonest</option>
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

          {(search || category !== 'All' || !onlyAvailable) && (
            <button type="button" className="btn btn-outline" onClick={handleResetFilters}>
              Reset
            </button>
          )}
        </form>

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <p>Loading food donations...</p>
        ) : sortedDonations.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>No Matching Food Found</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Try clearing your search or unchecking &ldquo;Available only&rdquo; to see all listings.
            </p>
            <button type="button" className="btn btn-outline btn-sm" onClick={handleResetFilters}>
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid-3">
            {sortedDonations.map((donation) => (
              <DonationCard key={donation._id} donation={donation} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AvailableFood;
