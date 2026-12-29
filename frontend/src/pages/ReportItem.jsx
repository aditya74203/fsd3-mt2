import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ItemForm from '../components/ItemForm';
import { createItem } from '../services/item.service';

function ReportItem() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreate = async (formData) => {
    setIsSubmitting(true);
    try {
      const created = await createItem(formData);
      navigate(`/items/${created._id}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Report a Lost or Found Item</h1>
          <p className="subtitle">
            All new reports start with status <strong>Open</strong>.
          </p>
        </div>
      </div>

      <ItemForm onSubmit={handleCreate} isSubmitting={isSubmitting} />
    </section>
  );
}

export default ReportItem;
