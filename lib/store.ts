"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Player {
  id: string;
  name: string;
  avatar: string;
  streak: number;
  bestStreak: number;
  startDate: string;
  fails: number;
  daresDone: number;
  title: string;
  joinedAt: string;
}

export interface Dare {
  id: string;
  text: string;
  difficulty: "easy" | "medium" | "hard" | "extreme";
  assignedTo?: string;
  completedBy?: string[];
}

interface Store {
  currentUser: Player | null;
  players: Player[];
  dares: Dare[];
  roomCode: string;
  view: "landing" | "signin" | "join" | "dashboard";
  setView: (v: Store["view"]) => void;
  signIn: (name: string, avatar: string) => void;
  joinRoom: (code: string, name: string, avatar: string) => void;
  reportFail: (playerId: string) => void;
  completeDare: (dareId: string, playerId: string) => void;
  updateStreak: () => void;
  logout: () => void;
}

const DARES: Dare[] = [
  { id: "d1", text: "Do 100 pushups today — no rest for the wicked 💪", difficulty: "medium" },
  { id: "d2", text: "Cold shower for 5 minutes. Jai Shree Ram and dive in 🥶", difficulty: "easy" },
  { id: "d3", text: "Wake up at 5 AM for 3 days straight. Brahma muhurat grind 🌅", difficulty: "hard" },
  { id: "d4", text: "No phone for 24 hours. Touch grass, king 🌿", difficulty: "medium" },
  { id: "d5", text: "Post a gym selfie with 'Mere paas character hai' as caption 😤", difficulty: "easy" },
  { id: "d6", text: "Eat only daal-roti for 2 days. Maa ke haath ka khana 🍽️", difficulty: "medium" },
  { id: "d7", text: "Run 5km. Utha patak, bhai 🏃", difficulty: "medium" },
  { id: "d8", text: "Learn 10 new vocabulary words. Angreezi mein baat karo 📚", difficulty: "easy" },
  { id: "d9", text: "Meditate 30 mins. Shant mann, shant aatma 🧘", difficulty: "medium" },
  { id: "d10", text: "No social media for 3 days. Instagram nahi, abs banana hai 📵", difficulty: "hard" },
  { id: "d11", text: "Write a letter to your future self. Kal ka version dekho 📝", difficulty: "easy" },
  { id: "d12", text: "30-day no-junk food pledge. Samosa nahi, six-pack banana hai 🥗", difficulty: "extreme" },
];

const MOCK_PLAYERS: Player[] = [
  { id: "p1", name: "Arjun Bhai", avatar: "🦁", streak: 47, bestStreak: 47, startDate: new Date(Date.now()-47*86400000).toISOString(), fails: 1, daresDone: 8, title: "SIGMA KING", joinedAt: new Date().toISOString() },
  { id: "p2", name: "Vikram G", avatar: "🐯", streak: 31, bestStreak: 45, startDate: new Date(Date.now()-31*86400000).toISOString(), fails: 3, daresDone: 6, title: "THE GRINDER", joinedAt: new Date().toISOString() },
  { id: "p3", name: "Dev Sharma", avatar: "🦅", streak: 22, bestStreak: 22, startDate: new Date(Date.now()-22*86400000).toISOString(), fails: 2, daresDone: 5, title: "RISING CHAD", joinedAt: new Date().toISOString() },
  { id: "p4", name: "Rohit Bro", avatar: "🐺", streak: 15, bestStreak: 30, startDate: new Date(Date.now()-15*86400000).toISOString(), fails: 5, daresDone: 4, title: "FALLEN WARRIOR", joinedAt: new Date().toISOString() },
  { id: "p5", name: "Karan Paaji", avatar: "🔥", streak: 8, bestStreak: 20, startDate: new Date(Date.now()-8*86400000).toISOString(), fails: 7, daresDone: 3, title: "KEEP TRYING BRO", joinedAt: new Date().toISOString() },
];

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      currentUser: null,
      players: MOCK_PLAYERS,
      dares: DARES,
      roomCode: "BOYS2025",
      view: "landing",
      setView: (v) => set({ view: v }),
      signIn: (name, avatar) => {
        const player: Player = {
          id: `p_${Date.now()}`,
          name, avatar,
          streak: 0, bestStreak: 0,
          startDate: new Date().toISOString(),
          fails: 0, daresDone: 0,
          title: "FRESH RECRUIT",
          joinedAt: new Date().toISOString(),
        };
        set((s) => ({ currentUser: player, players: [...s.players, player], view: "dashboard" }));
      },
      joinRoom: (code, name, avatar) => {
        if (code.toUpperCase() !== "BOYS2025") return;
        get().signIn(name, avatar);
      },
      reportFail: (playerId) => {
        set((s) => ({
          players: s.players.map((p) =>
            p.id === playerId ? { ...p, streak: 0, fails: p.fails + 1, startDate: new Date().toISOString(), title: getFallTitle(p.fails + 1) } : p
          ),
          currentUser: s.currentUser?.id === playerId
            ? { ...s.currentUser, streak: 0, fails: s.currentUser.fails + 1, startDate: new Date().toISOString(), title: getFallTitle(s.currentUser.fails + 1) }
            : s.currentUser,
        }));
      },
      completeDare: (dareId, playerId) => {
        set((s) => ({
          players: s.players.map((p) =>
            p.id === playerId ? { ...p, daresDone: p.daresDone + 1 } : p
          ),
          currentUser: s.currentUser?.id === playerId
            ? { ...s.currentUser, daresDone: s.currentUser.daresDone + 1 }
            : s.currentUser,
          dares: s.dares.map((d) =>
            d.id === dareId ? { ...d, completedBy: [...(d.completedBy || []), playerId] } : d
          ),
        }));
      },
      updateStreak: () => {
        const { currentUser } = get();
        if (!currentUser) return;
        const days = Math.floor((Date.now() - new Date(currentUser.startDate).getTime()) / 86400000);
        const best = Math.max(days, currentUser.bestStreak);
        const title = getTitle(days);
        set((s) => ({
          currentUser: { ...s.currentUser!, streak: days, bestStreak: best, title },
          players: s.players.map((p) =>
            p.id === currentUser.id ? { ...p, streak: days, bestStreak: best, title } : p
          ),
        }));
      },
      logout: () => set({ currentUser: null, view: "landing" }),
    }),
    { name: "nofap-contest-store" }
  )
);

function getTitle(days: number): string {
  if (days >= 90) return "ABSOLUTE GIGACHAD";
  if (days >= 60) return "SIGMA MALE";
  if (days >= 30) return "CERTIFIED CHAD";
  if (days >= 21) return "THE GRINDER";
  if (days >= 14) return "RISING WARRIOR";
  if (days >= 7) return "SHOWING PROMISE";
  if (days >= 3) return "FRESH RECRUIT";
  return "JUST STARTED BRO";
}

function getFallTitle(fails: number): string {
  if (fails >= 10) return "SERIAL RELAPSER 💀";
  if (fails >= 7) return "KEEP TRYING BRO";
  if (fails >= 5) return "FALLEN WARRIOR";
  if (fails >= 3) return "TOUCHED GRASS INSTEAD";
  return "HAD A MOMENT";
}
