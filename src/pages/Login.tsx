import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const SignIn = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/products";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Invalid credentials. Please try again.");
        return res.json();
      })
      .then((data) => {
        login(data.username);
        setLoading(false);
        navigate(from, { replace: true });
      })
      .catch((err) => {
        setLoading(false);
        setError(err.message);
      });
  };

  return (
    <div style={styles.page}>
      {/* ── Left Side panel ── */}
      <div style={styles.leftPanel}>
        <img
          src="/logo512.png"
          alt="Farmer in the field"
          style={styles.heroImage}
        />

        <div style={styles.overlay} />

        {/* CoOp Bank logo */}
        <div style={styles.bankLogo}>
          <img src="/logo192.png" alt="Co-op Bank" style={{ height: 48 }} />
        </div>
      </div>

      {/* ── Right Side panel ── */}
      <div style={styles.rightPanel}>
        <div style={styles.formCard}>
          <p style={styles.welcomeLabel}>WELCOME TO</p>
          <h1 style={styles.title}>
            Inua Mkulima –<br />
            Subsidy Program
          </h1>

          <form onSubmit={handleSubmit} style={styles.form}>
            {error && (
              <div style={styles.errorBox}>
                <span>⚠</span> {error}
              </div>
            )}

            {/* Username */}
            <div style={styles.fieldGroup}>
              <label htmlFor="username" style={styles.label}>
                Username
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. emilys"
                style={styles.input}
                autoComplete="username"
                required
              />
            </div>

            {/* Password */}
            <div style={styles.fieldGroup}>
              <label htmlFor="password" style={styles.label}>
                Password
              </label>
              <div style={styles.passwordWrapper}>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  style={{ ...styles.input, paddingRight: 42 }}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  style={styles.eyeBtn}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "🙈" : "👁"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              style={{
                ...styles.signInBtn,
                opacity: loading ? 0.75 : 1,
                cursor: loading ? "not-allowed" : "pointer",
              }}
              disabled={loading}
            >
              {loading ? "Signing in…" : "Sign In"}
              {!loading && <span style={styles.btnArrow}>›</span>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  page: {
    display: "flex",
    // maxHeight: "70vh",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    backgroundColor: "#F7F8FA",
  },

  //    #############################
  leftPanel: {
    position: "relative",
    flex: "1 1 50%",
    minHeight: "100vh",
    overflow: "hidden",
    backgroundColor: "#1a2e1a",
  },
  heroImage: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
    display: "block",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.05) 50%, rgba(0,0,0,0.55) 100%)",
  },
  bankLogo: {
    position: "absolute",
    top: 24,
    left: 24,
    zIndex: 2,
    background: "rgba(255,255,255,0.92)",
    borderRadius: 8,
    padding: "6px 10px",
  },
  badge: {
    position: "absolute",
    bottom: 32,
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: 2,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 6,
    background: "rgba(255,255,255,0.88)",
    borderRadius: 12,
    padding: "12px 20px",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: 600,
    color: "#4A7C59",
    letterSpacing: "0.08em",
    textTransform: "uppercase" as const,
  },

  //    #############################
  rightPanel: {
    flex: "1 1 50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 32px",
    position: "relative",
    backgroundColor: "#fff",
    boxShadow: "-4px 0 24px rgba(0,0,0,0.07)",
  },
  leavesTopRight: {
    position: "absolute",
    top: 16,
    right: 16,
    display: "flex",
    gap: 4,
    transform: "rotate(-15deg)",
  },
  leaf: {
    display: "inline-block",
  },

  //    #############################
  formCard: {
    width: "100%",
    maxWidth: 360,
  },
  welcomeLabel: {
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: "0.12em",
    color: "#9CA3AF",
    textTransform: "uppercase" as const,
    margin: "0 0 6px",
  },
  title: {
    fontSize: 28,
    fontWeight: 800,
    lineHeight: 1.25,
    color: "#4A7C59",
    margin: "0 0 32px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
  },
  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: 600,
    color: "#2D3748",
  },
  input: {
    width: "100%",
    padding: "11px 14px",
    border: "1.5px solid #E2E8F0",
    borderRadius: 8,
    fontSize: 14,
    color: "#2D3748",
    outline: "none",
    transition: "border-color 0.2s",
    boxSizing: "border-box" as const,
  },
  passwordWrapper: {
    position: "relative",
  },
  eyeBtn: {
    position: "absolute",
    right: 12,
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: 16,
    padding: 0,
    lineHeight: 1,
  },
  signInBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 8,
    padding: "13px 20px",
    backgroundColor: "#F5A623",
    color: "#fff",
    fontWeight: 700,
    fontSize: 15,
    border: "none",
    borderRadius: 8,
    transition: "background-color 0.2s",
  },
  btnArrow: {
    fontSize: 20,
    lineHeight: 1,
    fontWeight: 400,
  },
  errorBox: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "10px 14px",
    backgroundColor: "#FEF2F2",
    border: "1px solid #FECACA",
    borderRadius: 8,
    color: "#DC2626",
    fontSize: 13,
  },
};

export default SignIn;
