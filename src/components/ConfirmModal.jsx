import React from 'react';
import styles from './ConfirmModal.module.css';

export default function ConfirmModal({ isOpen, onConfirm, onCancel, message }) {
  if (!isOpen) return null;
  return (
    <div className={styles.overlay} onClick={onCancel}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.icon}>🗑️</div>
        <h3 className={styles.title}>Confirm Delete</h3>
        <p className={styles.msg}>{message || 'Are you sure you want to delete this feedback?'}</p>
        <div className={styles.actions}>
          <button className={styles.btnConfirm} onClick={onConfirm}>Yes, Delete</button>
          <button className={styles.btnCancel}  onClick={onCancel}>Cancel</button>
        </div>
      </div>
    </div>
  );
}