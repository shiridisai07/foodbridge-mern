const DashboardCard = ({ title, value, icon, subtitle }) => {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
          {title}
        </span>
        {icon && <span style={{ fontSize: '1.35rem' }}>{icon}</span>}
      </div>
      <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-dark)' }}>
        {value}
      </div>
      {subtitle && (
        <span style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{subtitle}</span>
      )}
    </div>
  );
};

export default DashboardCard;
