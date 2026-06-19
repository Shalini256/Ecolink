import Post from '../models/Post.js';
import User from '../models/User.js';
import { generateAISuggestions, calculateEcoScore } from '../services/aiService.js';

export const createPost = async (req, res) => {
  try {
    const { headline, content, image } = req.body;
    
    // Generate AI suggestions and eco score
    const aiSuggestions = await generateAISuggestions(content);
    const ecoScore = await calculateEcoScore(content);

    const post = await Post.create({
      headline,
      content,
      image,
      author: req.user._id,
      aiSuggestions,
      ecoScore
    });

    await User.findByIdAndUpdate(req.user._id, {
      $push: { posts: post._id },
      $inc: { credits: 10 } // Award credits for posting
    });

    const populatedPost = await Post.findById(post._id).populate('author', 'name photoURL');
    
    res.status(201).json(populatedPost);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('author', 'name photoURL')
      .sort({ createdAt: -1 })
      .limit(20);
    
    res.json(posts);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const isLiked = post.likes.includes(req.user._id);
    
    if (isLiked) {
      post.likes = post.likes.filter(id => id.toString() !== req.user._id.toString());
    } else {
      post.likes.push(req.user._id);
    }

    await post.save();
    res.json({ likes: post.likes.length, isLiked: !isLiked });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const addComment = async (req, res) => {
  try {
    const { text } = req.body;
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    post.comments.push({
      user: req.user._id,
      text
    });

    await post.save();
    const populatedPost = await Post.findById(post._id)
      .populate('comments.user', 'name photoURL');
    
    res.json(populatedPost.comments);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};