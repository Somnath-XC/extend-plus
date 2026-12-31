import { useMemo, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import { Icon, Reveal } from "@/shell/ui";
import type { ExtendTestimonialsContent } from "../types";

function Stars({ rating, size }: { rating: number; size?: number }) {
  return (
    <span className="ext-stars" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Icon key={i} name="star" fill={i < Math.round(rating)} className={i < Math.round(rating) ? "on" : ""} style={size ? { fontSize: size } : undefined} />
      ))}
    </span>
  );
}

const reducedMotion = () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Dark band with a rating summary and an autoplaying, swipeable review slider. */
export function ExtendTestimonials({ content }: { content: ExtendTestimonialsContent }) {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [active, setActive] = useState(0);
  const items = content.items;
  /** Looping and part-visible cards need at least three reviews; with fewer, show one full card at a time. */
  const few = items.length < 3;

  const average = useMemo(() => items.reduce((s, t) => s + t.rating, 0) / Math.max(1, items.length), [items]);

  return (
    <section className="section ext-section ext-testi-sec" aria-labelledby="ext-testi-title">
      <div className="container">
        <div className="ext-testi-band ink">
          <div className="glow" />
          <div className="gridlines" />

          <Reveal className="ext-testi-intro">
            <span className="eyebrow on-ink">{content.eyebrow}</span>
            <h2 id="ext-testi-title" className="h1">{content.title}</h2>
            <div className="ext-rating">
              <b className="ext-rating-v">{average.toFixed(1)}</b>
              <div>
                <Stars rating={average} size={22} />
                <span>Based on {items.length} verified reviews</span>
              </div>
            </div>
            <div className="ext-testi-nav">
              <button type="button" className="ext-nav-btn" aria-label="Previous review" onClick={() => swiper?.slidePrev()} data-testid="button-testi-prev">
                <Icon name="arrow_back" />
              </button>
              <button type="button" className="ext-nav-btn" aria-label="Next review" onClick={() => swiper?.slideNext()} data-testid="button-testi-next">
                <Icon name="arrow_forward" />
              </button>
              <span className="ext-testi-count" aria-live="polite">
                <b>{String(active + 1).padStart(2, "0")}</b> / {String(items.length).padStart(2, "0")}
              </span>
            </div>
          </Reveal>

          <div className={`ext-testi-slider ${few ? "few" : ""}`}>
            <Swiper
              modules={[Autoplay, A11y, Keyboard]}
              onSwiper={setSwiper}
              onSlideChange={(s) => setActive(s.realIndex)}
              loop={!few}
              rewind={few}
              speed={600}
              spaceBetween={20}
              slidesPerView={few ? 1 : 1.08}
              breakpoints={few ? undefined : { 640: { slidesPerView: 1.4 }, 1100: { slidesPerView: 1.6 } }}
              autoplay={reducedMotion() ? false : { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
              keyboard={{ enabled: true, onlyInViewport: true }}
              a11y={{ prevSlideMessage: "Previous review", nextSlideMessage: "Next review" }}
              grabCursor
            >
              {items.map((t, i) => (
                <SwiperSlide key={t.name} className="ext-slide">
                  <figure className={`ext-quote-card ${i === active ? "on" : ""}`}>
                    <span className="ext-quote-mark" aria-hidden="true">“</span>
                    <Stars rating={t.rating} />
                    <blockquote>{t.quote}</blockquote>
                    <figcaption>
                      <span className="ext-avatar" aria-hidden="true">{t.name.charAt(0)}</span>
                      <span>
                        <b>{t.name}</b>
                        <span className="ext-verified"><Icon name="verified" fill /> {t.role}</span>
                      </span>
                    </figcaption>
                  </figure>
                </SwiperSlide>
              ))}
            </Swiper>

            <div className="ext-dots" role="tablist" aria-label="Choose a review">
              {items.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`Review ${i + 1} of ${items.length}`}
                  className={i === active ? "on" : ""}
                  onClick={() => swiper?.slideToLoop(i)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
