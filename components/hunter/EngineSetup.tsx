"use client";

import { useActionState, useEffect, useState } from "react";
import { submitContact, type ContactState } from "@/app/actions";
import { BarButton } from "./primitives";
import ServiceTraceBand from "./ServiceTraceBand";
import { EngineGrid, EngineSectionTag } from "./EngineConstruction";

const SHARPEN_FIELDS = [
  { name: "what", label: "1. What: product or service (spec, packaging, quantity)" },
  { name: "who", label: "2. Who: what kind of buyer, supplier or partner" },
  { name: "where", label: "3. Where: countries, cities or ports" },
  { name: "terms", label: "4. Terms: delivery terms, volume, one-off or regular" },
  { name: "musthave", label: "5. Must have: registrations, certificates, track record" },
  { name: "exclude", label: "6. Exclude: brokers, countries, companies to leave out" },
  { name: "tried", label: "7. Already tried: who you have contacted already" },
] as const;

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

type Service = (typeof SERVICES)[number]["value"];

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
  const [selected, setSelected] = useState<Service | undefined>(undefined);

  // The ?brief param has already done its job (prefilled the textareas via
  // defaultValue, server-side). Strip it once mounted so a refresh starts
  // clean instead of restoring the old brief — keep the #setup hash.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.has("brief")) {
      url.searchParams.delete("brief");
      window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    }
  }, []);

  const clearAll = () => {
    const setupBrief = document.getElementById("setup-brief") as HTMLTextAreaElement | null;
    if (setupBrief) setupBrief.value = "";
    SHARPEN_FIELDS.forEach((f) => {
      const el = document.getElementById(`setup-${f.name}`) as HTMLInputElement | null;
      if (el) el.value = "";
    });
    setSelected(undefined);

    // Console's #brief textarea lives in a different component — reach it
    // via the DOM and fire a real "input" event so DotRadar's own listener
    // picks up the change and eases back to idle.
    const consoleBrief = document.getElementById("brief") as HTMLTextAreaElement | null;
    if (consoleBrief) {
      consoleBrief.value = "";
      consoleBrief.dispatchEvent(new Event("input", { bubbles: true }));
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="setup"
      data-hunter
      className="relative isolate scroll-mt-20 bg-paper px-gut pt-10 pb-sec-sm text-text md:pt-[60px] md:pb-sec"
    >
      <EngineGrid />
      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        <EngineSectionTag index="05" label="Setup" />
        <h2 className="mt-5 max-w-[20ch] font-medium leading-[1.05] tracking-[-0.02em] text-[clamp(28px,3.4vw,44px)]">
          Choose what the engine runs.
        </h2>

        <div className="mt-8">
          <ServiceTraceBand selected={selected} />
        </div>

        {state.ok ? (
          <p className="mt-10 max-w-[52ch] font-mono text-[13px] uppercase tracking-[0.06em] text-accent">
            Brief received. A person replies within 24 hours.
          </p>
        ) : (
          <form
            action={formAction}
            className="mt-10 grid gap-8 lg:grid-cols-2 lg:grid-rows-2 lg:items-start lg:gap-x-12 lg:gap-y-10"
          >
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

            {/* LEFT, part 1: brief + service. Mobile order 1. */}
            <div className="flex flex-col gap-6 lg:col-start-1 lg:row-start-1">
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
                  autoComplete="off"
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
                      className="relative flex cursor-pointer flex-col gap-2 border border-rule bg-bone p-4 pl-6 transition-colors has-[:checked]:border-accent has-[:checked]:bg-[color-mix(in_srgb,var(--panel),var(--accent)_10%)] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent"
                    >
                      <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-1 ${s.bar}`} />
                      <input
                        type="radio"
                        name="service"
                        value={s.value}
                        required
                        checked={selected === s.value}
                        onChange={() => setSelected(s.value)}
                        className="sr-only"
                      />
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
            </div>

            {/* RIGHT: sharpen-your-brief extras. Mobile order 2 (after
                service, before name/email). Spans both rows on desktop so
                it sits beside the whole left column. */}
            <div className="flex flex-col gap-4 lg:col-start-2 lg:row-start-1 lg:row-span-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute">
                Sharpen your brief (optional)
              </span>
              {SHARPEN_FIELDS.map((f) => (
                <div key={f.name}>
                  <label
                    htmlFor={`setup-${f.name}`}
                    className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute"
                  >
                    {f.label}
                  </label>
                  <input
                    id={`setup-${f.name}`}
                    type="text"
                    name={f.name}
                    maxLength={300}
                    autoComplete="off"
                    className="mt-2 h-11 w-full border border-rule bg-bone px-3 text-[14px] text-text focus:border-accent focus:outline-none"
                  />
                  {state.fieldErrors?.[f.name] && (
                    <p className="mt-1 font-mono text-[11px] normal-case tracking-normal text-accent">
                      {state.fieldErrors[f.name][0]}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* LEFT, part 2: name/email + submit. Mobile order 3. */}
            <div className="flex flex-col gap-6 lg:col-start-1 lg:row-start-2">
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

              <div className="flex flex-wrap items-center gap-5">
                <div className="max-w-[260px]">
                  <BarButton type="submit" variant="amber" disabled={pending}>
                    {pending ? "Sending…" : "Send to the engine"}
                  </BarButton>
                </div>
                <button
                  type="button"
                  onClick={clearAll}
                  className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Clear / new brief
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
