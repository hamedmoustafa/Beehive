"use client";
import { useState } from "react";
import { BriefcaseBusiness, UserRound } from "lucide-react";

/** An illustrative alternative to the response card, not a real person. */
export function ExpertProfileCard() {
  const [showEvidence, setShowEvidence] = useState(false);
  return (
    <article
      className="adaptive-card expert-profile-concept"
      aria-labelledby="expert-profile-title"
    >
      <div className="card-heading">
        <span className="card-icon" aria-hidden="true">
          <UserRound size={20} />
        </span>
        <div>
          <h3 id="expert-profile-title">Expertise profile</h3>
          <p>Example expert for design review</p>
        </div>
      </div>
      <div className="profile-concept-person">
        <span className="profile-concept-avatar" aria-hidden="true">
          SJ
        </span>
        <div>
          <strong>Sarah Johnson</strong>
          <p>Principal · Dubai</p>
        </div>
      </div>
      <div className="profile-concept-section">
        <strong>Relevant expertise</strong>
        <div className="profile-concept-tags">
          <span>Pricing strategy</span>
          <span>Retail</span>
          <span>Commercial excellence</span>
        </div>
      </div>
      <div className="profile-concept-evidence">
        <BriefcaseBusiness size={18} aria-hidden="true" />
        <div>
          <strong>Related experience</strong>
          <p>Retail Pricing Transformation · Saudi Arabia</p>
          <span>Fictional project for illustration</span>
        </div>
      </div>
      <div className="card-actions">
        <button
          className="kf-button outline"
          type="button"
          aria-expanded={showEvidence}
          aria-controls="profile-example-details"
          onClick={() => setShowEvidence(!showEvidence)}
        >
          {showEvidence ? "Hide example details" : "View example details"}
        </button>
      </div>
      <div className="profile-concept-details" id="profile-example-details" hidden={!showEvidence}>
        {showEvidence && <>
          <strong>Illustrative profile details</strong>
          <p>
            Experience, project associations and a contact action would be
            confirmed with the product team. No profile or message is opened in
            this preview.
          </p>
        </>}
      </div>
    </article>
  );
}
