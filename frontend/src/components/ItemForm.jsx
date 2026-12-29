import { useState } from 'react';

const REPORT_TYPES = ['Lost', 'Found'];
const CATEGORIES = [
  'Electronics',
  'ID Card',
  'Books',
  'Bags',
  'Accessories',
  'Other',
];

const getTodayDate = () => new Date().toISOString().split('T')[0];

function ItemForm({ onSubmit, isSubmitting }) {
  const [formData, setFormData] = useState({
    itemName: '',
    description: '',
    reportType: 'Lost',
    category: 'Electronics',
    location: '',
    reportDate: getTodayDate(),
    studentName: '',
    rollNumber: '',
    contactEmail: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const requiredFields = [
      'itemName',
      'description',
      'reportType',
      'category',
      'location',
      'reportDate',
      'studentName',
      'rollNumber',
      'contactEmail',
    ];

    for (const field of requiredFields) {
      if (!String(formData[field] || '').trim()) {
        setError('Please fill in all required fields.');
        return;
      }
    }

    try {
      await onSubmit(formData);
    } catch (err) {
      setError(err.message || 'Failed to submit item report.');
    }
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      {error && <div className="alert alert-error">{error}</div>}

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="itemName">Item Name *</label>
          <input
            id="itemName"
            name="itemName"
            type="text"
            placeholder="e.g., Black Dell Laptop Charger"
            value={formData.itemName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="reportType">Report Type *</label>
          <select
            id="reportType"
            name="reportType"
            value={formData.reportType}
            onChange={handleChange}
            required
          >
            {REPORT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="location">Location *</label>
          <input
            id="location"
            name="location"
            type="text"
            placeholder="e.g., Central Library, 2nd Floor"
            value={formData.location}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="reportDate">Report Date *</label>
          <input
            id="reportDate"
            name="reportDate"
            type="date"
            value={formData.reportDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="studentName">Student Name *</label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            placeholder="Enter your full name"
            value={formData.studentName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber">Roll Number *</label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            placeholder="e.g., 25B01010727"
            value={formData.rollNumber}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="contactEmail">Contact Email *</label>
          <input
            id="contactEmail"
            name="contactEmail"
            type="email"
            placeholder="student@campus.edu"
            value={formData.contactEmail}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="description">Description *</label>
        <textarea
          id="description"
          name="description"
          rows="4"
          placeholder="Describe distinguishing marks, color, brand, or where it was last seen..."
          value={formData.description}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit Item Report'}
        </button>
      </div>
    </form>
  );
}

export default ItemForm;
