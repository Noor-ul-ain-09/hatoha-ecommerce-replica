
"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [mode, setMode] = useState("login");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setMessage(
      "Customer accounts are not connected yet. This page is ready for the database and authentication integration."
    );
  }

  return (
    <main className="account-page">
      <div className="account-logo">
        <Link href="/">
          <img src="/images/hatoha-logo.png" alt="HATOHA" />
        </Link>
      </div>

      <section className="account-panel">
        <h1>{mode === "login" ? "Sign in" : "Create account"}</h1>
        <p>
          {mode === "login"
            ? "Sign in to your HATOHA account."
            : "Create an account to make future orders easier."}
        </p>

        <form onSubmit={handleSubmit}>
          {mode === "register" && (
            <div className="account-name-fields">
              <input placeholder="First name" autoComplete="given-name" required />
              <input placeholder="Last name" autoComplete="family-name" required />
            </div>
          )}

          <label htmlFor="account-email">Email</label>
          <input
            id="account-email"
            type="email"
            placeholder="Email address"
            autoComplete="email"
            required
          />

          <label htmlFor="account-password">Password</label>
          <input
            id="account-password"
            type="password"
            placeholder="Password"
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            minLength={8}
            required
          />

          <button type="submit">
            {mode === "login" ? "SIGN IN" : "CREATE ACCOUNT"}
          </button>
        </form>

        {message && <p className="account-message">{message}</p>}

        <div className="account-switch">
          {mode === "login" ? (
            <>
              <span>New to HATOHA?</span>
              <button type="button" onClick={() => { setMode("register"); setMessage(""); }}>
                Create account
              </button>
            </>
          ) : (
            <>
              <span>Already have an account?</span>
              <button type="button" onClick={() => { setMode("login"); setMessage(""); }}>
                Sign in
              </button>
            </>
          )}
        </div>

        <Link className="account-back-link" href="/">
          Return to store
        </Link>
      </section>
    </main>
  );
}
