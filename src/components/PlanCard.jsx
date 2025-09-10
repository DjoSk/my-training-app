import React from "react";

function PlanCard({ plan }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", marginBottom: "10px", borderRadius: "8px" }}>
      <h3>{plan.title}</h3>
      <p>{plan.description}</p>
      <p><strong>Tips:</strong> {plan.tips}</p>
    </div>
  );
}

export default PlanCard;
