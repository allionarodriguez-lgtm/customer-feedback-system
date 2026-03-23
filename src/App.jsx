import React, { useState } from 'react';
import Navbar         from './components/Navbar';
import FeedbackForm   from './components/FeedbackForm';
import FeedbackList   from './components/FeedbackList';
import Notification   from './components/Notification';
import ConfirmModal   from './components/ConfirmModal';
import DashboardStats from './components/DashboardStats';
import styles         from './App.module.css';

const MOCK_FEEDBACKS = [
  { id: 1, name: 'Maria Santos',   category: 'Product',  rating: 5, message: 'Absolutely love this product! Quality exceeded my expectations.', date: 'Mar 20, 2025' },
  { id: 2, name: 'Juan dela Cruz', category: 'Service',  rating: 4, message: 'Great customer service. Staff was very helpful and responsive.', date: 'Mar 18, 2025' },
  { id: 3, name: 'Ana Reyes',      category: 'Delivery', rating: 3, message: 'Package arrived 2 days late but was in good condition.', date: 'Mar 15, 2025' },
  { id: 4, name: 'Carlos Mendoza', category: 'Support',  rating: 5, message: 'Support team resolved my issue in under 10 minutes!', date: 'Mar 12, 2025' },
  { id: 5, name: 'Liza Gomez',     category: 'Product',  rating: 2, message: 'Product did not match the description. Expected better quality.', date: 'Mar 10, 2025' },
];

let nextId = MOCK_FEEDBACKS.length + 1;

function formatDate(date = new Date()) {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function App() {
  const [feedbacks,       setFeedbacks]       = useState(MOCK_FEEDBACKS);
  const [editingFeedback, setEditingFeedback] = useState(null);
  const [notification,    setNotification]    = useState({ message: '', type: 'success' });
  const [confirmModal,    setConfirmModal]    = useState({ open: false, id: null });

  const avgRating = feedbacks.length
    ? feedbacks.reduce((s, f) => s + f.rating, 0) / feedbacks.length : 0;

  const notify = (message, type = 'success') => setNotification({ message, type });

  const handleSubmit = (formData) => {
    if (editingFeedback) {
      setFeedbacks((prev) => prev.map((f) => f.id === editingFeedback.id ? { ...f, ...formData } : f));
      setEditingFeedback(null);
      notify('Feedback updated successfully!', 'info');
    } else {
      setFeedbacks((prev) => [{ id: nextId++, date: formatDate(), ...formData }, ...prev]);
      notify('Feedback submitted! Thank you 🎉', 'success');
    }
  };

  const handleEdit = (feedback) => {
    setEditingFeedback(feedback);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteRequest = (id) => setConfirmModal({ open: true, id });

  const handleDeleteConfirm = () => {
    setFeedbacks((prev) => prev.filter((f) => f.id !== confirmModal.id));
    setConfirmModal({ open: false, id: null });
    notify('Feedback deleted.', 'error');
  };

  return (
    <div className={styles.app}>
      <Navbar totalFeedback={feedbacks.length} avgRating={avgRating} />
      <main className={styles.main}>
        <header className={styles.hero}>
          <h1 className={styles.heroTitle}>Customer Feedback System</h1>
          <p className={styles.heroSub}>Share your experience · Help us improve · Every voice matters</p>
        </header>
        <section><DashboardStats feedbacks={feedbacks} /></section>
        <div className={styles.columns}>
          <aside className={styles.formCol}>
            <h2 className={styles.colTitle}>{editingFeedback ? 'Editing Feedback' : 'New Feedback'}</h2>
            <FeedbackForm onSubmit={handleSubmit} editingFeedback={editingFeedback} onCancelEdit={() => setEditingFeedback(null)} />
          </aside>
          <section className={styles.listCol}>
            <h2 className={styles.colTitle}>All Feedbacks</h2>
            <FeedbackList feedbacks={feedbacks} onEdit={handleEdit} onDelete={handleDeleteRequest} />
          </section>
        </div>
      </main>
      <Notification message={notification.message} type={notification.type} onClose={() => setNotification({ message: '', type: 'success' })} />
      <ConfirmModal isOpen={confirmModal.open} onConfirm={handleDeleteConfirm} onCancel={() => setConfirmModal({ open: false, id: null })} message="This will permanently remove the feedback. Are you sure?" />
    </div>
  );
}