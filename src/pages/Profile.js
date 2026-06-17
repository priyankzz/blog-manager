import React, { useState, useRef } from 'react';
import { useProfile } from '../context/ProfileContext';
import { useBlog } from '../context/BlogContext';
import './Profile.css';

export default function Profile() {
  const { profile, updateProfile } = useProfile();
  const { posts } = useBlog();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ...profile, social: { ...profile.social } });
  const [saved, setSaved] = useState(false);
  const fileRef = useRef();

  // Stats
  const totalPosts = posts.length;
  const published = posts.filter((p) => p.status === 'published').length;
  const drafts = posts.filter((p) => p.status === 'draft').length;
  const totalWords = posts.reduce((acc, p) => {
    const count = p.content?.trim().split(/\s+/).length || 0;
    return acc + count;
  }, 0);
  const avgWords = totalPosts ? Math.round(totalWords / totalPosts) : 0;

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setForm((f) => ({ ...f, photo: ev.target.result }));
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    updateProfile(form);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleCancel = () => {
    setForm({ ...profile, social: { ...profile.social } });
    setEditing(false);
  };

  const initials = profile.name
    ? profile.name.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2)
    : 'ME';

  return (
    <div className="profile-page">
      <div className="profile-inner">

        {/* Header */}
        <div className="profile-header">
          <h1 className="profile-heading">My Profile</h1>
          {!editing && (
            <button className="btn-edit" onClick={() => setEditing(true)}>
              Edit Profile
            </button>
          )}
        </div>

        {saved && <div className="toast-success">✓ Profile saved successfully</div>}

        {/* Card */}
        <div className="profile-card">
          {/* Avatar */}
          <div className="avatar-section">
            <div className="avatar-wrap">
              {(editing ? form.photo : profile.photo) ? (
                <img
                  src={editing ? form.photo : profile.photo}
                  alt="Profile"
                  className="avatar-img"
                />
              ) : (
                <div className="avatar-initials">{initials}</div>
              )}
              {editing && (
                <button className="avatar-overlay" onClick={() => fileRef.current.click()}>
                  Change
                </button>
              )}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handlePhotoChange}
            />
            {editing && (
              <button className="btn-photo-upload" onClick={() => fileRef.current.click()}>
                Upload Photo
              </button>
            )}
          </div>

          {/* Info */}
          {editing ? (
            <div className="edit-form">
              <div className="field-group">
                <label className="field-label">Full Name</label>
                <input
                  className="field-input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                />
              </div>

              <div className="field-group">
                <label className="field-label">Bio</label>
                <textarea
                  className="field-input bio-textarea"
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  placeholder="Tell readers about yourself…"
                />
              </div>

              <div className="social-section">
                <p className="field-label">Social Links</p>
                {[
                  { key: 'twitter', label: 'Twitter / X', placeholder: 'https://twitter.com/yourhandle' },
                  { key: 'linkedin', label: 'LinkedIn', placeholder: 'https://linkedin.com/in/yourname' },
                  { key: 'website', label: 'Website', placeholder: 'https://yoursite.com' },
                  { key: 'instagram', label: 'Instagram', placeholder: 'https://instagram.com/yourhandle' },
                ].map(({ key, label, placeholder }) => (
                  <div className="field-group" key={key}>
                    <label className="field-sublabel">{label}</label>
                    <input
                      className="field-input"
                      value={form.social[key]}
                      onChange={(e) =>
                        setForm({ ...form, social: { ...form.social, [key]: e.target.value } })
                      }
                      placeholder={placeholder}
                    />
                  </div>
                ))}
              </div>

              <div className="edit-actions">
                <button className="btn-cancel" onClick={handleCancel}>Cancel</button>
                <button className="btn-save" onClick={handleSave}>Save Changes</button>
              </div>
            </div>
          ) : (
            <div className="view-info">
              <h2 className="profile-name">{profile.name || 'Your Name'}</h2>
              <p className="profile-bio">{profile.bio || 'Add a bio to introduce yourself.'}</p>

              {/* Social links */}
              {Object.values(profile.social).some(Boolean) && (
                <div className="social-links">
                  {profile.social.website && (
                    <a href={profile.social.website} target="_blank" rel="noreferrer" className="social-link">
                      🌐 Website
                    </a>
                  )}
                  {profile.social.twitter && (
                    <a href={profile.social.twitter} target="_blank" rel="noreferrer" className="social-link">
                      𝕏 Twitter
                    </a>
                  )}
                  {profile.social.linkedin && (
                    <a href={profile.social.linkedin} target="_blank" rel="noreferrer" className="social-link">
                      in LinkedIn
                    </a>
                  )}
                  {profile.social.instagram && (
                    <a href={profile.social.instagram} target="_blank" rel="noreferrer" className="social-link">
                      📸 Instagram
                    </a>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Writing Stats */}
        <div className="stats-section">
          <h2 className="stats-heading">Writing Stats</h2>
          <div className="stats-grid">
            <div className="stat-box">
              <span className="stat-number">{totalPosts}</span>
              <span className="stat-label">Total Posts</span>
            </div>
            <div className="stat-box">
              <span className="stat-number published">{published}</span>
              <span className="stat-label">Published</span>
            </div>
            <div className="stat-box">
              <span className="stat-number draft">{drafts}</span>
              <span className="stat-label">Drafts</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">{totalWords.toLocaleString()}</span>
              <span className="stat-label">Words Written</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">{avgWords.toLocaleString()}</span>
              <span className="stat-label">Avg. Words / Post</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">
                {totalWords ? Math.round(totalWords / 200) : 0}
              </span>
              <span className="stat-label">Total Read Mins</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
