import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";

export default function ProtectedRoute({ children }) {
  const [user, setUser] = useState(undefined); // undefined = still checking

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser); // either null or user object
    });
    return () => unsubscribe();
  }, []);

  if (user === undefined) {
    // Still loading, don’t redirect yet
    return <p>Loading...</p>; 
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return children;
}
