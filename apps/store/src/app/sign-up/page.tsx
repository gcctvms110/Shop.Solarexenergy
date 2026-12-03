"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { PageShell } from "@/components/page-shell";

export default function SignUpPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [message, setMessage] = useState("");

  function previewSignUp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    formRef.current?.reset();
    setMessage("Account creation is not connected. No profile or credentials were saved or sent.");
  }

  return (
    <PageShell>
      <main className="container auth-page">
        <section className="auth-card">
          <p className="eyebrow">JOIN SOLAREX</p>
          <h1>Create an account</h1>
          <p className="muted-copy">Account creation is not connected in this frontend-only store.</p>
          <div className="demo-notice warning"><strong>Preview only</strong><span>Do not use a real password. This form does not create an account or store credentials.</span></div>
          <form ref={formRef} className="auth-form" autoComplete="off" onSubmit={previewSignUp}>
            <label>Full name<input name="name" autoComplete="off" required /></label>
            <label>Email address<input name="email" type="email" autoComplete="off" required /></label>
            <label>Password<input name="password" type="password" autoComplete="off" minLength={8} required /></label>
            <button className="button button-primary button-full" type="submit">Preview sign up</button>
          </form>
          {message && <p className="form-message" role="status">{message}</p>}
          <p className="auth-switch">Already registered? <Link href="/sign-in">Sign in</Link></p>
          <Link className="text-link" href="/products">Continue as guest →</Link>
        </section>
      </main>
    </PageShell>
  );
}
