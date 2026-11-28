// ==========================================
// Authentication Service
// ==========================================

import { auth, db } from "../firebase/firebase";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import {
  doc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";


// ==========================================
// Signup
// ==========================================

export async function signup(userData) {

    const userCredential =
        await createUserWithEmailAndPassword(
            auth,
            userData.email,
            userData.password
        );

    const user = userCredential.user;

    await setDoc(
        doc(db, "users", user.uid),
        {
            uid: user.uid,

            firstName: userData.firstName,
            lastName: userData.lastName,

            fullName: `${userData.firstName} ${userData.lastName}`,

            email: userData.email,

            country: userData.country,

            phoneNumber: userData.phoneNumber,

            gender: userData.gender,

            dateOfBirth: userData.dateOfBirth,

            profilePhoto: "",

            language: "en",

            currency: "KRW",

            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,

            createdAt: serverTimestamp(),

            updatedAt: serverTimestamp()

        }
    );

    return user;

}

// ==========================================
// Login
// ==========================================

export function login(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

// ==========================================
// Logout
// ==========================================

export function logout() {
  return signOut(auth);
}

