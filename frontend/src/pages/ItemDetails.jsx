import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import { deleteItem, getItemById, updateItem } from '../services/item.service';

const STATUS_OPTIONS = ['Open', 'Claimed', 'Returned'];

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('Open');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const loadItem = async () => {
      try {
        setLoading(true);
        setError('');
        const data = await getItemById(id);
        setItem(data);
        setSelectedStatus(data.status || 'Open');
      } catch (err) {
        setError(err.message || 'Failed to load item details.');
      } finally {
        setLoading(false);
      }
    };

    loadItem();
  }, [id]);

  const handleStatusSave = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError('');
      setSuccess('');
      const updated = await updateItem(id, { status: selectedStatus });
      setItem(updated);
      setSuccess(`Status updated to ${updated.status}.`);
    } catch (err) {
      setError(err.message || 'Failed to update status.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this item report?')) {
      return;
    }
    try {
      setSaving(true);
      await deleteItem(id);
      navigate('/items');
    } catch (err) {
      setError(err.message || 'Failed to delete item.');
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <section className="page">
        <div className="card loading-box">Loading item details...</div>
      </section>
    );
  }

  if (!item) {
    return (
      <section className="page">
        <div className="alert alert-error">{error || 'Item report not found.'}</div>
        <Link to="/items" className="btn btn-secondary">
          Back to Browse Items
        </Link>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <Link to="/items" className="back-link">
            &larr; Back to Browse Items
          </Link>
          <h1>{item.itemName}</h1>
        </div>
        <div className="details-badges">
          <span
            className={`type-pill ${
              item.reportType === 'Lost' ? 'type-lost' : 'type-found'
            }`}
          >
            {item.reportType}
          </span>
          <StatusBadge status={item.status} />
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="details-layout">
        <div className="card details-card">
          <h2>Item Information</h2>
          <p className="details-description">{item.description}</p>

          <dl className="details-grid">
            <div>
              <dt>Category</dt>
              <dd>{item.category}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{item.location}</dd>
            </div>
            <div>
              <dt>Report Date</dt>
              <dd>
                {item.reportDate
                  ? new Date(item.reportDate).toLocaleDateString()
                  : '-'}
              </dd>
            </div>
            <div>
              <dt>Student Name</dt>
              <dd>{item.studentName}</dd>
            </div>
            <div>
              <dt>Roll Number</dt>
              <dd>{item.rollNumber}</dd>
            </div>
            <div>
              <dt>Contact Email</dt>
              <dd>
                <a href={`mailto:${item.contactEmail}`}>{item.contactEmail}</a>
              </dd>
            </div>
            <div>
              <dt>Reported At</dt>
              <dd>
                {item.createdAt
                  ? new Date(item.createdAt).toLocaleString()
                  : '-'}
              </dd>
            </div>
            <div>
              <dt>Last Updated</dt>
              <dd>
                {item.updatedAt
                  ? new Date(item.updatedAt).toLocaleString()
                  : '-'}
              </dd>
            </div>
          </dl>
        </div>

        <div className="card status-card">
          <h2>Manage Report Status</h2>
          <p className="subtitle">
            Update the status when the item is claimed or returned to its owner.
          </p>

          <form onSubmit={handleStatusSave} className="status-form">
            <div className="form-group">
              <label htmlFor="status-select">Current Status</label>
              <select
                id="status-select"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                {STATUS_OPTIONS.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Updating...' : 'Update Status'}
            </button>
          </form>

          <hr className="divider" />

          <button
            type="button"
            className="btn btn-danger"
            disabled={saving}
            onClick={handleDelete}
          >
            Delete Report
          </button>
        </div>
      </div>
    </section>
  );
}

export default ItemDetails;
