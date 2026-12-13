import type { Metadata } from "next";
import { archivo, jetbrains } from "@/lib/hunter-fonts";
import Header from "@/components/hunter/Header";
import Footer from "@/components/hunter/Footer";
import Section from "@/components/hunter/Section";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Opportunity Hunter collects, uses, and protects your information.",
};

export default function PrivacyPage() {
  return (
    <div className={`${archivo.variable} ${jetbrains.variable} bg-paper font-display`}>
      <Header basePath="/" />
      <main>
        <Section index="—" tag="Legal" title="Privacy" titleAs="h1">
          <div className="max-w-[70ch]">
            <p className="text-[15px] leading-[1.6] text-text-mute">
              This page explains what happens to your information when you use this site.
            </p>

            <div className="mt-10 border-t border-dashed border-rule pt-8">
              <h3 className="text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.1] tracking-[-0.02em]">
                What I collect
              </h3>
              <p className="mt-4 text-[15px] leading-[1.6] text-text-mute">
                If you fill in the contact form, I collect your name, your email address, and
                whatever you write in the message. That&apos;s it. I don&apos;t ask for anything
                else, and I don&apos;t collect anything you haven&apos;t typed. This site uses no
                analytics and no tracking cookies.
              </p>
            </div>

            <div className="mt-10 border-t border-dashed border-rule pt-8">
              <h3 className="text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.1] tracking-[-0.02em]">
                Why
              </h3>
              <p className="mt-4 text-[15px] leading-[1.6] text-text-mute">
                To read your enquiry and reply to it. Nothing else.
              </p>
            </div>

            <div className="mt-10 border-t border-dashed border-rule pt-8">
              <h3 className="text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.1] tracking-[-0.02em]">
                Where it goes
              </h3>
              <p className="mt-4 text-[15px] leading-[1.6] text-text-mute">
                Your message is sent through Resend, an email service that processes it on
                servers in Ireland, and delivered to my inbox. It is not added to a mailing
                list, not sold, and not shared with anyone else.
              </p>
              <p className="mt-4 text-[15px] leading-[1.6] text-text-mute">
                &quot;Book a call&quot; opens Calendly, an outside booking service. Any details
                you enter there are handled by Calendly under its own privacy policy.
              </p>
            </div>

            <div className="mt-10 border-t border-dashed border-rule pt-8">
              <h3 className="text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.1] tracking-[-0.02em]">
                How long I keep it
              </h3>
              <p className="mt-4 text-[15px] leading-[1.6] text-text-mute">
                Your message stays in my inbox for as long as the conversation is useful. Ask
                me to delete it and I will.
              </p>
            </div>

            <div className="mt-10 border-t border-dashed border-rule pt-8">
              <h3 className="text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.1] tracking-[-0.02em]">
                Your rights
              </h3>
              <p className="mt-4 text-[15px] leading-[1.6] text-text-mute">
                Under GDPR you can ask what I hold about you, ask for a copy, ask me to correct
                it, or ask me to delete it. Email{" "}
                <a
                  href="mailto:contact@nstarlabs.com"
                  className="text-text transition-colors hover:text-accent"
                >
                  contact@nstarlabs.com
                </a>{" "}
                and I&apos;ll act on it. You also have the right to complain to the Office of
                the Commissioner for Personal Data Protection in Cyprus.
              </p>
            </div>

            <div className="mt-10 border-t border-dashed border-rule pt-8">
              <h3 className="text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.1] tracking-[-0.02em]">
                Who&apos;s responsible
              </h3>
              <p className="mt-4 text-[15px] leading-[1.6] text-text-mute">
                Dimitrios Garoufalias, Nicosia, Cyprus.
                Contact:{" "}
                <a
                  href="mailto:contact@nstarlabs.com"
                  className="text-text transition-colors hover:text-accent"
                >
                  contact@nstarlabs.com
                </a>
                .
              </p>
            </div>

            <p className="mt-10 border-t border-dashed border-rule pt-8 font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute">
              Last updated 13 December 2026.
            </p>
          </div>
        </Section>
      </main>
      <Footer basePath="/" />
    </div>
  );
}
