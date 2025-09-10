import React, { useState, useEffect } from "react";
import { db, auth } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import "../styles/PlanPage.css";

function PlanPage() {
  const [profile, setProfile] = useState(null);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPlans = async () => {
      const userId = auth.currentUser?.uid;
      if (!userId) {
        setError("User not logged in");
        setLoading(false);
        return;
      }

      try {
        // Fetch user profile
        const docRef = doc(db, "users", userId);
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) {
          setError("Profile not found. Please complete your profile first.");
          setLoading(false);
          return;
        }

        const userData = docSnap.data();
        setProfile(userData);

        // Generate mock plans
        const generatedPlans = generatePlans(userData);
        setPlans(generatedPlans);
      } catch (err) {
        console.error("Error fetching plans:", err);
        setError("Failed to load plans.");
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  // 🔹 Generate mock plans with 3 difficulty categories
  const generatePlans = (user) => {
    const { weight } = user;

    let difficulty = "Medium";
    if (weight < 60) difficulty = "Easy";
    else if (weight > 80) difficulty = "Hard";

    const easyWorkouts = [
      { exercise: "Wall Push-ups", sets: 2, reps: 10, tips: "Go slow and controlled" },
      { exercise: "Bodyweight Squats", sets: 2, reps: 12, tips: "Don’t rush" },
      { exercise: "Knee Plank", sets: 2, reps: "20 sec", tips: "Keep core tight" }
    ];

    const mediumWorkouts = [
      { exercise: "Push-ups", sets: 3, reps: 12, tips: "Keep your back straight" },
      { exercise: "Squats", sets: 4, reps: 15, tips: "Engage your core" },
      { exercise: "Plank", sets: 3, reps: "45 sec", tips: "Don’t drop hips" }
    ];

    const hardWorkouts = [
      { exercise: "Diamond Push-ups", sets: 4, reps: 15, tips: "Keep elbows in" },
      { exercise: "Jump Squats", sets: 4, reps: 20, tips: "Explosive movement" },
      { exercise: "Plank to Push-up", sets: 4, reps: 12, tips: "Keep steady pace" }
    ];

    const workoutsByDifficulty =
      difficulty === "Easy" ? easyWorkouts : difficulty === "Hard" ? hardWorkouts : mediumWorkouts;

    return [
      {
        title: "Full Body Strength",
        description: "Balanced workout for strength and endurance",
        date: "Monday",
        difficulty,
        workouts: workoutsByDifficulty,
        nutrition:
          difficulty === "Easy"
            ? ["Oatmeal", "Egg whites", "Salad"]
            : difficulty === "Medium"
            ? ["Chicken breast", "Brown rice", "Broccoli"]
            : ["Steak", "Sweet potato", "Spinach"]
      },
      {
        title: "Cardio & Core",
        description: "Focus on fat burn and abs",
        date: "Wednesday",
        difficulty,
        workouts:
          difficulty === "Easy"
            ? [
                { exercise: "Walking", sets: 1, reps: "15 min", tips: "Keep steady pace" },
                { exercise: "Standing Knee Raises", sets: 2, reps: 15, tips: "Controlled movement" },
                { exercise: "Crunches", sets: 2, reps: 10, tips: "Don’t pull neck" }
              ]
            : difficulty === "Medium"
            ? [
                { exercise: "Jumping Jacks", sets: 3, reps: 50, tips: "Maintain rhythm" },
                { exercise: "Mountain Climbers", sets: 3, reps: 40, tips: "Keep fast pace" },
                { exercise: "Crunches", sets: 4, reps: 20, tips: "Exhale when contracting" }
              ]
            : [
                { exercise: "Burpees", sets: 4, reps: 15, tips: "Explosive upward" },
                { exercise: "High Knees", sets: 4, reps: 40, tips: "Stay light on feet" },
                { exercise: "V-Ups", sets: 4, reps: 15, tips: "Don’t swing legs" }
              ],
        nutrition:
          difficulty === "Easy"
            ? ["Banana", "Yogurt", "Nuts"]
            : difficulty === "Medium"
            ? ["Oatmeal", "Banana", "Yogurt"]
            : ["Protein shake", "Almonds", "Greek yogurt"]
      },
      {
        title: "Leg Day",
        description: "Strengthen lower body and stamina",
        date: "Friday",
        difficulty,
        workouts:
          difficulty === "Easy"
            ? [
                { exercise: "Step-ups", sets: 2, reps: 10, tips: "Use a low step" },
                { exercise: "Glute Bridge", sets: 2, reps: 12, tips: "Squeeze glutes" },
                { exercise: "Side Leg Raises", sets: 2, reps: 15, tips: "Slow and steady" }
              ]
            : difficulty === "Medium"
            ? [
                { exercise: "Lunges", sets: 3, reps: 12, tips: "Step wide enough" },
                { exercise: "Glute Bridge", sets: 3, reps: 15, tips: "Squeeze glutes" },
                { exercise: "Burpees", sets: 4, reps: 12, tips: "Explode upward" }
              ]
            : [
                { exercise: "Pistol Squats", sets: 3, reps: 8, tips: "Keep balance" },
                { exercise: "Bulgarian Split Squats", sets: 4, reps: 12, tips: "Stay upright" },
                { exercise: "Jump Lunges", sets: 4, reps: 15, tips: "Explosive switch" }
              ],
        nutrition:
          difficulty === "Easy"
            ? ["Fish", "Rice", "Vegetables"]
            : difficulty === "Medium"
            ? ["Salmon", "Quinoa", "Spinach"]
            : ["Beef", "Brown rice", "Avocado"]
      }
    ];
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <div className="plan-container">
  <h1>Your Fitness Plan</h1>

  {loading ? (
    <p className="loading-msg">Loading your plans...</p>
  ) : (
    <>
      {error && <p className="error-msg">{error}</p>}

      {profile && (
        <div className="profile-info">
          <b>Your Profile:</b> {profile.weight} kg, {profile.height} cm
        </div>
      )}

      {plans.map((plan, index) => (
        <div className="plan-card" key={index}>
          <h2>{plan.title}</h2>
          <p><i>{plan.date} • Difficulty: {plan.difficulty}</i></p>
          <p>{plan.description}</p>

          <h3>Workouts:</h3>
          <ul>
            {plan.workouts.map((w, i) => (
              <li key={i}>
                <b>{w.exercise}</b> — {w.sets} sets × {w.reps}. <i>{w.tips}</i>
              </li>
            ))}
          </ul>

          <h3>Nutrition:</h3>
          <ul>
            {plan.nutrition.map((n, i) => (
              <li key={i}>{n}</li>
            ))}
          </ul>
        </div>
      ))}
    </>
  )}

  <button className="logout-btn" onClick={handleLogout}>
    Logout
  </button>
</div>


  );
}

export default PlanPage;
