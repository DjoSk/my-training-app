import React, { useState } from "react";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signInWithPopup 
} from "firebase/auth";
import { auth, db, GoogleProvider } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import "../styles/LoginPage.css";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const navigate = useNavigate();

  // 🔹 Handle toggle Email register/login
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let user;
      const emailTrimmed = email.trim();

      if (isRegister) {
        // Email Register
        const userCredential = await createUserWithEmailAndPassword(auth, emailTrimmed, password);
        user = userCredential.user;
        alert("Account created successfully!");
      } else {
        // Email Login
        const userCredential = await signInWithEmailAndPassword(auth, emailTrimmed, password);
        user = userCredential.user;
        alert("Login successful!");
      }

      // Check if profile exists in Firestore
      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        navigate("/plan");
      } else {
        navigate("/profile");
      }

    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  

  // 🔹 Google login button
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, GoogleProvider);
      const user = result.user;

      // Check Firestore profile
      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        navigate("/plan");
      } else {
        navigate("/profile");
      }
    } catch (error) {
      alert("Google Login Error: " + error.message);
    }
  };

  return (
    <div className="login-container">
  <h1>{isRegister ? "Register" : "Login"}</h1>

  <form onSubmit={handleSubmit}>
    <input
      type="email"
      placeholder="Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      required
    />
    <input
      type="password"
      placeholder="Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      required
    />
    <button type="submit">{isRegister ? "Sign Up" : "Login"}</button>
  </form>

  <button className="google-btn" onClick={handleGoogleLogin}>
    Login with Google
  </button>

  <p className="toggle-link" onClick={() => setIsRegister(!isRegister)}>
    {isRegister ? "Already have an account? Login" : "Don't have an account? Register"}
  </p>
</div>

  );
}

export default LoginPage;
