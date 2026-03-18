import { useState, useEffect } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validatePassword = (pw) => {
  const errors = [];
  if (pw.length < 8) errors.push("At least 8 characters");
  if (!/[A-Z]/.test(pw)) errors.push("One uppercase letter");
  if (!/[0-9]/.test(pw)) errors.push("One number");
  return errors;
};

const InputField = ({ label, type, value, onChange, error, hint, children }) => (
  <div style={{ marginBottom: 20 }}>
    <label style={{
      display: "block",
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: "rgba(255,255,255,0.5)",
      marginBottom: 8,
      fontFamily: "'DM Mono', monospace",
    }}>
      {label}
    </label>
    <input
      type={type}
      value={value}
      onChange={onChange}
      style={{
        width: "100%",
        background: "rgba(255,255,255,0.05)",
        border: `1px solid ${error ? "#e74c3c" : "rgba(255,255,255,0.12)"}`,
        borderRadius: 10,
        padding: "13px 16px",
        color: "#fff",
        fontSize: 15,
        fontFamily: "'DM Sans', sans-serif",
        outline: "none",
        boxSizing: "border-box",
        transition: "border-color 0.2s, box-shadow 0.2s",
      }}
      onFocus={e => {
        e.target.style.borderColor = error ? "#e74c3c" : "rgba(120,200,255,0.5)";
        e.target.style.boxShadow = "0 0 0 3px rgba(120,200,255,0.08)";
      }}
      onBlur={e => {
        e.target.style.borderColor = error ? "#e74c3c" : "rgba(255,255,255,0.12)";
        e.target.style.boxShadow = "none";
      }}
    />
    {children}
    {error && (
      <p style={{ margin: "6px 0 0", fontSize: 12, color: "#e74c3c", fontFamily: "'DM Sans', sans-serif" }}>
        {error}
      </p>
    )}
    {hint && !error && (
      <p style={{ margin: "6px 0 0", fontSize: 12, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Sans', sans-serif" }}>
        {hint}
      </p>
    )}
  </div>
);

export default function App() {
  const [mode, setMode] = useState("signup"); // "signup" | "login" | "success"
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [globalMsg, setGlobalMsg] = useState("");

  const field = (key) => ({
    value: form[key],
    onChange: (e) => setForm((f) => ({ ...f, [key]: e.target.value })),
    error: errors[key],
  });

  const getDB = async () => {
    try {
      const res = await window.storage.get("users_db");
      return res ? JSON.parse(res.value) : {};
    } catch {
      return {};
    }
  };

  const saveDB = async (db) => {
    await window.storage.set("users_db", JSON.stringify(db));
  };

  const handleSignup = async () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!EMAIL_RE.test(form.email)) errs.email = "Enter a valid email address";
    const pwErrs = validatePassword(form.password);
    if (pwErrs.length) errs.password = `Required: ${pwErrs.join(", ")}`;

    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);

    const db = await getDB();
    if (db[form.email.toLowerCase()]) {
      setErrors({ email: "This email is already registered" });
      setLoading(false);
      return;
    }

    db[form.email.toLowerCase()] = {
      name: form.name.trim(),
      email: form.email.toLowerCase(),
      password: btoa(form.password), // simple obfuscation for demo
      createdAt: new Date().toISOString(),
    };
    await saveDB(db);
    setLoggedInUser(db[form.email.toLowerCase()]);
    setLoading(false);
    setMode("success");
  };

  const handleLogin = async () => {
    const errs = {};
    if (!EMAIL_RE.test(form.email)) errs.email = "Enter a valid email address";
    if (!form.password) errs.password = "Password is required";

    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);

    const db = await getDB();
    const user = db[form.email.toLowerCase()];

    if (!user || atob(user.password) !== form.password) {
      setErrors({ password: "Invalid email or password" });
      setLoading(false);
      return;
    }

    setLoggedInUser(user);
    setLoading(false);
    setMode("success");
  };

  const switchMode = (m) => {
    setMode(m);
    setErrors({});
    setForm({ name: "", email: "", password: "" });
    setGlobalMsg("");
  };

  // ── Success screen ──────────────────────────────────────────────
  if (mode === "success") return (
    <div style={pageStyle}>
      <GoogleFonts />
      <Noise />
      <Card>
        <div style={{ textAlign: "center", padding: "10px 0 20px" }}>
          <div style={{
            width: 64, height: 64, borderRadius: "50%",
            background: "linear-gradient(135deg, #43e97b, #38f9d7)",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 20px", fontSize: 28,
          }}>✓</div>
          <h2 style={{ ...headingStyle, fontSize: 24, marginBottom: 8 }}>
            Welcome, {loggedInUser.name.split(" ")[0]}!
          </h2>
          <p style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans', sans-serif", fontSize: 14 }}>
            You're signed in as <strong style={{ color: "rgba(255,255,255,0.7)" }}>{loggedInUser.email}</strong>
          </p>
        </div>
      </Card>
    </div>
  );

  // ── Auth screen ─────────────────────────────────────────────────
  return (
    <div style={pageStyle}>
      <GoogleFonts />
      <Noise />
      <Card>
        {/* Logo / brand */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 10,
            marginBottom: 24,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: "linear-gradient(135deg, #74b9ff, #a29bfe)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18,
            }}>◈</div>
            <span style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 20, fontWeight: 700, color: "#fff", letterSpacing: "-0.02em",
            }}>Vault</span>
          </div>

          <h1 style={{ ...headingStyle, marginBottom: 6 }}>
            {mode === "signup" ? "Create your account" : "Welcome back"}
          </h1>
          <p style={{ color: "rgba(255,255,255,0.35)", fontFamily: "'DM Sans', sans-serif", fontSize: 14 }}>
            {mode === "signup" ? "Start your journey with Vault" : "Sign in to continue"}
          </p>
        </div>

        {/* Tab switcher */}
        <div style={{
          display: "flex", background: "rgba(255,255,255,0.05)",
          borderRadius: 10, padding: 4, marginBottom: 28,
        }}>
          {["signup", "login"].map((m) => (
            <button key={m} onClick={() => switchMode(m)} style={{
              flex: 1, padding: "9px 0", borderRadius: 8, border: "none", cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600,
              transition: "all 0.2s",
              background: mode === m ? "rgba(255,255,255,0.12)" : "transparent",
              color: mode === m ? "#fff" : "rgba(255,255,255,0.35)",
            }}>
              {m === "signup" ? "Sign Up" : "Log In"}
            </button>
          ))}
        </div>

        {/* Fields */}
        {mode === "signup" && (
          <InputField label="Full Name" type="text" {...field("name")} />
        )}
        <InputField label="Email Address" type="email" {...field("email")} />
        <InputField label="Password" type="password" {...field("password")} />

        {globalMsg && (
          <p style={{ textAlign: "center", fontSize: 13, color: "#e74c3c", marginBottom: 16, fontFamily: "'DM Sans', sans-serif" }}>
            {globalMsg}
          </p>
        )}

        <button
          onClick={mode === "signup" ? handleSignup : handleLogin}
          disabled={loading}
          style={btnStyle(loading)}
        >
          {loading ? "Please wait…" : mode === "signup" ? "Create Account" : "Sign In"}
        </button>

        <p style={{
          textAlign: "center", marginTop: 20,
          fontSize: 13, color: "rgba(255,255,255,0.3)",
          fontFamily: "'DM Sans', sans-serif",
        }}>
          {mode === "signup" ? "Already have an account? " : "Don't have an account? "}
          <span
            onClick={() => switchMode(mode === "signup" ? "login" : "signup")}
            style={{ color: "#74b9ff", cursor: "pointer", textDecoration: "underline" }}
          >
            {mode === "signup" ? "Log in" : "Sign up"}
          </span>
        </p>
      </Card>
    </div>
  );
}

// ── Sub-components & styles ─────────────────────────────────────

function Card({ children }) {
  return (
    <div style={{
      width: "100%", maxWidth: 420,
      background: "rgba(255,255,255,0.04)",
      backdropFilter: "blur(24px)",
      border: "1px solid rgba(255,255,255,0.09)",
      borderRadius: 20,
      padding: "36px 36px 32px",
      boxShadow: "0 24px 80px rgba(0,0,0,0.5)",
      position: "relative",
      zIndex: 1,
    }}>
      {children}
    </div>
  );
}

function Noise() {
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
      backgroundRepeat: "repeat",
    }} />
  );
}

function GoogleFonts() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;600&family=DM+Mono:wght@600&display=swap');
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      input::placeholder { color: rgba(255,255,255,0.2); }
      input:-webkit-autofill {
        -webkit-box-shadow: 0 0 0 100px #1a1f35 inset !important;
        -webkit-text-fill-color: #fff !important;
      }
    `}</style>
  );
}

const pageStyle = {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 24,
  background: "radial-gradient(ellipse at 20% 30%, #1a1f4e 0%, #0d0f1e 60%), #0d0f1e",
  fontFamily: "'DM Sans', sans-serif",
};

const headingStyle = {
  fontFamily: "'Playfair Display', serif",
  fontSize: 28,
  fontWeight: 700,
  color: "#fff",
  letterSpacing: "-0.03em",
  lineHeight: 1.2,
};

const btnStyle = (loading) => ({
  width: "100%",
  padding: "14px 0",
  borderRadius: 10,
  border: "none",
  cursor: loading ? "not-allowed" : "pointer",
  background: loading
    ? "rgba(116,185,255,0.3)"
    : "linear-gradient(135deg, #74b9ff 0%, #a29bfe 100%)",
  color: "#fff",
  fontSize: 15,
  fontWeight: 700,
  fontFamily: "'DM Sans', sans-serif",
  letterSpacing: "0.02em",
  transition: "opacity 0.2s, transform 0.1s",
  opacity: loading ? 0.7 : 1,
});
