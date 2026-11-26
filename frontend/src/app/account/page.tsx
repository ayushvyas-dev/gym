import React from "react";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="mx-auto max-w-xl rounded-lg border border-white/10 bg-gym-surface p-8">
        <div className="flex items-center gap-3 text-gym-red">
          <ShieldAlert className="h-6 w-6" aria-hidden="true" />
          <span className="text-xs font-bold uppercase tracking-widest">
            Account Placeholder
          </span>
        </div>

        <h1 className="font-display-italic mt-3 text-4xl text-gym-white">
          ATHLETE ACCOUNT
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-gym-muted">
          Authentication and order tracking are not connected in this frontend
          demo. Connect your identity provider (for example, Auth0, Clerk, or
          NextAuth) and order backend before enabling sign-in.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/shop"
            className="rounded-md bg-gym-red px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-gym-red-dark"
          >
            Browse Gear
          </Link>
          <Link
            href="/cart"
            className="rounded-md border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-gym-white hover:border-white/40"
          >
            View Bag
          </Link>
        </div>
      </div>
    </div>
  );
}

