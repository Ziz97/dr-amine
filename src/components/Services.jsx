import React, { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { getServiceImage } from "../assets/serviceImages";

const INTERVAL_MS = 6000;

export default function Services() {
  const { t, locale } = useLanguage();
  const items = Array.isArray(t("services.items")) ? t("services.items") : [];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [locale]);

  useEffect(() => {
    if (items.length <= 1) return undefined;
    // Pas de défilement automatique si l'utilisateur a demandé moins d'animations
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, INTERVAL_MS);

    return () => clearInterval(timer);
  }, [items.length]);

  if (items.length === 0) return null;

  return (
    <section id="services" className="ds-section ds-section--cream-dark">
      <div className="container mx-auto px-6 text-center">
        <p className="ds-eyebrow mb-3">{t("nav.services")}</p>
        <h2 className="ds-title text-3xl md:text-4xl mb-4">{t("services.title")}</h2>
        <div className="ds-divider ds-divider--center mb-12" />

        <div
          className="relative mx-auto max-w-4xl min-h-[420px]"
        >
          {items.map((item, i) => {
            const src = getServiceImage(item.image);
            return (
              <div
                key={item.image ?? i}
                className={`transition-all duration-700 ease-in-out ${
                  i === activeIndex
                    ? "opacity-100 translate-x-0 relative z-[1]"
                    : "opacity-0 ltr:translate-x-4 rtl:-translate-x-4 absolute inset-0 z-0 pointer-events-none"
                }`}
                aria-hidden={i !== activeIndex}
              >
                <div className="ds-card grid md:grid-cols-2 gap-8 items-center p-6 md:p-8 text-start">
                  {src ? (
                    <img
                      src={src}
                      alt=""
                      className="w-full h-56 md:h-72 object-cover rounded-md md:order-1 rtl:md:order-2"
                    />
                  ) : (
                    <div className="w-full h-56 md:h-72 bg-brand-gold-pale rounded-md md:order-1 rtl:md:order-2" />
                  )}
                  <p className="ds-text whitespace-pre-line md:order-2 rtl:md:order-1">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {items.length > 1 && (
          <div className="flex justify-center gap-2 mt-10">
            {items.map((item, i) => (
              <button
                key={item.image ?? i}
                type="button"
                aria-label={`${i + 1} / ${items.length}`}
                aria-current={i === activeIndex}
                onClick={() => setActiveIndex(i)}
                className={`ds-dot ${i === activeIndex ? "ds-dot--active" : "ds-dot--inactive"}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
