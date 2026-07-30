"use client";

import { useEffect, useState } from "react";
import { GraduationCap, Menu, X } from "lucide-react";
import { NAV_LINKS, SCHOOL } from "@/data/school";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <div className="container-px">
        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500",
            scrolled ? "glass shadow-[0_8px_30px_rgba(10,26,61,0.12)]" : "bg-transparent"
          )}
        >
          <a href="#home" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--royal)]">
              <GraduationCap className="h-5 w-5 text-[color:var(--gold-light)]" strokeWidth={1.8} />
            </span>
            <span className="font-display text-sm font-semibold leading-tight text-[color:var(--royal-deep)] sm:text-base">
              {SCHOOL.shortName}
              <span className="block text-[10px] font-normal tracking-widest text-[color:var(--gold)]">
                SR. SEC. SCHOOL
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[color:var(--ink)]/80 transition-colors hover:text-[color:var(--royal)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#admission"
            className="hidden rounded-full bg-[color:var(--royal)] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[color:var(--royal)]/20 transition-transform hover:scale-105 lg:inline-flex"
          >
            Admission Open
          </a>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[color:var(--royal-deep)] lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <div className="mx-auto mt-2 max-w-7xl rounded-2xl glass p-5 lg:hidden">
            <nav className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-base font-medium text-[color:var(--royal-deep)]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#admission"
                onClick={() => setOpen(false)}
                className="mt-1 rounded-full bg-[color:var(--royal)] px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Admission Open
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
