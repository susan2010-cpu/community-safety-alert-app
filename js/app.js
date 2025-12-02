// js/app.js
import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.22.1/firebase-app.js';
import { getFirestore, collection, addDoc, serverTimestamp, query, orderBy, onSnapshot } from 'https://www.gstatic.com/firebasejs/9.22.1/firebase-firestore.js';
import { getStorage, ref as storageRef, uploadBytes, getDownloadURL } from 'https://www.gstatic.com/firebasejs/9.22.1/firebase-storage.js';
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'https://www.gstatic.com/firebasejs/9.22.1/firebase-auth.js';

// ----- REPLACE THIS WITH YOUR FIREBASE CONFIG -----
const firebaseConfig = {
  apiKey: "AIzaSyExampleABCDE123456",
  authDomain: "myproject.firebaseapp.com",
  projectId: "myproject",
  storageBucket: "myproject.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};

// --------------------------------------------------

const app = initializeApp(FIREBASE_CONFIG);
export const db = getFirestore(app);
export const storage = getStorage(app);
const auth = getAuth(app);

// Reports (Firestore)
export async function createReport({ type, description, lat, lng, file }){
  const reportsCol = collection(db, 'reports');
  let imageURL = null;
  if(file){
    const name = `reports/${Date.now()}_${file.name}`;
    const sRef = storageRef(storage, name);
    await uploadBytes(sRef, file);
    imageURL = await getDownloadURL(sRef);
  }
  const doc = await addDoc(reportsCol, {
    type, description, lat, lng, imageURL, createdAt: serverTimestamp()
  });
  return doc.id;
}

export function listenToReports(onChange){
  const reportsCol = collection(db, 'reports');
  const q = query(reportsCol, orderBy('createdAt', 'desc'));
  return onSnapshot(q, snapshot => {
    const items = [];
    snapshot.forEach(doc => items.push({ id: doc.id, ...doc.data() }));
    onChange(items);
  });
}

// Auth helpers
export async function loginUser(email, password){
  const res = await signInWithEmailAndPassword(auth, email, password);
  localStorage.setItem('loggedInUser', res.user.email);
  return res.user;
}
export async function signupUser(email, password){
  const res = await createUserWithEmailAndPassword(auth, email, password);
  localStorage.setItem('loggedInUser', res.user.email);
  return res.user;
}
export async function logoutUser(){
  await signOut(auth);
  localStorage.removeItem('loggedInUser');
}
