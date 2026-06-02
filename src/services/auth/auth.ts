import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  User,
} from 'firebase/auth';

import { http } from '@/services/api';
import { auth } from '@/services/auth/firebase';
import type { ApiAuthResponse } from '@/types';

export function subscribeToAuthState(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

export async function login(email: string, password: string) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return syncBackendUser(credential.user);
}

export async function register(name: string, email: string, password: string) {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  const idToken = await credential.user.getIdToken();
  const { data } = await http.post<ApiAuthResponse>('/auth/register', {
    idToken,
    name,
  });

  return data.user;
}

export async function syncBackendUser(user: User) {
  const idToken = await user.getIdToken();
  const { data } = await http.post<ApiAuthResponse>('/auth/login', { idToken });

  return data.user;
}

export async function logout() {
  await signOut(auth);
}

export async function getCurrentIdToken() {
  return auth.currentUser?.getIdToken();
}
