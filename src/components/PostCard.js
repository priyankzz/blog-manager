import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useBlog } from '../context/BlogContext';
import './PostCard.css';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });
}

function excerpt(text, len = 120) {
  if (!text) return '';
  const plain = text.replace(/\*\*/g, '');
  return plain.length > len ? plain.slice(0, len).trimEnd() + '…' : plain;
}

export default function PostCard({ post }) {
  const { deletePost, updatePost } = useBlog();
  const navigate = useNavigate();

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm('Delete this post? This cannot be undone.')) {
      deletePost(post.id);
    }
  };

  const toggleStatus = (e) => {
    e.stopPropagation();
    updatePost(post.id, {
      status: post.status === 'draft' ? 'published' : 'draft',
    });
  };

  return (
    <article className="post-card" onClick={() => navigate(`/post/${post.id}`)}>
      <div className="card-header">
        <span className={`status-pill ${post.status}`}>
          {post.status === 'published' ? '● Published' : '○ Draft'}
        </span>
        <span className="card-date">{formatDate(post.updatedAt)}</span>
      </div>

      <h2 className="card-title">{post.title}</h2>
      <p className="card-excerpt">{excerpt(post.content)}</p>

      {post.tags?.length > 0 && (
        <div className="card-tags">
          {post.tags.map((tag) => (
            <span key={tag} className="tag">#{tag}</span>
          ))}
        </div>
      )}

      <div className="card-actions" onClick={(e) => e.stopPropagation()}>
        <button className="btn-ghost" onClick={() => navigate(`/edit/${post.id}`)}>
          Edit
        </button>
        <button className="btn-ghost" onClick={toggleStatus}>
          {post.status === 'draft' ? 'Publish' : 'Unpublish'}
        </button>
        <button className="btn-ghost danger" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </article>
  );
}
