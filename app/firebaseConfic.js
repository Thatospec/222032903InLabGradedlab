import { initializeApp } from "@react-native-firebase/app";
import {getAuth,sighInWithEmailAndPassord,signOut} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDEANgUYdl9EIIbg_m7P3zvI0lL2vv2Zpc",
  authDomain: "tutorial1-46347.firebaseapp.com",
  projectId: "tutorial1-46347",
  storageBucket: "tutorial1-46347.firebasestorage.app",
  messagingSenderId: "322394369098",
  appId: "1:322394369098:web:6b0adac199ec588012cab3",
  measurementId: "G-S68VDD4508"
};

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app);
export {sighInWithEmailAndPassord,signOut};