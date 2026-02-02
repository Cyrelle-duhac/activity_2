import React from "react";

function WorkoutForm({
  exercise,
  setExercise,
  duration,
  setDuration,
  caloriesPerMinute,
  setCaloriesPerMinute,
}) {
  const handleClear = () => {
    setExercise("");
    setDuration("");
    setCaloriesPerMinute("");
  };

  return (
    <div className="form-card">
      <h2>Workout Details</h2>

      <label>Exercise Name</label>
      <input
        type="text"
        value={exercise}
        onChange={(e) => setExercise(e.target.value)}
        placeholder="e.g., Running"
      />

      <label>Duration (Minutes)</label>
      <input
        type="number"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
        placeholder="Enter duration in minutes"
      />

      <label>Calories Per Minute</label>
      <input
        type="number"
        value={caloriesPerMinute}
        onChange={(e) => setCaloriesPerMinute(e.target.value)}
        placeholder="Enter calories per minute"
      />

      <button className="clear-btn" onClick={handleClear}>
        Clear Log
      </button>
    </div>
  );
}

export default WorkoutForm;
