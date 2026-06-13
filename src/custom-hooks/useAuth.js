import{useEffect, useState} from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase.config'
const useAuth = () => {
    const [currentUser,setCurrentUser]=useState({});
    useEffect (()=>{
        onAuthStateChanged(auth,(user)=>{
            if(user){
                setCurrentUser(user);
            }
            else{
                setCurrentUser(null);
            }
        });
    });
  return {currentUser,}
}

export default useAuth;

// import React, { useEffect, useState } from 'react';
// import { onAuthStateChanged } from 'firebase/auth';
// import { auth } from '../firebase.config';

// const useAuth = () => {
//     const [currentUser, setCurrentUser] = useState(null); // Initialize with null

//     useEffect(() => {
//         // Listen for authentication state changes
//         const unsubscribe = onAuthStateChanged(auth, (user) => {
//             if (user) {
//                 setCurrentUser(user); // Set user when logged in
//             } else {
//                 setCurrentUser(null); // Set to null when no user is logged in
//             }
//         });

//         // Cleanup the listener when the component unmounts
//         return () => unsubscribe();
//     }, []); // Empty dependency array to run only once on mount

//     return { currentUser };
// };

// export default useAuth;
