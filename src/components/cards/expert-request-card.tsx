"use client";
import { useState, type FormEvent } from "react";
import { CheckCircle2, MessageSquareText } from "lucide-react";
export function ExpertRequestCard() {
  const [response, setResponse] = useState("");
  const [comment, setComment] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  function submit(event: FormEvent) {
    event.preventDefault();
    if (!response) {
      setError("Select a response before continuing.");
      return;
    }
    setError("");
    setSent(true);
  }
  if (sent)
    return (
      <div className="adaptive-card card-confirmation" role="status">
        <CheckCircle2 aria-hidden="true" />
        <div>
          <h3>Response recorded for preview</h3>
          <p>
            Your selection: <strong>{response}</strong>
          </p>
          <p className="card-helper">
            This prototype does not send a message to anyone.
          </p>
          <button
            className="kf-button outline"
            onClick={() => {
              setSent(false);
              setResponse("");
              setComment("");
            }}
          >
            Start again
          </button>
        </div>
      </div>
    );
  return (
    <form className="adaptive-card" onSubmit={submit} noValidate>
      <div className="card-heading">
        <span className="card-icon">
          <MessageSquareText size={20} />
        </span>
        <div>
          <h3>Can you help with this request?</h3>
          <p>A colleague is looking for your experience.</p>
        </div>
      </div>
      <div className="request-summary">
        <span>EXAMPLE REQUEST</span>
        <strong>Retail pricing strategy</strong>
        <p>
          A case team is looking for experience in grocery pricing in the Middle
          East.
        </p>
      </div>
      <fieldset className="card-fieldset">
        <legend>Your response</legend>
        {["Yes, I can help!", "I have expertise in this area, but with apologies, I am currently too busy", "I don't have expertise in this area, but know someone who can help - see comment below", "I don't have expertise in this area"].map(
          (choice) => (
            <label className={`card-radio response-choice${response === choice ? " is-selected" : ""}`} key={choice}>
              <input
                type="radio"
                name="response"
                value={choice}
                checked={response === choice}
                onChange={() => {
                  setResponse(choice);
                  setError("");
                }}
              />
              <span>{choice}</span>
            </label>
          ),
        )}
      </fieldset>
      <label className="card-comment">
        Add a comment <span>(optional)</span>
        <textarea
          rows={3}
          placeholder="Share any helpful context"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />
      </label>
      {error && (
        <p className="card-error" role="alert">
          {error}
        </p>
      )}
      <div className="card-actions">
        <button type="submit" className="kf-button primary">
          Submit response
        </button>
      </div>
    </form>
  );
}
