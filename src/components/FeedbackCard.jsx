import React from 'react';
import styles from './FeedbackCard.module.css';

const CATEGORY_COLORS = {
  Product: '#f5c842', Service: '#4ecdc4', Support: '#a78bfa',
  Delivery: '#fb923c', Other: '#94a3b8',
};

export default function FeedbackCard({ feedback, onEdit, onDelete }) {
  const stars = Array.from({ length: 5 }, (_, i) => i < feedback.rating);
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.meta}>
          <span className={styles.name}>{feedback.name}</span>
          <span className={styles.category}
            style={{ '--cat-color': CATEGORY_COLORS[feedback.category] || '#94a3b8' }}>
            {feedback.category}
          </span>
        </div>
        <div className={styles.stars}>
          {stars.map((filled, i) => (
            <span key={i} className={filled ? styles.starFilled : styles.starEmpty}>★</span>
          ))}
        </div>
      </div>
      <p className={styles.message}>{feedback.message}</p>
      <div className={styles.footer}>
        <span className={styles.date}>{feedback.date}</span>
        <div className={styles.actions}>
          <button className={styles.btnEdit} onClick={() => onEdit(feedback)}>Edit</button>
          <button className={styles.btnDelete} onClick={() => onDelete(feedback.id)}>Delete</button>
        </div>
      </div>
    </div>
  );
}