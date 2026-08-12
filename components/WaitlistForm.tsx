"use client";

import { useState, useId } from "react";

type Status = "idle" | "loading" | "success" | "error" | "duplicate";

interface WaitlistFormProps {
  /** Visual variant — "hero" (light bg) or "cta" (dark bg) */
  variant?: "hero" | "cta";
}

export default function WaitlistForm({ variant = "hero" }: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const inputId = useId();

  const isDark = variant === "cta";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data: { message?: string; error?: string } = await res.json();

      if (res.ok) {
        setStatus("success");
        setMessage(data.message ?? "You're on the list — thanks!");
        setEmail("");
      } else if (res.status === 409) {
        setStatus("duplicate");
        setMessage("This email is already on the list.");
      } else {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Connection error. Please try again.");
    }
  }

  const inputStyle: React.CSSProperties = {
    flex: 1,
    padding: "13px 16px",
    border: isDark ? "1px solid #3a3a36" : "1px solid var(--color-warm-gray-light)",
    borderRadius: "var(--radius-card)",
    background: isDark ? "#2a2a27" : "var(--color-paper-raised)",
    color: isDark ? "var(--color-paper)" : "var(--color-ink)",
    fontFamily: "inherit",
    fontSize: "15px",
    outline: "none",
  };

  const buttonStyle: React.CSSProperties = {
    padding: "13px 22px",
    border: "none",
    borderRadius: "var(--radius-card)",
    background: isDark ? "var(--color-teal)" : "var(--color-ink)",
    color: isDark ? "#fff" : "var(--color-paper)",
    fontWeight: 500,
    cursor: status === "loading" ? "wait" : "pointer",
    whiteSpace: "nowrap",
    transition: "background 0.15s ease",
    fontFamily: "inherit",
    fontSize: "15px",
    opacity: status === "loading" ? 0.7 : 1,
  };

  const statusColor =
    status === "success"
      ? isDark ? "#7fd6b8" : "var(--color-teal)"
      : status === "error"
      ? "#e05c5c"
      : status === "duplicate"
      ? "var(--color-warm-gray)"
      : isDark ? "#7fd6b8" : "var(--color-teal)";

  const buttonLabel =
    status === "loading" ? "Joining..." : "Join the waitlist";

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          gap: "10px",
          maxWidth: "440px",
          margin: isDark ? "26px auto 0" : "32px 0 0",
          justifyContent: isDark ? "center" : undefined,
          flexWrap: "wrap",
        }}
        aria-label="Waitlist sign-up form"
      >
        <label htmlFor={inputId} className="sr-only">
          Your email address
        </label>
        <input
          id={inputId}
          type="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          aria-label="Your email address"
          aria-describedby={`${inputId}-status`}
          disabled={status === "loading" || status === "success"}
          style={inputStyle}
        />
        <button
          type="submit"
          disabled={status === "loading" || status === "success"}
          style={buttonStyle}
          onMouseEnter={(e) => {
            if (status !== "loading") {
              (e.currentTarget as HTMLButtonElement).style.background = isDark
                ? "#148266"
                : "var(--color-teal)";
            }
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = isDark
              ? "var(--color-teal)"
              : "var(--color-ink)";
          }}
        >
          {buttonLabel}
        </button>
      </form>

      {/* Status message */}
      <p
        id={`${inputId}-status`}
        role="status"
        aria-live="polite"
        style={{
          marginTop: "12px",
          fontSize: "13px",
          color: statusColor,
          minHeight: "18px",
          textAlign: isDark ? "center" : undefined,
        }}
      >
        {message}
      </p>
    </div>
  );
}
