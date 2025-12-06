
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyDT71NUT6zNWWWVI-g01DS5yahx-8VGXz8",
  authDomain: "resturentapp-345f8.firebaseapp.com",
  projectId: "resturentapp-345f8",
  storageBucket: "resturentapp-345f8.firebasestorage.app",
  messagingSenderId: "511654424518",
  appId: "1:511654424518:web:5032e6cf74fd720a2cccc7"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export default app;