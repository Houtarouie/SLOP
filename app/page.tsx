"use client";
import { useStore } from "@/lib/store";
import LandingPage from "@/components/LandingPage";
import { SignInPage, JoinPage } from "@/components/AuthPages";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  const view = useStore((s) => s.view);

  if (view === "signin") return <SignInPage />;
  if (view === "join") return <JoinPage />;
  if (view === "dashboard") return <Dashboard />;
  return <LandingPage />;
}
