import { useEffect, useMemo, useState } from 'react';
import { db } from '../firebase.config';
import { collection, onSnapshot } from 'firebase/firestore';

const useGetData = (collectionName) => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  // memoize so the reference stays stable across renders — prevents infinite loop
  const collectionRef = useMemo(() => collection(db, collectionName), [collectionName]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collectionRef,
      (snapshot) => {
        setData(snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setError('Failed to fetch data');
        setLoading(false);
      }
    );
    return () => unsubscribe(); // cleanup listener on unmount
  }, [collectionRef]);

  return { data, loading, error };
};

export default useGetData;
