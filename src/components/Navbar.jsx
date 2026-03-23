import React from 'react';
import styles from './Navbar.module.css';

export default function Navbar({ totalFeedback, avgRating }) {
  return (
    <nav className={styles.nav}>
      <div className={styles.brand}>
        <span className={styles.dot} />
        <span className={styles.title}>FeedbackHub</span>
      </div>
      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statVal}>{totalFeedback}</span>
          <span className={styles.statLabel}>Reviews</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.stat}>
          <span className={styles.statVal}>{avgRating > 0 ? avgRating.toFixed(1) : '—'}</span>
          <span className={styles.statLabel}>Avg Rating</span>
        </div>
      </div>
    </nav>
  );
}