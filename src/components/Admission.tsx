"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { CheckCircle2, Download, Send } from "lucide-react";
import { ADMISSION_PROCESS, REQUIRED_DOCUMENTS, SCHOOL } from "@/data/school";

gsap.registerPlugin(ScrollTrigger);

export default function Admission() {
  const sectionRef = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".admission-fade",
        { y: 40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        }
      );

      gsap.to(".admission-shape", {
        rotate: 360,
        duration: 40,
        repeat: -1,
        ease: "none",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="admission" ref={sectionRef} className="section-pad container-px relative overflow-hidden bg-[color:var(--royal-deep)]">
      <div
        className="admission-shape pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full opacity-30"
        style={{ background: "radial-gradient(circle, rgba(212,169,79,0.35), transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-32 h-[420px] w-[420px] rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, rgba(47,86,196,0.5), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="admission-fade mx-auto max-w-2xl text-center opacity-0">
          <span className="eyebrow text-[color:var(--gold-light)]">Admissions {SCHOOL.session}</span>
          <h2 className="font-display mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Begin Your Child&rsquo;s Journey With Us
          </h2>
          <p className="mt-4 text-white/70">
            Seats are open for Nursery through Class XI. Our admission team is here to guide you through every step.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[color:var(--gold)] px-6 py-3.5 text-sm font-semibold text-[color:var(--royal-deep)] shadow-lg transition-transform hover:scale-105"
            >
              Apply Now
            </a>
            <button className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10">
              <Download className="h-4 w-4" />
              Download Prospectus
            </button>
          </div>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="admission-fade glass-dark rounded-3xl p-7 opacity-0 sm:p-9">
            <h3 className="font-display text-xl font-semibold text-white">Admission Process</h3>
            <div className="mt-6 space-y-5">
              {ADMISSION_PROCESS.map((step) => (
                <div key={step.step} className="flex gap-4">
                  <span className="font-display shrink-0 text-lg font-semibold text-[color:var(--gold-light)]">
                    {step.step}
                  </span>
                  <div>
                    <h4 className="font-semibold text-white">{step.title}</h4>
                    <p className="mt-0.5 text-sm text-white/60">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="font-display mt-8 text-xl font-semibold text-white">Required Documents</h3>
            <ul className="mt-4 space-y-2.5">
              {REQUIRED_DOCUMENTS.map((doc) => (
                <li key={doc} className="flex items-start gap-2.5 text-sm text-white/70">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--gold-light)]" />
                  {doc}
                </li>
              ))}
            </ul>
          </div>

          <div className="admission-fade rounded-3xl bg-white p-7 opacity-0 sm:p-9">
            <h3 className="font-display text-xl font-semibold text-[color:var(--royal-deep)]">Admission Inquiry</h3>
            <p className="mt-1 text-sm text-[color:var(--ink)]/60">
              Share your details and our admission office will reach out within 24 hours.
            </p>

            {submitted ? (
              <div className="mt-8 flex flex-col items-center justify-center gap-3 py-10 text-center">
                <CheckCircle2 className="h-10 w-10 text-[color:var(--royal)]" />
                <p className="font-semibold text-[color:var(--royal-deep)]">Thank you! Your inquiry has been noted.</p>
              </div>
            ) : (
              <form
                className="mt-6 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    required
                    placeholder="Parent's Name"
                    className="rounded-xl border border-[color:var(--royal)]/15 bg-[color:var(--cream)] px-4 py-3 text-sm outline-none transition-colors focus:border-[color:var(--royal)]"
                  />
                  <input
                    required
                    placeholder="Student's Name"
                    className="rounded-xl border border-[color:var(--royal)]/15 bg-[color:var(--cream)] px-4 py-3 text-sm outline-none transition-colors focus:border-[color:var(--royal)]"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    required
                    type="tel"
                    placeholder="Phone Number"
                    className="rounded-xl border border-[color:var(--royal)]/15 bg-[color:var(--cream)] px-4 py-3 text-sm outline-none transition-colors focus:border-[color:var(--royal)]"
                  />
                  <select className="rounded-xl border border-[color:var(--royal)]/15 bg-[color:var(--cream)] px-4 py-3 text-sm outline-none transition-colors focus:border-[color:var(--royal)]">
                    <option>Applying for Class</option>
                    <option>Nursery – V</option>
                    <option>VI – VIII</option>
                    <option>IX – X</option>
                    <option>XI – XII</option>
                  </select>
                </div>
                <textarea
                  placeholder="Message (optional)"
                  rows={3}
                  className="w-full resize-none rounded-xl border border-[color:var(--royal)]/15 bg-[color:var(--cream)] px-4 py-3 text-sm outline-none transition-colors focus:border-[color:var(--royal)]"
                />
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[color:var(--royal)] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-transform hover:scale-[1.02]"
                >
                  <Send className="h-4 w-4" />
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
