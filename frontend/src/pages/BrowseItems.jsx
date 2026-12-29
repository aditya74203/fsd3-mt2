import { useCallback, useEffect, useState } from 'react';
import ItemList from '../components/ItemList';
import { deleteItem, getAllItems, updateItem } from '../services/item.service';

const REPORT_TYPES = ['All', 'Lost', 'Found'];
const CATEGORIES = [
  'All',
  'Electronics',
  'ID Card',
  'Books',
  'Bags',
  'Accessories',
  'Other',
];

function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [reportType, setReportType] = useState('All');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState('');

  const fetchItems = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getAllItems({ search, reportType, category });
      setItems(data);
    } catch (err) {
      setError(err.message || 'Failed to load item reports.');
    } finally {
      setLoading(false);
    }
  }, [search, reportType, category]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchItems();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchItems]);

  const handleStatusUpdate = async (id, nextStatus) => {
    try {
      setUpdatingId(id);
      setError('');
      const updated = await updateItem(id, { status: nextStatus });
      setItems((prev) => prev.map((item) => (item._id === id ? updated : item)));
    } catch (err) {
      setError(err.message || 'Failed to update item status.');
    } finally {
      setUpdatingId('');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item report?')) {
      return;
    }
    try {
      setUpdatingId(id);
      setError('');
      await deleteItem(id);
      setItems((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete item report.');
    } finally {
      setUpdatingId('');
    }
  };

  const handleResetFilters = () => {
    setSearch('');
    setReportType('All');
    setCategory('All');
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Browse Reported Items</h1>
          <p className="subtitle">
            Search by item name or filter by report type and category.
          </p>
        </div>
      </div>

      <div className="card filters-bar">
        <div className="form-group">
          <label htmlFor="search">Search by Item Name</label>
          <input
            id="search"
            type="search"
            placeholder="Search items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="filter-type">Report Type</label>
          <select
            id="filter-type"
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
          >
            {REPORT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="filter-category">Category</label>
          <select
            id="filter-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-reset">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleResetFilters}
          >
            Reset Filters
          </button>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="card loading-box">Loading reported items...</div>
      ) : (
        <ItemList
          items={items}
          onStatusUpdate={handleStatusUpdate}
          onDelete={handleDelete}
          updatingId={updatingId}
        />
      )}
    </section>
  );
}

export default BrowseItems;
