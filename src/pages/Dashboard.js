import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBlog } from '../context/BlogContext';
import PostCard from '../components/PostCard';
import './Dashboard.css';

export default function Dashboard() {
  const { posts } = useBlog();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      const matchesFilter = filter === 'all' || p.status === filter;
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q) ||
        p.tags?.some((t) => t.toLowerCase().includes(q));
      return matchesFilter && matchesSearch;
    });
  }, [posts, filter, search]);

  const allCount = posts.length;
  const publishedCount = posts.filter((p) => p.status === 'published').length;
  const draftCount = posts.filter((p) => p.status === 'draft').length;

  return (
    <div className="dashboard">
      <div className="dashboard-inner">
        {/* Hero */}
        <div className="dash-hero">
          <h1 className="dash-title">Your Writing Studio</h1>
          <p className="dash-subtitle">All your drafts and published posts, in one place.</p>
          <button className="btn-primary" onClick={() => navigate('/new')}>
            + New Post
          </button>
        </div>

        {/* Stats */}
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-num">{allCount}</span>
            <span className="stat-label">Total Posts</span>
          </div>
          <div className="stat-card">
            <span className="stat-num published">{publishedCount}</span>
            <span className="stat-label">Published</span>
          </div>
          <div className="stat-card">
            <span className="stat-num draft">{draftCount}</span>
            <span className="stat-label">Drafts</span>
          </div>
        </div>

        {/* Toolbar */}
        <div className="toolbar">
          <div className="search-wrap">
            <span className="search-icon">⌕</span>
            <input
              className="search-input"
              type="text"
              placeholder="Search posts, tags, content…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button className="search-clear" onClick={() => setSearch('')}>✕</button>
            )}
          </div>

          <div className="filter-tabs">
            {['all', 'published', 'draft'].map((f) => (
              <button
                key={f}
                className={`filter-tab ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Post Grid */}
        {filtered.length > 0 ? (
          <div className="posts-grid">
            {filtered.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-icon">📝</span>
            <h3>No posts found</h3>
            <p>
              {search
                ? `No posts match "${search}". Try a different search.`
                : "You haven't written any posts yet. Start with your first one!"}
            </p>
            {!search && (
              <button className="btn-primary" onClick={() => navigate('/new')}>
                Write your first post
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
