"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Trophy, Medal, FlaskConical, Cpu, Award, Star } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/school";

gsap.registerPlugin(ScrollTrigger);

const ICONS: Record<string, typeof Trophy> = { trophy: Trophy, medal: Medal, flask: FlaskConical, cpu: Cpu, award: Award, star: Star };

export default function Achievements() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll(".achieve-card") ?? [];
      gsap.fromTo(
        cards,
        { scale: 0.85, autoAlpha: 0 },
        {
          scale: 1,
          autoAlpha: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: gridRef.current, start: "top 85%" },
        }
      );
    }, gridRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section-pad container-px bg-[color:var(--cream)]">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Achievements</span>
          <h2 className="font-display mt-3 text-3xl font-semibold text-[color:var(--royal-deep)] sm:text-4xl">
            Milestones We&rsquo;re Proud Of
          </h2>
        </div>

        <div ref={gridRef} className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((a) => {
            const Icon = ICONS[a.icon] ?? Trophy;
            return (
              <div
                key={a.title}
                className="achieve-card group relative overflow-hidden rounded-2xl border border-[color:var(--gold)]/15 bg-white p-7 opacity-0 shadow-sm transition-shadow hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[color:var(--gold-light)] to-[color:var(--gold)] text-[color:var(--royal-deep)]">
                  <Icon className="h-7 w-7" strokeWidth={1.7} />
                </div>
                <h3 className="font-display mt-5 text-lg font-semibold text-[color:var(--royal-deep)]">
                  {a.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[color:var(--ink)]/60">{a.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
