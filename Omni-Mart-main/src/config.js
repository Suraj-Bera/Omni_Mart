import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth"; 


const firebaseConfig = {
 apiKey: "AIzaSyCvw0p4aO9neg1eQ4h2gM2-MzfAz5Pe1jU",
  authDomain: "omni-mart-c7cb2.firebaseapp.com",
  projectId: "omni-mart-c7cb2",
  storageBucket: "omni-mart-c7cb2.firebasestorage.app",
  messagingSenderId: "650211167707",
  appId: "1:650211167707:web:3edcaa7b3f9ee0e43babfe",
  measurementId: "G-3ED5MYHKQZ"
};

const app = initializeApp(firebaseConfig);


const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider };