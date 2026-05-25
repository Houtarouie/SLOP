"use client";
import { motion } from "framer-motion";
import { useStore } from "@/lib/store";

const MEMES = [
  { emoji: "🗿", label: "mogger detected" },
  { emoji: "😤", label: "no cap no fap" },
  { emoji: "💪", label: "gym is therapy" },
  { emoji: "🔥", label: "rizz loading..." },
];

export default function LandingPage() {
  const setView = useStore((s) => s.setView);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px", position: "relative", zIndex: 1 }}>
      
      {/* Floating decorations */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{ position: "absolute", top: "8%", left: "8%", fontSize: "32px", opacity: 0.3 }}
      >🏆</motion.div>
      <motion.div
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 3, repeat: Infinity }}
        style={{ position: "absolute", top: "15%", right: "10%", fontSize: "28px", opacity: 0.4 }}
      >💪</motion.div>
      <motion.div
        animate={{ rotate: [-5, 5, -5] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        style={{ position: "absolute", bottom: "20%", left: "5%", fontSize: "36px", opacity: 0.3 }}
      >🗿</motion.div>
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ position: "absolute", bottom: "15%", right: "8%", fontSize: "30px", opacity: 0.35 }}
      >🔥</motion.div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        style={{ textAlign: "center", maxWidth: "520px", width: "100%" }}
      >
        {/* Bow emoji */}
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ fontSize: "64px", marginBottom: "24px" }}
        >🎀</motion.div>

        {/* Title */}
        <motion.h1
          className="serif"
          style={{ fontSize: "clamp(48px, 10vw, 82px)", fontStyle: "italic", color: "var(--brown)", lineHeight: 1.05, marginBottom: "12px", fontWeight: 700 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          NoFap Contest
        </motion.h1>

        <motion.p
          style={{ fontSize: "16px", color: "var(--muted)", fontStyle: "italic", marginBottom: "6px" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          a private discipline competition for the boys 😤
        </motion.p>

        <motion.p
          style={{ fontSize: "13px", color: "var(--muted)", marginBottom: "40px", letterSpacing: "0.05em" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          track streaks · survive dares · face the leaderboard · cry in the group chat
        </motion.p>

        {/* Meme badges */}
        <motion.div
          style={{ display: "flex", gap: "8px", justifyContent: "center", marginBottom: "40px", flexWrap: "wrap" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {MEMES.map((m, i) => (
            <motion.div
              key={m.label}
              whileHover={{ scale: 1.1, rotate: [-2, 2, -2] }}
              style={{
                background: "rgba(255,255,255,0.6)",
                border: "1px solid var(--warm)",
                borderRadius: "50px",
                padding: "6px 14px",
                fontSize: "12px",
                color: "var(--brown-light)",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                cursor: "default",
                backdropFilter: "blur(8px)",
              }}
            >
              <span>{m.emoji}</span> {m.label}
            </motion.div>
          ))}
        </motion.div>

        {/* Buttons */}
        <motion.div
          style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="btn-primary"
            style={{ padding: "14px 36px", fontSize: "15px", display: "flex", alignItems: "center", gap: "8px" }}
            onClick={() => setView("signin")}
          >
            Sign In 🗝️
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="btn-outline"
            style={{ padding: "14px 36px", fontSize: "15px" }}
            onClick={() => setView("join")}
          >
            Join with Code
          </motion.button>
        </motion.div>

        {/* Stats banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="glass-card"
          style={{ marginTop: "48px", padding: "20px 32px", display: "flex", gap: "32px", justifyContent: "center" }}
        >
          {[
            { val: "5", label: "Warriors" },
            { val: "47", label: "Best Streak" },
            { val: "BOYS2025", label: "Room Code" },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div className="bebas" style={{ fontSize: "28px", color: "var(--brown)", letterSpacing: "1px" }}>{s.val}</div>
              <div style={{ fontSize: "11px", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Footer */}
        <motion.p
          style={{ marginTop: "32px", fontSize: "12px", color: "var(--muted)", fontStyle: "italic" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          invite-only · private · beta · no kachra allowed
        </motion.p>
      </motion.div>
    </div>
  );
}
