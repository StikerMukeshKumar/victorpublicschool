"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Quote, Target, Eye, BookOpen } from "lucide-react";
import { COUNTERS } from "@/data/school";

gsap.registerPlugin(ScrollTrigger);

const TABS = [
  { key: "mission", label: "Mission", icon: Target },
  { key: "vision", label: "Vision", icon: Eye },
  { key: "history", label: "History", icon: BookOpen },
] as const;

const CONTENT: Record<(typeof TABS)[number]["key"], string> = {
  mission:
    "To nurture confident, curious, and compassionate learners through a balanced blend of academics, values, and life skills — preparing every child for the world beyond the classroom.",
  vision:
    "To be recognised as a centre of academic excellence and character-building, where every student discovers their potential and grows into a responsible global citizen.",
  history:
    "Founded in 2001, Victor Public Sr. Sec. School began with a single building and a promise of quality education. Over 25 years, it has grown into one of the region's most trusted CBSE institutions.",
};

function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obj = { val: 0 };
    const trigger = ScrollTrigger.create({
      trigger: wrapRef.current,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: value,
          duration: 1.8,
          ease: "power2.out",
          onUpdate: () => {
            if (el) el.textContent = Math.floor(obj.val).toString();
          },
        });
      },
    });
    return () => trigger.kill();
  }, [value]);

  return (
    <div ref={wrapRef} className="text-center">
      <p className="font-display text-3xl font-semibold text-[color:var(--royal-deep)] sm:text-4xl">
        <span ref={ref}>0</span>
        {suffix}
      </p>
      <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[color:var(--ink)]/60 sm:text-sm">
        {label}
      </p>
    </div>
  );
}

export default function About() {
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("mission");
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { x: -60, autoAlpha: 0 },
        {
          x: 0,
          autoAlpha: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        }
      );
      gsap.fromTo(
        contentRef.current,
        { x: 60, autoAlpha: 0 },
        {
          x: 0,
          autoAlpha: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="section-pad container-px relative bg-[color:var(--cream)]">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div ref={imgRef} className="relative opacity-0">
            <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1200&auto=format&fit=crop"
                alt="Principal of Victor Public Sr. Sec. School"
                fill
                className="object-cover"
              />
            </div>
            <div className="glass absolute -bottom-6 -right-4 max-w-[240px] rounded-2xl p-4 shadow-xl sm:-right-8">
              <Quote className="h-5 w-5 text-[color:var(--gold)]" />
              <p className="mt-2 text-sm italic text-[color:var(--royal-deep)]">
                &ldquo;Every child carries a spark — our role is to help it become a flame.&rdquo;
              </p>
              <p className="mt-2 text-xs font-semibold text-[color:var(--ink)]/70">Dr. Anjali Verma, Principal</p>
            </div>
          </div>

          <div ref={contentRef} className="opacity-0">
            <span className="eyebrow">About Our School</span>
            <h2 className="font-display mt-3 text-3xl font-semibold text-[color:var(--royal-deep)] sm:text-4xl">
              Shaping Character, Not Just Careers
            </h2>

            <div className="mt-6 flex gap-2 rounded-full bg-white/60 p-1.5 shadow-inner">
              {TABS.map((t) => {
                const Icon = t.icon;
                const active = tab === t.key;
                return (
                  <button
                    key={t.key}
                    onClick={() => setTab(t.key)}
                    className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                      active
                        ? "bg-[color:var(--royal)] text-white shadow"
                        : "text-[color:var(--royal-deep)]/70 hover:text-[color:var(--royal-deep)]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {t.label}
                  </button>
                );
              })}
            </div>

            <p className="mt-5 min-h-[92px] text-[15px] leading-relaxed text-[color:var(--ink)]/75">
              {CONTENT[tab]}
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6 rounded-3xl border border-[color:var(--royal)]/10 bg-white/60 p-6 sm:grid-cols-4">
              {COUNTERS.map((c) => (
                <Counter key={c.label} value={c.value} suffix={c.suffix} label={c.label} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
