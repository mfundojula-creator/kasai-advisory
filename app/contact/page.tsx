"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);

    const form = new FormData(e.currentTarget);

    const response = await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: form.get("name"),
        email: form.get("email"),
        phone: form.get("phone"),
        challenge: form.get("challenge"),
      }),
    });

    setLoading(false);

    if (response.ok) {
      setSuccess(true);
      e.currentTarget.reset();
    }
  }

  return (
    <main>
      <div
        style={{
          maxWidth: "760px",
          margin: "0 auto",
          padding: "170px 40px 120px",
        }}
      >
        <Reveal>
          <section>
            <div
              style={{
                fontSize: 14,
                letterSpacing: 3,
                textTransform: "uppercase",
                opacity: .45,
                marginBottom: 28,
              }}
            >
              Contact
            </div>

            <h1
              style={{
                fontSize: 72,
                lineHeight: 1,
                letterSpacing: "-3px",
                marginBottom: 32,
              }}
            >
              Let's start a conversation.
            </h1>

            <p
              style={{
                color: "#9f9f9f",
                fontSize: 22,
                lineHeight: 1.9,
                marginBottom: 70,
              }}
            >
              Whether you're raising capital, navigating change, exploring
              growth opportunities or solving a complex business challenge,
              we'd welcome the opportunity to hear from you.
            </p>

            <form
              onSubmit={handleSubmit}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 32,
              }}
            >
              <div>
                <label>Name *</label>
                <input
                  required
                  name="name"
                  className="contact-input"
                />
              </div>

              <div>
                <label>Email *</label>
                <input
                  required
                  type="email"
                  name="email"
                  className="contact-input"
                />
              </div>

              <div>
                <label>Contact Number (optional)</label>
                <input
                  name="phone"
                  className="contact-input"
                />
              </div>

              <div>
                <label>How can we help? *</label>
                <textarea
                  required
                  rows={8}
                  name="challenge"
                  className="contact-input"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="contact-button"
              >
                {loading ? "Sending..." : "Start the conversation"}
              </button>

              {success && (
                <p
                  style={{
                    marginTop: 12,
                  }}
                >
                  Thank you. We've received your enquiry and will be in touch shortly.
                </p>
              )}
            </form>
          </section>
        </Reveal>
      </div>
    </main>
  );
}