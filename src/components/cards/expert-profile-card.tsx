"use client";
import { useId, useState } from "react";
import { BriefcaseBusiness, UserRound } from "lucide-react";
import Image from "next/image";
import sampleExpert from "@/app/assets/sample-expert.png";

/** An illustrative alternative to the response card, not a real person. */
export function ExpertProfileCard() {
  const [showEvidence, setShowEvidence] = useState(false);
  const id = useId();
  return (
    <article
      className="adaptive-card expert-profile-concept"
      aria-labelledby={`${id}-title`}
    >
      <div className="card-heading">
        <span className="card-icon" aria-hidden="true">
          <UserRound size={20} />
        </span>
        <div>
          <h3 id={`${id}-title`}>Expertise profile</h3>
          <p>Example expert for design review</p>
        </div>
      </div>
      <div className="profile-concept-person">
        <Image className="profile-concept-avatar" src={sampleExpert} alt="" width={64} height={64} />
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
          aria-controls={`${id}-details`}
          onClick={() => setShowEvidence(!showEvidence)}
        >
          {showEvidence ? "Hide example details" : "View example details"}
        </button>
      </div>
      <div className="profile-concept-details" id={`${id}-details`} hidden={!showEvidence}>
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
