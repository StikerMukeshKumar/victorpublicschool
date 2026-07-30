"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Bell } from "lucide-react";
import { NOTICES } from "@/data/school";

export default function NoticeBoard() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const height = track.scrollHeight / 2;

    const tween = gsap.to(track, {
      y: -height,
      duration: NOTICES.length * 3.2,
      ease: "none",
      repeat: -1,
    });

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <section className="container-px bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 rounded-3xl border border-[color:var(--royal)]/10 bg-[color:var(--cream)] p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex shrink-0 items-center gap-3 sm:w-64">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[color:var(--royal)] text-[color:var(--gold-light)]">
              <Bell className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-lg font-semibold text-[color:var(--royal-deep)]">Notice Board</p>
              <p className="text-xs text-[color:var(--ink)]/55">Latest school updates</p>
            </div>
          </div>

          <div className="relative h-32 flex-1 overflow-hidden border-t border-[color:var(--royal)]/10 pt-1 sm:h-28 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
            <div ref={trackRef} className="flex flex-col gap-4">
              {[...NOTICES, ...NOTICES].map((notice, i) => (
                <p key={i} className="text-sm leading-snug text-[color:var(--ink)]/75">
                  <span className="mr-2 text-[color:var(--gold)]">•</span>
                  {notice}
                </p>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[color:var(--cream)] to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
