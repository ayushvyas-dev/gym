import React from "react";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <span aria-hidden="true" className="mb-3 block h-[2px] w-7 bg-gym-red" />
      <h1 className="font-display-italic text-4xl text-gym-white sm:text-5xl">
        CUSTOMER CARE &amp; CONTACT
      </h1>
      <p className="mt-3 max-w-2xl text-sm text-gym-muted sm:text-base">
        Placeholder support policies for the GYMARK demo storefront. Replace with
        verified business contact details and policies before launch.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        <section
          id="faqs"
          className="rounded-lg border border-white/10 bg-gym-surface p-6"
        >
          <h2 className="font-display-italic text-2xl text-gym-white">FAQS</h2>
          <p className="mt-2 text-sm leading-relaxed text-gym-muted">
            Compression tees are cut for a second-skin athletic fit. Size up
            one size if you prefer a relaxed gym drape.
          </p>
        </section>

        <section
          id="shipping"
          className="rounded-lg border border-white/10 bg-gym-surface p-6"
        >
          <h2 className="font-display-italic text-2xl text-gym-white">
            SHIPPING POLICY
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-gym-muted">
            Demo policy placeholder: configure carrier SLAs, dispatch windows,
            and regional shipping rates here.
          </p>
        </section>

        <section
          id="returns"
          className="rounded-lg border border-white/10 bg-gym-surface p-6"
        >
          <h2 className="font-display-italic text-2xl text-gym-white">
            RETURN POLICY
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-gym-muted">
            Demo policy placeholder: configure exchange eligibility and return
            window rules here.
          </p>
        </section>
      </div>
    </div>
  );
}

