"use client";

import { useEffect, useRef } from "react";

export default function OpportunityHunter() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = root.querySelectorAll<HTMLElement>(".reveal");

    if (reduce) {
      targets.forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="ohx" ref={rootRef}>
      {/* HERO */}
      <header className="hero">
        <div className="wrap">
          <span className="eyebrow">Opportunity Hunter · Intelligence Engine</span>
          <h1>
            <span className="line">It finds the deal</span>
            <span className="line">before anyone</span>
            <span className="line">
              else <span className="accent">sees it.</span>
            </span>
          </h1>
          <p className="sub lead">
            An always-on research engine that hunts the open web for real, verified
            business opportunities — then proves each one before it ever reaches your desk.
          </p>
          <div className="meta">
            <span>
              <b>Verified</b> before asserting
            </span>
            <span>
              <b>Global</b> · every sector
            </span>
            <span>
              <b>~2 min</b> per hunt
            </span>
          </div>
        </div>
      </header>

      {/* WHAT IT IS */}
      <section>
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">What it is</span>
            <h2>
              Not a search tool. A <em>research analyst</em> that never sleeps.
            </h2>
          </div>
          <div className="isgrid">
            <div className="body reveal">
              <p>
                Most lead tools hand you a list and hope you trust it. The Opportunity
                Hunter works the way a diligent analyst does: it gathers widely, reads the
                actual sources, and <strong>refuses to state a claim it hasn&apos;t verified.</strong>
              </p>
              <p>
                It runs on a deliberate <strong>two-brain design</strong>. One brain gathers
                raw signal across the open web at scale. A second, sharper brain reads,
                cross-examines, and scores — separating a genuine opportunity from noise, and
                citing the evidence for every conclusion.
              </p>
              <p>
                The result is intelligence you can act on the same morning it appears —{" "}
                <strong>impartial by default</strong>, covering every sector and region unless
                you point it somewhere specific.
              </p>
            </div>
            <div className="panel reveal">
              <h3>The two-brain design</h3>
              <div className="twobrain">
                <div className="brainrow">
                  <span className="tag">Gather</span>
                  <div>
                    <div className="who">The wide net</div>
                    <div className="what">
                      Scans the open web at volume — companies, signals, gaps, contact paths.
                    </div>
                  </div>
                </div>
                <div className="brainrow">
                  <span className="tag">Reason</span>
                  <div>
                    <div className="who">The sharp mind</div>
                    <div className="what">
                      Reads real pages, verifies each claim against its source, scores true fit.
                    </div>
                  </div>
                </div>
                <div className="brainrow">
                  <span className="tag">Deliver</span>
                  <div>
                    <div className="who">The proof</div>
                    <div className="what">
                      Every opportunity arrives cited, dated, and flagged for confidence.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bordered">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">How it works</span>
            <h2>Four steps, and one rule that changes everything.</h2>
            <p className="desc">
              The rule: <em className="serif-accent">verify before asserting.</em> No invented
              weaknesses, no guessed facts, no filler leads.
            </p>
          </div>
          <div className="steps">
            <div className="step reveal">
              <div className="num">STEP 01</div>
              <div>
                <h3>Frame the hunt</h3>
                <p>
                  You give it a request in plain language — a market, a partner type, a gap you
                  suspect exists — or you let it scan impartially across all sectors. Geography
                  comes from you, never from a default.
                </p>
              </div>
            </div>
            <div className="step reveal">
              <div className="num">STEP 02</div>
              <div>
                <h3>Gather wide</h3>
                <p>
                  It casts across the open web, pulling candidate companies, signals, and contact
                  paths far faster and broader than any manual search could.
                </p>
                <span className="flow">
                  <b>gather brain</b> <span className="arrow">→</span> open web{" "}
                  <span className="arrow">→</span> raw candidates
                </span>
              </div>
            </div>
            <div className="step reveal">
              <div className="num">STEP 03</div>
              <div>
                <h3>Read &amp; verify</h3>
                <p>
                  It opens the actual sources — real pages, not snippets — and checks every claim.
                  If a site is modern, it won&apos;t call it dated. If a fact can&apos;t be
                  confirmed, it says so out loud rather than inventing one.
                </p>
                <span className="flow">
                  <b>reason brain</b> <span className="arrow">→</span> read source{" "}
                  <span className="arrow">→</span> confirm or flag
                </span>
              </div>
            </div>
            <div className="step reveal">
              <div className="num">STEP 04</div>
              <div>
                <h3>Deliver with evidence</h3>
                <p>
                  Each opportunity lands as a clean card: what it is, why it&apos;s real, the source
                  that proved it, a verified contact path, and an honest confidence flag. Saved and
                  ready to act on.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUTCOMES */}
      <section className="bordered">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">What companies gain</span>
            <h2>Opportunities you&apos;d never have had the hours to find.</h2>
            <p className="desc">
              It compresses weeks of analyst work into minutes — and hands back only what survives
              scrutiny.
            </p>
          </div>
          <div className="outcomes">
            <div className="oc reveal">
              <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <h3>Untapped leads &amp; partners</h3>
              <p>
                Real prospects, suppliers, and B2B partners surfaced with verified contact paths —
                sourced from evidence, not scraped guesswork.
              </p>
              <div className="kpi">→ warm pipeline, ready to approach</div>
            </div>
            <div className="oc reveal">
              <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M3 3v18h18" />
                <path d="m7 14 4-4 3 3 5-5" />
              </svg>
              <h3>Market gaps first</h3>
              <p>
                Emerging demand, underserved niches, and regulatory openings spotted while
                they&apos;re still open — before the market crowds in.
              </p>
              <div className="kpi">→ first-mover positioning</div>
            </div>
            <div className="oc reveal">
              <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M12 2 4 7v6c0 5 3.5 7.5 8 9 4.5-1.5 8-4 8-9V7z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              <h3>Decisions you can trust</h3>
              <p>
                Every claim is cited and confidence-flagged, so you act on fact — not on a
                fabricated weakness or a stale detail.
              </p>
              <div className="kpi">→ zero fabricated leads</div>
            </div>
            <div className="oc reveal">
              <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 3" />
              </svg>
              <h3>Speed as an edge</h3>
              <p>
                A full hunt runs in about two minutes. What used to take an analyst a week arrives
                before your coffee&apos;s cold.
              </p>
              <div className="kpi">→ weeks → minutes</div>
            </div>
            <div className="oc reveal">
              <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M12 3v18" />
                <path d="M5 8h14" />
                <path d="M6 3h12l-2 5H8z" />
              </svg>
              <h3>Always-on intelligence</h3>
              <p>
                An optional daily scan leaves a fresh, impartial opportunity report waiting each
                morning — no one has to remember to run it.
              </p>
              <div className="kpi">→ a report before you ask</div>
            </div>
            <div className="oc reveal">
              <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="9" />
                <path d="M2 12h20" />
                <path d="M12 2a15 15 0 0 1 0 20a15 15 0 0 1 0-20" />
              </svg>
              <h3>Reach without borders</h3>
              <p>
                Any market, any sector, any language of source. It serves a local café hunt and a
                cross-border supply chain with the same rigor.
              </p>
              <div className="kpi">→ global by default</div>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE: PROOF */}
      <section className="proof-sec bordered">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">The difference, made visible</span>
            <h2>This is what one opportunity looks like.</h2>
            <p className="desc">Not a name on a list — a claim, its proof, and an honest edge.</p>
          </div>
          <div className="card reveal">
            <div className="top">
              <span className="sector">B2B · Micro-SaaS · Skilled Trades</span>
              <span className="verified">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                VERIFIED
              </span>
            </div>
            <h3>Scheduling software gap for regional trade firms</h3>
            <p className="desc">
              Mid-size electrical &amp; plumbing contractors running on paper and spreadsheets — a
              clear, addressable software need with no incumbent locked in.
            </p>
            <div className="rows">
              <div className="r">
                <span className="k">Why it&apos;s real</span>
                <span className="v">
                  Multiple firms confirmed using manual scheduling; no vertical tool adopted in the
                  segment.
                </span>
              </div>
              <div className="r">
                <span className="k">Evidence</span>
                <span className="v">
                  Read directly from company sites &amp; trade directory listings —{" "}
                  <a href="#">source cited</a>.
                </span>
              </div>
              <div className="r">
                <span className="k">Contact path</span>
                <span className="v">Verified business emails &amp; direct lines on record.</span>
              </div>
              <div className="r">
                <span className="k">Confidence</span>
                <span className="v">High — every claim confirmed against a live source.</span>
              </div>
            </div>
            <div className="note">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
              Where a fact couldn&apos;t be confirmed, the card would say so — plainly — rather than
              fill the gap with a guess.
            </div>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="bordered">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">What keeps it honest</span>
            <h2>The rules it will not break.</h2>
          </div>
          <div className="principles reveal">
            <div className="pr">
              <div className="n">01</div>
              <h3>Verify before asserting</h3>
              <p>
                No invented weaknesses, no inferred facts. Every claim is checked against a real
                source or flagged as unconfirmed.
              </p>
            </div>
            <div className="pr">
              <div className="n">02</div>
              <h3>Impartial by default</h3>
              <p>
                It scans all sectors on their own merit and never bends a hunt toward a favored
                project unless you ask it to.
              </p>
            </div>
            <div className="pr">
              <div className="n">03</div>
              <h3>Show the evidence</h3>
              <p>Every opportunity cites the source that proved it, so nothing has to be taken on faith.</p>
            </div>
            <div className="pr">
              <div className="n">04</div>
              <h3>Honest about depth</h3>
              <p>
                It states how far it looked and what it couldn&apos;t confirm — no false confidence,
                no sugar-coating.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSE */}
      <section className="close">
        <div className="wrap">
          <span className="eyebrow">The bottom line</span>
          <h2>
            Stop searching for opportunities. Start <em>receiving verified ones.</em>
          </h2>
          <p>
            The Opportunity Hunter turns the open web into a standing pipeline of real, proven leads
            — so your next move is already researched before you make it.
          </p>
        </div>
      </section>

      <footer className="oh-footer">
        <div className="wrap">OPPORTUNITY HUNTER · VERIFIED INTELLIGENCE, DELIVERED</div>
      </footer>
    </div>
  );
}
