import React, { useState } from 'react';
import FeedbackCard from './FeedbackCard';
import styles from './FeedbackList.module.css';

export default function FeedbackList({ feedbacks, onEdit, onDelete }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  const categories = ['All', 'Product', 'Service', 'Support', 'Delivery', 'Other'];

  const filtered = feedbacks
    .filter((f) => {
      const matchCat  = filter === 'All' || f.category === filter;
      const matchText = f.name.toLowerCase().includes(search.toLowerCase()) ||
                        f.message.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchText;
    })
    .sort((a, b) => {
      if (sortBy === 'newest')  return b.id - a.id;
      if (sortBy === 'oldest')  return a.id - b.id;
      if (sortBy === 'highest') return b.rating - a.rating;
      if (sortBy === 'lowest')  return a.rating - b.rating;
      return 0;
    });

  return (
    <div className={styles.wrapper}>
      <div className={styles.toolbar}>
        <input type="search" placeholder="Search feedbacks..." value={search}
          onChange={(e) => setSearch(e.target.value)} className={styles.searchInput} />
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className={styles.select}>
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="highest">Highest Rating</option>
          <option value="lowest">Lowest Rating</option>
        </select>
      </div>
      <div className={styles.filters}>
        {categories.map((cat) => (
          <button key={cat}
            className={`${styles.filterBtn} ${filter === cat ? styles.active : ''}`}
            onClick={() => setFilter(cat)}>{cat}</button>
        ))}
      </div>
      <div className={styles.count}>
        Showing <strong>{filtered.length}</strong> of {feedbacks.length} feedbacks
      </div>
      {filtered.length === 0 ? (
        <div className={styles.empty}><span>😶</span><p>No feedbacks found</p></div>
      ) : (
        <div className={styles.list}>
          {filtered.map((f) => (
            <FeedbackCard key={f.id} feedback={f} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
}