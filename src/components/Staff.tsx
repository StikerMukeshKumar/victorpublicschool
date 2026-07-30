"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Mail } from "lucide-react";
import { LinkedinIcon } from "@/components/icons/SocialIcons";
import { STAFF } from "@/data/school";

gsap.registerPlugin(ScrollTrigger);

export default function Staff() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll(".staff-card") ?? [];
      gsap.fromTo(
        cards,
        { y: 45, autoAlpha: 0 },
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
    <section id="staff" className="section-pad container-px bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Our Faculty</span>
          <h2 className="font-display mt-3 text-3xl font-semibold text-[color:var(--royal-deep)] sm:text-4xl">
            Educators Who Inspire
          </h2>
        </div>

        <div ref={gridRef} className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {STAFF.map((member) => (
            <div
              key={member.name}
              className="staff-card group relative overflow-hidden rounded-2xl bg-[color:var(--cream)] opacity-0 shadow-sm transition-shadow duration-300 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--royal-deep)]/85 via-[color:var(--royal-deep)]/0 to-transparent" />
                <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm">
                    <LinkedinIcon className="h-4 w-4" />
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm">
                    <Mail className="h-4 w-4" />
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-semibold text-[color:var(--royal-deep)]">
                  {member.name}
                </h3>
                <p className="text-sm font-semibold text-[color:var(--gold)]">{member.designation}</p>
                <div className="mt-3 space-y-1 text-xs text-[color:var(--ink)]/60">
                  <p>{member.qualification}</p>
                  <p>
                    {member.experience} experience · {member.department}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
