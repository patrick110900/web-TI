import {
  collection, addDoc, getDocs, getDoc, doc,
  updateDoc, deleteDoc, query, orderBy, serverTimestamp, limit
} from 'firebase/firestore';
import { db } from './firebase';

// Generic CRUD
export const createDoc = async (col, data) => {
  const ref = await addDoc(collection(db, col), { ...data, createdAt: serverTimestamp() });
  return ref.id;
};

export const getCollection = async (col, orderField = 'createdAt', lim = 50) => {
  const q = query(collection(db, col), orderBy(orderField, 'desc'), limit(lim));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

export const getDocById = async (col, id) => {
  const snap = await getDoc(doc(db, col, id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
};

export const updateDocById = async (col, id, data) => {
  await updateDoc(doc(db, col, id), { ...data, updatedAt: serverTimestamp() });
};

export const deleteDocById = async (col, id) => {
  await deleteDoc(doc(db, col, id));
};

export const getStats = async () => {
  const [articles, activities, programs] = await Promise.all([
    getDocs(collection(db, 'articles')),
    getDocs(collection(db, 'activities')),
    getDocs(collection(db, 'programs')),
  ]);
  return {
    articles: articles.size,
    activities: activities.size,
    programs: programs.size,
  };
};
