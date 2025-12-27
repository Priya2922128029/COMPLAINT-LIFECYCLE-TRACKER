import React, { useState } from "react";
import { useParams } from "react-router-dom";

function Feedback() {
  const { id } = useParams();
  const [feedback, setFeedback] = useState("");

  const submitFeedback = () => {
    alert("Feedback submitted for complaint " + id);
  };

  return (
    <div>
      <h2>Feedback</h2>

      <textarea
        placeholder="Your feedback"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
      />

      <br /><br />

      <button onClick={submitFeedback}>Submit</button>
    </div>
  );
}

export default Feedback;
