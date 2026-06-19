import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import admin from 'firebase-admin';
import connectDB from './config/database.js';

dotenv.config();

// Initialize Firebase
const db = await connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Mock data for demo
const mockUser = {
  _id: '1',
  name: 'Eco User',
  email: 'eco@ecolink.com',
  photoURL: 'https://randomuser.me/api/portraits/men/32.jpg',
  credits: 100
};

let mockPosts = [
  {
    _id: '1',
    headline: 'Plant Trees for Clean Air',
    content: 'Join our tree planting initiative to improve air quality in our community.',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    author: { name: 'Eco User', photoURL: 'https://randomuser.me/api/portraits/men/32.jpg' },
    likes: [],
    comments: [],
    aiSuggestions: 'Consider organizing carpools and using native species.',
    ecoScore: 85,
    createdAt: new Date()
  }
];

console.log('🔥 Backend connected to Firebase Firestore');
console.log('📊 Project ID: ecolink-25afd');

// Middleware
app.use(cors());
app.use(express.json());

// Mock API routes
app.post('/api/auth/login', (req, res) => {
  res.json({ ...mockUser, token: 'demo-token' });
});

app.post('/api/auth/register', (req, res) => {
  const { name, email } = req.body;
  res.json({ ...mockUser, name, email, token: 'demo-token' });
});

app.get('/api/posts', async (req, res) => {
  try {
    const posts = await db.collection('posts')
      .orderBy('createdAt', 'desc')
      .limit(20)
      .get();
    
    const postsData = posts.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(postsData.length > 0 ? postsData : mockPosts);
  } catch (error) {
    console.error('Firebase error:', error);
    res.json(mockPosts);
  }
});

app.post('/api/posts', async (req, res) => {
  try {
    const newPost = {
      ...req.body,
      author: { name: 'Eco User', photoURL: 'https://randomuser.me/api/portraits/men/32.jpg' },
      likes: [],
      comments: [],
      aiSuggestions: 'Great eco-friendly initiative! Consider sharing progress updates.',
      ecoScore: Math.floor(Math.random() * 40) + 60,
      createdAt: new Date()
    };
    
    const docRef = await db.collection('posts').add(newPost);
    const savedPost = { id: docRef.id, ...newPost };
    res.json(savedPost);
  } catch (error) {
    console.error('Firebase error:', error);
    const fallbackPost = {
      _id: Date.now().toString(),
      ...req.body,
      author: { name: 'Eco User', photoURL: 'https://randomuser.me/api/portraits/men/32.jpg' },
      likes: [],
      comments: [],
      createdAt: new Date()
    };
    res.json(fallbackPost);
  }
});

app.put('/api/posts/:id/like', (req, res) => {
  res.json({ likes: Math.floor(Math.random() * 10) + 1, isLiked: true });
});

app.get('/api/communities', async (req, res) => {
  try {
    const communities = await db.collection('communities')
      .orderBy('createdAt', 'desc')
      .get();
    
    const communitiesData = communities.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(communitiesData);
  } catch (error) {
    console.error('Firebase error:', error);
    res.status(500).json({ error: 'Failed to fetch communities' });
  }
});

app.post('/api/communities', async (req, res) => {
  try {
    const newCommunity = {
      ...req.body,
      createdAt: new Date()
    };
    
    const docRef = await db.collection('communities').add(newCommunity);
    const savedCommunity = { id: docRef.id, ...newCommunity };
    res.json(savedCommunity);
  } catch (error) {
    console.error('Firebase error:', error);
    res.status(500).json({ error: 'Failed to create community' });
  }
});

app.get('/api/tasks', async (req, res) => {
  try {
    const tasks = await db.collection('tasks')
      .orderBy('createdAt', 'desc')
      .get();
    
    const tasksData = tasks.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(tasksData);
  } catch (error) {
    console.error('Firebase error:', error);
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

app.put('/api/tasks/:id/complete', async (req, res) => {
  try {
    const taskRef = db.collection('tasks').doc(req.params.id);
    await taskRef.update({
      completedBy: admin.firestore.FieldValue.arrayUnion(req.body.userId || '1'),
      completedAt: new Date()
    });
    res.json({ success: true });
  } catch (error) {
    console.error('Firebase error:', error);
    res.status(500).json({ error: 'Failed to complete task' });
  }
});

app.get('/', (req, res) => {
  res.json({ message: 'EcoLink API is running!' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});