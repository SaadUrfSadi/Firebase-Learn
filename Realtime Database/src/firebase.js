import { initializeApp } from "firebase/app"

const firebaseConfig = {
  apiKey: "AIzaSyCImEKT1PUnBSmiA_91hH5BKyNS9nTpdtk",
  authDomain: "app-964f0.firebaseapp.com",
  projectId: "app-964f0",
  storageBucket: "app-964f0.firebasestorage.app",
  messagingSenderId: "588767812413",
  appId: "1:588767812413:web:91977cf5c92965f7944354",
  databaseURL : "https://app-964f0-default-rtdb.firebaseio.com"
};

export const app = initializeApp(firebaseConfig);