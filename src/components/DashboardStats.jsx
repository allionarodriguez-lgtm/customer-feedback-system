import React from 'react';
import styles from './DashboardStats.module.css';

export default function DashboardStats({ feedbacks }) {
  const total = feedbacks.length;
  const avg   = total ? (feedbacks.reduce((s, f) => s + f.rating, 0) / total).toFixed(1) : '—';
  const dist  = [5,4,3,2,1].map((star) => ({
    star,
    count: feedbacks.filter((f) => f.rating === star).length,
    pct: total ? Math.round((feedbacks.filter((f) => f.rating === star).length / total) * 100) : 0,
  }));
  const catCounts = feedbacks.reduce((acc, f) => { acc[f.category] = (acc[f.category] || 0) + 1; return acc; }, {});
  const topCat = Object.entries(catCounts).sort((a,b) => b[1]-a[1])[0]?.[0] || '—';

  return (
    <div className={styles.grid}>
      <div className={styles.card}>
        <span className={styles.cardLabel}>Total Feedbacks</span>
        <span className={styles.cardValue}>{total}</span>
      </div>
      <div className={styles.card}>
        <span className={styles.cardLabel}>Average Rating</span>
        <span className={`${styles.cardValue} ${styles.gold}`}>{avg} ★</span>
      </div>
      <div className={styles.card}>
        <span className={styles.cardLabel}>Top Category</span>
        <span className={styles.cardValue}>{topCat}</span>
      </div>
      <div className={`${styles.card} ${styles.ratingDist}`}>
        <span className={styles.cardLabel}>Rating Distribution</span>
        <div className={styles.bars}>
          {dist.map(({ star, count, pct }) => (
            <div key={star} className={styles.barRow}>
              <span className={styles.starNum}>{star}★</span>
              <div className={styles.barTrack}>
                <div className={styles.barFill} style={{ width: `${pct}%` }} />
              </div>
              <span className={styles.barCount}>{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}