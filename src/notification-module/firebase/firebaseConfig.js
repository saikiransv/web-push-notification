import { initializeApp } from "firebase/app";
import { getMessaging } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "paste your apikey",
  authDomain: "replace with firebase config",
  projectId: "replace with firebase config",
  messagingSenderId: "replace with firebase config",
  appId: "replace with firebase config",
};

const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);
