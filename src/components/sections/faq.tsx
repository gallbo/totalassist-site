"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { faqs as defaultFaqs } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type Item = {
  q: string;
  a: string;
  videoSrc?: string;
  cta?: { label: string; href: string };
};

type Props = {
  eyebrow?: string;
  title?: string;
  items?: Item[];
};

export function Faq({
  eyebrow = "Preguntas frecuentes",
  title = "Lo que más nos preguntan los agentes",
  items = defaultFaqs,
}: Props = {}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-20 lg:py-28">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-brand-yellow text-xs font-semibold uppercase tracking-widest">
            {eyebrow}
          </p>
          <h2 className="text-brand-navy mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
        </div>

        <div className="mt-12 divide-y divide-neutral-200 border-y border-neutral-200">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-brand-navy text-base font-semibold sm:text-lg">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={cn(
                      "text-brand-navy h-5 w-5 shrink-0 transition-transform",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "grid overflow-hidden transition-all duration-300",
                    isOpen ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    {item.videoSrc ? (
                      <>
                        <p className="mb-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
                          {item.a}
                        </p>
                        <video
                          controls
                          preload="none"
                          className="aspect-video w-full rounded-xl bg-black"
                        >
                          <source src={item.videoSrc} type="video/mp4" />
                        </video>
                      </>
                    ) : (
                      <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
                        {item.a}
                        {item.cta && (
                          <>
                            {" "}
                            <Link
                              href={item.cta.href}
                              className="text-brand-navy font-semibold underline underline-offset-2 hover:no-underline"
                            >
                              {item.cta.label}
                            </Link>
                          </>
                        )}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
