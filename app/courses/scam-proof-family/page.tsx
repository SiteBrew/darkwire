import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { NewsletterForm } from "@/components/Newsletter";
import { SITE_URL } from "@/lib/site";

const TITLE = "The Scam-Proof Family Course";
const DESC =
  "An interactive course that trains your whole family to spot and stop today's scams: voice-clone calls, fake texts, crypto and romance scams, sextortion and tech-support cons. Practice on a scam simulator, then lock down every account. Join the waitlist.";

export const metadata: Metadata = {
  title: `${TITLE}: Interactive Scam Training for Families`,
  description: DESC,
  alternates: { canonical: "/courses/scam-proof-family" },
  openGraph: { type: "website", title: TITLE, description: DESC, url: "/courses/scam-proof-family", images: [{ url: "/courses/scam-proof-family/hero.jpg", width: 1000, height: 1250, alt: TITLE }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/courses/scam-proof-family/hero.jpg"] },
};

const DRILLS = [
  { h: "The scam simulator", p: "A practice phone on your screen. Texts, calls and DMs come in, some real and some scams, and you decide what to do. Patch shows you what you missed." },
  { h: "Real or AI?", p: "A round of photos, voices and screenshots. Guess which ones are fake, then learn the tells that give them away." },
  { h: "The lockdown checklist", p: "Step-by-step walkthroughs for 2-step sign-in, passwords, your phone carrier PIN and a credit freeze. Tick each one off; your progress is saved." },
  { h: "Your family plan", p: "Pick a family safe word, set the rules for money requests and print a first-hour checklist for the fridge. Finish with a certificate." },
];

const MODULES = [
  ["01", "How scams work now", "The playbook behind today's cons: urgency, fear, authority and the new AI tools that make them convincing."],
  ["02", "Voice clones and fake calls", "When a familiar voice asks for money. How cloned calls work and the one question that stops them."],
  ["03", "Texts, DMs and wrong numbers", "Delivery texts, bank alerts and the friendly stranger. Practice in the simulator."],
  ["04", "Money traps", "Crypto 'opportunities', romance scams, gift cards and payment apps. Where the money goes and why it rarely comes back."],
  ["05", "Protecting kids and teens", "Sextortion, gaming scams and fake giveaways, and how to talk about it without the lecture."],
  ["06", "Protecting parents", "Tech-support pop-ups, fake bank and government calls and the grandparent scam."],
  ["07", "Lock it all down", "2-step sign-in, a password manager, your carrier PIN and a credit freeze, done together."],
  ["08", "The family plan", "Your safe word, your rules and what to do in the first hour if someone gets caught."],
];

const FAQ = [
  ["When does it open?", "We're building it now. Everyone on the waitlist gets first access and the founding price before it opens to the public."],
  ["Who is it for?", "Families: adults protecting their parents, their kids or each other. No tech background needed. Every lesson is short and plain-English."],
  ["How is this different from the ebook?", "The Scam-Proof Family Guide is the reading. The course is the practice: you'll work through real-looking scams in a simulator, set up your protections step by step and track your progress. The guide is included."],
  ["Can my whole family take it?", "Yes. A family plan will let you invite the people you're protecting, each with their own progress."],
  ["What will it cost?", "Pricing is set at launch. Waitlist members get a founding discount."],
];

export default function ScamProofFamilyCourse() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: TITLE,
          description: DESC,
          provider: { "@type": "Organization", name: "DarkWire Media", sameAs: SITE_URL },
          url: `${SITE_URL}/courses/scam-proof-family`,
          image: `${SITE_URL}/courses/scam-proof-family/hero.jpg`,
        }}
      />
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="kicker">Course · Join the waitlist</div>
            <h1>
              Scam-proof <span className="cyan">your family.</span>
            </h1>
            <p className="lead">
              An interactive course that trains everyone you love to spot and stop today&apos;s scams. Practice on a scam simulator, catch AI fakes, lock down every account and make a plan together. Hosted by Patch, DarkWire&apos;s security bot.
            </p>
            <div style={{ marginTop: 28, maxWidth: 520 }}>
              <NewsletterForm
                source="waitlist-scam-proof-family-course"
                cta="Join the waitlist"
                okText="You're on the waitlist. You'll get first access and the founding price."
                note="First access and the founding price. We'll only email you about this course."
              />
            </div>
          </div>
          <div className="hero-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/courses/scam-proof-family/hero.jpg" alt="Patch, DarkWire's security bot, guarding a family home while scam texts and calls shatter against a shield" width={1000} height={1250} />
            <div className="cap">
              <span className="kicker" style={{ margin: 0 }}>Opening soon</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="kicker">What you&apos;ll actually do</div>
          <h2>Practice, not just reading.</h2>
          <p style={{ color: "var(--soft)", maxWidth: 680, marginTop: 12 }}>
            Knowing about scams isn&apos;t the same as catching one at 9pm when the call sounds exactly like your son. The course drills the moment of decision until it&apos;s automatic.
          </p>
          <div className="grid" style={{ marginTop: 32, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            {DRILLS.map((d) => (
              <div key={d.h} className="card">
                <div className="body">
                  <h3>{d.h}</h3>
                  <p style={{ WebkitLineClamp: "unset", display: "block" }}>{d.p}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap course-split">
          <div>
            <div className="kicker">The modules</div>
            <h2>Eight short modules.</h2>
            <ol style={{ listStyle: "none", padding: 0, marginTop: 24, display: "grid", gap: 18 }}>
              {MODULES.map(([n, h, p]) => (
                <li key={n} style={{ display: "grid", gridTemplateColumns: "48px 1fr", gap: 12, borderTop: "1px solid var(--line)", paddingTop: 16 }}>
                  <span style={{ fontFamily: "var(--font-mono), monospace", color: "var(--cyan)", fontWeight: 700 }}>{n}</span>
                  <div>
                    <strong style={{ fontSize: 17.5 }}>{h}</strong>
                    <p style={{ color: "var(--soft)", marginTop: 4 }}>{p}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="card course-host">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/courses/scam-proof-family/patch.jpg" alt="Patch, a hooded robot whose face is the DarkWire logo" width={720} height={894} style={{ width: "100%", height: "auto", display: "block" }} />
            <div className="body">
              <h3>Your guide: Patch</h3>
              <p style={{ WebkitLineClamp: "unset", display: "block" }}>Every lesson opens with a short animated clip from Patch, the DarkWire security bot. Calm, quick and never preachy.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="kicker">Included</div>
          <h2>Everything in one place.</h2>
          <ul style={{ color: "var(--soft)", marginTop: 18, paddingLeft: 18, display: "grid", gap: 8, fontSize: 16.5 }}>
            <li>All eight modules, with saved progress on any device</li>
            <li>The scam simulator, the Real-or-AI rounds and the lockdown checklist</li>
            <li>
              <Link href="/shop/scam-proof-family-guide" style={{ color: "var(--cyan)" }}>The Scam-Proof Family Guide</Link> (PDF) and five printable cards
            </li>
            <li>A family plan option so the people you protect can take it too</li>
            <li>A certificate when you finish</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="kicker">Questions</div>
          <div className="faq" style={{ maxWidth: 780 }}>
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="signal">
            <div>
              <div className="kicker">First access</div>
              <h2>Get in before it opens.</h2>
              <p>Waitlist members get first access and the founding price.</p>
            </div>
            <NewsletterForm
              source="waitlist-scam-proof-family-course"
              cta="Join the waitlist"
              okText="You're on the waitlist. You'll get first access and the founding price."
              note="We'll only email you about this course."
            />
          </div>
        </div>
      </section>
    </>
  );
}
