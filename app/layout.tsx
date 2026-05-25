import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NoFap Contest 🎀 — The Boys' Discipline Arena",
  description: "Track streaks. Survive dares. Face the leaderboard. Invite-only.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="noise-bg" />
        {children}
      </body>
    </html>
  );
}
