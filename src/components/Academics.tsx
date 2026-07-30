"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { ACADEMIC_LEVELS } from "@/data/school";

gsap.registerPlugin(ScrollTrigger);

export default function Academics() {
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = rowRef.current?.querySelectorAll(".academic-card") ?? [];
      gsap.fromTo(
        cards,
        { y: 50, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: rowRef.current, start: "top 82%" },
        }
      );

      gsap.fromTo(
        ".academic-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: "power2.inOut",
          scrollTrigger: { trigger: rowRef.current, start: "top 80%" },
        }
      );
    }, rowRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="academics" className="section-pad container-px bg-[color:var(--cream)]">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Academic Journey</span>
          <h2 className="font-display mt-3 text-3xl font-semibold text-[color:var(--royal-deep)] sm:text-4xl">
            A Structured Path from First Steps to Board Success
          </h2>
        </div>

        <div ref={rowRef} className="relative mt-16">
          <div className="academic-line absolute left-0 right-0 top-6 hidden h-px origin-left bg-[color:var(--gold)]/40 lg:block" />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {ACADEMIC_LEVELS.map((level, i) => (
              <div key={level.stage} className="academic-card relative opacity-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[color:var(--royal)] font-display text-lg font-semibold text-[color:var(--gold-light)]">
                  {`0${i + 1}`}
                </div>
                <h3 className="font-display mt-5 text-xl font-semibold text-[color:var(--royal-deep)]">
                  {level.stage}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[color:var(--gold)]">
                  {level.grades}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[color:var(--ink)]/65">{level.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
