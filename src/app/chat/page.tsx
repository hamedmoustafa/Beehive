"use client";
import { useState, type FormEvent } from "react";
import { Send, MessageCircle } from "lucide-react";
export default function ChatPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  const send = (event: FormEvent) => {
    event.preventDefault();
    const message = input.trim();
    if (!message) return;
    setMessages((current) => [...current, message]);
    setInput("");
  };
  return (
    <div className="kf-page kf-chat-page">
      <div className="kf-title">
        <h1>Find the right expertise</h1>
        <p>Connect with colleagues who have the experience you need.</p>
      </div>
      <div className="kf-chat-body">
        <div className="kf-chat-welcome">
          <span className="kf-chat-icon">
            <MessageCircle size={22} />
          </span>
          <div>
            <strong>Kearney Expert Finder</strong>
            <p>
              Ask about a topic, industry, or type of experience to get started.
            </p>
            <p className="kf-caption">
              This conversation is a UX preview. Responses and expert search are
              not connected.
            </p>
          </div>
        </div>
        <div className="kf-chat-messages" aria-live="polite">
          {messages.map((message, index) => (
            <div className="kf-message-pair" key={index}>
              <p className="kf-user-message">{message}</p>
              <p className="kf-bot-message">
                Your message is shown here for the prototype. Expert
                recommendations will be available when the service is connected.
              </p>
            </div>
          ))}
        </div>
      </div>
      <form className="kf-composer" onSubmit={send}>
        <label className="sr-only" htmlFor="chat-message">
          Message Expert Finder
        </label>
        <input
          id="chat-message"
          placeholder="Ask about expertise or experience"
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />
        <button
          type="submit"
          aria-label="Send message"
          disabled={!input.trim()}
        >
          <Send size={20} />
        </button>
      </form>
    </div>
  );
}
