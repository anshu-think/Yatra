"use client";

import { Glass } from "@/components/glass/Glass";
import { CONTACT_EMAIL } from "@/lib/contact";

export function ContactForm() {
  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (String(data.get("company") ?? "")) return;
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent("Yatra enquiry");
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={onSubmit}>
      <p>
        Email us at {CONTACT_EMAIL} <span>(placeholder address)</span>
      </p>
      <p>This opens your email app with the form filled in. Nothing is sent from this site.</p>
      <label htmlFor="name">Name</label>
      <input id="name" name="name" maxLength={100} required />
      <label htmlFor="contact-email">Email</label>
      <input id="contact-email" name="email" type="email" maxLength={254} required />
      <label htmlFor="message">Message</label>
      <textarea id="message" name="message" maxLength={2000} required />
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <Glass shape="pill">
        <button className="btn btn-primary" type="submit">
          Email us
        </button>
      </Glass>
    </form>
  );
}
