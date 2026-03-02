import React, { useState, useEffect } from 'react';
import { 
  collection, 
  addDoc, 
  getDocs, 
  deleteDoc, 
  doc, 
  updateDoc,
  query,
  orderBy
} from 'firebase/firestore';
import { db } from '../firebase';

export function useFirestore<T extends { id?: string }>(collectionName: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const q = query(collection(db, collectionName));
      const querySnapshot = await getDocs(q);
      const items = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as T[];
      setData(items);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [collectionName]);

  const addItem = async (item: Omit<T, 'id'>) => {
    const docRef = await addDoc(collection(db, collectionName), item);
    await fetchData();
    return docRef.id;
  };

  const updateItem = async (id: string, item: Partial<T>) => {
    const docRef = doc(db, collectionName, id);
    await updateDoc(docRef, item as any);
    await fetchData();
  };

  const removeItem = async (id: string) => {
    await deleteDoc(doc(db, collectionName, id));
    await fetchData();
  };

  return { data, loading, error, addItem, updateItem, removeItem, refresh: fetchData };
}
