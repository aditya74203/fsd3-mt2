import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../services/dashboard.service';

function Dashboard() {
  const [stats, setStats] = useState({
    totalReports: 0,
    lostItems: 0,
    foundItems: 0,
    openReports: 0,
    returnedItems: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadStats = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getDashboardStats();
      setStats(data);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard statistics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const statCards = [
    { label: 'Total Item Reports', value: stats.totalReports, tone: 'stat-total' },
    { label: 'Total Lost Items', value: stats.lostItems, tone: 'stat-lost' },
    { label: 'Total Found Items', value: stats.foundItems, tone: 'stat-found' },
    { label: 'Total Open Reports', value: stats.openReports, tone: 'stat-open' },
    { label: 'Total Returned Items', value: stats.returnedItems, tone: 'stat-returned' },
  ];

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Campus Lost &amp; Found Dashboard</h1>
          <p className="subtitle">
            Monitor reported lost and found items across campus in real time.
          </p>
        </div>
        <div className="header-actions">
          <Link to="/report" className="btn btn-primary">
            + Report Lost / Found Item
          </Link>
          <Link to="/items" className="btn btn-secondary">
            Browse All Items
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
          <button type="button" className="btn btn-sm btn-secondary" onClick={loadStats}>
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="card loading-box">Loading dashboard statistics...</div>
      ) : (
        <div className="stats-grid">
          {statCards.map((card) => (
            <div key={card.label} className={`card stat-card ${card.tone}`}>
              <span className="stat-label">{card.label}</span>
              <strong className="stat-value">{card.value}</strong>
            </div>
          ))}
        </div>
      )}

      <div className="card info-panel">
        <h2>How the Portal Works</h2>
        <div className="steps-grid">
          <div className="step-item">
            <h3>1. Report an Item</h3>
            <p>
              Submit details of an item you lost or found on campus with your
              student contact information.
            </p>
          </div>
          <div className="step-item">
            <h3>2. Browse &amp; Filter</h3>
            <p>
              Search by item name or filter reports by Lost/Found type and item
              category.
            </p>
          </div>
          <div className="step-item">
            <h3>3. Claim &amp; Return</h3>
            <p>
              Update an item&apos;s status from Open to Claimed or Returned once
              handed over to its owner.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
