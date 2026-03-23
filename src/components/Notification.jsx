import React, { useEffect } from 'react';
import styles from './Notification.module.css';

export default function Notification({ message, type, onClose }) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [message]);
  if (!message) return null;
  const icons = { success: '✓', error: '✕', info: 'i' };
  return (
    <div className={`${styles.toast} ${styles[type]}`}>
      <span className={styles.icon}>{icons[type] || '•'}</span>
      <span>{message}</span>
    </div>
  );
}