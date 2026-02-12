import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDOp1FFVbFjxf2uzj690PumFSMq_sGjXyw",
  authDomain: "ecommerceapp-556fc.firebaseapp.com",
  projectId: "ecommerceapp-556fc",
  storageBucket: "ecommerceapp-556fc.appspot.com",
  messagingSenderId: "644910953133",
  appId: "1:644910953133:web:4ebbde03bb516962f38c24",
  measurementId: "G-5M0BBT3G4F",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export { app };