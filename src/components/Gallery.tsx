"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { GALLERY } from "@/data/school";

gsap.registerPlugin(ScrollTrigger);

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const setDistance = () => track.scrollWidth - window.innerWidth;

      const tween = gsap.to(track, {
        x: () => -setDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${setDistance()}`,
          scrub: 0.6,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.kill();
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i - 1 + GALLERY.length) % GALLERY.length)),
    []
  );
  const next = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i + 1) % GALLERY.length)),
    []
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex, close, prev, next]);

  const active = activeIndex !== null ? GALLERY[activeIndex] : null;

  return (
    <section id="gallery" ref={sectionRef} className="relative h-screen w-full overflow-hidden bg-[color:var(--royal-deep)]">
      <div className="absolute left-0 top-0 z-10 w-full container-px pt-10 sm:pt-14">
        <span className="eyebrow text-[color:var(--gold-light)]">Campus Gallery</span>
        <h2 className="font-display mt-3 max-w-xl text-3xl font-semibold text-white sm:text-4xl">
          A Campus Built for Curiosity
        </h2>
      </div>

      <div ref={trackRef} className="flex h-full w-max items-center gap-6 pl-[6vw] pr-[6vw] pt-24 sm:gap-8">
        {GALLERY.map((item, i) => (
          <button
            key={item.id}
            onClick={() => setActiveIndex(i)}
            className="group relative h-[58vh] w-[78vw] shrink-0 overflow-hidden rounded-2xl text-left shadow-2xl sm:h-[62vh] sm:w-[46vw] lg:w-[34vw]"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 80vw, 40vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent transition-opacity duration-300 group-hover:from-black/85" />
            <div className="absolute bottom-0 left-0 p-5 sm:p-6">
              <span className="eyebrow text-[color:var(--gold-light)]">{`0${i + 1}`.slice(-2)}</span>
              <h3 className="font-display mt-1 text-xl font-semibold text-white sm:text-2xl">{item.title}</h3>
            </div>
            <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
              <ChevronRight className="h-4 w-4" />
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={close} />

          <button
            onClick={close}
            aria-label="Close"
            className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            onClick={prev}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="relative z-[5] w-full max-w-4xl overflow-hidden rounded-2xl bg-[color:var(--royal-deep)] shadow-2xl">
            <div className="relative aspect-[16/10] w-full">
              <Image src={active.image} alt={active.title} fill className="object-cover" />
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-white">{active.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70 sm:text-base">{active.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
