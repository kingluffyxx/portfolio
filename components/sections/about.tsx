"use client";

import { useTranslations } from "next-intl";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { Code2, Zap, MessageCircle } from "lucide-react";

const icons = {
  code: Code2,
  zap: Zap,
  messageCircle: MessageCircle,
};

export function About() {
  const t = useTranslations("about");
  const { elementRef, isVisible } = useScrollAnimation();

  const values = [
    { key: "value1", icon: icons.code },
    { key: "value2", icon: icons.zap },
    { key: "value3", icon: icons.messageCircle },
  ];

  return (
    <section
      id="about"
      className="py-12 md:py-24 lg:py-32 container"
      ref={elementRef}
    >
      <div className="mx-auto max-w-6xl grid gap-10 md:grid-cols-[1fr_1.1fr] md:gap-16 md:items-center">
        <div>
          <h2
            className={`text-3xl font-bold leading-[1.1] sm:text-4xl md:text-5xl scroll-animate ${isVisible ? "scroll-animate-visible" : ""}`}
          >
            {t("title")}
          </h2>
          <p
            className={`mt-6 text-lg text-muted-foreground leading-relaxed scroll-animate ${isVisible ? "scroll-animate-visible" : ""}`}
            style={{ transitionDelay: "0.1s" }}
          >
            {t("description")}
          </p>
        </div>

        <ul
          className={`rounded-xl bg-card card-raised divide-y divide-border scroll-animate ${isVisible ? "scroll-animate-visible" : ""}`}
          style={{ transitionDelay: "0.2s" }}
        >
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <li key={value.key} className="flex gap-4 p-6">
                <Icon className="mt-0.5 w-5 h-5 shrink-0 text-primary" strokeWidth={1.75} aria-hidden />
                <div>
                  <h3 className="mb-1 font-semibold text-lg">
                    {t(`${value.key}Title`)}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {t(`${value.key}Desc`)}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
