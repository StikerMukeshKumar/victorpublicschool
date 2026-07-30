"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/school";

import "swiper/css";
import "swiper/css/pagination";

export default function Testimonials() {
  return (
    <section className="section-pad container-px bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Voices From Our Community</span>
          <h2 className="font-display mt-3 text-3xl font-semibold text-[color:var(--royal-deep)] sm:text-4xl">
            What Parents & Students Say
          </h2>
        </div>

        <div className="mt-14">
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 4200, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{ 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } }}
            className="!pb-14"
          >
            {TESTIMONIALS.map((t) => (
              <SwiperSlide key={t.name}>
                <div className="flex h-full flex-col rounded-2xl border border-[color:var(--royal)]/8 bg-[color:var(--cream)] p-7">
                  <Quote className="h-6 w-6 text-[color:var(--gold)]" />
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-[color:var(--ink)]/75">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-5 border-t border-[color:var(--royal)]/10 pt-4">
                    <p className="font-display text-sm font-semibold text-[color:var(--royal-deep)]">{t.name}</p>
                    <p className="text-xs text-[color:var(--ink)]/55">{t.role}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .swiper-pagination-bullet-active {
          background: var(--royal) !important;
        }
      `}</style>
    </section>
  );
}
