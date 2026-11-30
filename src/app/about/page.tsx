import Link from "next/link";
import { UsersRound } from "lucide-react";
export default function AboutPage() {
  return (
    <div className="kf-page kf-about">
      <div className="kf-title">
        <h1>About Kearney Expert Finder</h1>
        <p>
          Find the people and experience that can help you move your work
          forward.
        </p>
      </div>
      <div className="kf-about-section">
        <h2 className="kf-icon-heading">
          <UsersRound size={20} aria-hidden="true" />
          Discover expertise across Kearney
        </h2>
        <p>
          Expert Finder brings colleagues and their experience together in one
          place. Keep your experience up to date so others can find the right
          person for the right question.
        </p>
        <Link className="kf-button primary" href="/experience">
          Manage your experience
        </Link>
      </div>
      <p className="kf-caption">
        This is an interactive UX prototype with sample information.
      </p>
    </div>
  );
}
