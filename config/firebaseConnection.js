import admin from 'firebase-admin';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
// import { readFileSync } from 'fs'; // ❌ NOT NEEDED ON VERCEL

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Initialize Firebase Admin (only once)
let firebaseInitialized = false;

export const firebaseConnection = async () => {
  try {
    if (!firebaseInitialized && !admin.apps.length) {

      let serviceAccount;

      // ✅ PRODUCTION / VERCEL (ENV VARIABLE)
      if (process.env.FIREBASE_SERVICE_ACCOUNT) {
        serviceAccount = JSON.parse(
          process.env.FIREBASE_SERVICE_ACCOUNT
        );
      } 
      // ⚠️ LOCAL FALLBACK (OPTIONAL)
      /*
      else {
        const serviceAccountPath = join(__dirname, '..', 'firebase-service-account.json');
        serviceAccount = JSON.parse(
          readFileSync(serviceAccountPath, 'utf8')
        );
      }
      */

      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        storageBucket: process.env.FIREBASE_STORAGE_BUCKET
      });

      firebaseInitialized = true;
      console.log("Firebase Admin initialized successfully");
    } else {
      console.log("Firebase Admin already initialized");
    }

    return {
      db: admin.firestore(),
      storage: admin.storage(),
      admin: admin
    };

  } catch (error) {
    console.error("Firebase initialization error:", error);
    throw new Error(`Firebase initialization failed: ${error.message}`);
  }
};

// Export Firestore and Storage for direct use
export const getFirestore = () => {
  if (!admin.apps.length) {
    throw new Error("Firebase not initialized. Call firebaseConnection() first.");
  }
  return admin.firestore();
};

export const getStorage = () => {
  if (!admin.apps.length) {
    throw new Error("Firebase not initialized. Call firebaseConnection() first.");
  }
  return admin.storage();
};
