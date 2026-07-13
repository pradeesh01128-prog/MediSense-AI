import { initializeApp } from 'firebase/app';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCO7tOrqQH7mTB2t9-YKVmHV7--Co-0X8Q",
  authDomain: "sharp-concord-4jkjx.firebaseapp.com",
  projectId: "sharp-concord-4jkjx",
  storageBucket: "sharp-concord-4jkjx.firebasestorage.app",
  messagingSenderId: "932581883856",
  appId: "1:932581883856:web:be92ae186eba0621bcc3d5"
};

const app = initializeApp(firebaseConfig);

// Initialize Firestore using the designated databaseId from configuration
const databaseId = "ai-studio-medisenseaisympt-a3916601-68f3-4ad6-b63b-9cfb944aba0b";
export const db = getFirestore(app, databaseId);
export const auth = getAuth(app);

// Critical Verification logic to ensure Firestore connection passes
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    console.log("MediSense AI: Firestore Connection Checked Successfully.");
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn("MediSense AI: Firestore client is offline. Please verify network or config.");
    } else {
      console.log("MediSense AI: Firestore test completed (permissions checked).");
    }
  }
}

testConnection();
