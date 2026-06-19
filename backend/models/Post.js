import admin from 'firebase-admin';

class PostService {
  constructor() {
    this.collection = 'posts';
  }

  async create(postData) {
    const db = admin.firestore();
    
    const newPost = {
      headline: postData.headline.trim(),
      content: postData.content,
      image: postData.image || '',
      author: postData.author,
      likes: [],
      comments: [],
      aiSuggestions: postData.aiSuggestions || '',
      ecoScore: Math.max(0, Math.min(100, postData.ecoScore || 0)),
      category: postData.category || 'general',
      location: postData.location || '',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    };
    
    const docRef = await db.collection(this.collection).add(newPost);
    return { id: docRef.id, ...newPost };
  }

  async getAll(limit = 20) {
    const db = admin.firestore();
    const snapshot = await db.collection(this.collection)
      .orderBy('createdAt', 'desc')
      .limit(limit)
      .get();
    
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  async addLike(postId, userId) {
    const db = admin.firestore();
    const postRef = db.collection(this.collection).doc(postId);
    
    await postRef.update({
      likes: admin.firestore.FieldValue.arrayUnion(userId),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });
  }

  async addComment(postId, commentData) {
    const db = admin.firestore();
    const postRef = db.collection(this.collection).doc(postId);
    
    const comment = {
      ...commentData,
      createdAt: new Date()
    };
    
    await postRef.update({
      comments: admin.firestore.FieldValue.arrayUnion(comment),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });
  }
}

export default new PostService();