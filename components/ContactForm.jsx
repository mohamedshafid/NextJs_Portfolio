"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

const serviceId = "service_jsrwjmq";
const templateId = "template_87oz3rw";
const publicKey = "6-J4AE0KaUzCkWBkU";

export default function ContactForm() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "sending" || !formRef.current) return;

    const form = formRef.current;
    if (new FormData(form).get("website")) return;

    setStatus("sending");
    try {
      await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="glass contact-form" ref={formRef} onSubmit={handleSubmit}>
      <div className="contact-form-heading">
        <span className="card-label">SEND A MESSAGE</span>
        <span>Typically the best way to reach me</span>
      </div>
      <div className="contact-form-row">
        <label>
          Your name
          <input
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
            maxLength={100}
          />
        </label>
        <label>
          Email address
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            maxLength={254}
          />
        </label>
      </div>
      <label>
        Subject
        <input
          name="subject"
          type="text"
          placeholder="What would you like to discuss?"
          required
          maxLength={150}
        />
      </label>
      <label>
        Message
        <textarea
          name="message"
          rows={6}
          placeholder="Tell me a little about your idea..."
          required
          maxLength={5000}
        />
      </label>
      <div className="contact-honeypot" aria-hidden="true">
        <label>
          Leave this field empty
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="contact-form-footer">
        <p className={`contact-status ${status}`} aria-live="polite">
          {status === "success" &&
            "Your message was sent. Thank you for reaching out!"}
          {status === "error" &&
            "The message couldn’t be sent. Please try again or email me directly below."}
          {status === "sending" && "Sending your message..."}
        </p>
        <button
          className="button primary"
          type="submit"
          disabled={status === "sending"}
        >
          {status === "sending" ? "Sending..." : "Send message"}
          <FaArrowUpRightFromSquare aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
