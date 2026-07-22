import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FiLock, FiMail, FiArrowRight, FiEye, FiEyeOff } from "react-icons/fi";

export const Login: React.FC = () => {
  const [email, setEmail] = useState("admin@infnova.tech");
  const [password, setPassword] = useState("InternChallenge2026!");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={loginStyles.container}>
      {/* Decorative Blur Elements */}
      <div style={loginStyles.blobLeft} className="animate-pulse-glow" />
      <div style={loginStyles.blobRight} className="animate-pulse-glow" />

      <div style={loginStyles.card} className="animate-fade-in">
        <div style={loginStyles.header}>
          <div style={loginStyles.iconBox}>
            <FiLock size={22} color="#ffffff" />
          </div>
          <h2 style={loginStyles.title}>INFNOVA Portal</h2>
          <p style={loginStyles.subtitle}>Sign in to access secure dashboard</p>
        </div>

        {error && <div style={loginStyles.errorBanner}>{error}</div>}

        <form onSubmit={handleSubmit} style={loginStyles.form}>
          <div>
            <label style={loginStyles.label}>Email Address</label>
            <div style={loginStyles.inputWrapper}>
              <span style={loginStyles.inputIcon}><FiMail /></span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={loginStyles.input}
              />
            </div>
          </div>

          <div>
            <label style={loginStyles.label}>Password</label>
            <div style={loginStyles.inputWrapper}>
              <span style={loginStyles.inputIcon}><FiLock /></span>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ ...loginStyles.input, paddingRight: "38px" }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={loginStyles.eyeButton}
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              ...loginStyles.submitButton,
              opacity: loading ? 0.6 : 1,
              cursor: loading ? "not-allowed" : "pointer"
            }}
          >
            <span>{loading ? "Authenticating..." : "Sign In"}</span>
            {!loading && <FiArrowRight />}
          </button>
        </form>
      </div>
    </div>
  );
};

// Component-Specific Inline Styles Object
const loginStyles = {
  container: {
    position: "relative" as const,
    display: "flex",
    minHeight: "100vh",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#020617",
    overflow: "hidden",
    padding: "1rem"
  },
  blobLeft: {
    position: "absolute" as const,
    top: "-100px",
    left: "-100px",
    width: "350px",
    height: "350px",
    borderRadius: "50%",
    background: "rgba(79, 70, 229, 0.15)",
    filter: "blur(60px)",
    pointerEvents: "none" as const
  },
  blobRight: {
    position: "absolute" as const,
    bottom: "-100px",
    right: "-100px",
    width: "350px",
    height: "350px",
    borderRadius: "50%",
    background: "rgba(124, 58, 237, 0.15)",
    filter: "blur(60px)",
    pointerEvents: "none" as const
  },
  card: {
    position: "relative" as const,
    zIndex: 10,
    width: "100%",
    maxWidth: "420px",
    backgroundColor: "rgba(15, 23, 42, 0.75)",
    backdropFilter: "blur(16px)",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    borderRadius: "24px",
    padding: "32px",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
  },
  header: {
    textAlign: "center" as const,
    marginBottom: "24px"
  },
  iconBox: {
    margin: "0 auto 16px auto",
    display: "flex",
    height: "48px",
    width: "48px",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "14px",
    background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
    boxShadow: "0 10px 15px -3px rgba(99, 102, 241, 0.4)"
  },
  title: {
    fontSize: "22px",
    fontWeight: 700,
    color: "#ffffff",
    letterSpacing: "-0.025em"
  },
  subtitle: {
    fontSize: "13px",
    color: "#94a3b8",
    marginTop: "4px"
  },
  errorBanner: {
    marginBottom: "16px",
    borderRadius: "12px",
    backgroundColor: "rgba(244, 63, 94, 0.1)",
    border: "1px solid rgba(244, 63, 94, 0.2)",
    padding: "10px",
    textAlign: "center" as const,
    fontSize: "13px",
    color: "#fb7185"
  },
  form: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "16px"
  },
  label: {
    display: "block",
    fontSize: "11px",
    fontWeight: 700,
    textTransform: "uppercase" as const,
    letterSpacing: "0.05em",
    color: "#94a3b8",
    marginBottom: "6px"
  },
  inputWrapper: {
    position: "relative" as const
  },
  inputIcon: {
    position: "absolute" as const,
    top: "50%",
    left: "12px",
    transform: "translateY(-50%)",
    color: "#64748b"
  },
  eyeButton: {
    position: "absolute" as const,
    top: "50%",
    right: "12px",
    transform: "translateY(-50%)",
    background: "transparent",
    border: "none",
    color: "#64748b",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    padding: "4px"
  },
  input: {
    width: "100%",
    borderRadius: "12px",
    backgroundColor: "rgba(2, 6, 23, 0.6)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    padding: "10px 12px 10px 38px",
    fontSize: "14px",
    color: "#ffffff",
    outline: "none",
    transition: "border-color 0.2s"
  },
  submitButton: {
    display: "flex",
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #6366f1 0%, #7c3aed 100%)",
    padding: "12px",
    fontSize: "14px",
    fontWeight: 600,
    color: "#ffffff",
    border: "none",
    boxShadow: "0 10px 15px -3px rgba(99, 102, 241, 0.3)",
    marginTop: "8px"
  }
};