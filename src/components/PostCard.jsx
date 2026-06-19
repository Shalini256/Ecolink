import React, { useState } from 'react';
import { Card, CardMedia, CardContent, CardActions, Typography, Avatar, Box, Button, Chip, TextField, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import NatureIcon from '@mui/icons-material/Nature';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import CommentIcon from '@mui/icons-material/Comment';

export default function PostCard({ post, onLike }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(Array.isArray(post.likes) ? post.likes.length : post.likes || 0);
  const [commentCount, setCommentCount] = useState(Array.isArray(post.comments) ? post.comments.length : post.comments || 0);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState([]);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(prev => liked ? prev - 1 : prev + 1);
    if (onLike) onLike();
  };

  const handleComment = () => {
    if (newComment.trim()) {
      setComments([...comments, { text: newComment, user: 'You', time: 'now' }]);
      setCommentCount(prev => prev + 1);
      setNewComment('');
    }
  };
  return (
    <Card
      className="glass-card"
      sx={{
        mb: 2,
        borderLeft: '7px solid #43ea7a',
        background: 'rgba(255,255,255,0.18)',
        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.18)',
        borderRadius: 4,
        animation: 'fadeInScale 0.7s',
        transition: 'box-shadow 0.3s, border 0.3s',
        '&:hover': {
          boxShadow: '0 12px 32px 0 #1db95444',
          borderLeft: '10px solid #1db954',
          transform: 'scale(1.025)',
        },
      }}
    >
      <CardMedia
        component="img"
        height="180"
        image={post.image || (
          post.category === 'recycling' ? 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=400&q=80' :
          post.category === 'energy' ? 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=400&q=80' :
          post.category === 'transportation' ? 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=400&q=80' :
          post.category === 'gardening' ? 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=400&q=80' :
          'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=400&q=80'
        )}
        alt={post.headline}
        sx={{ 
          borderRadius: '4px 4px 0 0', 
          objectFit: 'cover',
          position: 'relative'
        }}
      />
      
      {/* Category Badge */}
      {post.category && (
        <Box 
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            bgcolor: 'rgba(0,0,0,0.7)',
            color: 'white',
            px: 1,
            py: 0.5,
            borderRadius: 1,
            fontSize: '0.75rem',
            textTransform: 'capitalize'
          }}
        >
          {post.category}
        </Box>
      )}
      <CardContent>
        <Typography variant="h6" sx={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, color: '#1db954', mb: 0.5 }}>
          {post.headline}
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={1} sx={{ fontFamily: 'Outfit, Roboto, sans-serif' }}>
          {post.content}
        </Typography>
        
        {post.ecoScore && (
          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <Chip 
              icon={<NatureIcon />} 
              label={`Eco Score: ${post.ecoScore}/100`} 
              color={post.ecoScore > 70 ? 'success' : post.ecoScore > 40 ? 'warning' : 'error'}
              size="small"
            />
          </Box>
        )}
        
        {post.aiSuggestions && (
          <Box sx={{ bgcolor: '#f0f8ff', p: 1, borderRadius: 1, mb: 1 }}>
            <Box display="flex" alignItems="center" mb={0.5}>
              <AutoAwesomeIcon color="primary" sx={{ fontSize: 16, mr: 0.5 }} />
              <Typography variant="caption" color="primary" fontWeight={600}>AI Suggestion</Typography>
            </Box>
            <Typography variant="caption" color="text.secondary">
              {post.aiSuggestions}
            </Typography>
          </Box>
        )}
        
        <Box display="flex" alignItems="center" gap={1} mt={1}>
          <Avatar src={(post.author?.photoURL || post.author)} sx={{ width: 28, height: 28, border: '2px solid #43ea7a' }} />
          <Typography variant="caption" sx={{ fontWeight: 600, color: '#1e3c72' }}>
            {post.author?.name || post.author || 'Anonymous'}
          </Typography>
          <Typography variant="caption" sx={{ ml: 2, color: '#007a3d', fontWeight: 500 }}>
            {post.createdAt ? new Date(post.createdAt).toLocaleDateString() : post.date}
          </Typography>
        </Box>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2, pt: 0 }}>
        <Button
          size="small"
          color={liked ? 'error' : 'success'}
          onClick={handleLike}
          startIcon={liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          sx={{
            fontWeight: 600,
            borderRadius: 2,
            background: liked ? 'linear-gradient(90deg, #ff6b6b 0%, #ee5a52 100%)' : 'linear-gradient(90deg, #43ea7a 0%, #1db954 100%)',
            color: '#fff',
            boxShadow: '0 2px 8px #1db95444',
            transition: 'all 0.2s',
            '&:hover': {
              transform: 'scale(1.08)',
            },
          }}
        >
          {likeCount}
        </Button>
        <Button
          size="small"
          color="primary"
          onClick={() => setShowComments(true)}
          startIcon={<CommentIcon />}
          sx={{
            fontWeight: 600,
            borderRadius: 2,
            background: 'linear-gradient(90deg, #2196f3 0%, #1976d2 100%)',
            color: '#fff',
            boxShadow: '0 2px 8px #2196f344',
            transition: 'all 0.2s',
            '&:hover': {
              transform: 'scale(1.08)',
            },
          }}
        >
          {commentCount}
        </Button>
        
        <Dialog open={showComments} onClose={() => setShowComments(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Comments</DialogTitle>
          <DialogContent>
            {comments.length === 0 ? (
              <Typography color="text.secondary" textAlign="center" py={2}>
                No comments yet. Be the first to comment!
              </Typography>
            ) : (
              comments.map((comment, index) => (
                <Box key={index} mb={2} p={2} bgcolor="#f5f5f5" borderRadius={2}>
                  <Typography variant="body2" fontWeight={600}>{comment.user}</Typography>
                  <Typography variant="body2">{comment.text}</Typography>
                  <Typography variant="caption" color="text.secondary">{comment.time}</Typography>
                </Box>
              ))
            )}
            <Box mt={2}>
              <TextField
                fullWidth
                multiline
                rows={2}
                placeholder="Write a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                variant="outlined"
              />
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setShowComments(false)}>Cancel</Button>
            <Button onClick={handleComment} variant="contained" disabled={!newComment.trim()}>
              Post Comment
            </Button>
          </DialogActions>
        </Dialog>
      </CardActions>
    </Card>
  );
} 