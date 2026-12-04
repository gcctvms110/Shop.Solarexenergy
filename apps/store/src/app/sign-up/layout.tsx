import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create an account",
  description: "Create a Solarex account and verify your email address with a one-time code.",
  robots: { index: false, follow: false },
};

export default function SignUpLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
