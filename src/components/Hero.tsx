"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight, Compass } from "lucide-react";
import { SCHOOL } from "@/data/school";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const btn1Ref = useRef<HTMLAnchorElement>(null);
  const btn2Ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax background on scroll
      gsap.to(bgRef.current, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Entrance timeline
      const tl = gsap.timeline({ delay: 2.6 });
      tl.fromTo(eyebrowRef.current, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6 })
        .fromTo(
          headingRef.current?.querySelectorAll(".line") ?? [],
          { y: 60, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.12, ease: "power4.out" },
          "-=0.2"
        )
        .fromTo(subRef.current, { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 }, "-=0.4")
        .fromTo(
          ctaRef.current?.children ?? [],
          { y: 16, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.1 },
          "-=0.3"
        );

      // Floating particles
      if (particlesRef.current) {
        const particles = particlesRef.current.querySelectorAll(".particle");
        particles.forEach((p, i) => {
          gsap.to(p, {
            y: `random(-40,40)`,
            x: `random(-25,25)`,
            duration: 4 + (i % 5),
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: i * 0.15,
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Magnetic effect for CTA buttons
  useEffect(() => {
    const setup = (el: HTMLAnchorElement | null) => {
      if (!el) return () => {};
      const move = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(el, { x: x * 0.3, y: y * 0.3, duration: 0.4, ease: "power3.out" });
      };
      const reset = () => gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1,0.4)" });
      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", reset);
      return () => {
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", reset);
      };
    };
    const c1 = setup(btn1Ref.current);
    const c2 = setup(btn2Ref.current);
    return () => {
      c1();
      c2();
    };
  }, []);

  return (
    <section ref={sectionRef} id="home" className="relative flex h-[100vh] min-h-[640px] w-full items-center overflow-hidden">
      <div ref={bgRef} className="absolute inset-0 -top-16 h-[calc(100%+4rem)] w-full">
        <Image
          src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=2000&auto=format&fit=crop"
          alt="Victor Public Sr. Sec. School campus"
          fill
          priority
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,26,61,0.75) 0%, rgba(10,26,61,0.55) 45%, rgba(10,26,61,0.85) 100%)",
          }}
        />
      </div>

      {/* Floating particles */}
      <div ref={particlesRef} className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 16 }).map((_, i) => (
          <span
            key={i}
            className="particle absolute h-1.5 w-1.5 rounded-full bg-[color:var(--gold-light)]/70"
            style={{
              top: `${(i * 37) % 100}%`,
              left: `${(i * 53) % 100}%`,
              opacity: 0.4 + (i % 4) * 0.12,
            }}
          />
        ))}
      </div>

      <div className="container-px relative z-10 mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <span ref={eyebrowRef} className="eyebrow inline-block text-[color:var(--gold-light)] opacity-0">
            CBSE Affiliated · Est. 2001 · Panipat
          </span>

          <h1
            ref={headingRef}
            className="font-display mt-4 text-4xl font-semibold leading-[1.08] text-white sm:text-6xl md:text-7xl"
          >
            <span className="line block overflow-hidden">Victor Public</span>
            <span className="line block overflow-hidden text-gradient-gold">Sr. Sec. School</span>
          </h1>

          <p ref={subRef} className="mt-6 max-w-xl text-base text-white/85 sm:text-lg opacity-0">
            {SCHOOL.motto}
          </p>

          <div ref={ctaRef} className="mt-9 flex flex-wrap gap-4">
            <a
              ref={btn1Ref}
              href="#gallery"
              className="btn-magnetic group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[color:var(--royal-deep)] shadow-lg opacity-0"
            >
              <Compass className="h-4 w-4" />
              Explore Campus
            </a>
            <a
              ref={btn2Ref}
              href="#admission"
              className="btn-magnetic group inline-flex items-center gap-2 rounded-full border border-[color:var(--gold-light)]/60 bg-[color:var(--gold)]/10 px-6 py-3.5 text-sm font-semibold text-white opacity-0 backdrop-blur-sm"
            >
              Admission Open
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/70">
        <div className="h-9 w-[2px] animate-pulse bg-white/40" />
      </div>
    </section>
  );
}
