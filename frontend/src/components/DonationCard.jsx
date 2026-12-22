import { Link } from 'react-router-dom';

const CATEGORY_FALLBACKS = {
  'Cooked Food':
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
  Bakery:
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
  'Fruits & Vegetables':
    'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=800&q=80',
  'Packaged Food':
    'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
  Beverages:
    'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80',
  'Raw Ingredients':
    'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
};

const DonationCard = ({ donation, children }) => {
  const statusClass = `badge badge-${(donation.status || 'available').toLowerCase()}`;
  const isExpired = new Date(donation.expiryDate) <= new Date();
  const imageSrc =
    donation.image ||
    CATEGORY_FALLBACKS[donation.category] ||
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80';

  return (
    <div
      className="card card-3d"
      style={{ display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}
    >
      <div style={{ overflow: 'hidden', height: '180px' }}>
        <img
          src={imageSrc}
          alt={donation.foodName}
          className="card-3d-img"
          style={{ width: '100%', height: '180px', objectFit: 'cover' }}
        />
      </div>
      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1, gap: '0.6rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{donation.foodName}</h3>
          <span className={statusClass}>{donation.status}</span>
        </div>

        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          {donation.description?.length > 90
            ? `${donation.description.slice(0, 90)}...`
            : donation.description}
        </p>

        <div style={{ fontSize: '0.85rem', color: 'var(--muted)', display: 'grid', gap: '0.25rem' }}>
          <div><strong>Category:</strong> {donation.category}</div>
          <div><strong>Quantity:</strong> {donation.quantity}</div>
          <div><strong>Pickup:</strong> {donation.location}</div>
          <div>
            <strong>Expires:</strong>{' '}
            <span style={{ color: isExpired ? 'var(--danger)' : 'inherit' }}>
              {new Date(donation.expiryDate).toLocaleString()}
            </span>
          </div>
        </div>

        <div style={{ marginTop: 'auto', paddingTop: '0.75rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <Link to={`/donations/${donation._id}`} className="btn btn-outline btn-sm">
            View Details
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
};

export default DonationCard;
