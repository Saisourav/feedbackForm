export default function FeedbackList({ rating, remarks }) {
  return (
    <div className="feedback-result" id="feedback-result">
      <h3>Submitted Feedback</h3>
      <div className="result-item">
        <strong>Rating:</strong> <span>{rating}/10</span>
      </div>
      <div className="result-item">
        <strong>Remarks:</strong>
        <p>{remarks}</p>
      </div>
    </div>
  );
}
