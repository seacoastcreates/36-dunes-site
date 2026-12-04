"use client";

import { useState, type FormEvent } from "react";
import { trackLead } from "../lib/analytics";
import BookCallButton from "./BookCallButton";

function encode(data: Record<string, string>) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join("&");
}

type Status = "idle" | "submitting" | "success" | "error";

// Request for a Review Intelligence report. Posts to its own Netlify form
// ("review-report-interest", registered in public/__forms.html) so these stay
// separate from prospect-list requests.
export default function ReviewReportForm({
  source = "products-review-intelligence",
}: { source?: string } = {}) {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const data: Record<string, string> = {};
    formData.forEach((value, key) => {
      data[key] = String(value);
    });

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode(data),
      });
      if (!response.ok) throw new Error("Submission failed");
      trackLead("review-report-interest", source);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rfp-success review-form-success">
        <div className="eyebrow">REQUEST RECEIVED</div>
        <h3>Thanks, we&apos;ve got it.</h3>
        <p>
          We&apos;ll look at how many public reviews the business has and
          reply by email, either with next steps or an honest note that there
          aren&apos;t enough reviews yet to make a report worth building.
        </p>
        <BookCallButton source="review-report-success" label="Want to talk it through? Book 15 min" />
      </div>
    );
  }

  return (
    <form
      name="review-report-interest"
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="rfp-form review-form"
    >
      <input type="hidden" name="form-name" value="review-report-interest" />
      <input type="hidden" name="source" value={source} />
      <p className="hp-field" aria-hidden="true">
        <label>
          Leave this field blank
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="rr-name">Your name *</label>
          <input id="rr-name" name="name" type="text" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="rr-email">Work email *</label>
          <input id="rr-email" name="email" type="email" required autoComplete="email" />
        </div>
        <div className="field field-full">
          <label htmlFor="rr-business">Which business, and where is it? *</label>
          <input
            id="rr-business"
            name="business"
            type="text"
            required
            autoComplete="organization"
            placeholder="e.g. Harborview Inn, Portland, Maine"
          />
        </div>
      </div>

      <div className="contact-actions">
        <button type="submit" className="btn btn-primary" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : "Ask about a report"}
        </button>
        <BookCallButton source={source} />
      </div>
      {status === "error" && (
        <p className="form-error">
          Something went wrong on our end. Please try again, or email us
          directly at kirby@36dunes.com.
        </p>
      )}
    </form>
  );
}
