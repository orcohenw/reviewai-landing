import React, { useState, useEffect, useRef } from "react";
import Dashboard from "./components/Dashboard";

// ── Color tokens ──────────────────────────────────────────────────────────────
const C = {
  brand: "#25D366",
  brandDim: "rgba(37,211,102,0.12)",
  brandGlow: "rgba(37,211,102,0.20)",
  dark: "#0C0C0F",
  darkCard: "#141416",
  darkCard2: "#1a1a1d",
  darkBorder: "rgba(255,255,255,0.07)",
  darkText: "rgba(255,255,255,0.88)",
  darkMuted: "rgba(255,255,255,0.42)",
};

// ── SVG Icons ─────────────────────────────────────────────────────────────────
const IcoStar = ({ s = 20, fill = false }: { s?: number; fill?: boolean }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill={fill ? C.brand : "none"} stroke={C.brand} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);
const IcoArrow = ({ s = 18 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
  </svg>
);
const IcoMsg = ({ s = 20 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);
const IcoPhone = ({ s = 20 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="2" width="14" height="20" rx="2" /><line x1="12" y1="18" x2="12.01" y2="18" />
  </svg>
);
const IcoBubble = ({ s = 20 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);
const IcoTrend = ({ s = 20 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
  </svg>
);
const IcoZap = ({ s = 20 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);
const IcoClock = ({ s = 20 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
  </svg>
);
const IcoShield = ({ s = 20 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);
const IcoBar = ({ s = 20 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 20V10" /><path d="M12 20V4" /><path d="M6 20v-6" />
  </svg>
);
const IcoCheckC = ({ s = 16 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={C.brand} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><path d="M9 12l2 2 4-4" />
  </svg>
);

// ── Scroll reveal hook ────────────────────────────────────────────────────────
function useScrollReveal(deps: unknown[] = []) {
  useEffect(() => {
    let obs: IntersectionObserver;
    const init = () => {
      if (obs) obs.disconnect();
      obs = new IntersectionObserver(
        (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("rv-on"); }),
        { threshold: 0.08 }
      );
      document.querySelectorAll(".rv").forEach((el) => obs.observe(el));
    };
    const t = setTimeout(init, 60);
    return () => { clearTimeout(t); if (obs) obs.disconnect(); };
  }, deps);
}

// ── Nav ───────────────────────────────────────────────────────────────────────
function Nav({ onLogin }: { onLogin: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, width: "100%", zIndex: 50,
      background: "rgba(255,255,255,.88)", backdropFilter: "blur(14px)",
      borderBottom: "1px solid rgba(0,0,0,.07)",
      boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,.06)" : "none",
      transition: "box-shadow .3s", fontFamily: "Heebo, sans-serif",
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px", height: 76, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <span style={{ fontWeight: 900, fontSize: 23, letterSpacing: "-.02em", color: "#09090B" }}>ReviewAI</span>
          <IcoStar s={18} fill />
        </div>
        <div style={{ display: "flex", gap: 36 }}>
          {([["#how-it-works", "איך זה עובד"], ["#benefits", "למה זה שווה"], ["#pricing", "מחירים"]] as [string, string][]).map(([h, l]) => (
            <a key={h} href={h} style={{ color: "#71717a", textDecoration: "none", fontSize: 14, fontWeight: 700, transition: "color .15s" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#09090B")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#71717a")}>{l}</a>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <button onClick={onLogin} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "Heebo,sans-serif", fontSize: 14, fontWeight: 700, color: "#09090B" }}>התחבר</button>
          <button onClick={() => { const el = document.getElementById("pricing"); if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" }); }}
            style={{ background: C.brand, color: "#000", border: "none", cursor: "pointer", fontFamily: "Heebo,sans-serif", fontWeight: 800, height: 40, padding: "0 22px", borderRadius: 100, fontSize: 14, display: "flex", alignItems: "center", gap: 8, boxShadow: "0 4px 16px rgba(37,211,102,.22)", transition: "filter .18s" }}
            onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(1.08)")}
            onMouseLeave={(e) => (e.currentTarget.style.filter = "none")}>
            נסה חינם <IcoArrow s={15} />
          </button>
        </div>
      </div>
    </nav>
  );
}

// ── Hero ──────────────────────────────────────────────────────────────────────
function Hero({ onLogin }: { onLogin: () => void }) {
  const [visible, setVisible] = useState<number[]>([]);
  const [demoKey, setDemoKey] = useState(0);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setVisible([]);
    const delays = [300, 2000, 4200, 7000, 9200, 10200];
    const ts = delays.map((d, i) => setTimeout(() => setVisible((p) => [...p, i]), d));
    return () => ts.forEach(clearTimeout);
  }, [demoKey]);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [visible]);

  const V = (i: number) => visible.includes(i);

  return (
    <main style={{ paddingTop: 148, paddingBottom: 96, padding: "148px 56px 96px", position: "relative", zIndex: 10, background: "#fff", fontFamily: "Heebo, sans-serif" }}>
      {/* Background decorations */}
      <div style={{ position: "fixed", inset: 0, backgroundImage: "radial-gradient(rgba(0,0,0,0.055) 1px, transparent 1px)", backgroundSize: "24px 24px", opacity: 0.7, pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: -192, right: -192, width: 400, height: 400, background: "rgba(37,211,102,.05)", filter: "blur(120px)", borderRadius: "50%", pointerEvents: "none" }} />
      <div style={{ position: "fixed", top: -192, left: -192, width: 400, height: 400, background: "rgba(5,150,105,.04)", filter: "blur(120px)", borderRadius: "50%", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 80, alignItems: "center", position: "relative", zIndex: 2 }}>
        {/* Text */}
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", background: "rgba(37,211,102,.1)", border: "1px solid rgba(37,211,102,.22)", color: C.brand, fontSize: 11, fontWeight: 700, letterSpacing: ".07em", textTransform: "uppercase", padding: "4px 14px", borderRadius: 100, marginBottom: 32 }}>
            4 שלבים. אפס מאמץ.
          </div>
          <h1 style={{ fontWeight: 900, lineHeight: 1.05, letterSpacing: "-.02em", marginBottom: 24 }}>
            <span style={{ fontSize: 76, color: "#09090B", display: "block", marginBottom: 10, fontWeight: 900 }}>את/ה עושה עבודה מצוינת!</span>
            <span style={{ fontSize: 22, color: C.brand, fontWeight: 700, letterSpacing: "normal" }}>אבל הלקוח הבא לא יודע מזה...</span>
          </h1>
          <p style={{ fontSize: 18, color: "#71717a", lineHeight: 1.75, maxWidth: 560, marginBottom: 48, fontWeight: 500 }}>
            AI שמתכתב עם כל לקוח אחרי ביקור בטיימינג הנכון, מביא לך ביקורות 5 כוכבים ומשאיר לך את העבודה שאת/ה הכי טוב/ה בה — העבודה שלך.
          </p>
          <div style={{ display: "flex", gap: 16, marginBottom: 56 }}>
            <button onClick={onLogin}
              style={{ height: 62, padding: "0 40px", background: C.brand, color: "#000", border: "none", cursor: "pointer", fontFamily: "Heebo,sans-serif", fontWeight: 800, borderRadius: 16, fontSize: 17, display: "flex", alignItems: "center", gap: 12, boxShadow: "0 8px 32px rgba(37,211,102,.22)", transition: "filter .18s" }}
              onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(1.08)")}
              onMouseLeave={(e) => (e.currentTarget.style.filter = "none")}>
              התחל עכשיו בחינם <IcoArrow s={18} />
            </button>
            <button onClick={() => setDemoKey((k) => k + 1)}
              style={{ height: 62, padding: "0 40px", background: "#f4f4f5", color: "#09090B", border: "1px solid #e4e4e7", borderRadius: 16, fontSize: 17, fontWeight: 700, cursor: "pointer", fontFamily: "Heebo,sans-serif", transition: "background .15s" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#e9e9eb")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#f4f4f5")}>
              צפה בדמו
            </button>
          </div>
          {/* Trust indicators */}
          <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
            {["14 יום ניסיון חינם", "ביטול בכל עת", "ללא צורך בהתקנה"].map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: i === 0 ? 0 : 20 }}>
                {i > 0 && <div style={{ width: 1, height: 14, background: "#e4e4e7" }} />}
                <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 13, color: "#a1a1aa", fontWeight: 600 }}>
                  <div style={{ width: 7, height: 7, borderRadius: "50%", background: C.brand, boxShadow: "0 0 6px rgba(37,211,102,.5)" }} />
                  {t}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* iPhone mockup */}
        <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
          <div style={{ position: "absolute", inset: 0, background: "rgba(37,211,102,.07)", filter: "blur(120px)", borderRadius: "50%" }} />
          <div style={{ position: "relative", width: 318, aspectRatio: "9/19", background: "#000", borderRadius: 48, padding: 4, boxShadow: "0 48px 100px -20px rgba(0,0,0,.32)", border: "3px solid #3f3f46", zIndex: 2 }}>
            {([{ t: 120, h: 26 }, { t: 162, h: 60 }, { t: 232, h: 60 }] as { t: number; h: number }[]).map((b, i) => (
              <div key={i} style={{ position: "absolute", top: b.t, left: -5, width: 2, height: b.h, background: "#3f3f46", borderRadius: "2px 0 0 2px" }} />
            ))}
            <div style={{ position: "absolute", top: 180, right: -5, width: 2, height: 80, background: "#3f3f46", borderRadius: "0 2px 2px 0" }} />
            {/* Dynamic island */}
            <div style={{ position: "absolute", top: 12, left: "50%", transform: "translateX(-50%)", width: 100, height: 28, background: "#000", borderRadius: 100, zIndex: 30, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 8px" }}>
              <div style={{ width: 10, height: 10, background: "rgba(63,63,70,.8)", borderRadius: "50%" }} />
              <div style={{ width: 10, height: 10, background: "rgba(6,78,59,.4)", borderRadius: "50%" }} />
            </div>
            {/* Screen */}
            <div style={{ height: "100%", width: "100%", background: "#EFEAE2", borderRadius: 42, overflow: "hidden", display: "flex", flexDirection: "column", position: "relative", paddingBottom: 8 }}>
              {/* Notification */}
              {V(5) && (
                <div style={{ position: "absolute", top: 44, left: 8, right: 8, zIndex: 40, background: "rgba(255,255,255,.72)", backdropFilter: "blur(20px)", borderRadius: 24, padding: "8px 10px", boxShadow: "0 16px 40px -8px rgba(0,0,0,.15)", border: "1px solid rgba(255,255,255,.6)", animation: "notifIn .5s cubic-bezier(.34,1.56,.64,1) forwards" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }} dir="rtl">
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: "#18181b", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: C.brand }}>
                      <IcoMsg s={18} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 2 }}>
                        <span style={{ fontSize: 14, fontWeight: 700 }}>ReviewAI</span>
                        <span style={{ fontSize: 11, color: "rgba(0,0,0,.4)" }}>עכשיו</span>
                      </div>
                      <p style={{ fontSize: 13, margin: 0 }}>ביקורת חדשה התקבלה! ⭐⭐⭐⭐⭐</p>
                    </div>
                  </div>
                </div>
              )}
              {/* Status bar */}
              <div style={{ position: "absolute", top: 0, width: "100%", height: 40, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 22px", fontSize: 11, fontWeight: 700, color: "#09090B", zIndex: 20, pointerEvents: "none" }}>
                <span style={{ marginTop: 4 }}>9:41</span>
                <div style={{ display: "flex", gap: 5, alignItems: "center", marginTop: 4 }}>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 1.5, height: 10 }}>
                    {[4, 6, 8, 10].map((h, i) => <div key={i} style={{ width: 2, height: h, background: "#09090B", borderRadius: 1 }} />)}
                  </div>
                  <div style={{ position: "relative", width: 22, height: 11, border: "1px solid #09090B", borderRadius: 4, padding: 1, marginRight: 2 }}>
                    <div style={{ width: "100%", height: "100%", background: "#34C759", borderRadius: 2 }} />
                    <div style={{ position: "absolute", left: -2.5, top: "50%", transform: "translateY(-50%)", width: 2, height: 4, background: "#09090B", borderRadius: "2px 0 0 2px" }} />
                  </div>
                </div>
              </div>
              {/* Chat header */}
              <div style={{ paddingTop: 44, paddingBottom: 11, paddingLeft: 18, paddingRight: 18, borderBottom: "1px solid rgba(0,0,0,.1)", background: "rgba(246,246,246,.96)", display: "flex", alignItems: "center", gap: 11, flexShrink: 0, zIndex: 10 }}>
                <div style={{ width: 34, height: 34, borderRadius: "50%", overflow: "hidden", flexShrink: 0 }}>
                  <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} referrerPolicy="no-referrer" />
                </div>
                <div style={{ fontWeight: 700, fontSize: 14, color: "#09090B" }}>מיכל - לקוחה</div>
              </div>
              {/* Messages */}
              <div ref={chatRef} style={{ flex: 1, overflowY: "auto", overflowX: "hidden", padding: "8px 14px", display: "flex", flexDirection: "column", gap: 10, scrollbarWidth: "none", justifyContent: "flex-end" }}>
                {V(0) && <div style={{ background: "#b5e791", padding: "9px 11px", borderRadius: "16px 16px 0 16px", maxWidth: "75%", alignSelf: "flex-end", textAlign: "right", boxShadow: "0 1px 2px rgba(0,0,0,.1)", animation: "msgIn .38s ease forwards" }}>
                  <p style={{ fontSize: 12, color: "#09090B", lineHeight: 1.35, margin: 0, fontWeight: 500 }}>היי מיכל, זה יוסי האינסטלטור<br />אשמח לדעת שהכל עובד פיקס ואת מרוצה</p>
                  <div style={{ display: "flex", justifyContent: "flex-end", gap: 3, marginTop: 2 }}>
                    <span style={{ fontSize: 8, color: "#4b5563", fontWeight: 600 }}>14:02</span>
                    <span style={{ fontSize: 9, color: "#3b82f6" }}>✓✓</span>
                  </div>
                </div>}
                {V(1) && <div style={{ background: "#fff", padding: "9px 11px", borderRadius: "16px 16px 16px 0", maxWidth: "75%", alignSelf: "flex-start", textAlign: "right", boxShadow: "0 1px 2px rgba(0,0,0,.08)", animation: "msgIn .38s ease forwards" }}>
                  <p style={{ fontSize: 12, color: "#09090B", lineHeight: 1.35, margin: 0, fontWeight: 500 }}>כן הברז עובד טוב תודה רבה שבאת מהרגע להרגע זה לא מובן מאליו!</p>
                  <span style={{ fontSize: 8, color: "#6b7280", marginTop: 2, display: "flex", justifyContent: "flex-end", fontWeight: 600 }}>14:05</span>
                </div>}
                {V(2) && <div style={{ background: "#b5e791", padding: "9px 11px", borderRadius: "16px 16px 0 16px", maxWidth: "75%", alignSelf: "flex-end", textAlign: "right", boxShadow: "0 1px 2px rgba(0,0,0,.1)", animation: "msgIn .38s ease forwards" }}>
                  <p style={{ fontSize: 12, color: "#09090B", lineHeight: 1.35, margin: 0, fontWeight: 500 }}>איזה כיף לשמוע 😊 סיכמתי את המילים שלך לביקורת, אשמח אם תוכלי לדרג אותי 5 כוכבים.</p>
                  <div style={{ display: "flex", justifyContent: "flex-end", gap: 3, marginTop: 2 }}>
                    <span style={{ fontSize: 8, color: "#4b5563", fontWeight: 600 }}>14:07</span>
                    <span style={{ fontSize: 9, color: "#3b82f6" }}>✓✓</span>
                  </div>
                </div>}
                {V(3) && <div style={{ background: "#b5e791", padding: "9px 11px", borderRadius: "16px 16px 0 16px", maxWidth: "75%", alignSelf: "flex-end", textAlign: "right", boxShadow: "0 1px 2px rgba(0,0,0,.1)", animation: "msgIn .38s ease forwards" }}>
                  <p style={{ fontSize: 12, color: "#09090B", fontWeight: 500, lineHeight: 1.35, margin: "0 0 4px" }}>יוסי הגיע לטיפול מהרגע להרגע, תודה על הזמינות!</p>
                  <div style={{ fontSize: 9, color: "#1d4ed8", fontWeight: 700, padding: "3px 6px", background: "rgba(0,0,0,.05)", borderRadius: 4, lineHeight: 1.3, wordBreak: "break-all" }}>https://share.reviewsite.com</div>
                  <div style={{ display: "flex", justifyContent: "flex-end", gap: 3, marginTop: 2 }}>
                    <span style={{ fontSize: 8, color: "#4b5563", fontWeight: 600 }}>14:07</span>
                    <span style={{ fontSize: 9, color: "#3b82f6" }}>✓✓</span>
                  </div>
                </div>}
                {V(4) && <div style={{ background: "#fff", padding: "9px 11px", borderRadius: "16px 16px 16px 0", maxWidth: "75%", alignSelf: "flex-start", textAlign: "right", boxShadow: "0 1px 2px rgba(0,0,0,.08)", animation: "msgIn .38s ease forwards" }}>
                  <p style={{ fontSize: 12, color: "#09090B", fontWeight: 500, margin: 0 }}>באהבה, שלחתי</p>
                  <span style={{ fontSize: 8, color: "#6b7280", marginTop: 2, display: "flex", justifyContent: "flex-end", fontWeight: 600 }}>14:08</span>
                </div>}
              </div>
              {/* Input bar */}
              <div style={{ padding: "10px 12px", background: "#f6f6f6", display: "flex", alignItems: "center", gap: 10, flexShrink: 0, borderTop: "1px solid rgba(0,0,0,.08)" }}>
                <div style={{ flex: 1, height: 36, background: "#fff", borderRadius: 100, border: "1px solid rgba(0,0,0,.1)", display: "flex", alignItems: "center", padding: "0 14px" }}>
                  <span style={{ fontSize: 12, color: "#9ca3af", width: "100%", textAlign: "right" }}>הודעה...</span>
                </div>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: C.brand, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "#000" }}>
                  <IcoMsg s={15} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

// ── How It Works — Cards (Variant A) ─────────────────────────────────────────
function HowItWorksCards() {
  const steps = [
    { n: "01", icon: <IcoPhone s={22} />, tag: "אוטומטי", title: "הודעה בטיימינג הנכון", desc: "ה-AI מזהה שהעבודה הסתיימה ושולח הודעה ללקוח מהמספר האישי שלכם." },
    { n: "02", icon: <IcoBubble s={22} />, tag: "חכם", title: "שיחה, לא רובוט.", desc: "ה-AI מנהל שיחה טבעית, מאמת שביעות רצון ומטפל בכל תרחיש כולל לקוח לא מרוצה.\nכן, גם בהקלטה קולית!" },
    { n: "03", icon: <IcoStar s={22} />, tag: "פשוט", title: "ביקורת מוכנה לפרסום", desc: "ה-AI מסכם את הביקורת בלשון הלקוח, גם מהודעה קולית, ושולח קישור ישיר לעמוד הביקורות שלכם." },
    { n: "04", icon: <IcoTrend s={22} />, tag: "תוצאות", title: "הדירוג עולה", desc: "ביקורות אמיתיות משפרות את המיקום שלכם באתרי הדירוג, מביאות לקוחות חדשים, מייצרות אמינות וחוסכות בעלויות שיווק." },
  ];

  return (
    <section id="how-it-works" style={{ background: C.dark, padding: "120px 56px", position: "relative", overflow: "hidden", fontFamily: "Heebo, sans-serif" }}>
      <div style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "24px 24px", position: "absolute", inset: 0, pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: 0, right: 0, width: 500, height: 500, background: "radial-gradient(ellipse, rgba(37,211,102,.05) 0%, transparent 65%)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
        <div className="rv" style={{ textAlign: "center", marginBottom: 72 }}>
          <div style={{ display: "inline-flex", alignItems: "center", background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", color: "rgba(255,255,255,.5)", fontSize: 11, fontWeight: 700, letterSpacing: ".07em", textTransform: "uppercase", padding: "4px 14px", borderRadius: 100, marginBottom: 20 }}>
            איך זה עובד
          </div>
          <h2 style={{ fontSize: 46, fontWeight: 900, color: "#fff", letterSpacing: "-.02em", marginBottom: 14 }}>ארבעה שלבים. <span style={{ color: C.brand }}>אפס מאמץ.</span></h2>
          <p style={{ fontSize: 17, color: C.darkMuted, maxWidth: 440, margin: "0 auto", fontWeight: 500 }}>כל מה שצריך לקרות — קורה לבד.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }}>
          {steps.map((s, i) => (
            <div key={i} className={`rv d${i + 1}`} style={{ background: C.darkCard, border: `1px solid ${C.darkBorder}`, borderRadius: 22, padding: 30, position: "relative", overflow: "hidden", transition: "transform .2s, border-color .2s, box-shadow .2s", cursor: "default" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(37,211,102,.28)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 16px 40px rgba(37,211,102,.07)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = "none"; (e.currentTarget as HTMLDivElement).style.borderColor = C.darkBorder; (e.currentTarget as HTMLDivElement).style.boxShadow = "none"; }}>
              <div style={{ position: "absolute", top: 14, left: 14, fontSize: 76, fontWeight: 900, color: "rgba(255,255,255,.08)", lineHeight: 1, userSelect: "none" }}>{s.n}</div>
              <div style={{ width: 50, height: 50, borderRadius: 15, background: "rgba(37,211,102,.1)", border: "1px solid rgba(37,211,102,.2)", display: "flex", alignItems: "center", justifyContent: "center", color: C.brand, marginBottom: 18 }}>
                {s.icon}
              </div>
              <div style={{ display: "inline-flex", alignItems: "center", background: "rgba(37,211,102,.1)", border: "1px solid rgba(37,211,102,.22)", color: C.brand, fontSize: 10, fontWeight: 700, letterSpacing: ".07em", textTransform: "uppercase", padding: "4px 14px", borderRadius: 100, marginBottom: 11 }}>
                {s.tag}
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 800, color: "#fff", marginBottom: 10, lineHeight: 1.3 }}>{s.title}</h3>
              <p style={{ fontSize: 14, color: C.darkMuted, lineHeight: 1.65, fontWeight: 500, margin: 0 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── How It Works — Flow Chart (Variant B) ────────────────────────────────────
function HowItWorksFlow() {
  const Diamond = ({ label }: { label: string }) => (
    <div style={{ position: "relative", width: 130, height: 88, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, zIndex: 10 }}>
      <div style={{ position: "absolute", width: 68, height: 68, background: C.darkCard2, border: "2px solid rgba(255,255,255,.13)", transform: "rotate(45deg)", borderRadius: 8, boxShadow: "0 4px 20px rgba(0,0,0,.4)" }} />
      <div style={{ position: "relative", textAlign: "center", fontSize: 12, fontWeight: 900, color: "#fff", zIndex: 10, lineHeight: 1.25, whiteSpace: "pre" }}>{label}</div>
    </div>
  );

  const Branch = ({ label, desc, accent = false, dir = "right" }: { label: string; desc: string; accent?: boolean; dir?: "right" | "left" }) => (
    <div style={{ position: "absolute", [dir]: 0, display: "flex", flexDirection: dir === "right" ? "row" : "row-reverse", alignItems: "center" }}>
      <div style={{ width: 52, height: 1, background: "rgba(255,255,255,.09)" }} />
      <div style={{ background: accent ? "rgba(239,68,68,.12)" : "rgba(255,255,255,.04)", border: `1px solid ${accent ? "rgba(239,68,68,.22)" : "rgba(255,255,255,.08)"}`, borderRadius: 14, padding: "11px 14px", textAlign: "right", minWidth: 128 }}>
        <div style={{ fontSize: 10, color: accent ? "rgba(239,68,68,.8)" : "rgba(255,255,255,.35)", fontWeight: 700, marginBottom: 4 }}>{label}</div>
        <div style={{ fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,.65)", lineHeight: 1.3 }}>{desc}</div>
      </div>
    </div>
  );

  const Pill = ({ children, green = false }: { children: React.ReactNode; green?: boolean }) => (
    <div style={{ background: green ? C.brand : C.darkCard2, border: green ? "none" : "1px solid rgba(255,255,255,.1)", borderRadius: 18, padding: "13px 38px", fontSize: 14, fontWeight: green ? 900 : 700, color: green ? "#000" : "#fff", textAlign: "center", width: "78%", boxShadow: green ? "0 8px 32px rgba(37,211,102,.2)" : "none" }}>
      {children}
    </div>
  );

  const Conn = () => <div style={{ width: 2, height: 22, background: "rgba(37,211,102,.2)", flexShrink: 0 }} />;
  const Yes = () => <div style={{ fontSize: 11, color: C.brand, fontWeight: 900, marginTop: 2, flexShrink: 0 }}>כן ↓</div>;

  return (
    <section id="how-it-works" style={{ background: C.dark, padding: "120px 56px", position: "relative", overflow: "hidden", fontFamily: "Heebo, sans-serif" }}>
      <div style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "24px 24px", position: "absolute", inset: 0, pointerEvents: "none" }} />
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="rv" style={{ textAlign: "center", marginBottom: 72 }}>
          <div style={{ display: "inline-flex", alignItems: "center", background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", color: "rgba(255,255,255,.5)", fontSize: 11, fontWeight: 700, letterSpacing: ".07em", textTransform: "uppercase", padding: "4px 14px", borderRadius: 100, marginBottom: 20 }}>
            360° AI Logic
          </div>
          <h2 style={{ fontSize: 46, fontWeight: 900, color: "#fff", letterSpacing: "-.02em", marginBottom: 6 }}>ככה זה נראה</h2>
          <h2 style={{ fontSize: 46, fontWeight: 900, color: C.brand, letterSpacing: "-.02em", marginBottom: 14 }}>מאחורי הקלעים.</h2>
          <p style={{ fontSize: 17, color: C.darkMuted, maxWidth: 440, margin: "0 auto", fontWeight: 500 }}>חשבנו על כל תרחיש אפשרי.</p>
        </div>
        <div className="rv" style={{ maxWidth: 660, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }} dir="rtl">
          <div style={{ background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 100, padding: "9px 28px", fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,.65)" }}>עבודה הסתיימה ✓</div>
          <Conn />
          <Pill green>AI שולח הודעת תודה — מהמספר שלכם</Pill>
          <Conn />
          <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <Branch label="לא ענה" desc="⏱ ממתין יום, מנסה שוב" dir="right" />
            <Branch label="הודעה קולית" desc="🎤 מתמלל ועונה" dir="left" />
            <Diamond label={"הלקוח\nענה?"} />
          </div>
          <Yes />
          <Conn />
          <Pill>AI בודק שביעות רצון בשיחה טבעית</Pill>
          <Conn />
          <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <Branch label="לא מרוצה" desc="🚨 התראה מיידית אליכם" dir="right" accent />
            <Branch label="הפסיק לענות" desc="🔇 שיחה מוקפאת" dir="left" />
            <Diamond label={"הלקוח\nמרוצה?"} />
          </div>
          <Yes />
          <Conn />
          <Pill>AI מנסח ביקורת ושולח ללקוח לאישור</Pill>
          <Conn />
          <Pill>לקוח לוחץ על קישור ומדביק את הביקורת</Pill>
          <Conn />
          <div style={{ background: "#b5e791", borderRadius: 100, padding: "12px 32px", fontSize: 15, fontWeight: 900, color: "#000", display: "flex", alignItems: "center", gap: 8, boxShadow: "0 8px 32px rgba(181,231,145,.2)" }}>
            <IcoStar s={16} fill /> ביקורת 5 כוכבים עלתה לפרופיל שלכם
          </div>
        </div>
      </div>
    </section>
  );
}

// ── How It Works — 3 Moments (Variant C) ─────────────────────────────────────
function HowItWorksMoments() {
  const [active, setActive] = useState(0);
  const moments = [
    { n: "01", tag: "הרגע הנכון", title: "הודעה שמגיעה בדיוק בזמן", desc: "לא שאלה מביכה בסוף העבודה. לא SMS קר מחצי שעה אחרי. ה-AI שולח הודעה חמה מהמספר שלכם — בדיוק כשהלקוח עדיין זמין ופתוח.", stat: "3×", statLabel: "יותר מענה לעומת SMS קלאסי", icon: <IcoPhone s={28} /> },
    { n: "02", tag: "שיחה, לא רובוט", title: "AI שמדבר כמו בן אדם", desc: "לקוח מאוכזב? ה-AI עוצר, לא ממשיך — ומודיע לכם מיד. לקוח מרוצה? מנסח לו ביקורת מוכנה בדיוק בלשון שלו ושולח קישור ישיר לפרסום.", stat: "83%", statLabel: "שביעות רצון ממוצעת בקרב לקוחות שענו", icon: <IcoBubble s={28} /> },
    { n: "03", tag: "תוצאה", title: "ביקורת בלחיצה אחת", desc: "הלקוח רואה ביקורת שהוא בעצם אמר — ומדביק אותה בלחיצה אחת. ללא הרשמות, ללא סיסמאות, ללא חיפוש בתפריטים.", stat: "4.9★", statLabel: "דירוג ממוצע לעסקים שמשתמשים בנו", icon: <IcoStar s={28} /> },
  ];
  const m = moments[active];

  return (
    <section id="how-it-works" style={{ background: C.dark, padding: "120px 56px", position: "relative", overflow: "hidden", fontFamily: "Heebo, sans-serif" }}>
      <div style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "24px 24px", position: "absolute", inset: 0, pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: 0, right: 0, width: 500, height: 500, background: "radial-gradient(circle, rgba(37,211,102,.04) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="rv" style={{ textAlign: "center", marginBottom: 72 }}>
          <div style={{ display: "inline-flex", alignItems: "center", background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", color: "rgba(255,255,255,.5)", fontSize: 11, fontWeight: 700, letterSpacing: ".07em", textTransform: "uppercase", padding: "4px 14px", borderRadius: 100, marginBottom: 20 }}>
            3 רגעים שמשנים הכל
          </div>
          <h2 style={{ fontSize: 46, fontWeight: 900, color: "#fff", letterSpacing: "-.02em", marginBottom: 6 }}>מסיום העבודה</h2>
          <h2 style={{ fontSize: 46, fontWeight: 900, color: C.brand, letterSpacing: "-.02em", marginBottom: 14 }}>ועד ביקורת מפורסמת.</h2>
          <p style={{ fontSize: 17, color: C.darkMuted, maxWidth: 440, margin: "0 auto", fontWeight: 500 }}>הכל קורה בלי שתרים אצבע.</p>
        </div>
        <div className="rv" style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 56 }}>
          {moments.map((mm, i) => (
            <button key={i} onClick={() => setActive(i)} style={{ padding: "10px 28px", borderRadius: 100, cursor: "pointer", border: "none", fontFamily: "Heebo,sans-serif", fontSize: 14, fontWeight: 700, transition: "all .2s", background: active === i ? C.brand : "rgba(255,255,255,.06)", color: active === i ? "#000" : "rgba(255,255,255,.5)", boxShadow: active === i ? "0 4px 20px rgba(37,211,102,.25)" : "none" }}>
              {mm.tag}
            </button>
          ))}
        </div>
        <div className="rv" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center", maxWidth: 960, margin: "0 auto" }}>
          <div>
            <div style={{ fontSize: 96, fontWeight: 900, color: "rgba(255,255,255,.04)", lineHeight: 1, marginBottom: -24, userSelect: "none" }}>{m.n}</div>
            <div style={{ display: "inline-flex", alignItems: "center", background: "rgba(37,211,102,.1)", border: "1px solid rgba(37,211,102,.22)", color: C.brand, fontSize: 11, fontWeight: 700, letterSpacing: ".07em", textTransform: "uppercase", padding: "4px 14px", borderRadius: 100, marginBottom: 20 }}>{m.tag}</div>
            <h3 style={{ fontSize: 34, fontWeight: 900, color: "#fff", letterSpacing: "-.02em", lineHeight: 1.15, marginBottom: 20 }}>{m.title}</h3>
            <p style={{ fontSize: 16, color: C.darkMuted, lineHeight: 1.75, fontWeight: 500, marginBottom: 36 }}>{m.desc}</p>
            <div style={{ display: "flex", gap: 14, alignItems: "center", padding: "20px 0", borderTop: "1px solid rgba(255,255,255,.06)" }}>
              <div style={{ fontSize: 38, fontWeight: 900, color: C.brand, lineHeight: 1 }}>{m.stat}</div>
              <div style={{ fontSize: 14, color: "rgba(255,255,255,.38)", fontWeight: 600, lineHeight: 1.4 }}>{m.statLabel}</div>
            </div>
          </div>
          <div style={{ background: C.darkCard, border: `1px solid ${C.darkBorder}`, borderRadius: 28, padding: 48, display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "1", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 50%, rgba(37,211,102,.08) 0%, transparent 65%)" }} />
            <div style={{ width: 80, height: 80, borderRadius: 24, background: "rgba(37,211,102,.1)", border: "1px solid rgba(37,211,102,.2)", display: "flex", alignItems: "center", justifyContent: "center", color: C.brand, position: "relative" }}>
              {m.icon}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 40 }}>
          {moments.map((_, i) => (
            <button key={i} onClick={() => setActive(i)} style={{ width: active === i ? 24 : 8, height: 8, borderRadius: 100, border: "none", cursor: "pointer", background: active === i ? C.brand : "rgba(255,255,255,.2)", transition: "all .25s", padding: 0 }} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Features ──────────────────────────────────────────────────────────────────
function Features() {
  const feats = [
    { icon: <IcoMsg s={20} />, tint: false, title: "מדבר כמו בן אדם", desc: "שיחה טבעית שגורמת ללקוחות להרגיש שמשקיעים בהם — לא בוט, לא טופס. תוכל/י לבחור בין יחס אישי לבין ״העוזר האישי של...״" },
    { icon: <IcoZap s={20} />, tint: true, title: "ללא התקנה, ללא אפליקציה", desc: "עובד ישירות דרך הווצאפ שכבר יש לכם. אין מה להוריד, להתחבר למערכת חיצונית, או ללמוד ממשק חדש." },
    { icon: <IcoClock s={20} />, tint: false, title: "עובד לבד", desc: "מחובר ליומן שלכם. פועל בצורה אוטונומית. אפס מאמץ מצדכם." },
    { icon: <IcoMsg s={20} />, tint: true, title: "מהמספר שלכם", desc: "הודעות נשלחות מהמספר המוכר של העסק — אחוזי מענה גבוהים משמעותית." },
    { icon: <IcoShield s={20} />, tint: false, accent: true, title: "הגנה מביקורות שליליות — בזמן אמת", desc: "כשלקוח מעיד שהוא לא מרוצה מהשירות, אתם מקבלים התראה ישירות לווצאפ האישי שלכם והAI יודע לקחת צעד אחורה ולמנוע בכך ביקורת שלילית." },
    { icon: <IcoBar s={20} />, tint: true, title: "לוח בקרה מלא", desc: "ניהול רשימת לקוחות מסודרת עם סטטוס שמתעדכן בזמן אמת לכל לקוח. סטטיסטיקות מלאות, ושליטה מלאה באופן הפניה ללקוח." },
  ];

  return (
    <section id="benefits" style={{ background: "#fff", padding: "120px 56px", borderTop: "1px solid rgba(0,0,0,.05)", fontFamily: "Heebo, sans-serif" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="rv" style={{ marginBottom: 72 }}>
          <div style={{ display: "inline-flex", alignItems: "center", background: "rgba(37,211,102,.1)", border: "1px solid rgba(37,211,102,.22)", color: C.brand, fontSize: 11, fontWeight: 700, letterSpacing: ".07em", textTransform: "uppercase", padding: "4px 14px", borderRadius: 100, marginBottom: 20 }}>
            יתרונות
          </div>
          <h2 style={{ fontSize: 46, fontWeight: 900, color: "#09090B", letterSpacing: "-.02em", maxWidth: 540, lineHeight: 1.1, marginBottom: 6 }}>
            כל היתרונות <span style={{ color: C.brand }}>במקום אחד.</span>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
          {feats.map((f, i) => (
            <div key={i} className={`rv d${i % 3 + 1}`} style={{ background: f.tint ? "rgba(37,211,102,.06)" : "#fafafa", border: `1px solid ${f.tint ? "rgba(37,211,102,.18)" : "rgba(0,0,0,.07)"}`, borderRadius: 22, padding: 30, position: "relative", overflow: "hidden", transition: "transform .2s, border-color .2s, box-shadow .2s", cursor: "default" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(37,211,102,.28)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 16px 40px rgba(37,211,102,.07)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = "none"; (e.currentTarget as HTMLDivElement).style.borderColor = f.tint ? "rgba(37,211,102,.18)" : "rgba(0,0,0,.07)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "none"; }}>
              <div style={{ width: 46, height: 46, borderRadius: 14, background: f.accent ? "rgba(37,211,102,.15)" : f.tint ? "rgba(37,211,102,.12)" : "rgba(0,0,0,.05)", border: `1px solid ${f.accent || f.tint ? "rgba(37,211,102,.25)" : "rgba(0,0,0,.08)"}`, display: "flex", alignItems: "center", justifyContent: "center", color: f.tint || f.accent ? C.brand : "#71717a", marginBottom: 22 }}>
                {f.icon}
              </div>
              <h4 style={{ fontSize: 17, fontWeight: 800, color: "#09090B", marginBottom: 9, display: "flex", alignItems: "center", gap: 8 }}>
                {f.title}
                {f.accent && (
                  <span style={{ position: "relative", display: "inline-flex", width: 10, height: 10, flexShrink: 0 }}>
                    <span style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#ef4444", opacity: 0.7, animation: "ping 1.2s cubic-bezier(0,0,.2,1) infinite" }} />
                    <span style={{ position: "relative", width: 10, height: 10, borderRadius: "50%", background: "#ef4444", display: "inline-block" }} />
                  </span>
                )}
              </h4>
              <p style={{ fontSize: 14, color: "#71717a", lineHeight: 1.65, fontWeight: 500, margin: 0 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Social Proof / Comparison ─────────────────────────────────────────────────
function SocialProof() {
  const withUs = [
    "בוט פונה לכל לקוח אוטומטית",
    "טקסט מוכן, לקוח מעתיק ושולח",
    "לקוח לא מרוצה? אתה יודע ראשון",
    "עובד 24/7, בלי שתזכור כלום",
    "עשרות ביקורות בחודש בקלות",
  ];
  const today = [
    "שוכחים לבקש מהלקוח לפרגן",
    "הלקוח המרוצה לא טורח לכתוב",
    "לקוח לא מרוצה? נפתח באינסטגרם",
    "מאמץ ידני, כל יום, בלי סוף",
    "כמה ביקורות בחודש בסדר טוב",
  ];

  return (
    <section style={{ background: C.dark, padding: "120px 56px", borderTop: "1px solid rgba(255,255,255,.04)", position: "relative", overflow: "hidden", fontFamily: "Heebo, sans-serif" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 700, height: 400, background: "radial-gradient(ellipse, rgba(37,211,102,.05) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1000, margin: "0 auto", position: "relative" }}>
        <div className="rv" style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ display: "inline-flex", alignItems: "center", background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", color: "rgba(255,255,255,.5)", fontSize: 11, fontWeight: 700, letterSpacing: ".07em", textTransform: "uppercase", padding: "4px 14px", borderRadius: 100, marginBottom: 20 }}>
            ההבדל
          </div>
          <h2 style={{ fontSize: 44, fontWeight: 900, color: "#fff", letterSpacing: "-.02em" }}>
            המציאות היום לעומת עם <span style={{ color: C.brand }}>ReviewAI</span>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {/* Before */}
          <div className="rv d1" style={{ background: "rgba(255,255,255,.03)", border: "1.5px solid rgba(255,255,255,.08)", borderRadius: 28, padding: 40, transition: "transform .2s, border-color .2s" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = "none"; }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
              <h3 style={{ fontSize: 20, fontWeight: 900, color: "rgba(255,255,255,.5)", margin: 0 }}>המצב היום</h3>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,.06)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>😓</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {today.map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 22, height: 22, borderRadius: "50%", background: "rgba(239,68,68,.1)", border: "1px solid rgba(239,68,68,.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="3" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                  </div>
                  <span style={{ fontSize: 15, fontWeight: 600, color: "rgba(255,255,255,.38)", textDecoration: "line-through", textDecorationColor: "rgba(255,255,255,.15)" }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
          {/* After */}
          <div className="rv d2" style={{ background: "rgba(37,211,102,.06)", border: "1.5px solid rgba(37,211,102,.22)", borderRadius: 28, padding: 40, transition: "transform .2s, border-color .2s" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = "none"; }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
              <h3 style={{ fontSize: 20, fontWeight: 900, color: "#fff", margin: 0 }}>עם ReviewAI</h3>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(37,211,102,.15)", border: "1px solid rgba(37,211,102,.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>✨</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {withUs.map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 22, height: 22, borderRadius: "50%", background: "rgba(37,211,102,.15)", border: "1px solid rgba(37,211,102,.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </div>
                  <span style={{ fontSize: 15, fontWeight: 600, color: "rgba(255,255,255,.85)" }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Pricing ───────────────────────────────────────────────────────────────────
function Pricing() {
  const [bill, setBill] = useState<"monthly" | "yearly">("monthly");
  const plans = [
    { name: "Starter", p: { monthly: 99, yearly: 79 }, cta: "נסה 14 יום חינם", prim: false, popular: false, feats: ["עד 50 לקוחות בחודש", "פולואו-אפ אוטומטי", "פלטפורמות ביקורת", "התראה על לא מרוצה", "לוח בקרה בסיסי"] },
    { name: "Pro", p: { monthly: 189, yearly: 149 }, cta: "קחו את זה", prim: true, popular: true, feats: ["לקוחות ללא הגבלה", "תבנית הודעה מותאמת", "רשתות חברתיות", "ניתוח ביצועים", "תמיכה 24/7", "הסרת מיתוג ReviewAI"] },
    { name: "Business", p: { monthly: 379, yearly: 299 }, cta: "דבר איתנו", prim: false, popular: false, feats: ["עד 10 סניפים", "API מלא", "מנהל חשבון ייעודי", "White-label", "דוחות מתקדמים", "SLA מובטח"] },
  ];

  return (
    <section id="pricing" style={{ background: "#fff", padding: "120px 56px", borderTop: "1px solid rgba(0,0,0,.05)", fontFamily: "Heebo, sans-serif" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
        <div className="rv">
          <h2 style={{ fontSize: 46, fontWeight: 900, color: "#09090B", letterSpacing: "-.02em", marginBottom: 6 }}>השקעה שמחזירה את עצמה</h2>
          <h3 style={{ fontSize: 46, fontWeight: 900, color: C.brand, letterSpacing: "-.02em", marginBottom: 44 }}>מהביקורת הראשונה.</h3>
          {/* Toggle switch */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 72 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 16 }}>
              <span onClick={() => setBill("monthly")} style={{ fontSize: 15, fontWeight: 700, cursor: "pointer", color: bill === "monthly" ? "#09090B" : "#a1a1aa", transition: "color .2s" }}>חודשי</span>
              <div onClick={() => setBill((b) => b === "monthly" ? "yearly" : "monthly")} style={{ width: 54, height: 30, borderRadius: 100, background: bill === "yearly" ? C.brand : "#d4d4d8", cursor: "pointer", position: "relative", transition: "background .25s", flexShrink: 0 }}>
                <div style={{ position: "absolute", top: 3, left: bill === "yearly" ? 3 : "auto", right: bill === "yearly" ? "auto" : 3, width: 24, height: 24, borderRadius: "50%", background: "#fff", boxShadow: "0 1px 4px rgba(0,0,0,.22)", transition: "all .25s" }} />
              </div>
              <span onClick={() => setBill("yearly")} style={{ fontSize: 15, fontWeight: 700, cursor: "pointer", color: bill === "yearly" ? "#09090B" : "#a1a1aa", display: "flex", alignItems: "center", gap: 8, transition: "color .2s" }}>
                שנתי <span style={{ background: "rgba(37,211,102,.14)", color: C.brand, fontSize: 10, fontWeight: 900, padding: "2px 8px", borderRadius: 100 }}>חיסכון 20%</span>
              </span>
            </div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 22, maxWidth: 1060, margin: "0 auto", alignItems: "center" }}>
          {plans.map((plan, i) => (
            <div key={i} className={`rv d${i + 1}`} style={{ background: plan.popular ? "#0C0C0F" : "#fff", border: plan.popular ? "2px solid rgba(37,211,102,.28)" : "1px solid rgba(0,0,0,.08)", borderRadius: 26, padding: 38, textAlign: "right", position: "relative", transform: plan.popular ? "scale(1.04)" : "none", boxShadow: plan.popular ? "0 24px 64px rgba(0,0,0,.12)" : "0 2px 8px rgba(0,0,0,.04)", transition: "border-color .2s" }}>
              {plan.popular && <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: C.brand, color: "#000", padding: "4px 18px", borderRadius: 100, fontSize: 11, fontWeight: 900, letterSpacing: ".07em", textTransform: "uppercase", whiteSpace: "nowrap" }}>הכי פופולרי</div>}
              <h4 style={{ fontSize: 22, fontWeight: 900, color: plan.popular ? "#fff" : "#09090B", marginBottom: 14 }}>{plan.name}</h4>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 4, marginBottom: 28 }}>
                <span style={{ fontSize: 46, fontWeight: 900, color: plan.popular ? "#fff" : "#09090B", lineHeight: 1 }}>₪{plan.p[bill]}</span>
                <span style={{ fontSize: 13, color: plan.popular ? "rgba(255,255,255,.38)" : "#a1a1aa", fontWeight: 700, paddingBottom: 4 }}>/ לחודש</span>
              </div>
              <button style={{ width: "100%", height: 50, borderRadius: 14, fontSize: 15, fontWeight: 800, border: "none", cursor: "pointer", fontFamily: "Heebo,sans-serif", marginBottom: 28, background: plan.prim ? C.brand : plan.popular ? "rgba(255,255,255,.08)" : "#f4f4f5", color: plan.prim ? "#000" : plan.popular ? "#fff" : "#09090B", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: plan.prim ? "0 8px 24px rgba(37,211,102,.25)" : "none", transition: "filter .15s" }}
                onMouseEnter={(e) => { if (plan.prim) (e.currentTarget as HTMLButtonElement).style.filter = "brightness(1.08)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.filter = "none"; }}>
                {plan.cta}
                {plan.prim && <IcoArrow s={16} />}
              </button>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 11 }}>
                {plan.feats.map((f, j) => (
                  <li key={j} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, fontWeight: 700, color: plan.popular ? "rgba(255,255,255,.65)" : "#52525b" }}>
                    <IcoCheckC s={16} /> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="rv" style={{ marginTop: 56, fontSize: 12, color: "#a1a1aa", fontWeight: 700 }}>
          כל המסלולים כוללים ניסיון חינם של 14 יום • ביטול בכל עת
        </p>
      </div>
    </section>
  );
}

// ── CTA ───────────────────────────────────────────────────────────────────────
function CTASection({ onLogin }: { onLogin: () => void }) {
  return (
    <section style={{ background: "#0C0C0F", padding: "120px 56px", position: "relative", overflow: "hidden", borderTop: "1px solid rgba(255,255,255,.04)", fontFamily: "Heebo, sans-serif" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 700, height: 500, background: "radial-gradient(ellipse, rgba(37,211,102,.07) 0%, transparent 65%)", pointerEvents: "none" }} />
      <div style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "24px 24px", position: "absolute", inset: 0, pointerEvents: "none" }} />
      <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center", position: "relative" }}>
        <div className="rv" style={{ display: "flex", justifyContent: "center", gap: 4, marginBottom: 22 }}>
          <IcoStar s={22} fill={true} /><IcoStar s={22} fill={true} /><IcoStar s={22} fill={true} /><IcoStar s={22} fill={true} /><IcoStar s={22} fill={true} />
        </div>
        <h2 className="rv" style={{ fontSize: 54, fontWeight: 900, color: "#fff", letterSpacing: "-.025em", lineHeight: 1.07, marginBottom: 22 }}>
          תתחיל לצבור ביקורות<br />
          <span style={{ color: C.brand }}>עוד הלילה.</span>
        </h2>
        <p className="rv" style={{ fontSize: 17, color: "rgba(255,255,255,.45)", fontWeight: 500, lineHeight: 1.75, marginBottom: 44, maxWidth: 500, margin: "0 auto 44px" }}>
          14 יום חינם. רוב הלקוחות מקבלים את הביקורת הראשונה תוך 48 שעות מהרשמה.
        </p>
        <div className="rv">
          <button onClick={onLogin}
            style={{ height: 58, padding: "0 48px", background: C.brand, color: "#000", border: "none", cursor: "pointer", fontFamily: "Heebo,sans-serif", fontWeight: 800, borderRadius: 16, fontSize: 17, display: "inline-flex", alignItems: "center", gap: 12, boxShadow: "0 8px 40px rgba(37,211,102,.28)", transition: "filter .18s" }}
            onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(1.08)")}
            onMouseLeave={(e) => (e.currentTarget.style.filter = "none")}>
            התחל עכשיו בחינם <IcoArrow s={18} />
          </button>
        </div>
        <p className="rv" style={{ marginTop: 22, fontSize: 12, color: "rgba(255,255,255,.25)", fontWeight: 600 }}>
          ביטול בכל עת • ביקורת ראשונה תוך 48 שעות מהרשמה
        </p>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: "#09090B", padding: "72px 56px 36px", borderTop: "1px solid rgba(255,255,255,.04)", fontFamily: "Heebo, sans-serif" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 48, marginBottom: 56 }}>
          <div style={{ maxWidth: 340 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 18 }}>
              <span style={{ fontWeight: 900, fontSize: 22, color: "#fff" }}>ReviewAI</span>
              <IcoStar s={17} fill />
            </div>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,.3)", lineHeight: 1.72, fontWeight: 500, margin: 0 }}>
              אוטומציה עסקית לעסקי שירות בישראל. ה-AI שמביא לכם ביקורות בזמן שאתם עובדים.
            </p>
          </div>
          <div style={{ display: "flex", gap: 64 }}>
            {([["מוצר", ["4 שלבים", "יתרונות", "מחירים"]], ["חברה", ["עלינו", "יצירת קשר"]], ["משפטי", ["פרטיות", "תקנון"]]] as [string, string[]][]).map(([title, links]) => (
              <div key={title}>
                <h5 style={{ fontSize: 11, fontWeight: 900, color: "rgba(255,255,255,.4)", textTransform: "uppercase", letterSpacing: ".15em", marginBottom: 20 }}>{title}</h5>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
                  {links.map((l) => (
                    <li key={l}><a href="#" style={{ fontSize: 13, color: "rgba(255,255,255,.3)", textDecoration: "none", fontWeight: 700, transition: "color .15s" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,.3)")}>{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div style={{ paddingTop: 28, borderTop: "1px solid rgba(255,255,255,.05)", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11, color: "rgba(255,255,255,.18)", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase" }}>
          <div>© 2024 ReviewAI Israel. All rights reserved.</div>
          <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
            <span>Secure TLS 1.3</span>
            <div style={{ width: 3, height: 3, borderRadius: "50%", background: "rgba(255,255,255,.18)" }} />
            <span>24/7 Support Israel</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
type Variant = "cards" | "flow" | "moments";

export default function App() {
  const [currentView, setCurrentView] = useState<"landing" | "dashboard">("landing");
  const [variant, setVariant] = useState<Variant>("flow");

  useScrollReveal([variant]);

  if (currentView === "dashboard") {
    return <Dashboard onLogout={() => setCurrentView("landing")} />;
  }

  const variantMap: Record<Variant, React.ComponentType> = {
    cards: HowItWorksCards,
    flow: HowItWorksFlow,
    moments: HowItWorksMoments,
  };
  const HowItWorks = variantMap[variant];

  return (
    <>
      <style>{`
        @keyframes msgIn { from { opacity:0; transform:scale(.91) translateY(6px); } to { opacity:1; transform:none; } }
        @keyframes notifIn { from { opacity:0; transform:translateY(-40px) scale(.95); } to { opacity:1; transform:none; } }
        @keyframes ping { 0%{transform:scale(1);opacity:.75;} 75%,100%{transform:scale(2.1);opacity:0;} }
        .rv { opacity:0; transform:translateY(20px); transition:opacity .55s ease, transform .55s ease; }
        .rv.rv-on { opacity:1; transform:none; }
        .rv.d1 { transition-delay:.08s; }
        .rv.d2 { transition-delay:.16s; }
        .rv.d3 { transition-delay:.24s; }
        .rv.d4 { transition-delay:.32s; }
      `}</style>
      <div style={{ minHeight: "100vh", background: "#fff", overflowX: "hidden", direction: "rtl", fontFamily: "Heebo, sans-serif" }}>
        <Nav onLogin={() => setCurrentView("dashboard")} />
        <Hero onLogin={() => setCurrentView("dashboard")} />
        <HowItWorks />
        <Features />
        <SocialProof />
        <Pricing />
        <CTASection onLogin={() => setCurrentView("dashboard")} />
        <Footer />

        {/* Variant switcher (dev tool) */}
        <div style={{ position: "fixed", bottom: 24, left: 24, zIndex: 900, background: "#fff", borderRadius: 20, padding: 20, boxShadow: "0 8px 48px rgba(0,0,0,.15)", border: "1px solid rgba(0,0,0,.08)", fontFamily: "Heebo,sans-serif", width: 240 }}>
          <div style={{ fontWeight: 900, fontSize: 13, marginBottom: 12, color: "#09090B" }}>וריאציית "איך זה עובד"</div>
          {([["cards", "גרסה A — 4 כרטיסים"], ["flow", "גרסה B — Flow Chart"], ["moments", "גרסה C — 3 רגעים"]] as [Variant, string][]).map(([id, label]) => (
            <button key={id} onClick={() => setVariant(id)} style={{ width: "100%", padding: "9px 12px", borderRadius: 10, cursor: "pointer", fontFamily: "Heebo,sans-serif", fontSize: 13, fontWeight: 700, textAlign: "right", transition: "all .15s", border: `1.5px solid ${variant === id ? C.brand : "rgba(0,0,0,.09)"}`, background: variant === id ? "rgba(37,211,102,.07)" : "#fafafa", color: variant === id ? "#09090B" : "#71717a", marginBottom: 6, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              {label}
              {variant === id && <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.brand, flexShrink: 0 }} />}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
