import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA84vFy9cJqgE4vHlafpTes4WltOhggyHY",
  authDomain: "misterspsp.firebaseapp.com",
  projectId: "misterspsp",
  storageBucket: "misterspsp.firebasestorage.app",
  messagingSenderId: "134642434934",
  appId: "1:134642434934:web:c583bcdb33e6f74d4b3057",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
