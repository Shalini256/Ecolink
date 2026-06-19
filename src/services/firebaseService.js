import { db, auth } from '../config/firebase';
import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc,
  query,
  orderBy,
  limit
} from 'firebase/firestore';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth';

class FirebaseService {
  // Auth methods
  async register(email, password, userData) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Save user data to Firestore
      await addDoc(collection(db, 'users'), {
        uid: user.uid,
        email: user.email,
        ...userData,
        createdAt: new Date()
      });
      
      return { uid: user.uid, email: user.email, ...userData };
    } catch (error) {
      throw new Error(error.message);
    }
  }

  async login(email, password) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        name: 'Firebase User'
      };
    } catch (error) {
      throw new Error(error.message);
    }
  }

  async logout() {
    await signOut(auth);
  }

  // Posts methods
  async createPost(postData) {
    try {
      const docRef = await addDoc(collection(db, 'posts'), {
        ...postData,
        createdAt: new Date(),
        likes: [],
        comments: []
      });
      
      return {
        id: docRef.id,
        ...postData,
        createdAt: new Date(),
        likes: [],
        comments: []
      };
    } catch (error) {
      throw new Error(error.message);
    }
  }

  async getPosts() {
    try {
      const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'), limit(20));
      const querySnapshot = await getDocs(q);
      
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error('Error fetching posts:', error);
      return [];
    }
  }

  async updatePost(postId, updateData) {
    try {
      const postRef = doc(db, 'posts', postId);
      await updateDoc(postRef, updateData);
      return true;
    } catch (error) {
      throw new Error(error.message);
    }
  }

  async deletePost(postId) {
    try {
      await deleteDoc(doc(db, 'posts', postId));
      return true;
    } catch (error) {
      throw new Error(error.message);
    }
  }
}

export default new FirebaseService();