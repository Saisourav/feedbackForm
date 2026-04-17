import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitFeedback } from "../actions/feedback";
import FeedbackList from "./FeedbackList";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending} className="submit-btn" id="submit-btn">
      {pending ? "submitting..." : "Submit"}
    </button>
  );
}

export default function FeedbackForm() {
  const [state, formAction] = useActionState(submitFeedback, {
    success: false,
    error: null,
    data: null,
  });

  return (
    <div className="feedback-container">
      <form action={formAction} className="feedback-form" id="feedback-form">
        <div className="form-group">
          <label htmlFor="rating">Rating (1-10):</label>
          <input
            type="number"
            name="rating"
            id="rating"
            min="1"
            max="10"
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="remarks">Remarks:</label>
          <textarea
            name="remarks"
            id="remarks"
            required
            className="form-textarea"
            placeholder="Type your remarks here..."
          ></textarea>
        </div>

        <SubmitButton />
      </form>

      {state.error && <p className="error-message">{state.error}</p>}
      
      {state.success && (
        <div className="success-section" id="success-section">
          <p className="success-message">submitted</p>
          <FeedbackList rating={state.data.rating} remarks={state.data.remarks} />
        </div>
      )}
    </div>
  );
}
