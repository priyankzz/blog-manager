import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useBlog } from '../context/BlogContext';
import { useProfile } from '../context/ProfileContext';
import './Navbar.css';

export default function Navbar() {
  const location = useLocation();
  const { posts } = useBlog();
  const { profile } = useProfile();
  const draftCount = posts.filter((p) => p.status === 'draft').length;

  const initials = profile.name
    ? profile.name.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2)
    : 'ME';

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">✦</span>
          <span className="brand-name">BlogForge</span>
        </Link>

        <nav className="navbar-links">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
            All Posts
          </Link>
          <Link to="/new" className={`nav-link ${location.pathname === '/new' ? 'active' : ''}`}>
            + New Post
          </Link>
        </nav>

        <div className="navbar-right">
          {draftCount > 0 && (
            <span className="draft-badge">{draftCount} draft{draftCount !== 1 ? 's' : ''}</span>
          )}
          <Link to="/profile" className="nav-avatar" title="My Profile">
            {profile.photo ? (
              <img src={profile.photo} alt="Profile" className="nav-avatar-img" />
            ) : (
              <span className="nav-avatar-initials">{initials}</span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
