import admin from 'firebase-admin';

class CommunityService {
  constructor() {
    this.collection = 'communities';
    this.validCategories = ['recycling', 'energy', 'transportation', 'gardening', 'general'];
  }

  async create(communityData) {
    const db = admin.firestore();
    
    const newCommunity = {
      name: communityData.name.trim(),
      description: communityData.description,
      image: communityData.image || '',
      creator: communityData.creator,
      members: [communityData.creator],
      posts: [],
      category: this.validCategories.includes(communityData.category) ? communityData.category : 'general',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    };
    
    const docRef = await db.collection(this.collection).add(newCommunity);
    return { id: docRef.id, ...newCommunity };
  }

  async getAll(limit = 20) {
    const db = admin.firestore();
    const snapshot = await db.collection(this.collection)
      .orderBy('createdAt', 'desc')
      .limit(limit)
      .get();
    
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  async addMember(communityId, userId) {
    const db = admin.firestore();
    const communityRef = db.collection(this.collection).doc(communityId);
    
    await communityRef.update({
      members: admin.firestore.FieldValue.arrayUnion(userId),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });
  }

  async addPost(communityId, postId) {
    const db = admin.firestore();
    const communityRef = db.collection(this.collection).doc(communityId);
    
    await communityRef.update({
      posts: admin.firestore.FieldValue.arrayUnion(postId),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });
  }
}

export default new CommunityService();