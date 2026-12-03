import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase.js";

// users/{uid} holds the profile and the ROLE. Every new account starts as a student.
export async function ensureUserProfile(user, name) {
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    const profile = {
      email: user.email,
      role: "student",
      createdAt: serverTimestamp(),
    };
    // On Register this runs twice at the same time (AuthProvider and register()).
    // Only write a name we really know and merge, so an empty name never
    // overwrites the real one.
    const startName = name ?? user.displayName;
    if (startName) profile.name = startName;
    await setDoc(ref, profile, { merge: true });
  } else if (name && !snap.data().name) {
    await updateDoc(ref, { name });
  }
}

export function subscribeToProfile(uid, onData, onError) {
  return onSnapshot(
    doc(db, "users", uid),
    (snap) => onData(snap.exists() ? snap.data() : null),
    onError,
  );
}
