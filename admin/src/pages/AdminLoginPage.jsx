import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import { adminApi } from "../api";
import { getToken, saveSession } from "../auth";
import PageMeta from "../PageMeta";
import { PUBLIC_SITE_URL } from "../layout/AdminSidebar";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);

  useEffect(() => {
    if (!resendCooldown) return undefined;
    const timer = window.setTimeout(
      () => setResendCooldown((seconds) => Math.max(0, seconds - 1)),
      1000,
    );
    return () => window.clearTimeout(timer);
  }, [resendCooldown]);

  if (getToken()) {
    return <Navigate to="/" replace />;
  }

  function switchMode(nextMode) {
    setMode(nextMode);
    setError("");
    setSuccess("");
  }

  async function handleSendCode() {
    setError("");
    setSuccess("");
    const cleanEmail = email.trim();
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setError("Enter a valid email address first.");
      return;
    }

    setSendingOtp(true);
    try {
      const result = await adminApi.sendSignupOtp({ email: cleanEmail });
      setOtpSent(true);
      setResendCooldown(60);
      setSuccess(result?.message || "Check your inbox for the verification code.");
    } catch (sendError) {
      setError(sendError.message || "Unable to send the verification code.");
    } finally {
      setSendingOtp(false);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      if (mode === "signup") {
        if (password !== confirmPassword) {
          throw new Error("Passwords do not match.");
        }
        if (
          password.length < 12 ||
          !/[a-z]/.test(password) ||
          !/[A-Z]/.test(password) ||
          !/[0-9]/.test(password)
        ) {
          throw new Error(
            "Use at least 12 characters with lowercase, uppercase, and a number.",
          );
        }
        if (!/^\d{6}$/.test(otp)) {
          throw new Error("Enter the 6-digit email verification code.");
        }

        const result = await adminApi.register({ name, email, password, otp });
        setSuccess(result?.message || "Account created. Sign in to continue.");
        setMode("signin");
        setPassword("");
        setConfirmPassword("");
        setOtp("");
        setOtpSent(false);
        setResendCooldown(0);
        return;
      }

      const result = await adminApi.login({ email, password });
      const payload = result?.data;
      if (!payload?.token) {
        throw new Error("The server did not return a session token.");
      }
      saveSession({ token: payload.token, admin: payload.admin });
      navigate("/", { replace: true });
    } catch (requestError) {
      setError(requestError.message || "Unable to continue.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="login-screen">
      <PageMeta
        title={`${mode === "signup" ? "Create Account" : "Sign In"} | NexCraft Studio Console`}
        description="Secure access to the NexCraft studio console."
      />

      <aside className="login-aside">
        <div className="login-brand">
          <span className="brand-mark">NC</span>
          <div>
            <strong>NexCraft</strong>
            <span>Studio console</span>
          </div>
        </div>

        <div className="login-story">
          <span className="eyebrow">PRIVATE / ADMIN ACCESS</span>
          <h1>
            Run the studio with <em>clarity.</em>
          </h1>
          <p>
            Enquiries, projects, client relationships and website content in one
            considered workspace. Built for the people doing the work, not for a
            dashboard template.
          </p>
        </div>

        <div className="login-points">
          <span>Enquiry CRM</span>
          <span>Delivery workspace</span>
          <span>Content control</span>
          <span>Growth insight</span>
        </div>
      </aside>

      <main className="login-main">
        <div className="login-panel">
          <span className="eyebrow">
            {mode === "signup" ? "CREATE YOUR ACCOUNT" : "SECURE SIGN IN"}
          </span>
          <h2>{mode === "signup" ? "Join the studio." : "Sign in to the studio."}</h2>
          <p>
            {mode === "signup"
              ? "Verify your email to create a NexCraft console account."
              : "Use an administrator account to review enquiries, move projects forward and manage published content."}
          </p>

          <form className="admin-form" onSubmit={handleSubmit} noValidate>
            {mode === "signup" && (
              <label className="admin-field">
                <span>Full Name</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  maxLength={100}
                  required
                />
              </label>
            )}

            {mode === "signup" ? (
              <div className="admin-field">
                <span>Email</span>
                <div className="login-email-control">
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@nexcraft.com"
                    required
                  />
                  <button
                    type="button"
                    className="login-send-code"
                    onClick={handleSendCode}
                    disabled={sendingOtp || resendCooldown > 0}
                  >
                    {sendingOtp
                      ? "Sending…"
                      : resendCooldown > 0
                        ? `Resend in ${resendCooldown}s`
                        : otpSent
                          ? "Resend Code"
                          : "Send Code"}
                  </button>
                </div>
              </div>
            ) : (
              <label className="admin-field">
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@nexcraft.com"
                  required
                />
              </label>
            )}

            {mode === "signup" && (
              <label className="admin-field">
                <span>Email Verification Code</span>
                <input
                  type="text"
                  name="otp"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  value={otp}
                  onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))}
                  placeholder="6-digit code"
                  maxLength={6}
                  required
                />
              </label>
            )}

            <label className="admin-field">
              <span>Password</span>
              <input
                type="password"
                name="password"
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Your password"
                minLength={mode === "signup" ? 12 : undefined}
                maxLength={128}
                required
              />
            </label>

            {mode === "signup" && (
              <>
                <label className="admin-field">
                  <span>Confirm Password</span>
                  <input
                    type="password"
                    name="confirmPassword"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    maxLength={128}
                    required
                  />
                </label>
                <span className="login-form-hint">
                  Use 12 or more characters with lowercase, uppercase, and a number.
                </span>
              </>
            )}

            {success && (
              <p className="login-success" role="status">
                {success}
              </p>
            )}
            {error && (
              <p className="admin-error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="button" disabled={submitting}>
              {submitting
                ? mode === "signup"
                  ? "Creating account…"
                  : "Signing in…"
                : mode === "signup"
                  ? "Create Account"
                  : "Sign In"}
            </button>

            {mode === "signin" ? (
              <button
                type="button"
                className="login-mode-link"
                onClick={() => switchMode("signup")}
              >
                Create an account
              </button>
            ) : (
              <button
                type="button"
                className="login-mode-link"
                onClick={() => switchMode("signin")}
              >
                Already have an account? Sign in
              </button>
            )}
          </form>

          <footer className="login-foot">
            <span>Private console · no public indexing</span>
            <a href={PUBLIC_SITE_URL} target="_blank" rel="noreferrer">
              View website <ArrowUpRight size={11} aria-hidden="true" />
            </a>
          </footer>
        </div>
      </main>
    </div>
  );
}
