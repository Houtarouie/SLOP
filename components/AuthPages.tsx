"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useStore } from "@/lib/store";

const AVATARS = ["🦁", "🐯", "🦅", "🐺", "🔥", "💀", "🗿", "⚡", "🏆", "🦊", "🐉", "👑"];

function AvatarPicker({ selected, onSelect }: { selected: string; onSelect: (a: string) => void }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: "8px", margin: "12px 0" }}>
      {AVATARS.map((a) => (
        <motion.button
          key={a}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onSelect(a)}
          style={{
            fontSize: "28px",
            border: selected === a ? "2px solid var(--brown)" : "2px solid transparent",
            borderRadius: "12px",
            padding: "8px",
            background: selected === a ? "rgba(74,44,26,0.08)" : "transparent",
            cursor: "pointer",
            transition: "all 0.15s",
          }}
        >{a}</motion.button>
      ))}
    </div>
  );
}

export function SignInPage() {
  const { setView, signIn } = useStore();
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("🦁");
  const [error, setError] = useState("");

  const handle = () => {
    if (!name.trim()) { setError("Bhai naam toh daal 😤"); return; }
    if (name.trim().length < 2) { setError("Ek letter name? Really bro?"); return; }
    signIn(name.trim(), avatar);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", position: "relative", zIndex: 1 }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="glass-card"
        style={{ width: "100%", maxWidth: "420px", padding: "40px" }}
      >
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ fontSize: "48px", marginBottom: "12px" }}>🗝️</div>
          <h2 className="serif" style={{ fontSize: "32px", fontStyle: "italic", color: "var(--brown)" }}>Welcome Back</h2>
          <p style={{ fontSize: "13px", color: "var(--muted)", marginTop: "6px" }}>Tu sahi jagah aaya hai, bhai</p>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label style={{ fontSize: "12px", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em", display: "block", marginBottom: "8px" }}>
            Your Name
          </label>
          <input
            placeholder="Arjun Bhai, Dev G, Vikram..."
            value={name}
            onChange={(e) => { setName(e.target.value); setError(""); }}
            onKeyDown={(e) => e.key === "Enter" && handle()}
          />
        </div>

        <div style={{ marginBottom: "24px" }}>
          <label style={{ fontSize: "12px", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em", display: "block", marginBottom: "8px" }}>
            Pick Your Spirit Animal
          </label>
          <AvatarPicker selected={avatar} onSelect={setAvatar} />
        </div>

        {error && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: "13px", color: "var(--rose-dark)", marginBottom: "16px", textAlign: "center" }}>
            {error}
          </motion.p>
        )}

        <motion.button
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
          className="btn-primary"
          style={{ width: "100%", padding: "14px", fontSize: "15px" }}
          onClick={handle}
        >
          Enter the Arena 🏟️
        </motion.button>

        <button
          onClick={() => setView("landing")}
          style={{ width: "100%", marginTop: "12px", background: "none", border: "none", color: "var(--muted)", fontSize: "13px", cursor: "pointer", padding: "8px" }}
        >
          ← Back
        </button>
      </motion.div>
    </div>
  );
}

export function JoinPage() {
  const { setView, joinRoom } = useStore();
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("🦁");
  const [error, setError] = useState("");
  const [step, setStep] = useState<1 | 2>(1);

  const handleCode = () => {
    if (code.toUpperCase() !== "BOYS2025") { setError("Wrong code bhai 😂 Galat jagah aaya"); return; }
    setStep(2); setError("");
  };

  const handleJoin = () => {
    if (!name.trim()) { setError("Naam toh batao yaar 😅"); return; }
    joinRoom(code, name.trim(), avatar);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", position: "relative", zIndex: 1 }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="glass-card"
        style={{ width: "100%", maxWidth: "420px", padding: "40px" }}
      >
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ fontSize: "48px", marginBottom: "12px" }}>🎟️</div>
          <h2 className="serif" style={{ fontSize: "32px", fontStyle: "italic", color: "var(--brown)" }}>Join The Boys</h2>
          <p style={{ fontSize: "13px", color: "var(--muted)", marginTop: "6px" }}>Invite-only. Code maangte hai.</p>
        </div>

        {step === 1 ? (
          <>
            <div style={{ marginBottom: "20px" }}>
              <label style={{ fontSize: "12px", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em", display: "block", marginBottom: "8px" }}>
                Room Code
              </label>
              <input
                placeholder="BOYS2025"
                value={code}
                onChange={(e) => { setCode(e.target.value.toUpperCase()); setError(""); }}
                onKeyDown={(e) => e.key === "Enter" && handleCode()}
                style={{ textAlign: "center", fontSize: "18px", letterSpacing: "4px", fontWeight: "600" }}
              />
              <p style={{ fontSize: "11px", color: "var(--muted)", marginTop: "6px", textAlign: "center" }}>
                Hint: ask karo apne bhai se 😏
              </p>
            </div>

            {error && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: "13px", color: "var(--rose-dark)", marginBottom: "16px", textAlign: "center" }}>
                {error}
              </motion.p>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className="btn-primary"
              style={{ width: "100%", padding: "14px" }}
              onClick={handleCode}
            >
              Verify Code 🔐
            </motion.button>
          </>
        ) : (
          <>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <div style={{ marginBottom: "20px" }}>
                <label style={{ fontSize: "12px", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em", display: "block", marginBottom: "8px" }}>
                  Your Name
                </label>
                <input
                  placeholder="Apna naam likhao..."
                  value={name}
                  onChange={(e) => { setName(e.target.value); setError(""); }}
                />
              </div>
              <div style={{ marginBottom: "24px" }}>
                <label style={{ fontSize: "12px", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em", display: "block", marginBottom: "8px" }}>
                  Spirit Animal
                </label>
                <AvatarPicker selected={avatar} onSelect={setAvatar} />
              </div>
              {error && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: "13px", color: "var(--rose-dark)", marginBottom: "16px", textAlign: "center" }}>
                  {error}
                </motion.p>
              )}
              <motion.button
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="btn-primary"
                style={{ width: "100%", padding: "14px" }}
                onClick={handleJoin}
              >
                Join the Grind 💪
              </motion.button>
            </motion.div>
          </>
        )}

        <button
          onClick={() => step === 2 ? setStep(1) : setView("landing")}
          style={{ width: "100%", marginTop: "12px", background: "none", border: "none", color: "var(--muted)", fontSize: "13px", cursor: "pointer", padding: "8px" }}
        >
          ← Back
        </button>
      </motion.div>
    </div>
  );
}
