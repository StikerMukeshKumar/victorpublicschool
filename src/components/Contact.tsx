"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { MapPin, Mail, Phone, Send } from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/icons/SocialIcons";
import { SCHOOL } from "@/data/school";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-fade",
        { y: 36, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="section-pad container-px bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="contact-fade mx-auto max-w-2xl text-center opacity-0">
          <span className="eyebrow">Get in Touch</span>
          <h2 className="font-display mt-3 text-3xl font-semibold text-[color:var(--royal-deep)] sm:text-4xl">
            We&rsquo;d Love to Hear From You
          </h2>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <div className="contact-fade overflow-hidden rounded-3xl opacity-0 lg:col-span-3">
            <iframe
              title="School location map"
              src="https://www.google.com/maps?q=Panipat,Haryana,India&output=embed"
              className="h-72 w-full border-0 sm:h-full sm:min-h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="contact-fade space-y-4 opacity-0 lg:col-span-2">
            <div className="flex items-start gap-3 rounded-2xl border border-[color:var(--royal)]/10 bg-[color:var(--cream)] p-5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--royal)]" />
              <div>
                <p className="text-sm font-semibold text-[color:var(--royal-deep)]">Address</p>
                <p className="text-sm text-[color:var(--ink)]/65">{SCHOOL.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-[color:var(--royal)]/10 bg-[color:var(--cream)] p-5">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--royal)]" />
              <div>
                <p className="text-sm font-semibold text-[color:var(--royal-deep)]">Phone</p>
                <p className="text-sm text-[color:var(--ink)]/65">{SCHOOL.phone}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-[color:var(--royal)]/10 bg-[color:var(--cream)] p-5">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--royal)]" />
              <div>
                <p className="text-sm font-semibold text-[color:var(--royal-deep)]">Email</p>
                <p className="text-sm text-[color:var(--ink)]/65">{SCHOOL.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-[color:var(--royal)]/10 bg-[color:var(--cream)] p-5">
              <span className="text-sm font-semibold text-[color:var(--royal-deep)]">Follow us</span>
              <div className="flex gap-2">
                {[FacebookIcon, InstagramIcon, YoutubeIcon].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label="Social link"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[color:var(--royal)]/10 text-[color:var(--royal)] transition-colors hover:bg-[color:var(--royal)] hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="contact-fade mt-8 rounded-3xl border border-[color:var(--royal)]/10 bg-[color:var(--cream)] p-7 opacity-0 sm:p-9">
          <h3 className="font-display text-xl font-semibold text-[color:var(--royal-deep)]">Send a Message</h3>
          {sent ? (
            <p className="mt-6 text-sm font-medium text-[color:var(--royal)]">
              Thank you for reaching out — we&rsquo;ll respond shortly.
            </p>
          ) : (
            <form
              className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <input
                required
                placeholder="Your Name"
                className="rounded-xl border border-[color:var(--royal)]/15 bg-white px-4 py-3 text-sm outline-none focus:border-[color:var(--royal)]"
              />
              <input
                required
                type="email"
                placeholder="Email Address"
                className="rounded-xl border border-[color:var(--royal)]/15 bg-white px-4 py-3 text-sm outline-none focus:border-[color:var(--royal)]"
              />
              <textarea
                required
                placeholder="Your Message"
                rows={3}
                className="col-span-full resize-none rounded-xl border border-[color:var(--royal)]/15 bg-white px-4 py-3 text-sm outline-none focus:border-[color:var(--royal)]"
              />
              <button
                type="submit"
                className="col-span-full inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--royal)] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-transform hover:scale-[1.01] sm:w-fit"
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
