"use client";

import { useActionState } from "react";
import { submitContact, type ContactState } from "@/app/actions";
import { BarButton } from "./primitives";

const SERVICES = [
  {
    value: "find",
    label: "Find",
    body: "Buyers, suppliers or partners that match your brief.",
    tag: "First 3 matches free",
    bar: "bg-find",
  },
  {
    value: "research",
    label: "Research",
    body: "A sourced report on a market, company or question.",
    tag: undefined,
    bar: "bg-research",
  },
  {
    value: "create",
    label: "Create",
    body: "Documents, guides and visuals from your material.",
    tag: undefined,
    bar: "bg-create",
  },
] as const;

const initialState: ContactState = { ok: false };

/**
 * "Engine setup" — the real submission on /engine-room. Reuses the same
 * contact server action and useActionState pattern as ContactForm, just
 * with its own fields (brief, service, name, email) and copy. Note: this
 * form has no `message` input — the server action treats `brief` as the
 * message when present, so it never sends an empty message field.
 */
export default function EngineSetup({ brief }: { brief?: string }) {
  const [state, formAction, pending] = useActionState(submitContact, initialState);

  return (
    <section
      id="setup"
      data-hunter
      className="relative isolate scroll-mt-20 bg-paper px-gut py-sec-sm text-text md:py-sec"
    >
      <div className="mx-auto w-full max-w-[1600px]">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-mute">
          Engine setup
        </span>
        <h2 className="mt-3 max-w-[20ch] font-medium leading-[1.05] tracking-[-0.02em] text-[clamp(28px,3.4vw,44px)]">
          Choose what the engine runs.
        </h2>

        {state.ok ? (
          <p className="mt-10 max-w-[52ch] font-mono text-[13px] uppercase tracking-[0.06em] text-accent">
            Brief received. A person replies within 24 hours.
          </p>
        ) : (
          <form action={formAction} className="mt-10 grid max-w-[640px] gap-6">
            {/* honeypot — hidden from real users; bots that autofill it get
                a silent fake-success instead of a real send */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div>
              <label
                htmlFor="setup-brief"
                className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute"
              >
                Your brief
              </label>
              <textarea
                id="setup-brief"
                name="brief"
                required
                maxLength={2000}
                rows={4}
                defaultValue={brief}
                className="mt-2 w-full border border-rule bg-bone px-3 py-3 text-[15px] leading-[1.5] text-text placeholder:text-text-mute focus:border-accent focus:outline-none"
              />
              {state.fieldErrors?.brief && (
                <p className="mt-1 font-mono text-[11px] normal-case tracking-normal text-accent">
                  {state.fieldErrors.brief[0]}
                </p>
              )}
            </div>

            <fieldset>
              <legend className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute">
                Service
              </legend>
              <div className="mt-2 grid gap-3 sm:grid-cols-3">
                {SERVICES.map((s) => (
                  <label
                    key={s.value}
                    className="relative flex cursor-pointer flex-col gap-2 border border-rule bg-bone p-4 pl-6 transition-colors has-[:checked]:border-accent has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent"
                  >
                    <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-1 ${s.bar}`} />
                    <input type="radio" name="service" value={s.value} required className="sr-only" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-text">
                      {s.label}
                    </span>
                    <span className="text-[13px] leading-[1.5] text-text-mute">{s.body}</span>
                    {s.tag && (
                      <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-accent">
                        {s.tag}
                      </span>
                    )}
                  </label>
                ))}
              </div>
              {state.fieldErrors?.service && (
                <p className="mt-2 font-mono text-[11px] normal-case tracking-normal text-accent">
                  {state.fieldErrors.service[0]}
                </p>
              )}
            </fieldset>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="setup-name"
                  className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute"
                >
                  Name
                </label>
                <input
                  id="setup-name"
                  type="text"
                  name="name"
                  required
                  className="mt-2 h-11 w-full border border-rule bg-bone px-3 text-[15px] text-text focus:border-accent focus:outline-none"
                />
                {state.fieldErrors?.name && (
                  <p className="mt-1 font-mono text-[11px] normal-case tracking-normal text-accent">
                    {state.fieldErrors.name[0]}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="setup-email"
                  className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute"
                >
                  Email
                </label>
                <input
                  id="setup-email"
                  type="email"
                  name="email"
                  required
                  className="mt-2 h-11 w-full border border-rule bg-bone px-3 text-[15px] text-text focus:border-accent focus:outline-none"
                />
                {state.fieldErrors?.email && (
                  <p className="mt-1 font-mono text-[11px] normal-case tracking-normal text-accent">
                    {state.fieldErrors.email[0]}
                  </p>
                )}
              </div>
            </div>

            {state.formError && (
              <p className="font-mono text-[11px] normal-case tracking-normal text-accent">
                Contact form failed. Please try again or email directly.
              </p>
            )}

            <div className="max-w-[260px]">
              <BarButton type="submit" variant="amber" disabled={pending}>
                {pending ? "Sending…" : "Send to the engine"}
              </BarButton>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
