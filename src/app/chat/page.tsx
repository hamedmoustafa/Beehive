"use client";
import { useState } from "react";
import { ProjectUrlCard } from "@/components/cards/project-url-card";
import { ExpertRequestCard } from "@/components/cards/expert-request-card";
import { ExpertProfileCard } from "@/components/cards/expert-profile-card";
export default function ChatPage() {
  const [card, setCard] = useState<"project" | "expert">("project");
  return (
    <div className="kf-page card-preview-page">
      <div className="kf-title">
        <h1>Chat</h1>
        <p>Review the Teams bot card concepts.</p>
      </div>
      <p className="preview-disclaimer">
        Design concepts with fictional content. No information is sent, saved,
        or accessed.
      </p>
      <div
        className="preview-switch"
        role="group"
        aria-label="Choose a card to preview"
      >
        <button
          className={card === "project" ? "active" : ""}
          aria-pressed={card === "project"}
          onClick={() => setCard("project")}
        >
          Project URL collection
        </button>
        <button
          className={card === "expert" ? "active" : ""}
          aria-pressed={card === "expert"}
          onClick={() => setCard("expert")}
        >
          Expertise card concepts
        </button>
      </div>
      <section
        className={`card-conversation ${card === "expert" ? "comparison-conversation" : ""}`}
        aria-label="Bot card preview"
      >
        <div className="card-sender">
          <span className="kf-chat-icon kf-bot-mark" aria-hidden="true" />
          <div>
            <strong>Kearney Expert Finder</strong>
            <span>Bot preview</span>
          </div>
        </div>
        {card === "project" ? (
          <div className="card-frame">
            <ProjectUrlCard />
          </div>
        ) : (
          <div className="expert-concept-section">
            <p className="concept-intro">
              Two possible interpretations of the requested expertise card, for
              discussion with the product team.
            </p>
            <div className="expert-concept-grid">
              <section aria-labelledby="response-concept-title">
                <div className="concept-label">
                  <h2 id="response-concept-title">Expert response</h2>
                  <p>For a colleague receiving a request</p>
                </div>
                <ExpertRequestCard />
              </section>
              <section aria-labelledby="profile-concept-title">
                <div className="concept-label">
                  <h2 id="profile-concept-title">Expert profile</h2>
                  <p>For a colleague viewing a match</p>
                </div>
                <ExpertProfileCard />
              </section>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
