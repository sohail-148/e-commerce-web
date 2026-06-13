// // // Import the functions you need from the SDKs you need
// // import { initializeApp } from "firebase/app";
// // import { getAnalytics } from "firebase/analytics";
// // import { getAuth } from "firebase/auth";
// // import { getFirestore } from "firebase/firestore";
// // import { getStorage } from "firebase/storage";

// // // TODO: Add SDKs for Firebase products that you want to use
// // // https://firebase.google.com/docs/web/setup#available-libraries

// // // Your web app's Firebase configuration
// // // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// // const firebaseConfig = {
// //   apiKey: "AIzaSyD8Z9477LNQghWLxeo2zric_kYUqh5lKiU",
// //   authDomain: "shoppinghub-40f21.firebaseapp.com",
// //   projectId: "shoppinghub-40f21",
// //   storageBucket: "shoppinghub-40f21.firebasestorage.app",
// //   messagingSenderId: "871279054006",
// //   appId: "1:871279054006:web:3a6019ff92cdb82c9b2a17",
// //   measurementId: "G-653PVSFFVD"
// // };

// // // Initialize Firebase
// // const app = initializeApp(firebaseConfig);
// // export const auth=getAuth(app);
// // export const db = getFirestore(app);
// // export const storage =getStorage(app);
// // const analytics = getAnalytics(app);

// // export default app;




import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCS8x2kF_XCsLI0QtRLzg_W-9dYFbyg8og",
  authDomain: "shoppinghub-b743c.firebaseapp.com",
  projectId: "shoppinghub-b743c",
  // storageBucket: "shoppinghub-b743c.appspot.com",
    storageBucket: "shoppinghub-b743c.firebasestorage.app",  

  messagingSenderId: "448953644366",
  appId: "1:448953644366:web:b61b408f90edec73b31a1f",
  measurementId: "G-ME5BBK7Z2M"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Optional analytics setup
let analytics;
if (typeof window !== "undefined") {
  analytics = getAnalytics(app);
}

export default app;
