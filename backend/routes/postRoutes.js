import express from 'express';
import { createPost, getPosts, likePost, addComment } from '../controllers/postController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(getPosts)
  .post(protect, createPost);

router.put('/:id/like', protect, likePost);
router.post('/:id/comment', protect, addComment);

export default router;