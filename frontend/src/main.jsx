import React, { useState, useMemo } from 'react';
import ReactDOM from 'react-dom/client';

const API_URL = 'http://localhost:8080/api/feedback';

function RatingStars({ rating, onChange }) {
  const stars = useMemo(() => [1, 2, 3, 4, 5], []);
  return (
    <div className="rating-stars" role="radiogroup" aria-label="Rating">
      {stars.map((value) => (
        <button
          key={value}
          type="button"
          className={value <= rating ? 'star selected' : 'star'}
          onClick={() => onChange(value)}
          aria-checked={value === rating}
        >
          ★
        </button>
      ))}
    </div>
  );
}

function App() {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitFeedback = async () => {
    if (rating < 1 || rating > 5) {
      setMessage('Please select a rating between 1 and 5.');
      return;
    }
    if (!comment.trim()) {
      setMessage('Please enter a comment.');
      return;
    }

    setIsSubmitting(true);
    setMessage('');

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating, comment }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit feedback.');
      }

      const data = await response.json();
      setMessage(`Thank you! Your feedback (#${data.id}) was submitted.`);
      setRating(0);
      setComment('');
    } catch (error) {
      setMessage(error.message || 'Unable to submit feedback.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="app-shell">
      <section className="card">
        <h1>Customer Feedback Submitter</h1>
        <p>Choose a rating and leave a short comment.</p>

        <label className="field-label">Your rating</label>
        <RatingStars rating={rating} onChange={setRating} />

        <label className="field-label" htmlFor="comment">Your comment</label>
        <textarea
          id="comment"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          rows="5"
          placeholder="Write your feedback here"
        />

        <button className="submit-button" onClick={submitFeedback} disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
        </button>

        {message && <div className="status-message">{message}</div>}
      </section>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
