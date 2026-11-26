"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_REGEX.test(trimmed)) {
      setStatus("error");
      setMessage("Enter a valid email address (for example, alex@gymark.in).");
      return;
    }

    setStatus("success");
    setMessage(
      `Demo mode: ${trimmed} validated locally. Connect an email provider before launch.`
    );
    setEmail("");
  }

  return (
    <section
      aria-label="Newsletter signup"
      className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-10 lg:py-12"
    >
      <div className="relative overflow-hidden rounded-lg border border-gym-red/70 bg-gradient-to-r from-[#1a090b] via-[#121212] to-[#220a0d] px-6 py-7 sm:px-10 sm:py-9">
        {/* Subtle decorative G watermark */}
        <svg
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 top-1/2 hidden h-36 w-36 -translate-y-1/2 opacity-20 sm:block"
        >
          <path
            d="M11 8L41 8L35 16L18 16L13 28L25 28L27 23H20L23 18H36L29 36H6L11 8Z"
            fill="#E21B2D"
          />
        </svg>

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display-italic text-3xl leading-none text-gym-white sm:text-4xl">
              STAY AHEAD
            </h2>
            <p className="mt-2 text-sm text-gym-muted">
              Get exclusive offers and early access to new drops.
            </p>
          </div>

          <div className="w-full max-w-md">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex items-stretch overflow-hidden rounded-md border border-white/15 bg-gym-black/80 focus-within:border-gym-red"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") {
                    setStatus("idle");
                    setMessage("");
                  }
                }}
                placeholder="Enter your email address"
                className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-gym-white placeholder:text-gym-muted/70 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="inline-flex min-h-[44px] min-w-[48px] shrink-0 items-center justify-center bg-gym-red px-5 text-white transition-colors hover:bg-gym-red-dark focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-white"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            {status === "error" ? (
              <p
                role="alert"
                className="mt-2 flex items-center gap-1.5 text-xs text-red-400"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{message}</span>
              </p>
            ) : null}

            {status === "success" ? (
              <p
                role="status"
                className="mt-2 flex items-center gap-1.5 text-xs text-emerald-400"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{message}</span>
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

