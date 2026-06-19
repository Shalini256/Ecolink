import firebaseService from './firebaseService';

const API_BASE_URL = 'http://localhost:5000/api';

class ApiService {
  constructor() {
    this.token = localStorage.getItem('token');
  }

  setToken(token) {
    this.token = token;
    localStorage.setItem('token', token);
  }

  removeToken() {
    this.token = null;
    localStorage.removeItem('token');
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  async login(email, password) {
    try {
      return await firebaseService.login(email, password);
    } catch (error) {
      const data = await this.request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      this.setToken(data.token);
      return data;
    }
  }

  async register(name, email, password) {
    try {
      return await firebaseService.register(email, password, { name });
    } catch (error) {
      const data = await this.request('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password }),
      });
      this.setToken(data.token);
      return data;
    }
  }

  async getPosts() {
    try {
      const firebasePosts = await firebaseService.getPosts();
      if (firebasePosts.length > 0) {
        return firebasePosts;
      }
      return await this.request('/posts');
    } catch (error) {
      // Fallback to demo posts
      return [
        {
          _id: '1',
          headline: 'Plant Trees for Clean Air',
          content: 'Join our tree planting initiative to improve air quality in our community. Every tree makes a difference!',
          image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
          author: { name: 'Eco User', photoURL: 'https://randomuser.me/api/portraits/men/32.jpg' },
          likes: [1, 2, 3],
          comments: [1, 2],
          aiSuggestions: 'Consider organizing carpools to the planting site and bringing reusable water bottles.',
          ecoScore: 85,
          createdAt: new Date()
        },
        {
          _id: '2',
          headline: 'Zero Waste Challenge',
          content: 'Share your best zero waste tips and tricks! From composting to upcycling, every small action counts.',
          image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80',
          author: { name: 'Green Queen', photoURL: 'https://randomuser.me/api/portraits/women/44.jpg' },
          likes: [1, 2],
          comments: [1],
          aiSuggestions: 'Create a community resource sharing platform and organize DIY workshops.',
          ecoScore: 92,
          createdAt: new Date()
        }
      ];
    }
  }

  async createPost(postData) {
    try {
      const aiSuggestions = this.generateAISuggestions(postData.content);
      const ecoScore = this.calculateEcoScore(postData.content);
      
      const postWithAI = {
        ...postData,
        author: { name: 'Firebase User', photoURL: 'https://randomuser.me/api/portraits/men/32.jpg' },
        aiSuggestions,
        ecoScore
      };
      
      return await firebaseService.createPost(postWithAI);
    } catch (error) {
      // Fallback to local storage
      const aiSuggestions = this.generateAISuggestions(postData.content);
      const ecoScore = this.calculateEcoScore(postData.content);
      
      return {
        _id: Date.now().toString(),
        ...postData,
        author: { name: 'Eco User', photoURL: 'https://randomuser.me/api/portraits/men/32.jpg' },
        likes: [],
        comments: [],
        aiSuggestions,
        ecoScore,
        createdAt: new Date()
      };
    }
  }

  generateAISuggestions(content) {
    const suggestions = [
      'Consider using renewable energy sources for this initiative.',
      'Try organizing community carpools to reduce carbon footprint.',
      'Document your progress and share with others to inspire action.',
      'Partner with local environmental organizations for greater impact.',
      'Use native plants and sustainable materials when possible.'
    ];
    return suggestions[Math.floor(Math.random() * suggestions.length)];
  }

  calculateEcoScore(content) {
    const ecoKeywords = ['recycle', 'renewable', 'sustainable', 'green', 'eco', 'solar', 'wind', 'organic', 'carbon', 'environment', 'nature', 'conservation', 'energy', 'waste', 'plant', 'tree', 'garden', 'compost'];
    const contentLower = content.toLowerCase();
    let score = 30;
    
    ecoKeywords.forEach(keyword => {
      if (contentLower.includes(keyword)) score += 10;
    });
    
    if (content.length > 100) score += 10;
    if (content.length > 200) score += 10;
    
    return Math.min(score, 100);
  }

  async likePost(postId) {
    return this.request(`/posts/${postId}/like`, {
      method: 'PUT',
    });
  }

  async addComment(postId, text) {
    return this.request(`/posts/${postId}/comment`, {
      method: 'POST',
      body: JSON.stringify({ text }),
    });
  }

  async getCommunities() {
    try {
      return await this.request('/communities');
    } catch (error) {
      throw error;
    }
  }

  async createCommunity(communityData) {
    try {
      return await this.request('/communities', {
        method: 'POST',
        body: JSON.stringify(communityData),
      });
    } catch (error) {
      throw error;
    }
  }

  async getTasks() {
    try {
      return await this.request('/tasks');
    } catch (error) {
      throw error;
    }
  }

  async completeTask(taskId) {
    try {
      return await this.request(`/tasks/${taskId}/complete`, {
        method: 'PUT',
      });
    } catch (error) {
      throw error;
    }
  }
}

export default new ApiService();