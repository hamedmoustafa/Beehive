"use client";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowUp, MessageSquareText, Link2, UsersRound } from "lucide-react";
import { ProjectUrlCard } from "@/components/cards/project-url-card";
import { ExpertRequestCard } from "@/components/cards/expert-request-card";
import { ExpertProfileCard } from "@/components/cards/expert-profile-card";
import { ExpertResults } from "@/components/cards/expert-results";

type Message = { id: number; text: string };
function SampleReply() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1800);
    return () => window.clearTimeout(timer);
  }, []);
  return <div className="chat-answer"><span className="chat-answer-mark kf-brand-mark" aria-hidden="true" /><div><strong>Expert Finder</strong>{loading ? <div className="chat-loading" role="status"><span className="chat-loading-dots" aria-hidden="true"><i /><i /><i /></span><span>Preparing sample results…</span></div> : <><p>Sample results only — these are not matched to your question.</p><ExpertResults /></>}</div></div>;
}
export default function ChatPage() {
  const [view, setView] = useState<"chat" | "project" | "expert">("chat");
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  function send(text: string) {
    const value = text.trim();
    if (!value) return;
    setMessages((current) => [...current, { id: current.length, text: value }]);
    setQuery("");
  }
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); send(query); }
  return (
    <div className="kf-page chat-page">
      <div className="chat-page-header"><div><h1>Expert Finder</h1><p>Find people and experience across Kearney.</p></div><span className="chat-demo-label">Prototype · sample data</span></div>
      <nav className="chat-view-switch" aria-label="Chat views">
        <button className={view === "chat" ? "active" : ""} aria-pressed={view === "chat"} onClick={() => setView("chat")}><MessageSquareText size={16} aria-hidden="true" /> Chat</button>
        <button className={view === "project" ? "active" : ""} aria-pressed={view === "project"} onClick={() => setView("project")}><Link2 size={16} aria-hidden="true" /> Project URLs</button>
        <button className={view === "expert" ? "active" : ""} aria-pressed={view === "expert"} onClick={() => setView("expert")}><UsersRound size={16} aria-hidden="true" /> Expertise cards</button>
      </nav>
      {view === "chat" ? (
        <section className="chat-workspace" aria-label="Expert Finder conversation">
          <div className="chat-thread" aria-live="polite">
            {messages.length === 0 ? (
              <div className="chat-welcome">
                <span className="chat-welcome-mark kf-brand-mark" aria-hidden="true" />
                <h2>Who are you looking for?</h2><p>Ask about a skill, industry, or project.</p>
                <div className="chat-suggestions">
                  {["Retail pricing in the Middle East", "Experts in transformation"].map((suggestion) => <button type="button" key={suggestion} onClick={() => send(suggestion)}>{suggestion} <span aria-hidden="true">↗</span></button>)}
                </div>
              </div>
            ) : messages.map((message) => (
              <div className="chat-exchange" key={message.id}>
                <div className="chat-user-message">{message.text}</div>
                <SampleReply />
              </div>
            ))}
          </div>
          <form className="chat-composer" onSubmit={submit}>
            <label className="sr-only" htmlFor="chat-query">Ask Expert Finder</label>
            <textarea id="chat-query" value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); send(query); } }} placeholder="Ask about expertise or experience" rows={1} />
            <button type="submit" disabled={!query.trim()} aria-label="Send message"><ArrowUp size={19} aria-hidden="true" /></button>
          </form>
          <div className="chat-bottom"><p className="chat-footnote">Sample responses only. No messages are sent.</p>{messages.length > 0 && <button type="button" onClick={() => { setMessages([]); setQuery(""); }}>Start new chat</button>}</div>
        </section>
      ) : (
        <section className="card-conversation comparison-conversation" aria-label="Bot card preview">
          <div className="card-sender"><span className="kf-chat-icon kf-bot-mark" aria-hidden="true" /><div><strong>Kearney Expert Finder</strong><span>Bot card preview</span></div></div>
          {view === "project" ? <ProjectUrlCard /> : <div className="expert-concept-grid"><section aria-label="Expert response"><div className="concept-label"><h2>Expert response</h2></div><ExpertRequestCard /></section><section aria-label="Expert profile"><div className="concept-label"><h2>Expert profile</h2></div><ExpertProfileCard /></section></div>}
        </section>
      )}
    </div>
  );
}
