import Link from "next/link";
import type { Metadata } from "next";
import { NewsletterForm } from "@/components/Newsletter";

export const metadata: Metadata = {
  title: "Courses: Interactive Training",
  description: "Hands-on, interactive courses from DarkWire Media. First up: the Scam-Proof Family Course, with a scam simulator, AI-fake drills and an account lockdown, hosted by Patch.",
  alternates: { canonical: "/courses" },
};

export default function Courses() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <nav className="meta crumbs" aria-label="Breadcrumb" style={{ marginBottom: 18 }}>
            <Link href="/shop">Shop</Link> <span>/</span> Courses
          </nav>
          <h1>
            Learn it by <span className="cyan">doing it.</span>
          </h1>
          <p>Our courses go past reading. You practice on simulators, work through real examples and finish with everything set up, not just understood.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="course-teaser">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/courses/scam-proof-family/hero.jpg" alt="The Scam-Proof Family Course" width={1000} height={1250} loading="lazy" />
            <div>
              <div className="kicker">Opening soon · Waitlist open</div>
              <h2 style={{ fontSize: "clamp(26px, 3.4vw, 38px)" }}>The Scam-Proof Family Course</h2>
              <p style={{ color: "var(--soft)", margin: "10px 0 18px", maxWidth: 620 }}>Practice on a scam simulator, catch AI fakes and lock down every account with your family, hosted by Patch. The waitlist gets first access and the founding price.</p>
              <Link className="btn solid" href="/courses/scam-proof-family">See the course</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="signal">
            <div>
              <div className="kicker">What&apos;s next</div>
              <h2>Hear about new courses first.</h2>
              <p>Subscribers get every new course the day the waitlist opens.</p>
            </div>
            <NewsletterForm source="courses" cta="Notify me" />
          </div>
        </div>
      </section>
    </>
  );
}
