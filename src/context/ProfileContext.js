import React, { createContext, useContext, useState, useEffect } from 'react';

const ProfileContext = createContext();

const DEFAULT_PROFILE = {
  name: 'Your Name',
  bio: 'Freelance writer passionate about storytelling, productivity, and the art of clear communication.',
  photo: null,
  social: {
    twitter: '',
    linkedin: '',
    website: '',
    instagram: '',
  },
};

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('blogforge_profile');
    return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
  });

  useEffect(() => {
    localStorage.setItem('blogforge_profile', JSON.stringify(profile));
  }, [profile]);

  const updateProfile = (data) => {
    setProfile((prev) => ({ ...prev, ...data }));
  };

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  return useContext(ProfileContext);
}
