import React from 'react';
import styles from './RatingSelector.module.css';

const LABELS = ['', 'Terrible', 'Bad', 'Okay', 'Good', 'Excellent'];

export default function RatingSelector({ value, onChange }) {
  return (
    <div className={styles.wrapper}>
      <label className={styles.label}>Rating</label>
      <div className={styles.stars}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={`${styles.star} ${star <= value ? styles.filled : ''}`}
            onClick={() => onChange(star)}
            aria-label={`Rate ${star} out of 5`}
          >★</button>
        ))}
      </div>
      {value > 0 && <span className={styles.ratingLabel}>{LABELS[value]}</span>}
    </div>
  );
}