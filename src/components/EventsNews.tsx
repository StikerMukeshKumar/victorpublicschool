"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { CalendarDays, ArrowUpRight } from "lucide-react";
import { EVENTS } from "@/data/school";

gsap.registerPlugin(ScrollTrigger);

export default function EventsNews() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll(".event-card") ?? [];
      gsap.fromTo(
        cards,
        { y: 40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: gridRef.current, start: "top 85%" },
        }
      );
    }, gridRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section-pad container-px bg-[color:var(--cream)]">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">Events & News</span>
            <h2 className="font-display mt-3 text-3xl font-semibold text-[color:var(--royal-deep)] sm:text-4xl">
              What&rsquo;s Happening on Campus
            </h2>
          </div>
        </div>

        <div ref={gridRef} className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EVENTS.map((e) => (
            <div
              key={e.title}
              className="event-card group relative overflow-hidden rounded-2xl bg-white opacity-0 shadow-sm transition-shadow hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={e.image}
                  alt={e.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[color:var(--royal)] opacity-0 transition-opacity group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[color:var(--gold)]">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {e.date}
                </div>
                <h3 className="font-display mt-2 text-base font-semibold text-[color:var(--royal-deep)]">
                  {e.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[color:var(--ink)]/60">{e.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
