import admin from 'firebase-admin';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  try {
    if (!admin.apps.length) {
      admin.initializeApp({
        projectId: 'ecolink-25afd'
      });
    }
    console.log('🔥 Firebase Connected: ecolink-25afd');
    return admin.firestore();
  } catch (error) {
    console.error('Firebase connection error:', error);
    process.exit(1);
  }
};

export default connectDB;