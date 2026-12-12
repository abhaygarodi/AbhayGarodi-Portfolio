"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    setStatus("sending");
    try {
      await emailjs.sendForm("service_52i315w", "template_glsz9qg", formRef.current, "r5YQ21r9SnUwrcAyv");
      setStatus("sent");
      formRef.current.reset();
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="card p-6 sm:p-8 flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="field-label">
            Name
          </label>
          <input id="name" name="name" type="text" required autoComplete="name" placeholder="Your name" className="field" />
        </div>
        <div>
          <label htmlFor="email" className="field-label">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className="field"
          />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="field-label">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="What would you like to talk about?"
          className="field resize-y min-h-[120px]"
        />
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm min-h-[1.25rem]" role="status" aria-live="polite">
          {status === "sent" && <span className="text-ok">Thanks — your message was sent. I&apos;ll reply soon.</span>}
          {status === "error" && (
            <span className="text-red-500">Something went wrong. Please try again or email me directly.</span>
          )}
        </p>
        <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60 disabled:cursor-wait">
          {status === "sending" ? "Sending…" : "Send message"}
          {status !== "sending" && <span aria-hidden="true" className="icon text-[18px]">send</span>}
        </button>
      </div>
    </form>
  );
}
