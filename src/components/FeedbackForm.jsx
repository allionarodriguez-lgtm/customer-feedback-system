import React, { useState, useEffect } from 'react';
import RatingSelector from './RatingSelector';
import styles from './FeedbackForm.module.css';

export default function FeedbackForm({ onSubmit, editingFeedback, onCancelEdit }) {
  const [form, setForm] = useState({ name: '', category: '', message: '', rating: 0 });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingFeedback) {
      setForm({ name: editingFeedback.name, category: editingFeedback.category, message: editingFeedback.message, rating: editingFeedback.rating });
    } else {
      setForm({ name: '', category: '', message: '', rating: 0 });
    }
    setErrors({});
  }, [editingFeedback]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name     = 'Name is required';
    if (!form.category)       e.category = 'Please select a category';
    if (!form.message.trim()) e.message  = 'Feedback message is required';
    if (form.rating === 0)    e.rating   = 'Please select a rating';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit(form);
    setForm({ name: '', category: '', message: '', rating: 0 });
    setErrors({});
  };

  const handleReset = () => {
    setForm({ name: '', category: '', message: '', rating: 0 });
    setErrors({});
    if (editingFeedback) onCancelEdit();
  };

  return (
    <div className={`${styles.card} ${editingFeedback ? styles.editing : ''}`}>
      <h2 className={styles.heading}>{editingFeedback ? '✏️ Edit Feedback' : '💬 Leave Feedback'}</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className={styles.field}>
          <label htmlFor="name" className={styles.label}>Your Name</label>
          <input id="name" name="name" type="text" placeholder="e.g. Maria Santos"
            value={form.name} onChange={handleChange}
            className={`${styles.input} ${errors.name ? styles.errInput : ''}`} />
          {errors.name && <span className={styles.err}>{errors.name}</span>}
        </div>
        <div className={styles.field}>
          <label htmlFor="category" className={styles.label}>Category</label>
          <select id="category" name="category" value={form.category} onChange={handleChange}
            className={`${styles.input} ${errors.category ? styles.errInput : ''}`}>
            <option value="">Select category...</option>
            <option value="Product">Product</option>
            <option value="Service">Service</option>
            <option value="Support">Support</option>
            <option value="Delivery">Delivery</option>
            <option value="Other">Other</option>
          </select>
          {errors.category && <span className={styles.err}>{errors.category}</span>}
        </div>
        <div className={styles.field}>
          <RatingSelector value={form.rating} onChange={(val) => {
            setForm((prev) => ({ ...prev, rating: val }));
            if (errors.rating) setErrors((prev) => ({ ...prev, rating: '' }));
          }} />
          {errors.rating && <span className={styles.err}>{errors.rating}</span>}
        </div>
        <div className={styles.field}>
          <label htmlFor="message" className={styles.label}>Feedback</label>
          <textarea id="message" name="message" rows={4} placeholder="Share your experience..."
            value={form.message} onChange={handleChange}
            className={`${styles.input} ${errors.message ? styles.errInput : ''}`} />
          {errors.message && <span className={styles.err}>{errors.message}</span>}
        </div>
        <div className={styles.actions}>
          <button type="submit" className={styles.btnPrimary}>{editingFeedback ? 'Update' : 'Submit Feedback'}</button>
          <button type="button" onClick={handleReset} className={styles.btnGhost}>{editingFeedback ? 'Cancel' : 'Reset'}</button>
        </div>
      </form>
    </div>
  );
}