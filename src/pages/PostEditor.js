import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useBlog } from '../context/BlogContext';
import './PostEditor.css';

export default function PostEditor() {
  const { id } = useParams();
  const { addPost, updatePost, getPost } = useBlog();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    title: '',
    content: '',
    status: 'draft',
    tags: '',
  });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (isEdit) {
      const post = getPost(id);
      if (post) {
        setForm({
          title: post.title,
          content: post.content,
          status: post.status,
          tags: post.tags?.join(', ') || '',
        });
      } else {
        navigate('/');
      }
    }
  }, [id, isEdit, getPost, navigate]);

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required.';
    if (!form.content.trim()) e.content = 'Content is required.';
    return e;
  };

  const parseTags = (str) =>
    str
      .split(',')
      .map((t) => t.trim().toLowerCase().replace(/^#/, ''))
      .filter(Boolean);

  const handleSave = (status) => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const data = { ...form, status, tags: parseTags(form.tags) };

    if (isEdit) {
      updatePost(id, data);
    } else {
      const newPost = addPost(data);
      navigate(`/post/${newPost.id}`, { replace: true });
      return;
    }

    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const wordCount = form.content.trim()
    ? form.content.trim().split(/\s+/).length
    : 0;

  return (
    <div className="editor-page">
      <div className="editor-inner">
        {/* Toolbar */}
        <div className="editor-toolbar">
          <button className="btn-back" onClick={() => navigate(-1)}>
            ← Back
          </button>
          <h1 className="editor-heading">
            {isEdit ? 'Edit Post' : 'New Post'}
          </h1>
          <div className="editor-actions">
            <button
              className="btn-secondary"
              onClick={() => handleSave('draft')}
            >
              Save Draft
            </button>
            <button
              className="btn-primary-solid"
              onClick={() => handleSave('published')}
            >
              {form.status === 'published' ? 'Update' : 'Publish'}
            </button>
          </div>
        </div>

        {saved && (
          <div className="toast">✓ Post saved successfully</div>
        )}

        {/* Form */}
        <div className="editor-form">
          {/* Status selector */}
          <div className="status-toggle">
            <span className="field-label">Status</span>
            <div className="toggle-group">
              {['draft', 'published'].map((s) => (
                <button
                  key={s}
                  className={`toggle-btn ${form.status === s ? 'active ' + s : ''}`}
                  onClick={() => setForm({ ...form, status: s })}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Title */}
          <div className={`field-group ${errors.title ? 'has-error' : ''}`}>
            <label className="field-label" htmlFor="title">
              Post Title <span className="req">*</span>
            </label>
            <input
              id="title"
              className="field-input title-input"
              type="text"
              placeholder="Give your post a compelling title…"
              value={form.title}
              onChange={(e) => {
                setForm({ ...form, title: e.target.value });
                if (errors.title) setErrors({ ...errors, title: null });
              }}
            />
            {errors.title && <span className="field-error">{errors.title}</span>}
          </div>

          {/* Content */}
          <div className={`field-group ${errors.content ? 'has-error' : ''}`}>
            <label className="field-label" htmlFor="content">
              Content <span className="req">*</span>
            </label>
            <textarea
              id="content"
              className="field-input content-textarea"
              placeholder="Start writing your post here…"
              value={form.content}
              onChange={(e) => {
                setForm({ ...form, content: e.target.value });
                if (errors.content) setErrors({ ...errors, content: null });
              }}
            />
            <span className="word-count">{wordCount} words</span>
            {errors.content && <span className="field-error">{errors.content}</span>}
          </div>

          {/* Tags */}
          <div className="field-group">
            <label className="field-label" htmlFor="tags">
              Tags <span className="optional">(comma-separated)</span>
            </label>
            <input
              id="tags"
              className="field-input"
              type="text"
              placeholder="e.g. writing, tips, productivity"
              value={form.tags}
              onChange={(e) => setForm({ ...form, tags: e.target.value })}
            />
            {form.tags && (
              <div className="tags-preview">
                {form.tags.split(',').filter(t => t.trim()).map((t, i) => (
                  <span key={i} className="tag-preview">#{t.trim().toLowerCase()}</span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
