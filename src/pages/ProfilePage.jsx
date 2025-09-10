import React, { useState, useEffect } from "react";
import { db, auth } from "../firebase";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import "../styles/ProfilePage.css";

function ProfilePage() {
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");

  const navigate = useNavigate();
  const userId = auth.currentUser?.uid;

  useEffect(() => {
    const fetchProfile = async () => {
      if (!userId) return;

      const docRef = doc(db, "users", userId);
      const docSnap = await getDoc(docRef);
      

      if (docSnap.exists()) {
        const data = docSnap.data();
        setAge(data.age || "");
        setWeight(data.weight || "");
        setHeight(data.height || "");
      }
    };

    fetchProfile();
  }, [userId]);

  const handleSave = async () => {
  if (!userId) return;

  if (!age || !weight || !height) {
    alert("Please fill in all fields before saving your profile.");
    return;
  }

  // 1️⃣ Save profile
  await setDoc(doc(db, "users", userId), {
    age: Number(age),
    weight: Number(weight),
    height: Number(height),
    email: auth.currentUser.email,
    createdAt: serverTimestamp()
  });

  alert("Profile saved!");

 
  

  // 3️⃣ Navigate to PlanPage
  navigate("/plan");
};


  const handleLogout = async () => {
    await signOut(auth);
    navigate("/"); 
  };

  return (
    <div className="profile-container">
  <h1>Profile Page</h1>

  <input
    placeholder="Age"
    value={age}
    onChange={e => setAge(e.target.value)}
  />
  <input
    placeholder="Weight (kg)"
    value={weight}
    onChange={e => setWeight(e.target.value)}
  />
  <input
    placeholder="Height (cm)"
    value={height}
    onChange={e => setHeight(e.target.value)}
  />

  <button className="save-btn" onClick={handleSave}>Save Profile</button>
  <button className="logout-btn" onClick={handleLogout}>Logout</button>
</div>
  );
}

export default ProfilePage;
