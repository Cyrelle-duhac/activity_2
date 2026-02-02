import React, { useState } from "react";
import WorkoutForm from "./workoutform";
import BurnSummary from "./BurnSummary";
import "./App.css";

function App() {
  const [exercise, setExercise] = useState("");
  const [duration, setDuration] = useState("");
  const [caloriesPerMinute, setCaloriesPerMinute] = useState("");

  return (
    <div className="app-container">
      <h1 className="title">Workout Tracker</h1>
      <p className="subtitle">Enter workout details to calculate calories burned</p>

      <div className="card-container">
        <WorkoutForm
          exercise={exercise}
          setExercise={setExercise}
          duration={duration}
          setDuration={setDuration}
          caloriesPerMinute={caloriesPerMinute}
          setCaloriesPerMinute={setCaloriesPerMinute}
        />

        <BurnSummary
          exercise={exercise}
          duration={duration}
          caloriesPerMinute={caloriesPerMinute}
        />
      </div>
    </div>
  );
}

export default App;
