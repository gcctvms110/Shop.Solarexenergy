import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Contact Solarex Energy about solar batteries, inverters, and product availability.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageShell>
      <main className="container page-content">
        <div className="page-heading">
          <div>
            <p className="eyebrow">WE'RE HERE TO HELP</p>
            <h1>Contact Solarex</h1>
            <p>Ask us about products, availability, or finding the right solar solution.</p>
          </div>
        </div>
        <div className="contact-layout">
          <form className="checkout-form contact-form" action="https://formspree.io/f/xpprajvk" method="POST">
            <div className="form-grid">
              <label>
                Full name
                <input name="name" type="text" autoComplete="name" required />
              </label>
              <label>
                Email address
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label>
                Phone number <span>(optional)</span>
                <input name="phone" type="tel" autoComplete="tel" />
              </label>
              <label>
                Subject
                <input name="subject" type="text" />
              </label>
              <label className="field-wide">
                Message
                <textarea name="message" rows={6} required />
              </label>
            </div>
            <button className="button button-primary" type="submit">Send message</button>
          </form>
          <aside className="order-summary contact-note">
            <h2>How can we help?</h2>
            <p>Send your question and our team can help you with product details, availability, and choosing a solution for your needs.</p>
            <p>Please don't include payment details or other sensitive information in your message.</p>
          </aside>
        </div>
      </main>
    </PageShell>
  );
}
