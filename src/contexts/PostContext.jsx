import React, { createContext, useContext, useState, useEffect } from 'react';
import apiService from '../services/api';

const PostContext = createContext();

export function PostProvider({ children }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    loadSavedPosts();
  }, []);

  const addPost = (newPost) => {
    setPosts(prev => [newPost, ...prev]);
  };

  const createPost = async (postData) => {
    const newPost = await apiService.createPost(postData);
    addPost(newPost);
    // Save to localStorage for persistence
    const savedPosts = JSON.parse(localStorage.getItem('ecolink_posts') || '[]');
    savedPosts.unshift(newPost);
    localStorage.setItem('ecolink_posts', JSON.stringify(savedPosts));
    return newPost;
  };

  const loadSavedPosts = () => {
    const savedPosts = JSON.parse(localStorage.getItem('ecolink_posts') || '[]');
    if (savedPosts.length > 0) {
      setPosts(savedPosts);
    }
  };

  return (
    <PostContext.Provider value={{ posts, setPosts, addPost, createPost, loadSavedPosts }}>
      {children}
    </PostContext.Provider>
  );
}

export const usePosts = () => useContext(PostContext);