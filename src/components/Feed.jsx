import React, { useState, useRef, useEffect } from 'react';
import { Box, Typography, Button, CircularProgress, Alert } from '@mui/material';
import { mockPosts } from '../data/mockPosts';
import { useAuth } from '../contexts/AuthContext';
import PostCard from './PostCard';
import { Scrollbar } from 'smooth-scrollbar-react';
import apiService from '../services/api';
import { usePosts } from '../contexts/PostContext';

export default function Feed() {
  const { user } = useAuth();
  const { posts, setPosts } = usePosts();
  const [feedPosts, setFeedPosts] = useState([]);
  const [focusIdx, setFocusIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const scrollListRef = useRef();

  useEffect(() => {
    if (posts.length > 0) {
      setFeedPosts(posts);
      setLoading(false);
    } else {
      fetchPosts();
    }
  }, [posts]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const data = await apiService.getPosts();
      const allPosts = [...posts, ...data];
      setPosts(allPosts);
      setFeedPosts(allPosts);
    } catch (err) {
      setError(err.message);
      const fallbackPosts = mockPosts.slice(0, 5);
      setPosts(fallbackPosts);
      setFeedPosts(fallbackPosts);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    fetchPosts();
    setFocusIdx(0);
  };

  const handleLike = async (postId) => {
    try {
      const result = await apiService.likePost(postId);
      setFeedPosts(feedPosts.map(post => 
        (post._id || post.id) === postId 
          ? { ...post, likes: Array(result.likes).fill(null), isLiked: result.isLiked }
          : post
      ));
    } catch (err) {
      console.error('Error liking post:', err);
    }
  };

  // Scroll focus logic
  useEffect(() => {
    const handleScroll = () => {
      if (!scrollListRef.current) return;
      const container = scrollListRef.current;
      const items = Array.from(container.querySelectorAll('.js-scroll-list-item'));
      let minDist = Infinity;
      let focus = 0;
      const containerRect = container.getBoundingClientRect();
      const containerTop = containerRect.top;
      const containerHeight = containerRect.height;
      const containerCenter = containerTop + containerHeight / 2;
      items.forEach((item, idx) => {
        const rect = item.getBoundingClientRect();
        const itemCenter = rect.top + rect.height / 2;
        const dist = Math.abs(itemCenter - containerCenter);
        if (dist < minDist) {
          minDist = dist;
          focus = idx;
        }
      });
      setFocusIdx(focus);
    };
    const container = scrollListRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll, { passive: true });
    }
    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll);
      }
    };
  }, [feedPosts]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight={400}>
        <CircularProgress color="success" />
      </Box>
    );
  }

  if (error && feedPosts.length === 0) {
    return (
      <Box textAlign="center" mt={4}>
        <Alert severity="warning" sx={{ mb: 2 }}>Using demo data - {error}</Alert>
        <Button onClick={handleRefresh} variant="outlined" color="success">Try Again</Button>
      </Box>
    );
  }

  if (!feedPosts.length) {
    return (
      <Box textAlign="center" mt={4}>
        <Typography variant="h6">No posts available. Create the first one!</Typography>
        <Button onClick={handleRefresh} variant="outlined" color="success" sx={{ mt: 2 }}>Refresh</Button>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        width: '100%',
        minHeight: 600,
        background: 'linear-gradient(135deg, #43ea7a 0%, #1db954 100%)',
        borderRadius: 6,
        boxShadow: '0px 7px 46px 0px rgba(0, 0, 0, 0.18)',
        p: { xs: 1, sm: 3 },
        mb: 3,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Box display="flex" justifyContent="flex-end" alignItems="center" mb={2}>
        <Button
          onClick={handleRefresh}
          variant="contained"
          color="success"
          sx={{
            fontWeight: 600,
            fontSize: 16,
            borderRadius: 3,
            boxShadow: '0 2px 12px #1db95444',
            transition: 'background 0.2s, color 0.2s, transform 0.15s',
            mt: 0,
            mb: 0,
            px: 3,
            py: 1.2,
            position: 'absolute',
            right: 24,
            top: 16,
            zIndex: 2,
            background: 'linear-gradient(90deg, #43ea7a 0%, #1db954 100%)',
            '&:hover': {
              background: 'linear-gradient(90deg, #1db954 0%, #43ea7a 100%)',
              color: '#fff',
              transform: 'scale(1.06)',
            },
          }}
        >
          Refresh
        </Button>
      </Box>
      <Scrollbar
        style={{
          width: '100%',
          maxWidth: 700,
          margin: '0 auto',
          height: 540,
          background: 'rgba(255,255,255,0.10)',
          borderRadius: 4,
          boxShadow: '0px 7px 46px 0px rgba(0, 0, 0, 0.10)',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          padding: 24,
        }}
        alwaysShowTracks={false}
        renderByPixels={true}
        continuousScrolling={true}
        thumbMinSize={20}
        ref={el => {
          // Scrollbar provides a div as the first child
          if (el && el.containerEl) {
            scrollListRef.current = el.containerEl;
          }
        }}
      >
        {feedPosts.map((post, idx) => {
          let className = 'scroll-list__item js-scroll-list-item';
          if (idx === focusIdx) className += ' item-focus';
          else if (idx === focusIdx + 1) className += ' item-next';
          else if (idx < focusIdx) className += ' item-hide';
          return (
            <Box
              key={post._id || post.id}
              className={className}
              sx={{
                mb: 3,
                transition: 'all 0.45s cubic-bezier(.4,2,.3,1)',
              }}
            >
              <PostCard post={post} onLike={() => handleLike(post._id || post.id)} />
            </Box>
          );
        })}
      </Scrollbar>
    </Box>
  );
} 