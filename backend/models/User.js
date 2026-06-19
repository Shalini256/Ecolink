import admin from 'firebase-admin';
import bcrypt from 'bcryptjs';

class UserService {
  constructor() {
    this.collection = 'users';
  }

  async create(userData) {
    const db = admin.firestore();
    const hashedPassword = await bcrypt.hash(userData.password, 12);
    
    const newUser = {
      name: userData.name.trim(),
      email: userData.email.toLowerCase(),
      password: hashedPassword,
      photoURL: userData.photoURL || 'https://randomuser.me/api/portraits/men/32.jpg',
      credits: userData.credits || 0,
      posts: [],
      communitiesJoined: [],
      communitiesCreated: [],
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    };
    
    const docRef = await db.collection(this.collection).add(newUser);
    return { id: docRef.id, ...newUser };
  }

  async findByEmail(email) {
    const db = admin.firestore();
    const snapshot = await db.collection(this.collection)
      .where('email', '==', email.toLowerCase())
      .limit(1)
      .get();
    
    if (snapshot.empty) return null;
    const doc = snapshot.docs[0];
    return { id: doc.id, ...doc.data() };
  }

  async comparePassword(candidatePassword, hashedPassword) {
    return await bcrypt.compare(candidatePassword, hashedPassword);
  }
}

export default new UserService();