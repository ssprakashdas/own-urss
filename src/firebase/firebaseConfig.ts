import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAJpt_6zs47KNPe_S9rtRhzDstS6JhHAP8",
  authDomain: "own-urs.firebaseapp.com",
  projectId: "own-urs",
  storageBucket: "own-urs.firebasestorage.app",
  messagingSenderId: "321600360851",
  appId: "1:321600360851:web:1c02ace34cc0f49e101866",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;