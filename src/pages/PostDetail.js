import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBlog } from '../context/BlogContext';
import './PostDetail.css';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });
}

function renderContent(text) {
  // Simple markdown-like rendering for **bold**
  const lines = text.split('\n');
  return lines.map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g).map((part, j) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={j}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
    return line.trim() === '' ? <br key={i} /> : <p key={i}>{parts}</p>;
  });
}

export default function PostDetail() {
  const { id } = useParams();
  const { getPost, updatePost, deletePost } = useBlog();
  const navigate = useNavigate();
  const post = getPost(id);

  if (!post) {
    return (
      <div className="detail-not-found">
        <h2>Post not found</h2>
        <button onClick={() => navigate('/')}>← Back to posts</button>
      </div>
    );
  }

  const toggleStatus = () => {
    updatePost(post.id, {
      status: post.status === 'draft' ? 'published' : 'draft',
    });
  };

  const handleDelete = () => {
    if (window.confirm('Delete this post? This cannot be undone.')) {
      deletePost(post.id);
      navigate('/');
    }
  };

  const wordCount = post.content.trim().split(/\s+/).length;
  const readTime = Math.max(1, Math.round(wordCount / 200));

  return (
    <div className="detail-page">
      <div className="detail-inner">
        {/* Top bar */}
        <div className="detail-topbar">
          <button className="btn-back-detail" onClick={() => navigate('/')}>
            ← All Posts
          </button>
          <div className="detail-topbar-actions">
            <button className="btn-outline" onClick={toggleStatus}>
              {post.status === 'draft' ? 'Publish' : 'Unpublish'}
            </button>
            <button className="btn-outline" onClick={() => navigate(`/edit/${post.id}`)}>
              Edit
            </button>
            <button className="btn-outline danger" onClick={handleDelete}>
              Delete
            </button>
          </div>
        </div>

        {/* Article */}
        <article className="detail-article">
          <div className="detail-meta-top">
            <span className={`status-pill-lg ${post.status}`}>
              {post.status === 'published' ? '● Published' : '○ Draft'}
            </span>
            <span className="detail-read-time">{readTime} min read · {wordCount} words</span>
          </div>

          <h1 className="detail-title">{post.title}</h1>

          <div className="detail-dates">
            <span>Written {formatDate(post.createdAt)}</span>
            {post.updatedAt !== post.createdAt && (
              <span className="updated-at">· Updated {formatDate(post.updatedAt)}</span>
            )}
          </div>

          {post.tags?.length > 0 && (
            <div className="detail-tags">
              {post.tags.map((tag) => (
                <span key={tag} className="tag">#{tag}</span>
              ))}
            </div>
          )}

          <div className="detail-divider" />

          <div className="detail-content">
            {renderContent(post.content)}
          </div>
        </article>
      </div>
    </div>
  );
}
