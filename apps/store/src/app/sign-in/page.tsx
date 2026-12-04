"use client";

import Link from "next/link";
import { useSignIn, useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { PageShell } from "@/components/page-shell";
import { getAuthRedirectTarget } from "@/lib/auth-redirect";

function ClerkSignInForm() {
  const { signIn, fetchStatus } = useSignIn();
  const { isSignedIn } = useUser();
  const router = useRouter();
  const [step, setStep] = useState<"email" | "code">("email");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const busy = fetchStatus === "fetching";

  useEffect(() => {
    if (isSignedIn && step === "email") router.replace("/account");
  }, [isSignedIn, router, step]);

  async function sendCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submittedEmail = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    setMessage("");
    try {
      const { error } = await signIn.create({ identifier: submittedEmail });
      if (error) {
        setMessage(error.longMessage ?? error.message);
        return;
      }
      const { error: codeError } = await signIn.emailCode.sendCode();
      if (codeError) {
        setMessage(codeError.longMessage ?? codeError.message);
        return;
      }
      setEmail(submittedEmail);
      setStep("code");
      setMessage(`A verification code was sent to ${submittedEmail}.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to send a verification code. Please try again.");
    }
  }

  async function verifyCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = String(new FormData(event.currentTarget).get("code") ?? "").trim();
    setMessage("");
    try {
      const { error } = await signIn.emailCode.verifyCode({ code });
      if (error) {
        setMessage(error.longMessage ?? error.message);
        return;
      }
      if (signIn.status !== "complete") {
        setMessage("Sign-in needs another verification step. Please contact support.");
        return;
      }
      await signIn.finalize();
      router.replace(getAuthRedirectTarget());
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to verify this code. Please try again.");
    }
  }

  async function resendCode() {
    setMessage("");
    try {
      const { error } = await signIn.emailCode.sendCode();
      setMessage(error ? error.longMessage ?? error.message : `A new verification code was sent to ${email}.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to resend the code. Please try again.");
    }
  }

  return (
    <PageShell>
      <main className="container auth-page">
        <section className="auth-card">
          <p className="eyebrow">WELCOME BACK</p>
          <h1>Sign in</h1>
          <p className="muted-copy">Use your email address and a one-time verification code.</p>
          {step === "email" ? (
            <form className="auth-form" onSubmit={sendCode}>
              <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
              <button className="button button-primary button-full" type="submit" disabled={busy}>{busy ? "Sending code..." : "Send sign-in code"}</button>
            </form>
          ) : (
            <form className="auth-form" onSubmit={verifyCode}>
              <p className="muted-copy">Enter the code sent to <strong>{email}</strong>.</p>
              <label>Verification code<input name="code" type="text" inputMode="numeric" autoComplete="one-time-code" required /></label>
              <button className="button button-primary button-full" type="submit" disabled={busy}>{busy ? "Verifying..." : "Verify and sign in"}</button>
              <button className="text-button" type="button" onClick={resendCode} disabled={busy}>Send a new code</button>
            </form>
          )}
          {message && <p className="auth-feedback" role="status">{message}</p>}
          <p className="auth-switch">New to Solarex? <Link href="/sign-up">Create an account</Link></p>
        </section>
      </main>
    </PageShell>
  );
}

export default function SignInPage() {
  if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    return (
      <PageShell>
        <main className="container auth-page">
          <section className="auth-card">
            <p className="eyebrow">ACCOUNT UNAVAILABLE</p>
            <h1>Sign-in is not configured</h1>
            <p className="muted-copy">The Solarex team needs to configure Clerk authentication before account sign-in can be used.</p>
            <Link className="button button-primary" href="/">Return to store</Link>
          </section>
        </main>
      </PageShell>
    );
  }
  return <ClerkSignInForm />;
}
