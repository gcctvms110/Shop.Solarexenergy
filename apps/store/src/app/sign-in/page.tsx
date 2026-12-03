"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { PageShell } from "@/components/page-shell";

export default function SignInPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [message, setMessage] = useState("");

  function previewSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    formRef.current?.reset();
    setMessage("Sign-in is a visual preview only. No account was checked and no credentials were saved or sent.");
  }

  return (
    <PageShell>
      <main className="container auth-page">
        <section className="auth-card">
          <p className="eyebrow">WELCOME BACK</p>
          <h1>Sign in</h1>
          <p className="muted-copy">Account access is not connected in this frontend-only store.</p>
          <div className="demo-notice warning"><strong>Preview only</strong><span>Do not enter a real password. This form does not authenticate or store credentials.</span></div>
          <form ref={formRef} className="auth-form" autoComplete="off" onSubmit={previewSignIn}>
            <label>Email address<input name="email" type="email" autoComplete="off" required /></label>
            <label>Password<input name="password" type="password" autoComplete="off" required /></label>
            <button className="button button-primary button-full" type="submit">Preview sign in</button>
          </form>
          {message && <p className="form-message" role="status">{message}</p>}
          <p className="auth-switch">New to Solarex? <Link href="/sign-up">Create an account</Link></p>
          <Link className="text-link" href="/products">Continue as guest →</Link>
        </section>
      </main>
    </PageShell>
  );
}
