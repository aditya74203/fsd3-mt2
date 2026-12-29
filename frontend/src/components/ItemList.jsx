import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

function ItemList({ items, onStatusUpdate, onDelete, updatingId }) {
  if (!items || items.length === 0) {
    return (
      <div className="card empty-state">
        <h3>No item reports found</h3>
        <p>Try adjusting your search or filters, or submit a new report.</p>
        <Link to="/report" className="btn btn-primary">
          Report an Item
        </Link>
      </div>
    );
  }

  return (
    <div className="items-grid">
      {items.map((item) => {
        const formattedDate = item.reportDate
          ? new Date(item.reportDate).toLocaleDateString()
          : '-';
        const isBusy = updatingId === item._id;

        return (
          <article key={item._id} className="card item-card">
            <div className="item-card-header">
              <span
                className={`type-pill ${
                  item.reportType === 'Lost' ? 'type-lost' : 'type-found'
                }`}
              >
                {item.reportType}
              </span>
              <StatusBadge status={item.status} />
            </div>

            <h3 className="item-title">{item.itemName}</h3>
            <p className="item-desc">{item.description}</p>

            <dl className="item-meta">
              <div>
                <dt>Category</dt>
                <dd>{item.category}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{item.location}</dd>
              </div>
              <div>
                <dt>Date</dt>
                <dd>{formattedDate}</dd>
              </div>
              <div>
                <dt>Reported By</dt>
                <dd>
                  {item.studentName} ({item.rollNumber})
                </dd>
              </div>
            </dl>

            <div className="item-actions">
              <Link to={`/items/${item._id}`} className="btn btn-secondary btn-sm">
                View Details
              </Link>

              {item.status !== 'Claimed' && (
                <button
                  type="button"
                  className="btn btn-warning btn-sm"
                  disabled={isBusy}
                  onClick={() => onStatusUpdate(item._id, 'Claimed')}
                >
                  Mark Claimed
                </button>
              )}

              {item.status !== 'Returned' && (
                <button
                  type="button"
                  className="btn btn-success btn-sm"
                  disabled={isBusy}
                  onClick={() => onStatusUpdate(item._id, 'Returned')}
                >
                  Mark Returned
                </button>
              )}

              <button
                type="button"
                className="btn btn-danger btn-sm"
                disabled={isBusy}
                onClick={() => onDelete(item._id)}
              >
                Delete
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default ItemList;
