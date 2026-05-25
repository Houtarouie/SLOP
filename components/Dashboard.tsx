"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store";

const MEME_REACTIONS = {
  0: { emoji: "🥚", msg: "Abhi shuru hua hai. Seedha rahe bhai." },
  1: { emoji: "🐣", msg: "Ek din ho gaya! Bas abhi chalta hai." },
  3: { emoji: "🗿", msg: "3 days. Mogger vibes incoming 😤" },
  7: { emoji: "💪", msg: "EK HAFTE! Tu sach mein chad ban raha hai." },
  14: { emoji: "🔥", msg: "2 weeks! Yaar tu toh legend hai 🔥" },
  21: { emoji: "👑", msg: "21 days habit ban gayi! KING BEHAVIOR." },
  30: { emoji: "🏆", msg: "30 DAYS! Certified Chad. Respect. 🙏" },
  60: { emoji: "⚡", msg: "2 MONTHS?! Bhai tu actually sigma hai." },
  90: { emoji: "🌟", msg: "90 DAYS. ABSOLUTE GIGACHAD. WE BOW DOWN." },
};

function getReaction(streak: number) {
  const keys = Object.keys(MEME_REACTIONS).map(Number).sort((a, b) => b - a);
  for (const k of keys) {
    if (streak >= k) return MEME_REACTIONS[k as keyof typeof MEME_REACTIONS];
  }
  return MEME_REACTIONS[0];
}

const TABS = ["🏠 Home", "🏆 Leaderboard", "⚡ Dares", "😤 Wall of Shame"];

export default function Dashboard() {
  const { currentUser, players, dares, reportFail, completeDare, updateStreak, logout } = useStore();
  const [tab, setTab] = useState(0);
  const [showFailConfirm, setShowFailConfirm] = useState(false);
  const [showShame, setShowShame] = useState(false);
  const [completedDare, setCompletedDare] = useState<string | null>(null);

  useEffect(() => {
    updateStreak();
    const interval = setInterval(updateStreak, 60000);
    return () => clearInterval(interval);
  }, []);

  if (!currentUser) return null;

  const sorted = [...players].sort((a, b) => b.streak - a.streak);
  const userRank = sorted.findIndex((p) => p.id === currentUser.id) + 1;
  const reaction = getReaction(currentUser.streak);

  return (
    <div style={{ minHeight: "100vh", position: "relative", zIndex: 1 }}>
      {/* Header */}
      <header style={{
        padding: "16px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid rgba(74,44,26,0.1)",
        background: "rgba(253,246,240,0.8)",
        backdropFilter: "blur(12px)",
        position: "sticky", top: 0, zIndex: 10,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "24px" }}>🎀</span>
          <span className="serif" style={{ fontSize: "20px", fontStyle: "italic", color: "var(--brown)", fontWeight: 700 }}>NoFap Contest</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ fontSize: "22px" }}>{currentUser.avatar}</span>
          <span style={{ fontSize: "14px", color: "var(--brown-light)", fontWeight: 500 }}>{currentUser.name}</span>
          <button onClick={logout} style={{ background: "none", border: "none", color: "var(--muted)", fontSize: "13px", cursor: "pointer" }}>
            logout
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div style={{ padding: "0 24px", borderBottom: "1px solid rgba(74,44,26,0.08)", background: "rgba(253,246,240,0.6)", display: "flex", gap: "4px", overflowX: "auto" }}>
        {TABS.map((t, i) => (
          <button
            key={t}
            onClick={() => setTab(i)}
            style={{
              padding: "14px 20px",
              background: "none",
              border: "none",
              borderBottom: tab === i ? "2px solid var(--brown)" : "2px solid transparent",
              color: tab === i ? "var(--brown)" : "var(--muted)",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "14px",
              fontWeight: tab === i ? 600 : 400,
              cursor: "pointer",
              whiteSpace: "nowrap",
              transition: "all 0.15s",
            }}
          >{t}</button>
        ))}
      </div>

      <div style={{ padding: "24px", maxWidth: "720px", margin: "0 auto" }}>
        <AnimatePresence mode="wait">

          {/* HOME TAB */}
          {tab === 0 && (
            <motion.div key="home" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              
              {/* Streak Hero */}
              <div className="glass-card" style={{ padding: "32px", textAlign: "center", marginBottom: "20px" }}>
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ fontSize: "64px", marginBottom: "8px" }}
                  className={currentUser.streak > 0 ? "streak-fire" : ""}
                >
                  {reaction.emoji}
                </motion.div>
                <div className="bebas" style={{ fontSize: "80px", color: "var(--brown)", lineHeight: 1 }}>
                  {currentUser.streak}
                </div>
                <div style={{ fontSize: "14px", color: "var(--muted)", marginBottom: "8px" }}>days without falling</div>
                <div style={{
                  display: "inline-block",
                  background: "var(--brown)",
                  color: "var(--cream)",
                  padding: "4px 16px",
                  borderRadius: "50px",
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  marginBottom: "12px",
                }}>
                  {currentUser.title}
                </div>
                <p style={{ fontSize: "14px", color: "var(--brown-light)", fontStyle: "italic" }}>{reaction.msg}</p>
              </div>

              {/* Stats row */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "20px" }}>
                {[
                  { label: "Best Streak", val: currentUser.bestStreak, emoji: "🏆" },
                  { label: "Total Fails", val: currentUser.fails, emoji: "💀" },
                  { label: "Dares Done", val: currentUser.daresDone, emoji: "⚡" },
                ].map((s) => (
                  <div key={s.label} className="glass-card" style={{ padding: "16px", textAlign: "center" }}>
                    <div style={{ fontSize: "24px" }}>{s.emoji}</div>
                    <div className="bebas" style={{ fontSize: "32px", color: "var(--brown)" }}>{s.val}</div>
                    <div style={{ fontSize: "11px", color: "var(--muted)" }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Rank */}
              <div className="glass-card" style={{ padding: "20px", marginBottom: "20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: "12px", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>Your Rank</div>
                  <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--brown)" }}>#{userRank} of {players.length}</div>
                </div>
                <div style={{ fontSize: "48px" }}>
                  {userRank === 1 ? "👑" : userRank === 2 ? "🥈" : userRank === 3 ? "🥉" : "😤"}
                </div>
              </div>

              {/* Action buttons */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <motion.button
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={() => setShowFailConfirm(true)}
                  style={{
                    padding: "16px",
                    background: "rgba(201,123,123,0.15)",
                    border: "1.5px solid rgba(201,123,123,0.4)",
                    borderRadius: "16px",
                    cursor: "pointer",
                    textAlign: "center",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  <div style={{ fontSize: "28px" }}>💀</div>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--rose-dark)", marginTop: "4px" }}>Report Fail</div>
                  <div style={{ fontSize: "11px", color: "var(--muted)" }}>Sach mein gira? Batao.</div>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={() => setTab(2)}
                  style={{
                    padding: "16px",
                    background: "rgba(74,44,26,0.06)",
                    border: "1.5px solid rgba(74,44,26,0.15)",
                    borderRadius: "16px",
                    cursor: "pointer",
                    textAlign: "center",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  <div style={{ fontSize: "28px" }}>⚡</div>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--brown)", marginTop: "4px" }}>Take a Dare</div>
                  <div style={{ fontSize: "11px", color: "var(--muted)" }}>Prove yourself, king</div>
                </motion.button>
              </div>

              {/* Fail confirmation modal */}
              <AnimatePresence>
                {showFailConfirm && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{
                      position: "fixed", inset: 0, background: "rgba(74,44,26,0.4)", backdropFilter: "blur(8px)",
                      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: "24px",
                    }}
                    onClick={() => setShowFailConfirm(false)}
                  >
                    <motion.div
                      initial={{ scale: 0.8, y: 20 }}
                      animate={{ scale: 1, y: 0 }}
                      exit={{ scale: 0.8 }}
                      className="glass-card"
                      style={{ padding: "40px", maxWidth: "380px", width: "100%", textAlign: "center" }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div style={{ fontSize: "64px", marginBottom: "16px" }}>😔</div>
                      <h3 className="serif" style={{ fontSize: "24px", fontStyle: "italic", color: "var(--brown)", marginBottom: "8px" }}>
                        Seriously bhai?
                      </h3>
                      <p style={{ fontSize: "14px", color: "var(--muted)", marginBottom: "24px" }}>
                        Tu sach mein gira? Ek baar soch le. Streak {currentUser.streak} days ka tha... 😭
                      </p>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                        <button
                          className="btn-outline"
                          onClick={() => setShowFailConfirm(false)}
                        >
                          Nahin bhai 🙏
                        </button>
                        <button
                          onClick={() => { reportFail(currentUser.id); setShowFailConfirm(false); }}
                          style={{
                            padding: "12px",
                            background: "var(--rose-dark)",
                            color: "white",
                            border: "none",
                            borderRadius: "50px",
                            cursor: "pointer",
                            fontFamily: "'DM Sans', sans-serif",
                            fontWeight: 500,
                          }}
                        >
                          Haan gira 💀
                        </button>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* LEADERBOARD TAB */}
          {tab === 1 && (
            <motion.div key="lb" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <div style={{ marginBottom: "16px" }}>
                <h2 className="serif" style={{ fontSize: "28px", fontStyle: "italic", color: "var(--brown)" }}>The Leaderboard 🏆</h2>
                <p style={{ fontSize: "13px", color: "var(--muted)" }}>Sharam nahi aati? Tab dekho apni rank.</p>
              </div>

              {/* Top 3 podium */}
              {sorted.length >= 3 && (
                <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "12px", marginBottom: "24px", padding: "24px 0" }}>
                  {[sorted[1], sorted[0], sorted[2]].map((p, vi) => {
                    const rank = vi === 0 ? 2 : vi === 1 ? 1 : 3;
                    const heights = [100, 130, 80];
                    const isMe = p.id === currentUser.id;
                    return (
                      <motion.div
                        key={p.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: vi * 0.1 }}
                        style={{ textAlign: "center", flex: 1 }}
                      >
                        <div style={{ fontSize: "40px", marginBottom: "8px" }}>{p.avatar}</div>
                        <div style={{ fontSize: "12px", fontWeight: 600, color: isMe ? "var(--rose-dark)" : "var(--brown)", marginBottom: "4px" }}>
                          {p.name}{isMe ? " (You)" : ""}
                        </div>
                        <div style={{ fontSize: "10px", color: "var(--muted)", marginBottom: "8px" }}>{p.streak}d</div>
                        <div style={{
                          height: `${heights[vi]}px`,
                          background: rank === 1 ? "var(--brown)" : rank === 2 ? "var(--warm)" : "var(--cream2)",
                          borderRadius: "8px 8px 0 0",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "24px",
                        }}>
                          {rank === 1 ? "👑" : rank === 2 ? "🥈" : "🥉"}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}

              {/* Full list */}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {sorted.map((p, i) => {
                  const isMe = p.id === currentUser.id;
                  return (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="leaderboard-row"
                      style={{
                        padding: "16px 20px",
                        background: isMe ? "rgba(74,44,26,0.08)" : "rgba(255,255,255,0.5)",
                        border: isMe ? "1.5px solid var(--brown)" : "1px solid rgba(255,255,255,0.8)",
                        borderRadius: "16px",
                        display: "flex",
                        alignItems: "center",
                        gap: "16px",
                        backdropFilter: "blur(8px)",
                      }}
                    >
                      <div style={{ fontSize: "20px", fontWeight: 700, color: "var(--muted)", width: "28px" }}>
                        {i === 0 ? "👑" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`}
                      </div>
                      <div style={{ fontSize: "32px" }}>{p.avatar}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, color: "var(--brown)", fontSize: "15px" }}>
                          {p.name} {isMe && <span style={{ fontSize: "11px", color: "var(--rose-dark)" }}>(You)</span>}
                        </div>
                        <div style={{ fontSize: "11px", color: "var(--muted)" }}>{p.title}</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div className="bebas" style={{ fontSize: "28px", color: p.streak > 0 ? "var(--brown)" : "var(--muted)" }}>
                          {p.streak}d
                        </div>
                        <div style={{ fontSize: "10px", color: "var(--muted)" }}>{p.fails} fails</div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* DARES TAB */}
          {tab === 2 && (
            <motion.div key="dares" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <div style={{ marginBottom: "16px" }}>
                <h2 className="serif" style={{ fontSize: "28px", fontStyle: "italic", color: "var(--brown)" }}>Dare Board ⚡</h2>
                <p style={{ fontSize: "13px", color: "var(--muted)" }}>Complete karo, respect kmao. Dare se daro mat.</p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {dares.map((dare, i) => {
                  const done = dare.completedBy?.includes(currentUser.id);
                  const diffColors = { easy: "#27ae60", medium: "#f39c12", hard: "#e74c3c", extreme: "#8e44ad" };
                  return (
                    <motion.div
                      key={dare.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="glass-card"
                      style={{ padding: "20px", opacity: done ? 0.6 : 1 }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                            <span style={{
                              background: diffColors[dare.difficulty],
                              color: "white",
                              padding: "2px 10px",
                              borderRadius: "50px",
                              fontSize: "10px",
                              fontWeight: 600,
                              textTransform: "uppercase",
                              letterSpacing: "0.05em",
                            }}>{dare.difficulty}</span>
                            {done && <span style={{ fontSize: "11px", color: "#27ae60", fontWeight: 600 }}>✓ Done</span>}
                          </div>
                          <p style={{ fontSize: "14px", color: "var(--brown)", lineHeight: 1.5 }}>{dare.text}</p>
                          {dare.completedBy && dare.completedBy.length > 0 && (
                            <p style={{ fontSize: "11px", color: "var(--muted)", marginTop: "6px" }}>
                              {dare.completedBy.length} warrior{dare.completedBy.length > 1 ? "s" : ""} completed this
                            </p>
                          )}
                        </div>
                        {!done && (
                          <motion.button
                            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                            onClick={() => { completeDare(dare.id, currentUser.id); setCompletedDare(dare.id); setTimeout(() => setCompletedDare(null), 2000); }}
                            className="btn-primary"
                            style={{ padding: "8px 16px", fontSize: "12px", whiteSpace: "nowrap" }}
                          >
                            Done ✓
                          </motion.button>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <AnimatePresence>
                {completedDare && (
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    style={{
                      position: "fixed", bottom: "32px", left: "50%", transform: "translateX(-50%)",
                      background: "var(--brown)", color: "var(--cream)",
                      padding: "16px 28px", borderRadius: "50px",
                      fontSize: "14px", fontWeight: 600, zIndex: 50,
                      display: "flex", alignItems: "center", gap: "8px",
                    }}
                  >
                    💪 Dare complete! Respect earned, king.
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* WALL OF SHAME */}
          {tab === 3 && (
            <motion.div key="shame" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <div style={{ marginBottom: "20px", textAlign: "center" }}>
                <div style={{ fontSize: "48px", marginBottom: "8px" }}>😂</div>
                <h2 className="serif" style={{ fontSize: "28px", fontStyle: "italic", color: "var(--brown)" }}>Wall of Shame</h2>
                <p style={{ fontSize: "13px", color: "var(--muted)" }}>Jo gire, unhe yaad rakho. Kabhi bhulna nahi.</p>
              </div>

              {/* Shame entries */}
              {players.filter((p) => p.fails > 0).sort((a, b) => b.fails - a.fails).map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="glass-card"
                  style={{ padding: "20px", marginBottom: "12px", display: "flex", alignItems: "center", gap: "16px" }}
                >
                  <div style={{ fontSize: "36px" }}>{p.avatar}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, color: "var(--brown)" }}>{p.name} {p.id === currentUser.id && "(You)"}</div>
                    <div style={{ fontSize: "12px", color: "var(--muted)" }}>{p.title}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "24px" }}>💀</div>
                    <div style={{ fontSize: "11px", color: "var(--rose-dark)", fontWeight: 600 }}>{p.fails}x fail</div>
                  </div>
                </motion.div>
              ))}

              {players.filter((p) => p.fails > 0).length === 0 && (
                <div style={{ textAlign: "center", padding: "40px", color: "var(--muted)" }}>
                  <div style={{ fontSize: "48px", marginBottom: "12px" }}>🎉</div>
                  <p>Abhi tak koi nahi gira! Ekdum mast. 🙏</p>
                </div>
              )}

              {/* Motivational meme section */}
              <div className="glass-card" style={{ marginTop: "24px", padding: "24px", textAlign: "center" }}>
                <div style={{ fontSize: "32px", marginBottom: "12px" }}>🗿</div>
                <p className="serif" style={{ fontSize: "18px", fontStyle: "italic", color: "var(--brown)", lineHeight: 1.6 }}>
                  "Ek baar girna failure nahi hai. Uthna nahi — woh failure hai."
                </p>
                <p style={{ fontSize: "12px", color: "var(--muted)", marginTop: "8px" }}>— Some Sigma probably</p>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
