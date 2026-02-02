import React from "react";

function BurnSummary({ exercise, duration, caloriesPerMinute }) {
  const totalBurn =
    duration && caloriesPerMinute
      ? duration * caloriesPerMinute
      : 0;

  return (
    <div className="summary-card">
      <h2>Workout Summary</h2>

      <div className="summary-item">
        <strong>Exercise:</strong> {exercise || "—"}
      </div>
      <div className="summary-item">
        <strong>Duration:</strong> {duration || 0} minutes
      </div>
      <div className="summary-item">
        <strong>Calories/Minute:</strong> {caloriesPerMinute || 0}
      </div>

      <div className="total-burn">
        Total Burn: {totalBurn} cal
      </div>
    </div>
  );
}

export default BurnSummary;
