"use client";

import { useEffect, useState } from "react";
import { GraduationCap, ArrowUp } from "lucide-react";
import { SCHOOL } from "@/data/school";

const QUICK_LINKS = [
  { label: "Admission", href: "#admission" },
  { label: "Gallery", href: "#gallery" },
  { label: "Academics", href: "#academics" },
  { label: "Facilities", href: "#staff" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="relative bg-[color:var(--royal-deep)] pt-16">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--gold)]/15">
                <GraduationCap className="h-5 w-5 text-[color:var(--gold-light)]" />
              </span>
              <span className="font-display text-base font-semibold text-white">{SCHOOL.shortName}</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/55">{SCHOOL.motto}</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-white/55 transition-colors hover:text-[color:var(--gold-light)]">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Contact</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/55">
              <li>{SCHOOL.address}</li>
              <li>{SCHOOL.phone}</li>
              <li>{SCHOOL.email}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Office Hours</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/55">
              <li>Mon – Sat: 8:00 AM – 3:00 PM</li>
              <li>Admission Office: 9:00 AM – 2:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/40 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {SCHOOL.name}. All rights reserved.</p>
          <p>Develop & Maintain by <a href="https://mukeshdevtech.com/">MukeshDev Tech</a></p>
        </div>
      </div>

      <button
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[color:var(--gold)] text-[color:var(--royal-deep)] shadow-lg transition-all duration-300 ${
          show ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </footer>
  );
}
