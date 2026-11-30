"use client";
import { useState } from "react";
import { ProjectUrlCard } from "@/components/cards/project-url-card";
import { ExpertRequestCard } from "@/components/cards/expert-request-card";
export default function ChatPage() {
  const [card, setCard] = useState<"project" | "expert">("project");
  return (
    <div className="kf-page card-preview-page">
      <div className="kf-title">
        <h1>Chat</h1>
        <p>Review the two Teams bot card concepts.</p>
      </div>
      <p className="preview-disclaimer">
        Preview with sample content. Actions stay in this browser and do not
        send or access information.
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
          Expertise request
        </button>
      </div>
      <section className="card-conversation" aria-label="Bot card preview">
        <div className="card-sender">
          <span className="kf-chat-icon" aria-hidden="true">
            K
          </span>
          <div>
            <strong>Kearney Expert Finder</strong>
            <span>Bot preview</span>
          </div>
        </div>
        <div className="card-frame" key={card}>
          {card === "project" ? <ProjectUrlCard /> : <ExpertRequestCard />}
        </div>
      </section>
    </div>
  );
}
