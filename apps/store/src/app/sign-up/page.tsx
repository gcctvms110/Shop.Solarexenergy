"use client";

import Link from "next/link";
import { useSignUp, useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { PageShell } from "@/components/page-shell";
import { getAuthRedirectTarget } from "@/lib/auth-redirect";

function ClerkSignUpForm() {
  const { signUp, fetchStatus } = useSignUp();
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
      const { error } = await signUp.create({ emailAddress: submittedEmail });
      if (error) {
        setMessage(error.longMessage ?? error.message);
        return;
      }
      const { error: codeError } = await signUp.verifications.sendEmailCode();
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

  async function resendCode() {
    setMessage("");
    try {
      const { error } = await signUp.verifications.sendEmailCode();
      setMessage(error ? error.longMessage ?? error.message : `A new verification code was sent to ${email}.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to resend the code. Please try again.");
    }
  }

  return (
    <PageShell>
      <main className="container auth-page">
        <section className="auth-card">
          <p className="eyebrow">JOIN SOLAREX</p>
          <h1>Create an account</h1>
          <p className="muted-copy">Verify your email with a one-time code to finish creating your account.</p>
          {step === "email" ? (
            <form className="auth-form" onSubmit={sendCode}>
              <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
              <button className="button button-primary button-full" type="submit" disabled={busy}>{busy ? "Sending code..." : "Send verification code"}</button>
            </form>
          ) : (
            <form className="auth-form" onSubmit={async (event) => {
              event.preventDefault();
              const code = String(new FormData(event.currentTarget).get("code") ?? "").trim();
              setMessage("");
              try {
                const { error } = await signUp.verifications.verifyEmailCode({ code });
                if (error) {
                  setMessage(error.longMessage ?? error.message);
                  return;
                }
                if (signUp.status !== "complete") {
                  setMessage("Your account needs additional information. Please contact support.");
                  return;
                }
                await signUp.finalize();
                router.replace(getAuthRedirectTarget());
              } catch (error) {
                setMessage(error instanceof Error ? error.message : "Unable to verify this code. Please try again.");
              }
            }}>
              <p className="muted-copy">Enter the code sent to <strong>{email}</strong>.</p>
              <label>Verification code<input name="code" type="text" inputMode="numeric" autoComplete="one-time-code" required /></label>
              <button className="button button-primary button-full" type="submit" disabled={busy}>{busy ? "Verifying..." : "Verify and create account"}</button>
              <button className="text-button" type="button" onClick={resendCode} disabled={busy}>Send a new code</button>
            </form>
          )}
          {message && <p className="auth-feedback" role="status">{message}</p>}
          <p className="auth-switch">Already registered? <Link href="/sign-in">Sign in</Link></p>
        </section>
      </main>
    </PageShell>
  );
}

export default function SignUpPage() {
  if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    return (
      <PageShell>
        <main className="container auth-page">
          <section className="auth-card">
            <p className="eyebrow">ACCOUNT UNAVAILABLE</p>
            <h1>Account creation is not configured</h1>
            <p className="muted-copy">The Solarex team needs to configure Clerk authentication before account creation can be used.</p>
            <Link className="button button-primary" href="/">Return to store</Link>
          </section>
        </main>
      </PageShell>
    );
  }
  return <ClerkSignUpForm />;
}
