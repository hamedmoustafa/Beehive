"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { MessageSquare, BriefcaseBusiness, CircleHelp } from "lucide-react";

const tabs = [
  { name: "Chat", href: "/chat", icon: MessageSquare },
  { name: "Experience", href: "/experience", icon: BriefcaseBusiness },
  { name: "About", href: "/about", icon: CircleHelp },
];
export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const activePath =
    pathname === "/" ? "/experience" : pathname.replace(/\/$/, "");
  return (
    <div className="kf-app">
      <header className="kf-header">
        <div className="kf-brand">
          <span className="kf-brand-mark" aria-hidden="true" />
          <span>Kearney Expert Finder</span>
        </div>
        <nav className="kf-nav" aria-label="Expert Finder navigation">
          {tabs.map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={activePath === tab.href ? "page" : undefined}
              className={activePath === tab.href ? "active" : ""}
            >
              <tab.icon size={17} strokeWidth={1.8} aria-hidden="true" />
              {tab.name}
            </Link>
          ))}
        </nav>
        <div className="kf-user">
          Example profile <strong>Sample user</strong>
        </div>
      </header>
      <main className="kf-main">{children}</main>
    </div>
  );
}
