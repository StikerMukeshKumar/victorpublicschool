"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import {
  Monitor, FlaskConical, BookOpen, Trophy, Bus, Cross, Camera, Music, Utensils, Presentation,
} from "lucide-react";
import { FACILITIES } from "@/data/school";

gsap.registerPlugin(ScrollTrigger);

const ICONS: Record<string, typeof Monitor> = {
  monitor: Monitor, flask: FlaskConical, book: BookOpen, trophy: Trophy, bus: Bus,
  cross: Cross, camera: Camera, music: Music, utensils: Utensils, presentation: Presentation,
};

export default function Facilities() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gridRef.current?.querySelectorAll(".facility-item") ?? [];
      gsap.fromTo(
        items,
        { y: 24, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.5,
          stagger: 0.05,
          ease: "power2.out",
          scrollTrigger: { trigger: gridRef.current, start: "top 88%" },
        }
      );
    }, gridRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section-pad container-px bg-[color:var(--royal-deep)]">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-[color:var(--gold-light)]">Facilities</span>
          <h2 className="font-display mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Infrastructure Built for the Long Run
          </h2>
        </div>

        <div ref={gridRef} className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {FACILITIES.map((f) => {
            const Icon = ICONS[f.icon] ?? Monitor;
            return (
              <div
                key={f.title}
                className="facility-item group flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 text-center opacity-0 transition-colors hover:border-[color:var(--gold)]/40 hover:bg-white/10"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[color:var(--gold)]/15 text-[color:var(--gold-light)]">
                  <Icon className="h-6 w-6" strokeWidth={1.6} />
                </span>
                <p className="text-sm font-medium text-white/85">{f.title}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
