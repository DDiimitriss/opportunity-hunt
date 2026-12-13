"use client";

import { useActionState } from "react";
import { submitContact, type ContactState } from "@/app/actions";
import { BarButton } from "./primitives";

const initialState: ContactState = { ok: false };

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialState);

  if (state.ok) {
    return (
      <div className="col-span-2 flex flex-col gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-mute">
          Tell me what you&apos;re looking for
        </span>
        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-invert">
          Message received. I will follow up.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="col-span-2 flex flex-col gap-3">
      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-mute">
        Tell me what you&apos;re looking for
      </span>

      {/* honeypot — hidden from real users; bots that autofill it get a
          silent fake-success instead of a real send */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div>
        <input
          type="text"
          name="name"
          placeholder="NAME"
          aria-label="Name"
          className="h-11 w-full border border-rule-invert bg-transparent px-3 font-mono text-[11px] uppercase tracking-[0.06em] text-text-invert placeholder:text-text-mute focus:border-accent focus:outline-none"
        />
        {state.fieldErrors?.name && (
          <p className="mt-1 font-mono text-[11px] normal-case tracking-normal text-accent">
            {state.fieldErrors.name[0]}
          </p>
        )}
      </div>

      <div>
        <input
          type="email"
          name="email"
          placeholder="EMAIL"
          aria-label="Email"
          className="h-11 w-full border border-rule-invert bg-transparent px-3 font-mono text-[11px] uppercase tracking-[0.06em] text-text-invert placeholder:text-text-mute focus:border-accent focus:outline-none"
        />
        {state.fieldErrors?.email && (
          <p className="mt-1 font-mono text-[11px] normal-case tracking-normal text-accent">
            {state.fieldErrors.email[0]}
          </p>
        )}
      </div>

      <div>
        <textarea
          name="message"
          placeholder="MESSAGE"
          aria-label="Message"
          rows={3}
          className="w-full border border-rule-invert bg-transparent px-3 py-2 font-mono text-[11px] uppercase tracking-[0.06em] text-text-invert placeholder:text-text-mute focus:border-accent focus:outline-none"
        />
        {state.fieldErrors?.message && (
          <p className="mt-1 font-mono text-[11px] normal-case tracking-normal text-accent">
            {state.fieldErrors.message[0]}
          </p>
        )}
      </div>

      {state.formError && (
        <p className="font-mono text-[11px] normal-case tracking-normal text-accent">
          {state.formError}
        </p>
      )}

      <BarButton variant="accent" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Let's talk"}
      </BarButton>
    </form>
  );
}
