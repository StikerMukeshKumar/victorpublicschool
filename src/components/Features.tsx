"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import {
  Monitor, Cpu, FlaskConical, Beaker, Atom, Microscope, BookOpen, Trophy,
  Bus, Music, Sparkles, Camera, Users, Cross,
} from "lucide-react";
import { FEATURES } from "@/data/school";

gsap.registerPlugin(ScrollTrigger);

const ICONS = [Monitor, Cpu, FlaskConical, Beaker, Atom, Microscope, BookOpen, Trophy, Bus, Music, Sparkles, Camera, Users, Cross];

export default function Features() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll(".feature-card") ?? [];
      gsap.fromTo(
        cards,
        { y: 40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: { trigger: gridRef.current, start: "top 85%" },
        }
      );
    }, gridRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section-pad container-px bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Campus Facilities</span>
          <h2 className="font-display mt-3 text-3xl font-semibold text-[color:var(--royal-deep)] sm:text-4xl">
            Everything a Growing Mind Needs
          </h2>
          <p className="mt-4 text-[color:var(--ink)]/65">
            From smart classrooms to specialised labs, every corner of our campus is built for hands-on, joyful learning.
          </p>
        </div>

        <div ref={gridRef} className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {FEATURES.map((f, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div
                key={f.title}
                className="feature-card group relative overflow-hidden rounded-2xl border border-[color:var(--royal)]/8 bg-[color:var(--cream)] p-6 opacity-0 transition-all duration-300 hover:-translate-y-1.5 hover:border-[color:var(--gold)]/40 hover:shadow-xl"
              >
                <div
                  className="absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: "radial-gradient(circle, rgba(212,169,79,0.18), transparent 70%)" }}
                />
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[color:var(--royal)]/10 text-[color:var(--royal)] transition-colors group-hover:bg-[color:var(--royal)] group-hover:text-[color:var(--gold-light)]">
                  <Icon className="h-6 w-6" strokeWidth={1.7} />
                </div>
                <h3 className="font-display mt-4 text-lg font-semibold text-[color:var(--royal-deep)]">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[color:var(--ink)]/60">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
