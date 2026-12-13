"use client";

import { useState } from "react";
import { Glass } from "@/components/glass/Glass";

export function ContactForm() {
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: data.get("name"),
        email: data.get("email"),
        message: data.get("message"),
        company: data.get("company"),
      }),
    });
    if (!response.ok) {
      setError("Error: check the form and try again.");
      return;
    }
    setError("");
    setDone(true);
  }

  return (
    <form onSubmit={onSubmit}>
      <p>PLACEHOLDER: this form does not send anything.</p>
      <p>PLACEHOLDER: contact@example.invalid</p>
      <label htmlFor="name">Name</label>
      <input id="name" name="name" maxLength={100} required />
      <label htmlFor="contact-email">Email</label>
      <input id="contact-email" name="email" type="email" maxLength={254} required />
      <label htmlFor="message">Message</label>
      <textarea id="message" name="message" maxLength={2000} required />
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {error ? <p className="field-error">{error}</p> : null}
      {done ? <p>PLACEHOLDER: nothing was sent.</p> : null}
      <Glass shape="pill">
        <button className="btn btn-primary" type="submit">
          Send
        </button>
      </Glass>
    </form>
  );
}
