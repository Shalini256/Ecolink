import dotenv from 'dotenv';
import UserService from './models/User.js';
import PostService from './models/Post.js';
import connectDB from './config/database.js';

dotenv.config();

const seedData = async () => {
  try {
    const db = await connectDB();
    
    // Clear existing data
    const usersSnapshot = await db.collection('users').get();
    const postsSnapshot = await db.collection('posts').get();
    
    const batch = db.batch();
    usersSnapshot.docs.forEach(doc => batch.delete(doc.ref));
    postsSnapshot.docs.forEach(doc => batch.delete(doc.ref));
    await batch.commit();
    
    // Create sample users
    const users = [];
    const userData = [
      {
        name: 'Eco User',
        email: 'eco.user@gmail.com',
        password: 'password123',
        photoURL: 'https://randomuser.me/api/portraits/men/32.jpg',
        credits: 120
      },
      {
        name: 'Green Queen',
        email: 'green.queen@gmail.com',
        password: 'password123',
        photoURL: 'https://randomuser.me/api/portraits/women/44.jpg',
        credits: 85
      },
      {
        name: 'Nature Ninja',
        email: 'nature.ninja@gmail.com',
        password: 'password123',
        photoURL: 'https://randomuser.me/api/portraits/men/45.jpg',
        credits: 200
      }
    ];
    
    for (const user of userData) {
      const createdUser = await UserService.create(user);
      users.push(createdUser);
    }
    
    // Create sample posts
    const postsData = [
      {
        headline: 'Plant a Tree Challenge',
        content: 'Join us in planting trees this weekend! Every tree planted helps reduce carbon dioxide and creates a healthier environment for our community.',
        image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
        author: { name: users[0].name, photoURL: users[0].photoURL },
        aiSuggestions: 'Consider organizing carpools to the planting site and bringing reusable water bottles.',
        ecoScore: 85,
        category: 'gardening'
      },
      {
        headline: 'Beach Cleanup Drive',
        content: 'Let\'s keep our beaches clean and safe for everyone. Bring gloves and reusable bags to collect plastic waste.',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
        author: { name: users[1].name, photoURL: users[1].photoURL },
        aiSuggestions: 'Document waste types collected to raise awareness about marine conservation.',
        ecoScore: 92,
        category: 'recycling'
      },
      {
        headline: 'Zero Waste Tips',
        content: 'Share your best zero waste tips! From composting to upcycling, every small action makes a difference.',
        image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80',
        author: { name: users[0].name, photoURL: users[0].photoURL },
        aiSuggestions: 'Create community workshops on DIY eco-friendly products.',
        ecoScore: 78,
        category: 'general'
      }
    ];
    
    const posts = [];
    for (const post of postsData) {
      const createdPost = await PostService.create(post);
      posts.push(createdPost);
    }
    
    console.log('🔥 Firebase data seeded successfully!');
    console.log(`Created ${users.length} users and ${posts.length} posts`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding Firebase data:', error);
    process.exit(1);
  }
};

seedData();