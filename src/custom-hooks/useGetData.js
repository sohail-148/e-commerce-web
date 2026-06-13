// import { useEffect, useState } from 'react'
// import { db } from '../firebase.config'
// import { collection ,onSnapshot} from 'firebase/firestore'


// const useGetData = (collectionName) => {
//     const [loading, setLoading] = useState(true);
//     const [data, setData] = useState([]);
//     const collectionRef = collection(db, collectionName);
//     useEffect(() => {
//         const getData = async () => {
//             await onSnapshot(collectionRef,(snapshot)=>{
//                 setData(snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })));
//                 setLoading(false);
//             });
           
//         }
//         getData();
//     }, []);
//     return { data, loading };
// }

// export default useGetData

import { useEffect, useState } from 'react';
import { db } from '../firebase.config';
import { collection, onSnapshot } from 'firebase/firestore';

const useGetData = (collectionName) => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [error, setError] = useState(null); // Added error state
  const collectionRef = collection(db, collectionName);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collectionRef,
      (snapshot) => {
        setData(snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })));
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setError('Failed to fetch data');
        setLoading(false);
      }
    );

    // Cleanup: Unsubscribe from Firestore listener on unmount
    return () => unsubscribe();
  }, [collectionRef]); // Dependency on collectionRef to handle dynamic collection names

  return { data, loading, error };
}

export default useGetData;
