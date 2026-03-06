import React, { useState, useEffect, createContext, useContext, useMemo, useCallback } from 'react';
import { signInAnonymously, onAuthStateChanged, signInWithCustomToken, signOut, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from '../lib/firebase';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          if (!auth.currentUser) await signInAnonymously(auth);
        }
      } catch (error) {
        console.error("Auth failed:", error);
      }
    };

    initAuth();

    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Performance: useCallback keeps function references stable across renders
  const login = useCallback((email, password) => signInWithEmailAndPassword(auth, email, password), []);
  const logout = useCallback(() => signOut(auth), []);

  const isAdmin = user && !user.isAnonymous;

  // Performance: useMemo prevents every consumer component from re-rendering
  // simply because AuthProvider re-rendered. The object is only recreated if its contents change.
  const contextValue = useMemo(() => ({
    user,
    isAdmin,
    login,
    logout,
    loading
  }), [user, isAdmin, login, logout, loading]);

  return (
      <AuthContext.Provider value={contextValue}>
        {children}
      </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
