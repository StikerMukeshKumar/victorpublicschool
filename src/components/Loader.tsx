"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { GraduationCap } from "lucide-react";

export default function Loader() {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        setDone(true);
      },
    });

    tl.set(rootRef.current, { autoAlpha: 1 })
      .fromTo(
        logoRef.current,
        { scale: 0.6, autoAlpha: 0, rotate: -8 },
        { scale: 1, autoAlpha: 1, rotate: 0, duration: 0.7, ease: "back.out(1.7)" }
      )
      .fromTo(
        nameRef.current,
        { y: 16, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.6, ease: "power3.out" },
        "-=0.25"
      )
      .fromTo(
        taglineRef.current,
        { y: 10, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.5, ease: "power3.out" },
        "-=0.3"
      )
      .fromTo(
        barRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.1, ease: "power2.inOut" },
        "-=0.1"
      )
      .to(rootRef.current, { autoAlpha: 0, duration: 0.6, ease: "power2.inOut" }, "+=0.25")
      .set(rootRef.current, { display: "none" });

    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center gap-6 opacity-0"
      style={{ background: "linear-gradient(160deg, #0a1a3d 0%, #142a63 55%, #0a1a3d 100%)" }}
      aria-hidden="true"
    >
      <div
        ref={logoRef}
        className="flex h-20 w-20 items-center justify-center rounded-full border border-[color:var(--gold)]/40"
        style={{ background: "rgba(212,169,79,0.08)" }}
      >
        <GraduationCap className="h-9 w-9 text-[color:var(--gold)]" strokeWidth={1.6} />
      </div>

      <h1 ref={nameRef} className="font-display text-center text-2xl font-semibold text-white sm:text-3xl">
        Victor Public Sr. Sec. School
      </h1>

      <p ref={taglineRef} className="eyebrow text-white/70">
        Learning • Discipline • Excellence
      </p>

      <div className="mt-2 h-[2px] w-48 overflow-hidden rounded-full bg-white/10 sm:w-64">
        <div
          ref={barRef}
          className="h-full origin-left rounded-full"
          style={{ background: "linear-gradient(90deg, var(--gold-light), var(--gold))", transform: "scaleX(0)" }}
        />
      </div>
    </div>
  );
}
