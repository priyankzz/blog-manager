import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const BlogContext = createContext();

const SAMPLE_POSTS = [
  {
    id: uuidv4(),
    title: 'Getting Started with Freelance Writing',
    content: `Freelance writing is one of the most flexible and rewarding careers you can pursue. In this post, I'll walk you through the essential steps to kickstart your journey.\n\nFirst, identify your niche. Whether it's tech, travel, finance, or lifestyle — picking a focus helps you build credibility faster.\n\nNext, build a simple portfolio. Even three to five strong samples can open doors with clients. Use platforms like Medium or your own site to showcase your voice.\n\nFinally, start pitching. Don't wait for clients to come to you — reach out proactively with a short, personalized pitch that shows you've read their content.`,
    status: 'published',
    tags: ['freelance', 'writing', 'career'],
    createdAt: new Date('2024-11-10').toISOString(),
    updatedAt: new Date('2024-11-12').toISOString(),
  },
  {
    id: uuidv4(),
    title: 'How to Beat Writer\'s Block in 5 Steps',
    content: `Writer's block hits everyone — even the most prolific creators. Here are five techniques that actually work.\n\n1. Set a 10-minute timer and write anything. Quantity over quality in this phase.\n2. Change your environment. A coffee shop or park can spark new ideas.\n3. Read widely outside your niche. Cross-pollination of ideas fuels creativity.\n4. Break the piece into smaller chunks. Tackle just the intro today.\n5. Walk away. Sometimes the best ideas come in the shower.`,
    status: 'published',
    tags: ['productivity', 'writing', 'tips'],
    createdAt: new Date('2024-12-01').toISOString(),
    updatedAt: new Date('2024-12-03').toISOString(),
  },
  {
    id: uuidv4(),
    title: 'My Content Strategy for Q1 2025',
    content: `This is my rough plan for the first quarter. Still working through the details...\n\n- January: Focus on SEO-driven long-form articles\n- February: Launch email newsletter series\n- March: Experiment with short-form video scripts\n\nNeed to research keyword opportunities and finalize the editorial calendar before publishing this.`,
    status: 'draft',
    tags: ['strategy', 'planning', '2025'],
    createdAt: new Date('2024-12-15').toISOString(),
    updatedAt: new Date('2024-12-15').toISOString(),
  },
  {
    id: uuidv4(),
    title: 'The Art of Writing Compelling Headlines',
    content: `Your headline is the gatekeeper — if it doesn't hook readers, the rest of your content goes unread.\n\nHere are the formulas that consistently work:\n\n**Numbers**: "7 Ways to..." promises concrete, digestible value.\n**How-to**: Signals practical, actionable content.\n**Question**: Creates curiosity and invites the reader in.\n\nDraft note: Need to add real examples and A/B testing data here before publishing.`,
    status: 'draft',
    tags: ['copywriting', 'headlines', 'engagement'],
    createdAt: new Date('2025-01-02').toISOString(),
    updatedAt: new Date('2025-01-04').toISOString(),
  },
];

export function BlogProvider({ children }) {
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem('blogforge_posts');
    return saved ? JSON.parse(saved) : SAMPLE_POSTS;
  });

  useEffect(() => {
    localStorage.setItem('blogforge_posts', JSON.stringify(posts));
  }, [posts]);

  const addPost = (postData) => {
    const newPost = {
      id: uuidv4(),
      ...postData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setPosts((prev) => [newPost, ...prev]);
    return newPost;
  };

  const updatePost = (id, postData) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, ...postData, updatedAt: new Date().toISOString() } : p
      )
    );
  };

  const deletePost = (id) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  const getPost = (id) => posts.find((p) => p.id === id);

  return (
    <BlogContext.Provider value={{ posts, addPost, updatePost, deletePost, getPost }}>
      {children}
    </BlogContext.Provider>
  );
}

export function useBlog() {
  return useContext(BlogContext);
}
