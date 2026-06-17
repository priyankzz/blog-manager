import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BlogProvider } from './context/BlogContext';
import { ProfileProvider } from './context/ProfileContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import PostEditor from './pages/PostEditor';
import PostDetail from './pages/PostDetail';
import Profile from './pages/Profile';
import './index.css';

export default function App() {
  return (
    <ProfileProvider>
      <BlogProvider>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/new" element={<PostEditor />} />
            <Route path="/edit/:id" element={<PostEditor />} />
            <Route path="/post/:id" element={<PostDetail />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </Router>
      </BlogProvider>
    </ProfileProvider>
  );
}
